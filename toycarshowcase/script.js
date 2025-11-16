// ToyCar constructor
function ToyCar(brand, model, color, scale, price, material, weight, wheels, engineType, isElectric, hasLights, maxSpeed, features) {
    this.brand = brand;
    this.model = model;
    this.color = color;
    this.scale = scale;
    this.price = price;
    this.material = material;
    this.weight = weight;
    this.wheels = wheels;
    this.engineType = engineType;
    this.isElectric = isElectric;
    this.hasLights = hasLights;
    this.maxSpeed = maxSpeed;
    this.features = features;
}

// Create toy car instances
const car1 = new ToyCar(
    "Hot Wheels",
    "Red Racer",
    "Red",
    "1:64",
    9.99,
    "Die-cast Metal",
    0.2,
    4,
    "None",
    false,
    true,
    15,
    ["Pull-back motor", "Detailed interior"]
);

const car2 = new ToyCar(
    "Matchbox",
    "Blue Thunder",
    "Blue",
    "1:64",
    12.99,
    "Plastic & Metal",
    0.25,
    4,
    "None",
    false,
    false,
    12,
    ["Opening doors", "Authentic decals"]
);

const cars = [car1, car2];

// Display cars on the page
function displayCars() {
    const container = document.getElementById("car-container");
    container.innerHTML = "";

    cars.forEach((car, index) => {
        const card = document.createElement("div");
        card.className = "car-card";

        card.innerHTML = `
            <h2>${car.brand} - ${car.model}</h2>
            <ul>
                <li>Color: ${car.color}</li>
                <li>Scale: ${car.scale}</li>
                <li>Price: $${car.price}</li>
                <li>Material: ${car.material}</li>
                <li>Weight: ${car.weight} kg</li>
                <li>Wheels: ${car.wheels}</li>
                <li>Engine: ${car.engineType}</li>
                <li>Electric: ${car.isElectric}</li>
                <li>Lights: ${car.hasLights}</li>
                <li>Max Speed: ${car.maxSpeed} km/h</li>
                <li>Features: ${car.features.join(", ")}</li>
            </ul>
            <button onclick="changeColor(${index})">Change Color</button>
        `;

        container.appendChild(card);
    });
}

// Interaction: change car color
function changeColor(index) {
    const newColor = prompt("Enter a new color for this car:");
    if (newColor) {
        cars[index].color = newColor;
        displayCars();
    }
}

// Initial display
displayCars();
