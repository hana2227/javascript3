
let crop = "Rice";
let quantity = 500;
let grade = "A";
let moisture = 18;
let demandLow = true;
let rate = 0;

switch (crop) {            // assumed price per kg
  case "Rice":
    rate = 100;
    break;
  case "Corn":
    rate = 60;
    break;
  case "Vegetables":
    rate = 80;
    break;
  default:
    rate = 0;
}

if (rate > 0) {
  if (quantity > 0) {
    let amount = rate * quantity;
    let gradeOk = true;

    switch (grade) {
      case "A":
        amount = amount + amount * 0.20;
        break;
      case "B":
        break;
      case "C":
        amount = amount - amount * 0.20;
        break;
      default:
        gradeOk = false;
    }

    if (gradeOk) {
      if (moisture > 20) {
        amount = amount - amount * 0.10;
      } else if (moisture > 14) {
        amount = amount - amount * 0.05;
      }
      if (demandLow) {
        amount = amount - amount * 0.10;
      }
      console.log("Amount payable to farmer: Rs. " + amount);
    } else {
      console.log("Invalid grade");
    }
  } else {
    console.log("Invalid quantity");
  }
} else {
  console.log("Invalid crop type");
}