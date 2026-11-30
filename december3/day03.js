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

// Tumhara challenge
// Ek website login system imagine karo.

// Rules:
// 1. Agar isRegistered false hai → "Please register".
// 2. Agar registered hai, tab password check karo.
// 3. Password correct hai → "Login successful".
// 4. Password incorrect hai → "Wrong password".




function userLogin(isRegistered, passwordCorrect) {
    if (isRegistered) {
        if (passwordCorrect) {
            return "Login successful";
        } else {
            return "Wrong password";
        }
    } else {
        return "Please register";
    }
}

userLogin(true, false);



// Next concept: Early Returns

function login(isRegistered, passwordCorrect) {
    if(!isRegistered) return "Please register";
    if(!passwordCorrect) return "Wrong password";
      return "Login successful";
}



