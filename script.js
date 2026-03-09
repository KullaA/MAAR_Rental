// Car data
const cars = [
    {
        name: "Mercedes Benz B Class",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        category: "Standard",
        image: "car-images/mercedes-b-class/1.jpg"
    },
    {
        name: "Mercedes Benz B Class",
        price: 0.0,
        engine: 0.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        category: "Standard",
        image: "car-images/mercedes-b-class/2.jpg"
    },
    {
        name: "VW Golf 6",
        price: 0.0,
        engine: 0.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        category: "Standard",
        image: "car-images/vw-golf-6/1.jpg"
    },
    {
        name: "VW Golf 6",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2014,
        category: "Standard",
        image: "car-images/vw-golf-6/2.jpg"
    },
    {
        name: "Ford Fiesta",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2014,
        category: "Standard",
        image: "car-images/ford-fiesta/1.jpg"
    },
    {
        name: "VW Passat Jetta",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2014,
        category: "Standard",
        image: "car-images/vw-passat-jetta/1.jpg"
    },
    {
        name: "VW Passat Jetta",
        price: 0.0,
        engine: 0.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2022,
        category: "Standard",
        image: "car-images/vw-passat-jetta/2.jpg"
    },
    {
        name: "VW Passat Jetta",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2016,
        category: "Standard",
        image: "car-images/vw-passat-jetta/3.jpg"
    },
    {
        name: "VW Golf 7",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2019,
        category: "Standard",
        image: "car-images/vw-golf-7/1.jpg"
    },
    {
        name: "VW Golf 7",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Manual",
        seats: 5,
        year: 2018,
        category: "Standard",
        image: "car-images/vw-golf-7/2.jpg"
    },
    {
        name: "Mercedes Bens GLK",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2015,
        category: "Standard",
        image: "car-images/mercedes-glk/1.jpg"
    },
    {
        name: "New Beaatle Vito",
        price: 0.0,
        engine: 0.0,
        fuel: "Gasoline / Gas",
        transmission: "Automatic",
        seats: 5,
        year: 2016,
        category: "Standard",
        image: "car-images/vw-beetle-vito/1.jpg"
    },
    {
        name: "Mercedes Benz G Class",
        price: 0.0,
        engine: 0.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2015,
        category: "Luxury",
        image: "car-images/mercedes-g-class/1.jpg"
    },
    {
        name: "Mercedes Benz B Class 2",
        price: 0.0,
        engine: 0.0,
        fuel: "Diesel",
        transmission: "Automatic",
        seats: 5,
        year: 2020,
        category: "Standard",
        image: "car-images/mercedes-b-class2/3K9A3756 copy 2.jpg"
    },
    {
        name: "VW Golf 2.6",
        price: 0.0,
        engine: 0.0,
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5,
        year: 2021,
        category: "Standard",
        image: "car-images/vw-golf2-6/3K9A5205 copy 3.jpg"
    }
];

let filteredCars = [...cars];

// Initialize range sliders
function initializeRangeSliders() {
    // Year sliders
    const yearMin = document.getElementById('yearMin');
    const yearMax = document.getElementById('yearMax');
    const yearMinVal = document.getElementById('yearMinVal');
    const yearMaxVal = document.getElementById('yearMaxVal');

    yearMin.addEventListener('input', (e) => {
        yearMinVal.textContent = e.target.value;
        if (parseInt(e.target.value) > parseInt(yearMax.value)) {
            yearMax.value = e.target.value;
            yearMaxVal.textContent = e.target.value;
        }
    });

    yearMax.addEventListener('input', (e) => {
        yearMaxVal.textContent = e.target.value;
        if (parseInt(e.target.value) < parseInt(yearMin.value)) {
            yearMin.value = e.target.value;
            yearMinVal.textContent = e.target.value;
        }
    });

    // Engine sliders
    const engineMin = document.getElementById('engineMin');
    const engineMax = document.getElementById('engineMax');
    const engineMinVal = document.getElementById('engineMinVal');
    const engineMaxVal = document.getElementById('engineMaxVal');

    engineMin.addEventListener('input', (e) => {
        engineMinVal.textContent = parseFloat(e.target.value).toFixed(1);
        if (parseFloat(e.target.value) > parseFloat(engineMax.value)) {
            engineMax.value = e.target.value;
            engineMaxVal.textContent = parseFloat(e.target.value).toFixed(1);
        }
    });

    engineMax.addEventListener('input', (e) => {
        engineMaxVal.textContent = parseFloat(e.target.value).toFixed(1);
        if (parseFloat(e.target.value) < parseFloat(engineMin.value)) {
            engineMin.value = e.target.value;
            engineMinVal.textContent = parseFloat(e.target.value).toFixed(1);
        }
    });

    // Seats sliders
    const seatsMin = document.getElementById('seatsMin');
    const seatsMax = document.getElementById('seatsMax');
    const seatsMinVal = document.getElementById('seatsMinVal');
    const seatsMaxVal = document.getElementById('seatsMaxVal');

    seatsMin.addEventListener('input', (e) => {
        seatsMinVal.textContent = e.target.value;
        if (parseInt(e.target.value) > parseInt(seatsMax.value)) {
            seatsMax.value = e.target.value;
            seatsMaxVal.textContent = e.target.value;
        }
    });

    seatsMax.addEventListener('input', (e) => {
        seatsMaxVal.textContent = e.target.value;
        if (parseInt(e.target.value) < parseInt(seatsMin.value)) {
            seatsMin.value = e.target.value;
            seatsMinVal.textContent = e.target.value;
        }
    });

    // Price sliders
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const priceMinVal = document.getElementById('priceMinVal');
    const priceMaxVal = document.getElementById('priceMaxVal');

    priceMin.addEventListener('input', (e) => {
        priceMinVal.textContent = e.target.value + '€';
        if (parseInt(e.target.value) > parseInt(priceMax.value)) {
            priceMax.value = e.target.value;
            priceMaxVal.textContent = e.target.value + '€';
        }
    });

    priceMax.addEventListener('input', (e) => {
        priceMaxVal.textContent = e.target.value + '€';
        if (parseInt(e.target.value) < parseInt(priceMin.value)) {
            priceMin.value = e.target.value;
            priceMinVal.textContent = e.target.value + '€';
        }
    });
}

