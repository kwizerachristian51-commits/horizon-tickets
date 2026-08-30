/* =========================================================
   HORIZON TICKETS
   Main JavaScript
   Prepared by Christian Kwizera
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       RWANDA DISTRICTS + BUS STOPS
    ===================================================== */

    const rwandaDistricts = {
        "Bugesera": [
            "Nyamata Bus Stop",
            "Nyamata Bus Park",
            "Mayange Bus Stop",
            "Juru Bus Stop"
        ],

        "Burera": [
            "Butaro Bus Stop",
            "Cyanika Bus Stop",
            "Ruhunde Bus Stop",
            "Rusarabuye Bus Stop"
        ],

        "Gakenke": [
            "Musanze Road Bus Stop",
            "Gakenke Bus Stop",
            "Rushashi Bus Stop",
            "Muzo Bus Stop"
        ],

        "Gasabo": [
            "Remera Bus Stop",
            "Kimironko Bus Stop",
            "Kacyiru Bus Stop",
            "Giporoso Bus Stop"
        ],

        "Gatsibo": [
            "Kabarore Bus Stop",
            "Kiramuruzi Bus Stop",
            "Kiziguro Bus Stop",
            "Gatsibo Bus Stop"
        ],

        "Gicumbi": [
            "Byumba Bus Park",
            "Byumba Bus Stop",
            "Rutare Bus Stop",
            "Kageyo Bus Stop"
        ],

        "Gisagara": [
            "Gikonko Bus Stop",
            "Kibirizi Bus Stop",
            "Save Bus Stop",
            "Mamba Bus Stop"
        ],

        "Huye": [
            "Huye Bus Park",
            "Ngoma Bus Stop",
            "Tumba Bus Stop",
            "Karubanda Bus Stop"
        ],

        "Kamonyi": [
            "Ruyenzi Bus Stop",
            "Gacurabwenge Bus Stop",
            "Mugina Bus Stop",
            "Nyamiyaga Bus Stop"
        ],

        "Karongi": [
            "Kibuye Bus Park",
            "Kibuye Bus Stop",
            "Rubengera Bus Stop",
            "Bwishyura Bus Stop"
        ],

        "Kayonza": [
            "Kayonza Bus Stop",
            "Kabarondo Bus Stop",
            "Mukamira Bus Stop",
            "Rwinkwavu Bus Stop"
        ],

        "Kicukiro": [
            "Kicukiro Centre Bus Stop",
            "Sonatubes Bus Stop",
            "Gikondo Bus Stop",
            "Niboye Bus Stop"
        ],

        "Kirehe": [
            "Kirehe Bus Stop",
            "Kigina Bus Stop",
            "Kiyanzi Bus Stop",
            "Nyakarambi Bus Stop"
        ],

        "Muhanga": [
            "Muhanga Bus Park",
            "Gitarama Bus Stop",
            "Shyogwe Bus Stop",
            "Kabgayi Bus Stop"
        ],

        "Musanze": [
            "Musanze Bus Park",
            "Muhoza Bus Stop",
            "Cyanika Bus Stop",
            "Kinigi Bus Stop"
        ],

        "Ngoma": [
            "Kibungo Bus Park",
            "Kibungo Bus Stop",
            "Remera Ngoma Bus Stop",
            "Sake Bus Stop"
        ],

        "Ngororero": [
            "Ngororero Bus Stop",
            "Muhanda Bus Stop",
            "Bwira Bus Stop",
            "Ndiza Bus Stop"
        ],

        "Nyabihu": [
            "Mukamira Bus Stop",
            "Jenda Bus Stop",
            "Rambura Bus Stop",
            "Bigogwe Bus Stop"
        ],

        "Nyagatare": [
            "Nyagatare Bus Park",
            "Nyagatare Bus Stop",
            "Karangazi Bus Stop",
            "Mimuri Bus Stop"
        ],

        "Nyamagabe": [
            "Nyamagabe Bus Stop",
            "Gasaka Bus Stop",
            "Kaduha Bus Stop",
            "Uwinkingi Bus Stop"
        ],

        "Nyamasheke": [
            "Rusizi Road Bus Stop",
            "Kagano Bus Stop",
            "Kanjongo Bus Stop",
            "Shangi Bus Stop"
        ],

        "Nyanza": [
            "Nyanza Bus Park",
            "Nyanza Bus Stop",
            "Busasamana Bus Stop",
            "Nyagisozi Bus Stop"
        ],

        "Nyarugenge": [
            "Nyabugogo Bus Terminal",
            "Kigali City Bus Stop",
            "Muhima Bus Stop",
            "Nyamirambo Bus Stop"
        ],

        "Nyaruguru": [
            "Kibeho Bus Stop",
            "Munini Bus Stop",
            "Mata Bus Stop",
            "Ruheru Bus Stop"
        ],

        "Rubavu": [
            "Gisenyi Bus Park",
            "Gisenyi Bus Stop",
            "Gisenyi Taxi Park",
            "Nyundo Bus Stop"
        ],

        "Ruhango": [
            "Ruhango Bus Stop",
            "Kinazi Bus Stop",
            "Byimana Bus Stop",
            "Mbuye Bus Stop"
        ],

        "Rulindo": [
            "Base Bus Stop",
            "Kinihira Bus Stop",
            "Shyorongi Bus Stop",
            "Rusiga Bus Stop"
        ],

        "Rusizi": [
            "Rusizi Bus Park",
            "Kamembe Bus Stop",
            "Kamembe Taxi Park",
            "Bugarama Bus Stop"
        ],

        "Rutsiro": [
            "Kivumu Bus Stop",
            "Mushubati Bus Stop",
            "Gihango Bus Stop",
            "Boneza Bus Stop"
        ],

        "Rwamagana": [
            "Rwamagana Bus Park",
            "Rwamagana Bus Stop",
            "Muhazi Bus Stop",
            "Kigabiro Bus Stop"
        ]
    };


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const fromDistrict = document.getElementById("fromDistrict");
    const toDistrict = document.getElementById("toDistrict");

    const fromStop = document.getElementById("fromStop");
    const toStop = document.getElementById("toStop");

    const travelDate = document.getElementById("travelDate");
    const passengers = document.getElementById("passengers");

    const bookingForm = document.getElementById("bookingForm");
    const message = document.getElementById("message");

    const swapBtn = document.getElementById("swapBtn");

    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    const loginBtn = document.getElementById("loginBtn");
    const loginModal = document.getElementById("loginModal");
    const closeModal = document.getElementById("closeModal");
    const modalBackground = document.querySelector(".modal-background");

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    const ctaBookBtn = document.getElementById("ctaBookBtn");

    const year = document.getElementById("year");


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =====================================================
       POPULATE DISTRICTS
    ===================================================== */

    const districtNames = Object.keys(rwandaDistricts).sort();

    function populateDistricts(selectElement) {

        if (!selectElement) return;

        districtNames.forEach(district => {

            const option = document.createElement("option");

            option.value = district;
            option.textContent = district;

            selectElement.appendChild(option);
        });
    }

    populateDistricts(fromDistrict);
    populateDistricts(toDistrict);


    /* =====================================================
       POPULATE BUS STOPS
    ===================================================== */

    function populateStops(districtSelect, stopSelect) {

        if (!districtSelect || !stopSelect) return;

        const district = districtSelect.value;

        stopSelect.innerHTML = "";

        const defaultOption = document.createElement("option");

        defaultOption.value = "";
        defaultOption.textContent = district
            ? "Select bus stop"
            : "Select district first";

        stopSelect.appendChild(defaultOption);

        if (!district || !rwandaDistricts[district]) {

            stopSelect.disabled = true;

            return;
        }

        rwandaDistricts[district].forEach(stop => {

            const option = document.createElement("option");

            option.value = stop;
            option.textContent = stop;

            stopSelect.appendChild(option);
        });

        stopSelect.disabled = false;
    }


    /* =====================================================
       DISTRICT CHANGE EVENTS
    ===================================================== */

    if (fromDistrict) {

        fromDistrict.addEventListener("change", () => {

            populateStops(fromDistrict, fromStop);

            if (
                fromDistrict.value &&
                toDistrict.value === fromDistrict.value
            ) {
                toDistrict.value = "";
                populateStops(toDistrict, toStop);
            }
        });
    }


    if (toDistrict) {

        toDistrict.addEventListener("change", () => {

            populateStops(toDistrict, toStop);

            if (
                toDistrict.value &&
                fromDistrict.value === toDistrict.value
            ) {
                fromDistrict.value = "";
                populateStops(fromDistrict, fromStop);
            }
        });
    }


    /* =====================================================
       SWAP FROM / TO
    ===================================================== */

    if (swapBtn) {

        swapBtn.addEventListener("click", () => {

            const oldFromDistrict = fromDistrict.value;
            const oldFromStop = fromStop.value;

            const oldToDistrict = toDistrict.value;
            const oldToStop = toStop.value;

            fromDistrict.value = oldToDistrict;
            toDistrict.value = oldFromDistrict;

            populateStops(fromDistrict, fromStop);
            populateStops(toDistrict, toStop);

            fromStop.value = oldToStop;
            toStop.value = oldFromStop;

            showMessage(
                "Departure and destination have been swapped.",
                "info"
            );
        });
    }


    /* =====================================================
       DATE
    ===================================================== */

    function setMinimumDate() {

        if (!travelDate) return;

        const today = new Date();

        const yearValue = today.getFullYear();
        const monthValue = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const dayValue = String(
            today.getDate()
        ).padStart(2, "0");

        travelDate.min =
            `${yearValue}-${monthValue}-${dayValue}`;
    }

    setMinimumDate();


    /* =====================================================
       MESSAGE
    ===================================================== */

    function showMessage(text, type = "info") {

        if (!message) return;

        message.textContent = text;

        message.classList.add("show");

        if (type === "success") {

            message.style.background = "#eaf8ef";
            message.style.color = "#087f3f";
            message.style.borderColor = "#bce7ca";

        } else if (type === "error") {

            message.style.background = "#fff1f1";
            message.style.color = "#b42318";
            message.style.borderColor = "#f3c2bf";

        } else {

            message.style.background = "#eaf5ff";
            message.style.color = "#07558f";
            message.style.borderColor = "#cfe7fa";
        }
    }


    /* =====================================================
   BOOKING FORM
===================================================== */

