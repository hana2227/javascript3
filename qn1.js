
let age = 10;
let ticketPrice = 1000;
let seatsAvailable = 5;
let travelDate = true;


if (travelDate==true) {
  if (seatsAvailable > 0) {
    if (age < 0) {
      console.log("Booking failed: Invalid age");
    } else if (age < 5) {
      console.log("Booking confirmed. Ticket price: Rs. 0 (free)");
    } else if (age <= 12) {
      console.log("Booking confirmed. Ticket price: Rs. " + ticketPrice / 2);
    } else {
      console.log("Booking confirmed. Ticket price: Rs. " + ticketPrice);
    }
  } else {
    console.log("Booking failed: No seats available");
  }
} else {
  console.log("Booking failed: Invalid travel date");
}