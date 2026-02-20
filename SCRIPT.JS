const btn = document.getElementById("convertBtn");

btn.addEventListener("click", convertTemperature);

function convertTemperature() {
    const temp = parseFloat(document.getElementById("temperature").value);
    const unit = document.getElementById("unit").value;
    const output = document.getElementById("output");
    const resultBox = document.getElementById("resultBox");
    const container = document.querySelector(".container");

    resultBox.classList.remove("show");
    container.classList.remove("hot", "cold", "mild");

    if (isNaN(temp)) {
        output.innerHTML = "⚠ Please enter a valid number!";
        resultBox.classList.add("show");
        return;
    }

    let result = "";

    if (unit === "celsius") {
        const f = (temp * 9/5) + 32;
        const k = temp + 273.15;
        result = `Fahrenheit: ${f.toFixed(2)} °F <br> Kelvin: ${k.toFixed(2)} K`;
        applyEffect(temp);
    }

    else if (unit === "fahrenheit") {
        const c = (temp - 32) * 5/9;
        const k = c + 273.15;
        result = `Celsius: ${c.toFixed(2)} °C <br> Kelvin: ${k.toFixed(2)} K`;
        applyEffect(c);
    }

    else if (unit === "kelvin") {
        const c = temp - 273.15;
        const f = (c * 9/5) + 32;
        result = `Celsius: ${c.toFixed(2)} °C <br> Fahrenheit: ${f.toFixed(2)} °F`;
        applyEffect(c);
    }

    output.innerHTML = result;

    setTimeout(() => {
        resultBox.classList.add("show");
    }, 100);
}

function applyEffect(celsiusTemp) {
    const container = document.querySelector(".container");

    if (celsiusTemp >= 35) {
        container.classList.add("hot");
    }
    else if (celsiusTemp <= 10) {
        container.classList.add("cold");
    }
    else {
        container.classList.add("mild");
    }
}
