
let vehicleType = "Car";
let engineProblem = true;
let sparePartsNeeded = true;
let warrantyValid = false;
let cost = 0;

switch (vehicleType) {
  case "Car":
    cost = 5000;
    break;
  case "Bike":
    cost = 2000;
    break;
  case "Van":
    cost = 7000;
    break;
  default:
    cost = 0;
}

if (cost > 0) {
  if (warrantyValid == false) {
    if (engineProblem) {
      cost = cost + 3000;
    }
    if (sparePartsNeeded) {
      cost = cost + 2000;
    }
  }
  console.log("Final service cost: Rs. " + cost);
} else {
  console.log("Invalid vehicle type");
}