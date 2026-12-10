/* Ordering Page JavaScript - Mohit */
/* Ordering Page JavaScript */

// Get HTML elements
const flowers = document.querySelectorAll('input[name="flower"]');
const allFlowers = document.getElementById("all-flowers");
const orderMethod = document.getElementById("order-method");
const orderDate = document.getElementById("order-date");
const giftMessage = document.getElementById("gift-message");
const orderForm = document.getElementById("order-form");

const selectedName = document.getElementById("selected-name");
const flowerPrice = document.getElementById("flower-price");
const deliveryPrice = document.getElementById("delivery-price");
const totalPrice = document.getElementById("total-price");
const confirmation = document.getElementById("confirmation");

// Find the selected flower
function getSelection() {

    // Check the dropdown first
    if (allFlowers.value !== "") {
        return allFlowers.value;
    }

    // Check the recommended flowers
    const selectedFlower = document.querySelector(
        'input[name="flower"]:checked'
    );

    if (selectedFlower) {
        return selectedFlower.value;
    }

    // No flower selected
    return "";
}

// Calculate the estimated total
function updateTotal() {

    const selection = getSelection();

    // Show empty summary if nothing is selected
    if (selection === "") {

        selectedName.textContent = "No arrangement selected";
        flowerPrice.textContent = "—";
        deliveryPrice.textContent = "—";
        totalPrice.textContent = "—";

        confirmation.hidden = true;
        return;
    }

    // Separate flower name and price
    const parts = selection.split("|");

    const name = parts[0];
    const price = Number(parts[1]);

    let delivery = 0;

    // Add delivery fee if selected
    if (orderMethod.value === "delivery") {
        delivery = 19.99;
    }

    const total = price + delivery;

    // Update order summary
    selectedName.textContent = name;
    flowerPrice.textContent = "$" + price.toFixed(2);
    deliveryPrice.textContent = "$" + delivery.toFixed(2);
    totalPrice.textContent = "$" + total.toFixed(2);

    confirmation.hidden = true;
}

// Select a recommended flower
flowers.forEach(function(flower) {

    flower.addEventListener("change", function() {

        // Clear dropdown selection
        allFlowers.value = "";

        updateTotal();
    });

});

// Select a flower from the full collection
allFlowers.addEventListener("change", function() {

    // Clear recommended flower selections
    flowers.forEach(function(flower) {
        flower.checked = false;
    });

    updateTotal();
});

// Update total when pickup or delivery changes
orderMethod.addEventListener("change", updateTotal);

// Hide previous review when details change
orderDate.addEventListener("change", function() {
    confirmation.hidden = true;
});

giftMessage.addEventListener("input", function() {
    confirmation.hidden = true;
});

// Review the order
orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selection = getSelection();

    // Check if a flower was selected
    if (selection === "") {

        confirmation.textContent =
            "Please select a flower arrangement.";

        confirmation.hidden = false;
        return;
    }

    // Check if a date was selected
    if (orderDate.value === "") {

        confirmation.textContent =
            "Please select your preferred date.";

        confirmation.hidden = false;
        return;
    }

    const method = orderMethod.value;
    const date = orderDate.value;

    // Display order review
    confirmation.textContent =
        "Order Review: " +
        selectedName.textContent +
        " | " + method +
        " | Date: " + date +
        " | Total: " + totalPrice.textContent;

    confirmation.hidden = false;
});

// Display starting summary
updateTotal();



