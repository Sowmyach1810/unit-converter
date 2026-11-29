
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");

const units = {
    length: {
        Meter: 1,
        Kilometer: 1000,
        Feet: 0.3048,
        Mile: 1609.344
    },
    weight: {
        Kilogram: 1,
        Gram: 0.001,
        Pound: 0.453592,
        Ounce: 0.0283495
    }
};

function loadUnits() {
    const selectedCategory = category.value;
    const availableUnits = Object.keys(units[selectedCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    availableUnits.forEach(unit => {
        fromUnit.add(new Option(unit, unit));
        toUnit.add(new Option(unit, unit));
    });

    toUnit.selectedIndex = 1;
    convert();
}

function convert() {
    const value = parseFloat(amount.value);

    if (amount.value.trim() === "" || isNaN(value)) {
        result.textContent = "0";
        return;
    }

    const selectedUnits = units[category.value];

    const fromValue = selectedUnits[fromUnit.value];
    const toValue = selectedUnits[toUnit.value];

    const convertedValue = (value * fromValue) / toValue;

    result.textContent = Number(convertedValue.toFixed(4)).toString();
}

category.addEventListener("change", loadUnits);
amount.addEventListener("input", convert);
fromUnit.addEventListener("change", convert);
toUnit.addEventListener("change", convert);

loadUnits();
