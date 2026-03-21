const cars = (window.MAAR_CARS || []).map((car) => ({
    ...car,
    image: car.images[0]
}));

let filteredCars = [...cars];

function formatPrice(price) {
    return price > 0 ? `${price} EUR` : "Price on request";
}

function initializeRangeSliders() {
    const yearMin = document.getElementById("yearMin");
    const yearMax = document.getElementById("yearMax");
    const yearMinVal = document.getElementById("yearMinVal");
    const yearMaxVal = document.getElementById("yearMaxVal");

    yearMin.addEventListener("input", (e) => {
        yearMinVal.textContent = e.target.value;
        if (parseInt(e.target.value, 10) > parseInt(yearMax.value, 10)) {
            yearMax.value = e.target.value;
            yearMaxVal.textContent = e.target.value;
        }
    });

    yearMax.addEventListener("input", (e) => {
        yearMaxVal.textContent = e.target.value;
        if (parseInt(e.target.value, 10) < parseInt(yearMin.value, 10)) {
            yearMin.value = e.target.value;
            yearMinVal.textContent = e.target.value;
        }
    });

    const engineMin = document.getElementById("engineMin");
    const engineMax = document.getElementById("engineMax");
    const engineMinVal = document.getElementById("engineMinVal");
    const engineMaxVal = document.getElementById("engineMaxVal");

    engineMin.addEventListener("input", (e) => {
        engineMinVal.textContent = parseFloat(e.target.value).toFixed(1);
        if (parseFloat(e.target.value) > parseFloat(engineMax.value)) {
            engineMax.value = e.target.value;
            engineMaxVal.textContent = parseFloat(e.target.value).toFixed(1);
        }
    });

    engineMax.addEventListener("input", (e) => {
        engineMaxVal.textContent = parseFloat(e.target.value).toFixed(1);
        if (parseFloat(e.target.value) < parseFloat(engineMin.value)) {
            engineMin.value = e.target.value;
            engineMinVal.textContent = parseFloat(e.target.value).toFixed(1);
        }
    });

    const seatsMin = document.getElementById("seatsMin");
    const seatsMax = document.getElementById("seatsMax");
    const seatsMinVal = document.getElementById("seatsMinVal");
    const seatsMaxVal = document.getElementById("seatsMaxVal");

    seatsMin.addEventListener("input", (e) => {
        seatsMinVal.textContent = e.target.value;
        if (parseInt(e.target.value, 10) > parseInt(seatsMax.value, 10)) {
            seatsMax.value = e.target.value;
            seatsMaxVal.textContent = e.target.value;
        }
    });

    seatsMax.addEventListener("input", (e) => {
        seatsMaxVal.textContent = e.target.value;
        if (parseInt(e.target.value, 10) < parseInt(seatsMin.value, 10)) {
            seatsMin.value = e.target.value;
            seatsMinVal.textContent = e.target.value;
        }
    });

    const priceMin = document.getElementById("priceMin");
    const priceMax = document.getElementById("priceMax");
    const priceMinVal = document.getElementById("priceMinVal");
    const priceMaxVal = document.getElementById("priceMaxVal");

    priceMin.addEventListener("input", (e) => {
        priceMinVal.textContent = `${e.target.value} EUR`;
        if (parseInt(e.target.value, 10) > parseInt(priceMax.value, 10)) {
            priceMax.value = e.target.value;
            priceMaxVal.textContent = `${e.target.value} EUR`;
        }
    });

    priceMax.addEventListener("input", (e) => {
        priceMaxVal.textContent = `${e.target.value} EUR`;
        if (parseInt(e.target.value, 10) < parseInt(priceMin.value, 10)) {
            priceMin.value = e.target.value;
            priceMinVal.textContent = `${e.target.value} EUR`;
        }
    });
}

