
let walletActive = true;
let correctPin = 1234;
let enteredPin = 1234;
let failedAttempts = 0;
let amount = 60000;
let otpCorrect = true;
let balance = 100000;
let todayTotal = 20000;
let dailyLimit = 150000;

if (walletActive) {
  if (failedAttempts < 3) {
    if (enteredPin == correctPin) {
      let otpOk = true;
      if (amount > 50000) {
        if (otpCorrect == false) {
          otpOk = false;
        }
      }
      if (otpOk) {
        if (amount <= balance) {
          if (todayTotal + amount <= dailyLimit) {
            console.log("Transaction successful");
          } else {
            console.log("Transaction failed: Daily transaction limit exceeded");
          }
        } else {
          console.log("Transaction failed: Insufficient balance");
        }
      } else {
        console.log("Transaction failed: Incorrect OTP");
      }
    } else {
      if (failedAttempts + 1 >= 3) {
        console.log("Wrong PIN. 3 incorrect attempts - wallet temporarily blocked");
      } else {
        console.log("Transaction failed: Incorrect PIN");
      }
    }
  } else {
    console.log("Transaction failed: Wallet is temporarily blocked");
  }
} else {
  console.log("Transaction failed: Wallet is not active");
}