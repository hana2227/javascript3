
let weight = 7;
let international = true;
let restrictedItem = false;

if (restrictedItem == false) {
  if (weight > 0) {
    let charge = 0;
    if (weight <= 1) {
      charge = 200;
    } else if (weight <= 5) {
      charge = 500;
    } else if (weight <= 10) {
      charge = 1000;
    } else {
      charge = 1500;
    }
    if (international) {
      charge = charge + 2000;
    }
    console.log("Final courier charge: Rs. " + charge);
  } else {
    console.log("Invalid weight");
  }
} else {
  console.log("Delivery rejected: Restricted item");
}