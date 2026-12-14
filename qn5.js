
let people = 4;
let tableAvailable = true;
let hour = 19;

if (hour >= 10 && hour < 22) {
  if (people > 0) {
    let tableType = "";
    if (people <= 2) {
      tableType = "Small table";
    } else if (people <= 5) {
      tableType = "Medium table";
    } else if (people <= 10) {
      tableType = "Large table";
    } else {
      tableType = "Group reservation";
    }

    if (tableAvailable) {
      console.log("Reservation confirmed: " + tableType);
    } else {
      console.log("Reservation failed: " + tableType + " not available");
    }
  } else {
    console.log("Invalid number of people");
  }
} else {
  console.log("Reservation failed: Restaurant is closed at this time");
}