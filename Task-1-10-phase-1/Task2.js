// let products = [
//   {
//     id: 1,
//     name: "T-shirt",
//     price: 1999,
//     quantity: 1,
//   },
//   {
//     id: 2,
//     name: "shirt",
//     price: 1499,
//     quantity: 2,
//   },
//   {
//     id: 3,
//     name: "Hoodie",
//     price: 2999,
//     quantity: 1,
//   },
//   {
//     id: 4,
//     name: "Pair",
//     price: 1799,
//     quantity: 3,
//   },
//   {
//     id: 5,
//     name: "Jeans",
//     price: 4999,
//     quantity: 3,
//   },
// ];

// let total = 0;
// products.map((product) => {
    
//   product.subtotal = product.price * product.quantity;
//   total += product.subtotal;
//   console.log(product);
// });

// console.log("Total : ", total);

// if (total > 2000) {
//   let Discount = total * 0.1;
//   console.log("10% Discount : -", Discount);
//   total -= Discount;
//   console.log("Total : ", total);
// }

// let tax = total * 0.05;
// total += tax;

// console.log("5% Tax : +", tax);
// console.log("Final Total : ", total);




//==================================================


// TASK 02: SHOPPING CART BILL GENERATOR

// 1. Create an array of product objects
const products = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1200, quantity: 1 },
    { id: 4, name: "Headphones", price: 2000, quantity: 2 },
    { id: 5, name: "USB Cable", price: 300, quantity: 3 }
];

// 2. Update product quantity using spread syntax
const updatedCart = products.map(product =>
    product.id === 2
        ? { ...product, quantity: 3 }
        : { ...product }
);

// 3. Function to generate the bill
function generateBill(cart) {

    let subtotal = 0;

    console.log("\n==============================================");
    console.log("             SHOPPING CART BILL");
    console.log("==============================================");

    console.log(
        `Product          Price      Qty      Total`
    );

    console.log("----------------------------------------------");

    // 4. Calculate each product subtotal using destructuring
    const productDetails = cart.map(({ name, price, quantity }) => {

        const itemTotal = price * quantity;

        subtotal += itemTotal;

        console.log(
            `${name.padEnd(16)} ₹${String(price).padEnd(9)} ${String(quantity).padEnd(8)} ₹${itemTotal}`
        );

        return {
            name,
            price,
            quantity,
            itemTotal
        };
    });

    console.log("----------------------------------------------");

    // 5. Apply 10% discount if subtotal >= ₹2000
    const discount = subtotal >= 2000
        ? subtotal * 0.10
        : 0;

    // 6. Calculate amount after discount
    const discountedAmount = subtotal - discount;

    // 7. Calculate 5% tax after discount
    const tax = discountedAmount * 0.05;

    // 8. Calculate final amount
    const finalAmount = discountedAmount + tax;

    // 9. Print bill summary
    const bill = `
==============================================
                  BILL SUMMARY
==============================================
Subtotal          : ₹${subtotal.toFixed(2)}
Discount (10%)    : ₹${discount.toFixed(2)}
Amount After Disc.: ₹${discountedAmount.toFixed(2)}
Tax (5%)          : ₹${tax.toFixed(2)}
----------------------------------------------
FINAL AMOUNT      : ₹${finalAmount.toFixed(2)}
==============================================
        Thank you for shopping with us!
==============================================
`;

    console.log(bill);

    return {
        productDetails,
        subtotal,
        discount,
        tax,
        finalAmount
    };
}

// 10. Generate the final bill
console.log("ORIGINAL CART:");
generateBill(products);

console.log("\nUPDATED CART (Mouse Quantity Changed):");
generateBill(updatedCart);