function renderCars(carsToRender) {
    const carGrid = document.getElementById("carGrid");
    carGrid.innerHTML = "";

    carsToRender.forEach((car) => {
        const carCard = document.createElement("div");
        carCard.className = "car-card";
        carCard.dataset.carId = car.id;
        carCard.tabIndex = 0;
        carCard.setAttribute("role", "link");
        carCard.setAttribute("aria-label", `Open details for ${car.name}`);
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="car-details">
                <h3 class="car-name">${car.name}</h3>
                <div class="car-price">${formatPrice(car.price)}<span>${car.price > 0 ? "/day" : ""}</span></div>
                <div class="car-specs">
                    <div class="car-spec">
                        <i class="fas fa-tachometer-alt"></i>
                        <span>${car.engine}L</span>
                    </div>
                    <div class="car-spec">
                        <i class="fas fa-gas-pump"></i>
                        <span>${car.fuel}</span>
                    </div>
                    <div class="car-spec">
                        <i class="fas fa-cog"></i>
                        <span>${car.transmission}</span>
                    </div>
                    <div class="car-spec">
                        <i class="fas fa-users"></i>
                        <span>${car.seats} Seats</span>
                    </div>
                </div>
                <div class="car-year">${car.year}</div>
                <button class="btn-book" data-car-id="${car.id}">VIEW DETAILS</button>
            </div>
        `;
        carGrid.appendChild(carCard);
    });
}

function applyFilters() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const yearMin = parseInt(document.getElementById("yearMin").value, 10);
    const yearMax = parseInt(document.getElementById("yearMax").value, 10);
    const engineMin = parseFloat(document.getElementById("engineMin").value);
    const engineMax = parseFloat(document.getElementById("engineMax").value);
    const seatsMin = parseInt(document.getElementById("seatsMin").value, 10);
    const seatsMax = parseInt(document.getElementById("seatsMax").value, 10);
    const priceMin = parseInt(document.getElementById("priceMin").value, 10);
    const priceMax = parseInt(document.getElementById("priceMax").value, 10);

    const fuelCheckboxes = document.querySelectorAll('.filter-group:nth-child(6) input[type="checkbox"]:checked');
    const selectedFuels = Array.from(fuelCheckboxes).map((cb) => cb.value);

    const transmissionCheckboxes = document.querySelectorAll('.filter-group:nth-child(7) input[type="checkbox"]:checked');
    const selectedTransmissions = Array.from(transmissionCheckboxes).map((cb) => cb.value);

    const categoryCheckboxes = document.querySelectorAll('.filter-group:nth-child(8) input[type="checkbox"]:checked');
    const selectedCategories = Array.from(categoryCheckboxes).map((cb) => cb.value);

    const sortBy = document.getElementById("sortBy").value;

    filteredCars = cars.filter((car) => {
        const matchesSearch = car.name.toLowerCase().includes(searchTerm);
        const matchesYear = car.year >= yearMin && car.year <= yearMax;
        const matchesEngine = car.engine >= engineMin && car.engine <= engineMax;
        const matchesSeats = car.seats >= seatsMin && car.seats <= seatsMax;
        const matchesPrice = car.price === 0 || (car.price >= priceMin && car.price <= priceMax);
        const matchesFuel = selectedFuels.length === 0 || selectedFuels.includes(car.fuel);
        const matchesTransmission = selectedTransmissions.length === 0 || selectedTransmissions.includes(car.transmission);
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(car.category);

        return matchesSearch && matchesYear && matchesEngine && matchesSeats &&
            matchesPrice && matchesFuel && matchesTransmission && matchesCategory;
    });

    if (sortBy === "price") {
        filteredCars.sort((a, b) => a.price - b.price);
    } else if (sortBy === "year") {
        filteredCars.sort((a, b) => b.year - a.year);
    }

    renderCars(filteredCars);
}

function clearFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("yearMin").value = 2005;
    document.getElementById("yearMax").value = 2026;
    document.getElementById("yearMinVal").textContent = "2005";
    document.getElementById("yearMaxVal").textContent = "2026";
    document.getElementById("engineMin").value = 2;
    document.getElementById("engineMax").value = 6.3;
    document.getElementById("engineMinVal").textContent = "2";
    document.getElementById("engineMaxVal").textContent = "6.3";
    document.getElementById("seatsMin").value = 2;
    document.getElementById("seatsMax").value = 8;
    document.getElementById("seatsMinVal").textContent = "2";
    document.getElementById("seatsMaxVal").textContent = "8";
    document.getElementById("priceMin").value = 20;
    document.getElementById("priceMax").value = 450;
    document.getElementById("priceMinVal").textContent = "20 EUR";
    document.getElementById("priceMaxVal").textContent = "450 EUR";

    document.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = true;
    });

    document.getElementById("pickupDate").value = "";
    document.getElementById("returnDate").value = "";
    document.getElementById("sortBy").value = "price";

    filteredCars = [...cars];
    renderCars(filteredCars);
}

function openCarDetails(carId) {
    window.location.href = `car-details.html?id=${encodeURIComponent(carId)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    initializeRangeSliders();
    renderCars(cars);

    document.getElementById("applyFilters").addEventListener("click", applyFilters);
    document.getElementById("clearFilters").addEventListener("click", clearFilters);
    document.getElementById("searchInput").addEventListener("input", applyFilters);
    document.getElementById("sortBy").addEventListener("change", applyFilters);

    document.addEventListener("click", (e) => {
        const trigger = e.target.closest(".btn-book, .car-card");
        if (!trigger) {
            return;
        }

        const carId = trigger.dataset.carId || trigger.closest(".car-card")?.dataset.carId;
        if (carId) {
            openCarDetails(carId);
        }
    });

    document.addEventListener("keydown", (e) => {
        const carCard = e.target.closest(".car-card");
        if (carCard && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            openCarDetails(carCard.dataset.carId);
        }
    });
});