// Render cars
function renderCars(carsToRender) {
    const carGrid = document.getElementById('carGrid');
    carGrid.innerHTML = '';

    carsToRender.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <div class="car-image">
                <img src="${car.image}" alt="${car.name}" style="width: 100%; height: 100%; object-fit: cover;">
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
        carGrid.appendChild(carCard);
    });
}

// Apply filters
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const yearMin = parseInt(document.getElementById('yearMin').value);
    const yearMax = parseInt(document.getElementById('yearMax').value);
    const engineMin = parseFloat(document.getElementById('engineMin').value);
    const engineMax = parseFloat(document.getElementById('engineMax').value);
    const seatsMin = parseInt(document.getElementById('seatsMin').value);
    const seatsMax = parseInt(document.getElementById('seatsMax').value);
    const priceMin = parseInt(document.getElementById('priceMin').value);
    const priceMax = parseInt(document.getElementById('priceMax').value);

    // Get selected fuel types
    const fuelCheckboxes = document.querySelectorAll('.filter-group:nth-child(6) input[type="checkbox"]:checked');
    const selectedFuels = Array.from(fuelCheckboxes).map(cb => cb.value);

    // Get selected transmission types
    const transmissionCheckboxes = document.querySelectorAll('.filter-group:nth-child(7) input[type="checkbox"]:checked');
    const selectedTransmissions = Array.from(transmissionCheckboxes).map(cb => cb.value);

    // Get selected categories
    const categoryCheckboxes = document.querySelectorAll('.filter-group:nth-child(8) input[type="checkbox"]:checked');
    const selectedCategories = Array.from(categoryCheckboxes).map(cb => cb.value);

    // Get sort option
    const sortBy = document.getElementById('sortBy').value;

    // Filter cars
    filteredCars = cars.filter(car => {
        const matchesSearch = car.name.toLowerCase().includes(searchTerm);
        const matchesYear = car.year >= yearMin && car.year <= yearMax;
        const matchesEngine = car.engine >= engineMin && car.engine <= engineMax;
        const matchesSeats = car.seats >= seatsMin && car.seats <= seatsMax;
        const matchesPrice = car.price >= priceMin && car.price <= priceMax;
        const matchesFuel = selectedFuels.length === 0 || selectedFuels.includes(car.fuel);
        const matchesTransmission = selectedTransmissions.length === 0 || selectedTransmissions.includes(car.transmission);
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(car.category);

        return matchesSearch && matchesYear && matchesEngine && matchesSeats && 
               matchesPrice && matchesFuel && matchesTransmission && matchesCategory;
    });

    // Sort cars
    if (sortBy === 'price') {
        filteredCars.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'year') {
        filteredCars.sort((a, b) => b.year - a.year);
    }

    renderCars(filteredCars);
}

// Clear filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('yearMin').value = 2005;
    document.getElementById('yearMax').value = 2026;
    document.getElementById('yearMinVal').textContent = '2005';
    document.getElementById('yearMaxVal').textContent = '2026';
    document.getElementById('engineMin').value = 2;
    document.getElementById('engineMax').value = 6.3;
    document.getElementById('engineMinVal').textContent = '2';
    document.getElementById('engineMaxVal').textContent = '6.3';
    document.getElementById('seatsMin').value = 2;
    document.getElementById('seatsMax').value = 8;
    document.getElementById('seatsMinVal').textContent = '2';
    document.getElementById('seatsMaxVal').textContent = '8';
    document.getElementById('priceMin').value = 20;
    document.getElementById('priceMax').value = 450;
    document.getElementById('priceMinVal').textContent = '20€';
    document.getElementById('priceMaxVal').textContent = '450€';
    
    // Check all checkboxes
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
    
    document.getElementById('pickupDate').value = '';
    document.getElementById('returnDate').value = '';
    document.getElementById('sortBy').value = 'price';

    filteredCars = [...cars];
    renderCars(filteredCars);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeRangeSliders();
    renderCars(cars);

    // Event listeners
    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    document.getElementById('clearFilters').addEventListener('click', clearFilters);
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('sortBy').addEventListener('change', applyFilters);

    // Add click event to all book now buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-book')) {
            window.location.href = 'terms.html';
        }
    });
});
