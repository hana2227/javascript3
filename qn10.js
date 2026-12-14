
let inStock = true;
let qualityPassed = true;
let packagingDone = true;
let fragile = true;
let specialPackaging = true;
let addressVerified = true;

if (inStock) {
  if (qualityPassed) {
    if (packagingDone) {
      let packagingOk = true;
      if (fragile) {
        if (specialPackaging == false) {
          packagingOk = false;
        }
      }
      if (packagingOk) {
        if (addressVerified) {
          console.log("Dispatch confirmed");
        } else {
          console.log("Dispatch on hold: Delivery address not verified");
        }
      } else {
        console.log("Dispatch on hold: Fragile product needs special packaging");
      }
    } else {
      console.log("Dispatch on hold: Packaging not completed");
    }
  } else {
    console.log("Dispatch cancelled: Quality inspection failed");
  }
} else {
  console.log("Dispatch cancelled: Product out of stock");
}