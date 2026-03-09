// Featured cars data (showing a subset)
const featuredCars = [
    {
        name: "Range Rover Velar",
        price: 150,
        engine: 2.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2018
    },
    {
        name: "Mercedes Benz S Class",
        price: 299,
        engine: 3.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2021
    },
    {
        name: "Mercedes Benz G500",
        price: 399,
        engine: 5.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2020
    },
    {
        name: "Audi A7",
        price: 150,
        engine: 3.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2019
    },
    {
        name: "Porsche Cayenne",
        price: 200,
        engine: 3.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2019
    },
    {
        name: "BMW 330i",
        price: 90,
        engine: 2.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2020
    },
    {
        name: "Mercedes Benz A Class",
        price: 70,
        engine: 1.5,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2018
    },
    {
        name: "Audi Q5 Quattro",
        price: 80,
        engine: 2.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2019
    }
];

let currentSlide = 0;
const carsPerPage = 4;

// Render featured cars
function renderFeaturedCars() {
    const featuredCarsContainer = document.getElementById('featuredCars');
    featuredCarsContainer.innerHTML = '';

    const startIndex = currentSlide * carsPerPage;
    const endIndex = Math.min(startIndex + carsPerPage, featuredCars.length);
    const carsToShow = featuredCars.slice(startIndex, endIndex);

    carsToShow.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">
                <i class="fas fa-car" style="font-size: 48px;"></i>
            </div>
            <div class="car-details">
                <h3 class="car-name">${car.name}</h3>
                <div class="car-price">${car.price}€<span>/day</span></div>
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
                <button class="btn-book">BOOK NOW</button>
            </div>
        `;
        featuredCarsContainer.appendChild(carCard);
    });
}

// Slider navigation
function nextSlide() {
    const maxSlides = Math.ceil(featuredCars.length / carsPerPage);
    if (currentSlide < maxSlides - 1) {
        currentSlide++;
        renderFeaturedCars();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        renderFeaturedCars();
    }
}

// Search functionality
function searchAvailableCars() {
    const pickupDate = document.getElementById('pickupDateTime').value;
    const returnDate = document.getElementById('returnDateTime').value;

    if (!pickupDate || !returnDate) {
        alert('Please select both pickup and return dates.');
        return;
    }

    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);

    if (returnD <= pickup) {
        alert('Return date must be after pickup date.');
        return;
    }

    // Redirect to fleet page with query parameters
    window.location.href = `index.html?pickup=${pickupDate}&return=${returnDate}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedCars();

    // Event listeners
    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    document.getElementById('prevBtn').addEventListener('click', prevSlide);
    document.querySelector('.btn-search').addEventListener('click', searchAvailableCars);

    // Add click event to all book now buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-book')) {
            window.location.href = 'terms.html';
        }
    });

    // Auto-advance slider every 5 seconds
    setInterval(() => {
        const maxSlides = Math.ceil(featuredCars.length / carsPerPage);
        if (currentSlide < maxSlides - 1) {
            nextSlide();
        } else {
            currentSlide = 0;
            renderFeaturedCars();
        }
    }, 5000);
});
