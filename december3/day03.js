// Problem-solving challenge                                                                                                  
// Ek shopping website ka discount system hai
// - Purchase amount ₹5,000 ya above → 20 % discount.
// - Purchase amount ₹3,000 ya above → 10 % discount.
// - Purchase amount ₹1,000 ya above → 5 % discount.
// - Otherwise → No discount.


let amount = 4000;

if (amount >= 5000) {
    console.log("20% discount");
} else if (amount >= 3000) {
    console.log("10% discount");
} else if (amount >= 1000) {
    console.log("5% discount");
} else {
    console.log("No discount");
}

