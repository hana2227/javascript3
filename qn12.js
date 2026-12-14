
let category = "Gold";
let quantity = 3;
let ticketsAvailable = 10;
let customerAge = 25;
let price = 0;

switch (category) {
  case "Silver":
    price = 2000;
    break;
  case "Gold":
    price = 5000;
    break;
  case "Platinum":
    price = 10000;
    break;
  case "VIP":
    price = 15000;
    break;
  default:
    price = 0;
}

if (price > 0) {
  if (quantity > 0 && quantity <= 5) {
    if (quantity <= ticketsAvailable) {
      let ageOk = true;
      if (category == "VIP") {
        if (customerAge < 18) {
          ageOk = false;
        }
      }
      if (ageOk) {
        let total = price * quantity;
        if (quantity >= 3) {
          total = total - total * 0.05;
        }
        console.log("Final amount: Rs. " + total);
      } else {
        console.log("VIP tickets require age 18 or above");
      }
    } else {
      console.log("Tickets not available");
    }
  } else {
    console.log("Quantity must be between 1 and 5");
  }
} else {
  console.log("Invalid ticket category");
}