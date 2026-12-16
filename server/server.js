require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const crypto = require("crypto");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Horizon Tickets
app.use(
    express.static(
        path.join(__dirname, "..")
    )
);

// ============================================
// PAYPACK
// ============================================

const PAYPACK_BASE_URL =
    "https://payments.paypack.rw/api";

let paypackToken = null;
let paypackTokenExpires = 0;

// ============================================
// HELPER: READ RESPONSE SAFELY
// ============================================

async function readResponse(response) {

    const text = await response.text();

    if (!text) {
        return {};
    }

    try {
        return JSON.parse(text);
    } catch {
        return {
            raw: text
        };
    }
}

// ============================================
// GET PAYPACK TOKEN
// ============================================

async function getPaypackToken() {

    if (
        paypackToken &&
        Date.now() < paypackTokenExpires
    ) {
        return paypackToken;
    }

    if (
        !process.env.PAYPACK_CLIENT_ID ||
        !process.env.PAYPACK_CLIENT_SECRET
    ) {
        throw new Error(
            "Paypack credentials are missing from .env"
        );
    }

    console.log("Authenticating with Paypack...");

    const response = await fetch(
        `${PAYPACK_BASE_URL}/auth/agents/authorize`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify({
                client_id:
                    process.env.PAYPACK_CLIENT_ID,

                client_secret:
                    process.env.PAYPACK_CLIENT_SECRET
            })
        }
    );

    const data =
        await readResponse(response);

    console.log(
        "Paypack authentication status:",
        response.status
    );

    if (
        !response.ok ||
        !data.access
    ) {
        console.error(
            "Paypack authentication failed:",
            data
        );

        throw new Error(
            data.message ||
            "Paypack authentication failed."
        );
    }

    paypackToken = data.access;

    // Access tokens normally last about 15 minutes.
    paypackTokenExpires =
        Date.now() + 13 * 60 * 1000;

    return paypackToken;
}

// ============================================
// CREATE PAYMENT
// ============================================

app.post(
    "/api/payment/create",
    async (req, res) => {

        try {

            const {
                phone,
                amount,
                email,
                bookingReference
            } = req.body;

            console.log(
                "Payment request:",
                {
                    phone,
                    amount,
                    bookingReference
                }
            );

            // -----------------------------
            // VALIDATE AMOUNT
            // -----------------------------

            const numericAmount =
                Number(amount);

            if (
                !Number.isFinite(numericAmount) ||
                numericAmount <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid payment amount."
                });
            }

            // -----------------------------
            // VALIDATE PHONE
            // -----------------------------

            let cleanPhone =
                String(phone || "")
                    .replace(/\s+/g, "");

            if (
                cleanPhone.startsWith("+250")
            ) {
                cleanPhone =
                    cleanPhone.substring(4);
            }

            if (
                cleanPhone.startsWith("250")
            ) {
                cleanPhone =
                    cleanPhone.substring(3);
            }

            if (
                cleanPhone.startsWith("0")
            ) {
                cleanPhone =
                    cleanPhone.substring(1);
            }

            if (
                !/^7\d{8}$/.test(cleanPhone)
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Enter a valid Rwanda mobile number."
                });
            }

            const customerPhone =
                `0${cleanPhone}`;

            // -----------------------------
            // AUTHENTICATE
            // -----------------------------

            const token =
                await getPaypackToken();

            // -----------------------------
            // UNIQUE ID
            // -----------------------------

            const reference =
                bookingReference ||
                `HZ-${Date.now()}-${crypto
                    .randomBytes(4)
                    .toString("hex")
                    .toUpperCase()}`;

            const idempotencyKey =
                crypto
                    .randomBytes(16)
                    .toString("hex");

            // -----------------------------
            // SEND CASH-IN
            // -----------------------------

            const response =
                await fetch(
                    `${PAYPACK_BASE_URL}/transactions/cashin`,
                    {
                        method: "POST",

                        headers: {
                            "Authorization":
                                `Bearer ${token}`,

                            "Content-Type":
                                "application/json",

                            "Accept":
                                "application/json",

                            "Idempotency-Key":
                                idempotencyKey
                        },

                        body: JSON.stringify({
                            amount:
                                numericAmount,

                            number:
                                customerPhone
                        })
                    }
                );

            const data =
                await readResponse(response);

            console.log(
                "Paypack cash-in status:",
                response.status
            );

            console.log(
                "Paypack cash-in response:",
                data
            );

            if (!response.ok) {

                return res.status(502).json({
                    success: false,

                    message:
                        data.message ||
                        data.detail ||
                        "Paypack rejected the payment.",

                    provider:
                        data
                });
            }

            if (!data.ref) {

                return res.status(502).json({
                    success: false,

                    message:
                        "Paypack did not return a payment reference.",

                    provider:
                        data
                });
            }

            // -----------------------------
            // SUCCESS
            // -----------------------------

            return res.json({

                success: true,

                message:
                    "Payment request created. Check your phone.",

                payment: {

                    reference:
                        data.ref,

                    bookingReference:
                        reference,

                    amount:
                        data.amount,

                    status:
                        data.status
                }
            });

        } catch (error) {

            console.error(
                "Payment creation error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    error.message ||
                    "Unable to start payment."
            });
        }
    }
);

// ============================================
// PAYMENT STATUS
// ============================================

app.get(
    "/api/payment/status/:reference",
    async (req, res) => {

        try {

            const reference =
                req.params.reference;

            if (!reference) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Payment reference is required."
                });
            }

            const token =
                await getPaypackToken();

            const response =
                await fetch(
                    `${PAYPACK_BASE_URL}/transactions/find/${encodeURIComponent(reference)}`,
                    {
                        method: "GET",

                        headers: {
                            "Authorization":
                                `Bearer ${token}`,

                            "Accept":
                                "application/json"
                        }
                    }
                );

            const data =
                await readResponse(response);

            if (!response.ok) {

                return res.status(502).json({

                    success: false,

                    message:
                        "Could not check payment status.",

                    provider:
                        data
                });
            }

            return res.json({

                success: true,

                payment:
                    data
            });

        } catch (error) {

            console.error(
                "Payment status error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Unable to check payment status."
            });
        }
    }
);
// Admin dashboard
app.get("/admin", (req, res) => {
    res.sendFile(
        path.join(__dirname, "admin.html")
    );
});
// ============================================
// HEALTH CHECK
// ============================================

app.get(
    "/api/health",
    (req, res) => {

        res.json({

            success: true,

            service:
                "Horizon Tickets Payment API",

            status:
                "online"
        });
    }
);

// ============================================
// WEBSITE
// ============================================

app.get(
    "*",
    (req, res) => {

        res.sendFile(
            path.join(
                __dirname,
                "..",
                "index.html"
            )
        );
    }
);

// ============================================
// START SERVER
// ============================================

app.listen(
    PORT,
    () => {

        console.log(
            `Horizon Tickets server running on http://localhost:${PORT}`
        );
    }
);
