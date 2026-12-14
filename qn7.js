
let membershipActive = true;
let plan = "Basic";
let booksBorrowed = 1;
let hasOverdue = false;
let bookAvailable = true;
let limit = 0;

switch (plan) {
  case "Basic":
    limit = 2;
    break;
  case "Premium":
    limit = 5;
    break;
  case "Gold":
    limit = 10;
    break;
  default:
    limit = 0;
}

if (membershipActive) {
  if (limit > 0) {
    if (booksBorrowed < limit) {
      if (hasOverdue == false) {
        if (bookAvailable) {
          console.log("Book issued successfully");
        } else {
          console.log("Not issued: Book not available");
        }
      } else {
        console.log("Not issued: Overdue books pending");
      }
    } else {
      console.log("Not issued: Borrowing limit reached");
    }
  } else {
    console.log("Not issued: Invalid membership plan");
  }
} else {
  console.log("Not issued: Membership is not active");
}