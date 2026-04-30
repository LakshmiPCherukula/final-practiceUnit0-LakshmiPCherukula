//         E-Commerce Shopping Cart Application


/* 
   Using Values, Data Types, and Operations.
   Initialized 'items' and 'prices' with an empty array.
   Set isPremiumMember to true. 'isPremiumMember' represents premium membership of the customer.
   Set shoppingActive to true. 'shoppingActive' is used to add items in the cart.
*/
let isPremiumMember = true; 
let items = [];
let prices = [];
let shoppingActive = true;

// Working With Loops (While Loop).
// This while loop adds items individually until we hit our target of 3. Here, I have set to target of 3 to stop the while loop after adding 3 items. 
// Once the items length reaches 3, shoppingActive variable will set to false and comes out of while loop. 
while (shoppingActive) {
    
    //Using Control Structures and Logic to add different items based on the current length of the array.
    if (items.length === 0) {
        items.push("Wireless Mouse");
        prices.push(25.50);
    } else if (items.length === 1) {
        items.push("Mechanical Keyboard");
        prices.push(75.00);
    } else if (items.length === 2) {
        items.push("USB-C Cable");
        prices.push(12.99);
    }
    // Using Arrays
    // Check if we have reached 3 items to stop the loop.
    if (items.length === 3) {
        shoppingActive = false;
    }
}

// Using Operations
let itemsSubtotal = 0;

//  Working With Loops (for loop).
//  Using Arrays (.length) to get the array length.
//  Using for loop to iterate the prices array to calculate the itemsSubtotal.
for (let i = 0; i < prices.length; i++) {
    itemsSubtotal += prices[i];
}

// Control Structures and Logic
// Checking for Premium status OR a high subtotal using the || operator.
let shippingCost;
if (isPremiumMember || itemsSubtotal > 50) {
    shippingCost = 0;
    console.log("Shipping is free because you are premium member or your total is greater than $50.00");
} else {
    shippingCost = 10.00;
}

// Operations
let finalTotal = itemsSubtotal + shippingCost;

/* Stringing Characters Together
   Using .join() for the list and .toFixed(2) for the currency formatting.
*/
console.log("  RECEIPT  ");
console.log("Items: " + items.join(", "));
console.log("Subtotal: $" + itemsSubtotal.toFixed(2));
console.log("Shipping: $" + shippingCost.toFixed(2));
console.log("Total: $" + finalTotal.toFixed(2));

//Stringing Characters Together
// Using .includes() to check if keyboard is present in the items list
if (items.join(" ").toLowerCase().includes("keyboard")) {
    console.log("Note: Setup instructions for 'Keyboard' included in box.");
}