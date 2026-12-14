
let vehicleAge = 7;
let previousAccident = true;
let noClaimBonus = true;
let documentsExpired = false;

if (documentsExpired == false) {
  if (vehicleAge >= 0) {
    let premium = 0;
    if (vehicleAge < 5) {
      premium = 10000;
    } else if (vehicleAge <= 10) {
      premium = 15000;
    } else {
      premium = 20000;
    }

    if (previousAccident) {
      premium = premium + premium * 0.15;
    }
    if (noClaimBonus) {
      premium = premium - premium * 0.10;
    }
    console.log("Final premium: Rs. " + premium);
  } else {
    console.log("Invalid vehicle age");
  }
} else {
  console.log("Renewal rejected: Documents expired");
}