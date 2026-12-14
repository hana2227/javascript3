
let hours = 5;
let ticketLost = false;
let parkingFull = false;

if (parkingFull == false) {
  if (hours > 0) {
    let fee = 0;
    if (hours <= 1) {
      fee = 100;
    } else if (hours <= 3) {
      fee = 100 + (hours - 1) * 50;
    } else {
      fee = 100 + (2 * 50) + (hours - 3) * 30;
    }
    if (ticketLost) {
      fee = fee + 1000;
    }
    console.log("Total parking fee: Rs. " + fee);
  } else {
    console.log("Invalid hours");
  }
} else {
  console.log("Entry denied: Parking area is full");
}