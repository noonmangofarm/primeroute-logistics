
// ================= EMAILJS CONFIGURATION =================

const EMAILJS_PUBLIC_KEY = "at6U2DyKT2EAklFJv";
const EMAILJS_SERVICE_ID = "service_gr3wgpz";
const EMAILJS_TEMPLATE_ID = "template_drxdz46";

let emailJSReady = null;

function loadEmailJS() {
    if (window.emailjs) {
        return Promise.resolve(window.emailjs);
    }

    if (!emailJSReady) {
        emailJSReady = new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";

            script.onload = () => {
                window.emailjs.init({
                    publicKey: EMAILJS_PUBLIC_KEY
                });
                resolve(window.emailjs);
            };

            script.onerror = () => {
                emailJSReady = null;
                reject(new Error("Email service could not load."));
            };

            document.head.appendChild(script);
        });
    }

    return emailJSReady;
}

// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", function () {
        const isOpen = navbar.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

// ================= CLOSE MENU AFTER CLICK =================

const navLinks = document.querySelectorAll(".navbar a");

if (navLinks.length > 0 && navbar) {
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("active");

            if (menuBtn) {
                menuBtn.setAttribute("aria-expanded", "false");
            }
        });
    });
}

// ================= FOOTER YEAR =================

const yearEl = document.getElementById("year");

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const getValue = (id) => {
            const el = document.getElementById(id);
            return el ? el.value.trim() : "";
        };

        const formData = {
            name: getValue("name"),
            email: getValue("email"),
            phone: getValue("phone"),
            cargoType: getValue("cargoType"),
            productDescription: getValue("productDescription"),
            packages: getValue("packages") || "Not Provided",
            weight: getValue("weight"),
            dimensions: getValue("dimensions") || "Not Provided",
            pickup: getValue("pickup"),
            destination: getValue("destination"),
            shippingMethod: getValue("shippingMethod"),
            cargoDate: getValue("cargoDate") || "Not Provided",
            targetDeliveryDate: getValue("targetDeliveryDate") || "Not Provided",
            message: getValue("message") || "No additional message"
        };

        const whatsappNumber = "971507728742";

        const inquiryMessage =
`*NEW CARGO INQUIRY - PRIME ROUTE LOGISTICS*

*CUSTOMER INFORMATION*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

*CARGO INFORMATION*
Cargo Type: ${formData.cargoType}
Description: ${formData.productDescription}
Number of Packages: ${formData.packages}
Total Weight: ${formData.weight ? formData.weight + " KG" : "Not Provided"}
Dimensions: ${formData.dimensions}

*SHIPPING DETAILS*
Pickup Location: ${formData.pickup}
Destination: ${formData.destination}
Shipping Method: ${formData.shippingMethod}
Cargo Ready Date: ${formData.cargoDate}
Target Delivery Date: ${formData.targetDeliveryDate}

*ADDITIONAL MESSAGE*
${formData.message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(inquiryMessage)}`;

        // Remove previously displayed options
        const oldOptions = document.getElementById("enquiryOptions");

        if (oldOptions) {
            oldOptions.remove();
        }

        // Create enquiry options
        const options = document.createElement("div");
        options.id = "enquiryOptions";
        options.style.cssText =
            "margin-top:20px;padding:20px;border:1px solid #ddd;border-radius:10px;text-align:center;";

        const heading = document.createElement("h3");
        heading.textContent = "Choose How to Send Your Enquiry";
        heading.style.marginBottom = "15px";

        const whatsappButton = document.createElement("button");
        whatsappButton.type = "button";
        whatsappButton.textContent = "Send via WhatsApp";
        whatsappButton.style.cssText =
            "padding:12px 20px;margin:5px;border:0;border-radius:6px;background:#25D366;color:white;cursor:pointer;font-weight:bold;";

        const emailButton = document.createElement("button");
        emailButton.type = "button";
        emailButton.textContent = "Send via Email";
        emailButton.style.cssText =
            "padding:12px 20px;margin:5px;border:0;border-radius:6px;background:#10243a;color:white;cursor:pointer;font-weight:bold;";

        const status = document.createElement("p");
        status.id = "enquiryStatus";
        status.style.marginTop = "12px";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");

        // WhatsApp option
        whatsappButton.addEventListener("click", function () {
            const whatsappWindow = window.open(whatsappURL, "_blank");

            if (whatsappWindow) {
                whatsappWindow.opener = null;
                status.textContent =
                    "WhatsApp opened with your enquiry. Please press Send in WhatsApp to submit it.";
            } else {
                status.textContent =
                    "Your browser blocked the WhatsApp window. Please allow pop-ups and try again.";
            }
        });

        // Email option
        emailButton.addEventListener("click", async function () {

            emailButton.disabled = true;
            emailButton.textContent = "Sending Email...";
            status.textContent = "Please wait. Sending your enquiry...";

            try {
                await loadEmailJS();

                const templateParams = {
                    ...formData,
                    title: "New Freight Quotation Request",
                    time: new Date().toLocaleString()
                };

                await window.emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    templateParams
                );

                status.textContent =
                    "Your enquiry has been emailed successfully to Prime Route Logistics. Thank you!";

                contactForm.reset();
                options.remove();

            } catch (error) {
                console.error("EmailJS Error:", error);

                status.textContent =
                    "Email could not be sent. Your information is still available. Please try again or use WhatsApp.";

                emailButton.disabled = false;
                emailButton.textContent = "Try Email Again";
            }
        });

        options.appendChild(heading);
        options.appendChild(whatsappButton);
        options.appendChild(emailButton);
        options.appendChild(status);

        contactForm.insertAdjacentElement("afterend", options);

        options.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}

// ================= COUNTRY SELECTION =================

const countryCards = document.querySelectorAll(
    ".country-card[data-country]"
);

const destinationField = document.getElementById("destination");

countryCards.forEach(function (card) {
    card.addEventListener("click", function () {
        if (destinationField) {
            destinationField.value = this.dataset.country;
        }
    });
});

// ================= AUTOMATIC SHIPPING METHOD SELECTION =================

const serviceTriggers = document.querySelectorAll("[data-shipping]");

serviceTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {

        const serviceField = document.getElementById("shippingMethod");
        const selectedService = this.dataset.shipping;

        if (!serviceField) return;

        const matchingOption = Array.from(serviceField.options)
            .find(option => option.value === selectedService);

        if (matchingOption) {
            serviceField.value = selectedService;
        }
    });
});

// ================= SERVICE PAGE QUOTATION SELECTION =================

(function () {

    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service");
    const serviceField = document.getElementById("shippingMethod");

    if (!requestedService || !serviceField) return;

    const matchingOption = Array.from(serviceField.options).find(
        option => option.value === requestedService
    );

    if (matchingOption) {
        serviceField.value = requestedService;
    }

})();
