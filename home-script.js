const featuredCars = [
    {
        id: "mercedes-b-class-2014-diesel",
        name: "Mercedes Benz B Class",
        price: 0,
        engine: 2.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        image: "car-images/mercedes-b-class/3K9A4061 copy 2.jpg"
    },
    {
        id: "mercedes-b-class-2014-gasoline",
        name: "Mercedes Benz B Class",
        price: 0,
        engine: 2.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        image: "car-images/mercedes-b-class/3K9A4074 copy.jpg"
    },
    {
        id: "vw-golf-6-2014-gasoline",
        name: "VW Golf 6",
        price: 0,
        engine: 1.6,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        image: "car-images/vw-golf-6/3K9A5205 copy 3.jpg"
    },
    {
        id: "vw-golf-6-2014-diesel",
        name: "VW Golf 6",
        price: 0,
        engine: 1.9,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2014,
        image: "car-images/vw-golf-6/3K9A5206 copy 2.jpg"
    },
    {
        id: "ford-fiesta-2014-diesel",
        name: "Ford Fiesta",
        price: 0,
        engine: 1.4,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2014,
        image: "car-images/ford-fiesta/3K9A7149 copy.jpg"
    },
    {
        id: "vw-golf-7-2019-diesel",
        name: "VW Golf 7",
        price: 0,
        engine: 1.6,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2019,
        image: "car-images/vw-golf-7/3K9A5808 copy.jpg"
    },
    {
        id: "mercedes-b-class-2020-diesel",
        name: "Mercedes Benz B Class 2",
        price: 0,
        engine: 2.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2020,
        image: "car-images/mercedes-b-class2/3K9A3756 copy 2.jpg"
    },
    {
        id: "vw-golf-2021-gasoline-auto",
        name: "VW Golf 2.6",
        price: 0,
        engine: 1.6,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2021,
        image: "car-images/vw-golf2-6/3K9A5205 copy 3.jpg"
    }
];

let currentSlide = 0;
const carsPerPage = 4;

function formatPrice(price) {
    return price > 0 ? `${price} EUR` : "Price on request";
}

function renderFeaturedCars() {
    const featuredCarsContainer = document.getElementById("featuredCars");
    featuredCarsContainer.innerHTML = "";

    const startIndex = currentSlide * carsPerPage;
    const endIndex = Math.min(startIndex + carsPerPage, featuredCars.length);
    const carsToShow = featuredCars.slice(startIndex, endIndex);

    carsToShow.forEach((car) => {
        const carCard = document.createElement("div");
        carCard.className = "car-card";
        carCard.dataset.carId = car.id;
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.name}">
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
        featuredCarsContainer.appendChild(carCard);
    });
}

function nextSlide() {
    const maxSlides = Math.ceil(featuredCars.length / carsPerPage);
    if (currentSlide < maxSlides - 1) {
        currentSlide++;
    } else {
        currentSlide = 0;
    }
    renderFeaturedCars();
}

function prevSlide() {
    const maxSlides = Math.ceil(featuredCars.length / carsPerPage);
    if (currentSlide > 0) {
        currentSlide--;
    } else {
        currentSlide = Math.max(0, maxSlides - 1);
    }
    renderFeaturedCars();
}

function searchAvailableCars() {
    const pickupDate = document.getElementById("pickupDateTime").value;
    const returnDate = document.getElementById("returnDateTime").value;

    if (!pickupDate || !returnDate) {
        alert("Please select both pickup and return dates.");
        return;
    }

    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);

    if (returnD <= pickup) {
        alert("Return date must be after pickup date.");
        return;
    }

    window.location.href = `index.html?pickup=${pickupDate}&return=${returnDate}`;
}

function openCarDetails(carId) {
    window.location.href = `car-details.html?id=${encodeURIComponent(carId)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    renderFeaturedCars();

    document.getElementById("nextBtn").addEventListener("click", nextSlide);
    document.getElementById("prevBtn").addEventListener("click", prevSlide);
    document.querySelector(".btn-search").addEventListener("click", searchAvailableCars);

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

    setInterval(() => {
        const maxSlides = Math.ceil(featuredCars.length / carsPerPage);
        if (maxSlides > 1) {
            nextSlide();
        }
    }, 5000);
});