if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

        event.preventDefault();

        const from =
            fromDistrict.value;

        const fromBusStop =
            fromStop.value;

        const to =
            toDistrict.value;

        const toBusStop =
            toStop.value;

        const date =
            travelDate.value;

        const numberOfPassengers =
            passengers ? Number(passengers.value) : 1;


        /* ---------------------------------------------
           VALIDATION
        --------------------------------------------- */

        if (!from || !to) {

            showMessage(
                "Please select both departure and destination districts.",
                "error"
            );

            return;
        }


        if (!fromBusStop || !toBusStop) {

            showMessage(
                "Please select both departure and arrival bus stops.",
                "error"
            );

            return;
        }


        if (from === to) {

            showMessage(
                "Departure and destination districts must be different.",
                "error"
            );

            return;
        }


        if (!date) {

            showMessage(
                "Please select your travel date.",
                "error"
            );

            return;
        }


        if (
            !Number.isInteger(numberOfPassengers) ||
            numberOfPassengers < 1
        ) {

            showMessage(
                "Please select a valid number of passengers.",
                "error"
            );

            return;
        }


        /* ---------------------------------------------
           DATE VALIDATION
        --------------------------------------------- */

        const selectedDate =
            new Date(date + "T00:00:00");

        const today =
            new Date();

        today.setHours(0, 0, 0, 0);


        if (selectedDate < today) {

            showMessage(
                "Please select today or a future travel date.",
                "error"
            );

            return;
        }


        /* ---------------------------------------------
           BOOKING AMOUNT
           
           For now: 5,000 RWF per passenger
        --------------------------------------------- */

        const pricePerPassenger = 5000;

        const totalAmount =
            pricePerPassenger * numberOfPassengers;


        /* ---------------------------------------------
           CREATE BOOKING REFERENCE
        --------------------------------------------- */

        const bookingReference =
            "HZ-" +
            Date.now();


        /* ---------------------------------------------
           SAVE BOOKING INFORMATION
        --------------------------------------------- */

        const bookingData = {

            bookingReference,

            from,
            fromStop: fromBusStop,

            to,
            toStop: toBusStop,

            date,

            passengers:
                numberOfPassengers,

            amount:
                totalAmount
        };


        localStorage.setItem(
            "horizonBooking",
            JSON.stringify(bookingData)
        );


        /* ---------------------------------------------
           REDIRECT TO PAYMENT PAGE
        --------------------------------------------- */

        const paymentUrl =
            "payment.html?" +
            new URLSearchParams({

                from:
                    from,

                fromStop:
                    fromBusStop,

                to:
                    to,

                toStop:
                    toBusStop,

                date:
                    date,

                passengers:
                    numberOfPassengers,

                amount:
                    totalAmount,

                bookingReference:
                    bookingReference

            }).toString();


        window.location.href =
            paymentUrl;

    });

}
    /* =====================================================
       POPULAR ROUTE BUTTONS
    ===================================================== */

    const routeButtons =
        document.querySelectorAll(".route-btn");

    routeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const from = button.dataset.from;
            const fromBusStop = button.dataset.fromStop;

            const to = button.dataset.to;
            const toBusStop = button.dataset.toStop;


            if (fromDistrict) {
                fromDistrict.value = from;
                populateStops(fromDistrict, fromStop);
            }

            if (fromStop) {
                fromStop.value = fromBusStop;
            }


            if (toDistrict) {
                toDistrict.value = to;
                populateStops(toDistrict, toStop);
            }

            if (toStop) {
                toStop.value = toBusStop;
            }app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "admin.html"));
});


            /* Scroll to booking form */

            const bookingSection =
                document.querySelector(".booking-section");

            if (bookingSection) {

                bookingSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }


            showMessage(
                `${from} → ${to} selected. Choose your travel date and search for buses.`,
                "info"
            );

        });

    });


    /* =====================================================
       CTA BOOK BUTTON
    ===================================================== */

    if (ctaBookBtn) {

        ctaBookBtn.addEventListener("click", () => {

            const bookingSection =
                document.querySelector(".booking-section");

            if (bookingSection) {

                bookingSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            setTimeout(() => {

                if (fromDistrict) {
                    fromDistrict.focus();
                }

            }, 700);

        });
    }


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    if (menuBtn && navMenu) {

        menuBtn.addEventListener("click", () => {

            navMenu.classList.toggle("show");

            const icon =
                menuBtn.querySelector("i");

            if (!icon) return;

            if (navMenu.classList.contains("show")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });


        /* Close menu after clicking a link */

        const navLinks =
            navMenu.querySelectorAll("a");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("show");

                const icon =
                    menuBtn.querySelector("i");

                if (icon) {

                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            });

        });
    }


    /* =====================================================
       LOGIN MODAL
    ===================================================== */

    function openLoginModal() {

        if (!loginModal) return;

        loginModal.classList.add("show");

        loginModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add("modal-open");

        setTimeout(() => {

            const phone =
                document.getElementById("loginPhone");

            if (phone) {
                phone.focus();
            }

        }, 150);
    }


    function closeLoginModal() {

        if (!loginModal) return;

        loginModal.classList.remove("show");

        loginModal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove("modal-open");
    }


    if (loginBtn) {

        loginBtn.addEventListener(
            "click",
            openLoginModal
        );
    }


    if (closeModal) {

        closeModal.addEventListener(
            "click",
            closeLoginModal
        );
    }


    if (modalBackground) {

        modalBackground.addEventListener(
            "click",
            closeLoginModal
        );
    }


    /* =====================================================
       ESCAPE KEY
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeLoginModal();

            if (navMenu) {
                navMenu.classList.remove("show");
            }

        }

    });


    /* =====================================================
       LOGIN FORM
    ===================================================== */

    if (loginForm) {

        loginForm.addEventListener("submit", event => {

            event.preventDefault();

            const phone =
                document.getElementById("loginPhone");

            const password =
                document.getElementById("loginPassword");


            if (!phone || !password) return;


            const phoneValue =
                phone.value.trim();

            const passwordValue =
                password.value.trim();


            if (!phoneValue || !passwordValue) {

                showLoginMessage(
                    "Please enter your phone number and password.",
                    "error"
                );

                return;
            }


            if (
                !phoneValue.startsWith("+250") &&
                !phoneValue.startsWith("07") &&
                !phoneValue.startsWith("78") &&
                !phoneValue.startsWith("79")
            ) {

                showLoginMessage(
                    "Please enter a valid Rwanda phone number.",
                    "error"
                );

                return;
            }


            /*
                Frontend demonstration only.

                Real authentication should be connected
                to a secure backend.
            */

            showLoginMessage(
                "Login form submitted successfully. Connect this form to your authentication system.",
                "success"
            );

        });
    }


    function showLoginMessage(text, type = "info") {

        if (!loginMessage) return;

        loginMessage.textContent = text;

        loginMessage.classList.add("show");

        if (type === "success") {

            loginMessage.style.background = "#eaf8ef";
            loginMessage.style.color = "#087f3f";

        } else if (type === "error") {

            loginMessage.style.background = "#fff1f1";
            loginMessage.style.color = "#b42318";

        } else {

            loginMessage.style.background = "#eaf5ff";
            loginMessage.style.color = "#07558f";
        }
    }


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    const sections =
        document.querySelectorAll("section[id]");

    const navigationLinks =
        document.querySelectorAll(".nav-link");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 160;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });


        navigationLinks.forEach(link => {

            link.classList.remove("active");

            const href =
                link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }

        });
    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();


    /* =====================================================
       INITIAL STATE
    ===================================================== */

    if (fromStop) {
        fromStop.disabled = true;
    }

    if (toStop) {
        toStop.disabled = true;
    }


    console.log(
        "Horizon Tickets loaded successfully."
    );

    console.log(
        `Rwanda districts loaded: ${districtNames.length}`
    );

});async function startHorizonPayment() {

    const amount = 2500;

    const email = prompt(
        "Enter your email address:"
    );

    if (!email) {
        return;
    }

    const fromDistrict =
        document.getElementById("fromDistrict").value;

    const toDistrict =
        document.getElementById("toDistrict").value;

    const fromStop =
        document.getElementById("fromStop").value;

    const toStop =
        document.getElementById("toStop").value;

    const travelDate =
        document.getElementById("travelDate").value;

    const passengers =
        document.getElementById("passengers").value;


    if (
        !fromDistrict ||
        !toDistrict ||
        !fromStop ||
        !toStop ||
        !travelDate
    ) {

        alert(
            "Please complete your journey details first."
        );

        return;
    }


    const route =
        `${fromDistrict} - ${fromStop} → ${toDistrict} - ${toStop}`;


    try {

        const response = await fetch(
            "http://localhost:3000/api/payment/create",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    amount: amount,

                    email: email,

                    route: route,

                    travelDate: travelDate,

                    passengers: Number(
                        passengers
                    )

                })

            }
        );


        const data =
            await response.json();


        if (!response.ok || !data.success) {

            throw new Error(
                data.message ||
                "Payment could not be started."
            );

        }


        // Open real Paypack checkout
        window.location.href =
            data.payment_link;


    } catch (error) {

        console.error(
            "Horizon payment error:",
            error
        );

        alert(
            "Unable to connect to the payment service."
        );

    }

}async function makePayment({
    phone,
    amount,
    email = "",
    bookingReference = ""
}) {

    try {

        const response = await fetch(
            "/api/payment/create",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    phone,
                    amount,
                    email,
                    bookingReference

                })
            }
        );


        const result =
            await response.json();


        if (!response.ok || !result.success) {

            throw new Error(
                result.message ||
                "Payment could not be started."
            );

        }


        console.log(
            "Payment created:",
            result.payment
        );


        showPaymentMessage(
            "Payment request sent. Please approve the Mobile Money request on your phone."
        );


        // Start checking the payment
        checkPaymentStatus(
            result.payment.reference
        );

    }

    catch (error) {

        console.error(error);

        showPaymentMessage(
            error.message,
            true
        );

    }

}


