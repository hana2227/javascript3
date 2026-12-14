
let validTicket = true;
let passportVerified = true;
let checkInOpen = true;
let flightType = "International";
let baggageWeight = 34;
let prohibitedItem = false;
let limit = 0;

switch (flightType) {
  case "Domestic":
    limit = 20;
    break;
  case "International":
    limit = 30;
    break;
  default:
    limit = 0;
}

if (validTicket) {
  if (passportVerified) {
    if (checkInOpen) {
      if (limit > 0) {
        if (prohibitedItem == false) {
          if (baggageWeight > limit) {
            let extraKg = baggageWeight - limit;
            console.log("Baggage accepted with extra weight: " + extraKg + " kg");
            console.log("Extra charge: Rs. " + extraKg * 1000);
          } else {
            console.log("Baggage accepted. Extra charge: Rs. 0");
          }
        } else {
          console.log("Baggage rejected: Prohibited item found");
        }
      } else {
        console.log("Invalid flight type");
      }
    } else {
      console.log("Check-in rejected: Check-in deadline is over");
    }
  } else {
    console.log("Check-in rejected: Passport verification not complete");
  }
} else {
  console.log("Check-in rejected: Invalid ticket");
}