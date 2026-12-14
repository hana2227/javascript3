
let material = "Cement";
let quantity = 100;
let stockAvailable = 500;
let supplierVerified = true;
let certificateApproved = true;
let vehicleAvailable = true;
let urgent = true;
let managerApproved = true;
let price = 0;

switch (material) {        // assumed unit prices
  case "Cement":
    price = 1500;
    break;
  case "Steel":
    price = 250;
    break;
  case "Sand":
    price = 5000;
    break;
  case "Bricks":
    price = 30;
    break;
  default:
    price = 0;
}

if (price > 0) {
  if (quantity > 0 && quantity <= stockAvailable) {
    if (supplierVerified) {
      if (certificateApproved) {
        if (vehicleAvailable) {
          if (managerApproved) {
            let total = price * quantity;
            if (urgent) {
              total = total + total * 0.15;
            }
            console.log("Order confirmed. Total cost: Rs. " + total);
          } else {
            console.log("Order on hold: Project manager approval pending");
          }
        } else {
          console.log("Order on hold: Delivery vehicle not available");
        }
      } else {
        console.log("Order rejected: Quality certificate not approved");
      }
    } else {
      console.log("Order rejected: Supplier not verified");
    }
  } else {
    console.log("Order rejected: Required quantity not available");
  }
} else {
  console.log("Order rejected: Invalid material type");
}