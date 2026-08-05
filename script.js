// Shopping Cart System

let cart = [];

// Add Item
function addItem(name, price, quantity) {
    cart.push({
        name: name,
        price: price,
        quantity: quantity
    });

    return cart;
}

// Remove Item
function removeItem(name) {
    cart = cart.filter(item => item.name !== name);

    return cart;
}

// Increase Quantity
function increaseQuantity(name) {
    for (let item of cart) {
        if (item.name === name) {
            item.quantity++;
            return item;
        }
    }
}

// Decrease Quantity
function decreaseQuantity(name) {
    for (let item of cart) {
        if (item.name === name) {
            if (item.quantity > 1) {
                item.quantity--;
            }
            return item;
        }
    }
}

// Calculate Subtotal
function calculateSubtotal() {
    let subtotal = 0;

    for (let item of cart) {
        subtotal += item.price * item.quantity;
    }

    return subtotal;
}

// Calculate VAT (7.5%)
function calculateVAT() {
    return calculateSubtotal() * 0.075;
}

// Calculate Total
function calculateTotal() {
    return calculateSubtotal() + calculateVAT();
}

// Find Most Expensive Item
function findMostExpensiveItem() {
    if (cart.length === 0) {
        return null;
    }

    let expensive = cart[0];

    for (let item of cart) {
        if (item.price > expensive.price) {
            expensive = item;
        }
    }

    return expensive;
}

// Display Receipt
function displayReceipt() {

    console.log("===== SHOPPING RECEIPT =====");

    for (let item of cart) {
        let total = item.price * item.quantity;
        console.log(`${item.name} x${item.quantity} = ₦${total}`);
    }

    console.log("----------------------------");
    console.log("Subtotal : ₦" + calculateSubtotal().toFixed(2));
    console.log("VAT (7.5%): ₦" + calculateVAT().toFixed(2));
    console.log("Total : ₦" + calculateTotal().toFixed(2));

    let expensive = findMostExpensiveItem();

    if (expensive) {
        console.log("\nMost Expensive Item:");
        console.log(expensive.name + " - ₦" + expensive.price);
    }
}

// ==========================
// Testing
// ==========================

addItem("Milk", 3500, 2);
addItem("Bread", 1800, 1);
addItem("Eggs", 2500, 3);

// Increase quantity of Bread
increaseQuantity("Bread");

// Decrease quantity of Eggs
decreaseQuantity("Eggs");

// Remove an item (optional)
// removeItem("Milk");

displayReceipt();