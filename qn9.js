
let plan = "Quarterly";
let personalTrainer = true;
let locker = true;
let paymentSuccess = true;
let hasActiveMembership = false;
let amount = 0;

switch (plan) {
  case "Monthly":
    amount = 3000;
    break;
  case "Quarterly":
    amount = 8000;
    break;
  case "Annual":
    amount = 25000;
    break;
  default:
    amount = 0;
}

if (amount > 0) {
  if (paymentSuccess) {
    if (personalTrainer) {
      amount = amount + 5000;
    }
    if (locker) {
      amount = amount + 1000;
    }
    if (hasActiveMembership) {
      console.log("Membership type: Renewal");
    } else {
      console.log("Membership type: New membership");
    }
    console.log("Final membership amount: Rs. " + amount);
  } else {
    console.log("Payment failed. Membership not activated");
  }
} else {
  console.log("Invalid membership plan");
}