/* =====================================================
   CHECK PAYMENT
===================================================== */

async function checkPaymentStatus(reference) {

    let attempts = 0;

    const maxAttempts = 30;


    const interval =
        setInterval(async () => {

            attempts++;


            try {

                const response =
                    await fetch(
                        `/api/payment/status/${encodeURIComponent(reference)}`
                    );


                const result =
                    await response.json();


                if (!result.success) {

                    return;

                }


                const payment =
                    result.payment;


                console.log(
                    "Payment status:",
                    payment
                );


                const status =
                    String(
                        payment.status || ""
                    ).toLowerCase();


                if (
                    status === "successful" ||
                    status === "success" ||
                    status === "completed"
                ) {

                    clearInterval(interval);

                    showPaymentMessage(
                        "Payment successful! Your Horizon Tickets booking is confirmed."
                    );


                    // Continue to your booking confirmation
                    paymentSuccessful(
                        payment
                    );

                    return;

                }


                if (
                    status === "failed" ||
                    status === "cancelled" ||
                    status === "canceled"
                ) {

                    clearInterval(interval);

                    showPaymentMessage(
                        "Payment was not completed. Please try again.",
                        true
                    );

                    return;

                }


                if (attempts >= maxAttempts) {

                    clearInterval(interval);

                    showPaymentMessage(
                        "Payment is still pending. Please check your phone and try again later.",
                        true
                    );

                }

            }

            catch (error) {

                console.error(
                    "Status check error:",
                    error
                );

            }

        }, 5000);

}


/* =====================================================
   PAYMENT MESSAGE
===================================================== */

function showPaymentMessage(
    message,
    error = false
) {

    const box =
        document.getElementById("message");


    if (!box) return;


    box.textContent =
        message;


    box.style.display =
        "block";


    box.style.background =
        error
            ? "#fff0f0"
            : "#eaf8f0";


    box.style.color =
        error
            ? "#b42318"
            : "#087443";


    box.classList.add("show");

}


/* =====================================================
   SUCCESS
===================================================== */

function paymentSuccessful(payment) {

    console.log(
        "CONFIRMED PAYMENT:",
        payment
    );


    // Here you can later:
    // 1. Create the final booking
    // 2. Generate ticket number
    // 3. Send SMS/email
    // 4. Display confirmation page

}