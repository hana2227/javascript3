
let signalColour = "Green";
let emergencyVehicle = false;
let pedestrianCrossing = false;
let policeOverride = false;
let policeInstruction = "Stop";

if (policeOverride) {
  console.log("Follow police officer's instruction: " + policeInstruction);
} else {
  if (emergencyVehicle) {
    console.log("Emergency vehicle: Give priority and clear the way");
  } else {
    if (pedestrianCrossing) {
      console.log("Pedestrians crossing: Stop");
    } else {
      switch (signalColour) {
        case "Red":
          console.log("Stop");
          break;
        case "Yellow":
          console.log("Prepare to stop");
          break;
        case "Green":
          console.log("Move");
          break;
        default:
          console.log("Invalid signal colour");
      }
    }
  }
}