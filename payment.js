
document.addEventListener("DOMContentLoaded", () => {

    const API_BASE_URL = "https://horizon-tickets.onrender.com";

    const form = document.getElementById("paymentForm");
    const payButton = document.getElementById("payButton");
    const phoneInput = document.getElementById("phone");
    const message = document.getElementById("paymentMessage");

    if (!form || !payButton || !phoneInput || !message) {
        console.error("Payment form elements not found.");
        return;
    }

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        message.textContent = "";
        message.className = "payment-message";

        const phone = phoneInput.value.trim();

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
                params.get("bookingReference") ||
                "HZ-" + Date.now() + "-" +
                Math.random().toString(36).substring(2, 8).toUpperCase();

            const response = await fetch(
                `${API_BASE_URL}/api/payment/create`,
                {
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
                }
            );

            const rawText = await response.text();

            let data = {};

            try {
                data = rawText ? JSON.parse(rawText) : {};
            } catch {
                throw new Error(
                    "The payment server returned an invalid response."
                );
            }

            console.log("Payment API response:", data);

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Unable to start payment."
                );
            }

            message.textContent =
                "Payment request sent. Check your phone and approve the Mobile Money request.";

            message.classList.add("success");

            payButton.textContent = "Payment request sent";

            if (data.payment && data.payment.reference) {
                checkPaymentStatus(data.payment.reference);
            } else {
                throw new Error("Payment reference was not returned.");
            }

        } catch (error) {

            console.error("Payment error:", error);

            message.textContent =
                error.message || "Unable to start payment. Please try again.";

            message.className = "payment-message error";

            payButton.disabled = false;

            payButton.textContent =
                `Pay ${amount.toLocaleString()} RWF →`;
        }
    });


    // CHECK PAYMENT STATUS

    async function checkPaymentStatus(reference) {

        let attempts = 0;
        const maxAttempts = 30;

        const interval = setInterval(async () => {

            attempts++;

            try {

                const response = await fetch(
                    `${API_BASE_URL}/api/payment/status/${encodeURIComponent(reference)}`,
                    {
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );

                const data = await response.json();

                console.log("Payment status:", data);

                if (!response.ok || !data.success || !data.payment) {
                    throw new Error("Unable to check payment status.");
                }

                const status = String(
                    data.payment.status || ""
                ).toLowerCase();

                if (
                    status === "successful" ||
                    status === "success" ||
                    status === "completed"
                ) {

                    clearInterval(interval);

                    message.textContent =
                        "Payment successful! Your Horizon Tickets booking is confirmed.";

                    message.className =
                        "payment-message success";

                    payButton.textContent =
                        "Payment successful ✓";

                    payButton.disabled = true;

                    return;
                }

                if (
                    status === "failed" ||
                    status === "cancelled" ||
                    status === "canceled"
                ) {

                    clearInterval(interval);

                    message.textContent =
                        "Payment was not completed. Please contact support if money was deducted.";

                    message.className =
                        "payment-message error";

                    payButton.disabled = false;
                    payButton.textContent = "Try payment again";

                    return;
                }

                if (attempts >= maxAttempts) {

                    clearInterval(interval);

                    message.textContent =
                        "Payment is still pending. Check your phone or Paypack dashboard before trying again.";

                    message.className =
                        "payment-message warning";

                    payButton.disabled = true;
                    payButton.textContent = "Payment pending";
                }

            } catch (error) {

                console.error("Status check error:", error);

                if (attempts >= maxAttempts) {
                    clearInterval(interval);

                    message.textContent =
                        "Unable to confirm payment status. Please contact support before paying again.";

                    message.className =
                        "payment-message error";
                }

            }

        }, 3000);
    }

});
