const cars = window.MAAR_CARS || [];

function formatDetailPrice(price) {
    return price > 0 ? `${price} EUR / day` : "Price on request";
}

function getSelectedCar() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    return cars.find((car) => car.id === id) || cars[0] || null;
}

function renderEmptyState(container) {
    container.innerHTML = `
        <div class="empty-state">
            <h1>Car not found</h1>
            <p>The selected vehicle could not be loaded.</p>
            <p><a href="index.html">Back to fleet</a></p>
        </div>
    `;
}

function renderDetailPage(container, car) {
    const gallery = car.images.length ? car.images : ["maar-rental-logo.jpeg"];
    const featureItems = car.features.map((feature) => `<li><i class="fas fa-check-circle"></i>${feature}</li>`).join("");

    container.innerHTML = `
        <div class="details-layout">
            <section class="section-stack">
                <div class="gallery-card">
                    <div class="hero-image">
                        <img id="mainCarImage" src="${gallery[0]}" alt="${car.name}">
                    </div>
                    <div class="thumb-grid">
                        ${gallery.map((image, index) => `
                            <button class="thumb-button ${index === 0 ? "active" : ""}" type="button" data-image="${image}" aria-label="Show image ${index + 1}">
                                <img src="${image}" alt="${car.name} view ${index + 1}">
                            </button>
                        `).join("")}
                    </div>
                </div>

                <div class="overview-card">
                    <span class="eyebrow"><i class="fas fa-car-side"></i>${car.category} Fleet</span>
                    <div class="car-header">
                        <h1>${car.name}</h1>
                        <p>${car.tagline}</p>
                    </div>

                    <div class="price-strip">
                        <div>
                            <span class="price-label">Rental price</span>
                            <span class="price-value">${formatDetailPrice(car.price)}</span>
                        </div>
                        <p class="price-note">Contact us for final availability, delivery point, and the best rate for your dates.</p>
                    </div>

                    <div class="spec-grid">
                        <div class="spec-item">
                            <i class="fas fa-gas-pump"></i>
                            <strong>Fuel</strong>
                            <span>${car.fuel}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-cog"></i>
                            <strong>Transmission</strong>
                            <span>${car.transmission}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-users"></i>
                            <strong>Seats</strong>
                            <span>${car.seats} seats</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-calendar-alt"></i>
                            <strong>Year</strong>
                            <span>${car.year}</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-tachometer-alt"></i>
                            <strong>Engine</strong>
                            <span>${car.engine}L</span>
                        </div>
                        <div class="spec-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <strong>Pickup</strong>
                            <span>${car.pickupLocation}</span>
                        </div>
                    </div>
                </div>

                <div class="overview-card">
                    <h2>Vehicle Information</h2>
                    <p>${car.description}</p>
                    <div class="info-grid">
                        <div class="info-item">
                            <i class="fas fa-shield-alt"></i>
                            <strong>Deposit</strong>
                            <span>${car.deposit} EUR refundable deposit</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <strong>Minimum rental</strong>
                            <span>${car.minDays} day minimum</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-id-card"></i>
                            <strong>Driver rules</strong>
                            <span>Valid license and ID or passport required</span>
                        </div>
                    </div>
                </div>

                <div class="features-card">
                    <h2>Car Features</h2>
                    <ul class="feature-list">${featureItems}</ul>
                </div>
            </section>

            <aside class="booking-card">
                <h2>Book ${car.name}</h2>
                <p class="booking-lead">Send your request directly with the selected car and rental dates. We will confirm availability and the final price.</p>
                <form class="booking-form" id="detailBookingForm">
                    <div>
                        <label for="fullName">Full name</label>
                        <input id="fullName" name="fullName" type="text" required>
                    </div>

                    <div class="form-row">
                        <div>
                            <label for="phone">Phone</label>
                            <input id="phone" name="phone" type="tel" required>
                        </div>
                        <div>
                            <label for="email">Email</label>
                            <input id="email" name="email" type="email" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div>
                            <label for="pickupDate">Pickup date</label>
                            <input id="pickupDate" name="pickupDate" type="date" required>
                        </div>
                        <div>
                            <label for="returnDate">Return date</label>
                            <input id="returnDate" name="returnDate" type="date" required>
                        </div>
                    </div>

                    <div class="form-row">
                        <div>
                            <label for="pickupTime">Pickup time</label>
                            <input id="pickupTime" name="pickupTime" type="time" required>
                        </div>
                        <div>
                            <label for="pickupLocation">Pickup location</label>
                            <select id="pickupLocation" name="pickupLocation" required>
                                <option value="Durres">Durres</option>
                                <option value="Tirana">Tirana</option>
                                <option value="Airport delivery">Airport delivery</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label for="notes">Notes</label>
                        <textarea id="notes" name="notes" placeholder="Flight number, child seat, hotel delivery, or anything else."></textarea>
                    </div>

                    <div class="booking-summary" id="bookingSummary">
                        <strong>Estimate:</strong> Select dates to calculate the rental period. Final price is confirmed by the agency.
                    </div>

                    <button class="cta-button" type="submit">Send booking request</button>
                    <button class="ghost-button" type="button" id="backToFleet">Back to fleet</button>
                    <div id="bookingFeedback"></div>
                </form>
            </aside>
        </div>
    `;
}

