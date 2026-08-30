document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("paymentForm");
    const payButton = document.getElementById("payButton");
    const phoneInput = document.getElementById("phone");
    const message = document.getElementById("paymentMessage");

    if (!form || !payButton) {
        console.error("Payment form or button not found.");
        return;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        message.textContent = "";
        message.className = "payment-message";

        const phone = phoneInput.value.trim();

        // Get amount from URL or use 5000
        const params = new URLSearchParams(window.location.search);
        const amount = Number(params.get("amount")) || 5000;

        if (!/^07\d{8}$/.test(phone)) {
            message.textContent =
                "Enter a valid Rwanda mobile number, for example 0781234567.";
            message.classList.add("error");
            return;
        }

        payButton.disabled = true;
        payButton.textContent = "Starting payment...";

        try {
            const bookingReference =
                "HZ-" +
                Date.now() +
                "-" +
                Math.random()
                    .toString(36)
                    .substring(2, 8)
                    .toUpperCase();

            const response = await fetch("/api/payment/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    phone,
                    amount,
                    email: "",
                    bookingReference
                })
            });

            // Read text first so an empty/non-JSON response doesn't crash
            const rawText = await response.text();

            let data = {};

            try {
                data = rawText ? JSON.parse(rawText) : {};
            } catch (jsonError) {
                console.error("Invalid server response:", rawText);

                throw new Error(
                    "The payment server returned an invalid response."
                );
            }

            console.log("Payment API response:", data);

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                    "Unable to start payment."
                );
            }

            message.textContent =
                "Payment request sent. Check your phone and approve the Mobile Money request.";

            message.classList.add("success");

            payButton.textContent = "Payment request sent";

            // Start checking payment status
            if (data.payment && data.payment.reference) {
                checkPaymentStatus(data.payment.reference);
            }

        } catch (error) {
            console.error("Payment error:", error);

            message.textContent =
                error.message ||
                "Unable to start payment. Please try again.";

            message.classList.add("error");

            payButton.disabled = false;
            payButton.textContent =
                `Pay ${amount.toLocaleString()} RWF →`;
        }
    });

    async function checkPaymentStatus(reference) {
        let attempts = 0;
        const maxAttempts = 30;

        const interval = setInterval(async () => {
            attempts++;

            try {
                const response = await fetch(
                    `/api/payment/status/${encodeURIComponent(reference)}`,
                    {
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );

                const rawText = await response.text();

                if (!rawText) {
                    return;
                }

                const data = JSON.parse(rawText);

                console.log("Payment status:", data);

                if (!data.success || !data.payment) {
                    return;
                }

                const status =
                    String(data.payment.status || "")
                        .toLowerCase();

                if (
                    status === "successful" ||
                    status === "success"
                ) {
                    clearInterval(interval);

                    message.textContent =
                        "Payment successful! Your bus booking is confirmed.";

                    message.className =
                        "payment-message success";

                    payButton.textContent =
                        "Payment successful ✓";

                    payButton.disabled = true;

                    return;
                }

                if (
                    status === "failed" ||
                    status === "cancelled"
                ) {
                    clearInterval(interval);

                    message.textContent =
                        "Payment was not completed.";

                    message.className =
                        "payment-message error";

                    payButton.disabled = false;

                    payButton.textContent =
                        "Try payment again";

                    return;
                }

                if (attempts >= maxAttempts) {
                    clearInterval(interval);

                    message.textContent =
                        "Payment is still pending. Check your phone or Paypack dashboard.";

                    message.className =
                        "payment-message warning";
                }

            } catch (error) {
                console.error(
                    "Status check error:",
                    error
                );
            }
        }, 3000);
    }
});