
let faultType = "Transformer";
let affectedCustomers = 1200;
let hospitalAffected = true;
let backupPower = true;
let technicianAvailable = true;
let repairAction = "";

switch (faultType) {
  case "Transformer":
    repairAction = "Send specialist technician for transformer repair";
    break;
  case "Cable":
    repairAction = "Send repair team for cable repair";
    break;
  case "Meter":
    repairAction = "Send technician to check/replace the meter";
    break;
  default:
    repairAction = "";
}

if (repairAction != "") {
  if (hospitalAffected) {
    console.log("Priority: HIGHEST (hospital affected)");
  } else if (affectedCustomers >= 1000) {
    console.log("Priority: High");
  } else if (affectedCustomers >= 100) {
    console.log("Priority: Medium");
  } else {
    console.log("Priority: Low");
  }

  if (backupPower) {
    console.log("Action: Provide temporary supply using backup power");
  } else {
    if (hospitalAffected) {
      console.log("Action: Arrange emergency generator for the hospital");
    }
  }

  if (technicianAvailable) {
    console.log("Action: " + repairAction);
  } else {
    console.log("Action: No technician available - create a maintenance request");
  }
} else {
  console.log("Invalid fault type");
}