function setupGallery() {
    const mainImage = document.getElementById("mainCarImage");
    const thumbButtons = document.querySelectorAll(".thumb-button");

    thumbButtons.forEach((button) => {
        button.addEventListener("click", () => {
            mainImage.src = button.dataset.image;
            thumbButtons.forEach((item) => item.classList.remove("active"));
            button.classList.add("active");
        });
    });
}

function updateBookingSummary(car) {
    const pickupDate = document.getElementById("pickupDate").value;
    const returnDate = document.getElementById("returnDate").value;
    const summary = document.getElementById("bookingSummary");

    if (!pickupDate || !returnDate) {
        summary.innerHTML = "<strong>Estimate:</strong> Select dates to calculate the rental period. Final price is confirmed by the agency.";
        return;
    }

    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = end - start;
    const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    if (Number.isNaN(diffDays) || diffTime < 0) {
        summary.innerHTML = "<strong>Estimate:</strong> Return date must be after pickup date.";
        return;
    }

    const priceLine = car.price > 0
        ? `Estimated total: <strong>${diffDays * car.price} EUR</strong> for ${diffDays} day(s).`
        : `Rental duration: <strong>${diffDays} day(s)</strong>. Final price will be confirmed by Maar Rental.`;

    summary.innerHTML = `<strong>Estimate:</strong> ${priceLine} Minimum rental is ${car.minDays} day(s), deposit ${car.deposit} EUR.`;
}

function setupBookingForm(car) {
    const bookingForm = document.getElementById("detailBookingForm");
    const pickupDateInput = document.getElementById("pickupDate");
    const returnDateInput = document.getElementById("returnDate");
    const feedback = document.getElementById("bookingFeedback");
    const backButton = document.getElementById("backToFleet");

    pickupDateInput.addEventListener("change", () => updateBookingSummary(car));
    returnDateInput.addEventListener("change", () => updateBookingSummary(car));

    backButton.addEventListener("click", () => {
        window.location.href = "index.html";
    });

    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(bookingForm);
        const message = [
            `Booking request for: ${car.name}`,
            `Name: ${data.get("fullName")}`,
            `Phone: ${data.get("phone")}`,
            `Email: ${data.get("email")}`,
            `Pickup: ${data.get("pickupDate")} ${data.get("pickupTime")}`,
            `Return: ${data.get("returnDate")}`,
            `Location: ${data.get("pickupLocation")}`,
            `Notes: ${data.get("notes") || "None"}`
        ].join("\n");

        feedback.innerHTML = '<div class="success-message">Booking request prepared. WhatsApp will open so you can send it directly.</div>';
        window.open(`https://api.whatsapp.com/send?phone=355696940914&text=${encodeURIComponent(message)}`, "_blank", "noopener");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("carDetailsPage");
    const car = getSelectedCar();

    if (!container || !car) {
        if (container) {
            renderEmptyState(container);
        }
        return;
    }

    renderDetailPage(container, car);
    setupGallery();
    setupBookingForm(car);
});
