
let admissionActive = true;
let withinServiceArea = true;
let routeAvailable = true;
let seatAvailable = true;
let feePaid = true;
let pickupPointAssigned = true;

if (admissionActive) {
  if (withinServiceArea) {
    if (routeAvailable) {
      if (seatAvailable) {
        if (feePaid) {
          if (pickupPointAssigned) {
            console.log("Transport registration confirmed");
          } else {
            console.log("Not confirmed: Pickup point not assigned");
          }
        } else {
          console.log("Not confirmed: Monthly transport fee not paid");
        }
      } else {
        console.log("Not confirmed: No seat available in the bus");
      }
    } else {
      console.log("Not confirmed: Selected route is not available");
    }
  } else {
    console.log("Not confirmed: Pickup location is outside the service area");
  }
} else {
  console.log("Not confirmed: School admission is not active");
}