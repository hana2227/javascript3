
let age = 27;
let degreeCompleted = true;
let experience = 3;
let technicalScore = 75;
let communicationScore = 65;
let interviewCompleted = true;
let hrApproved = true;

if (age >= 21 && age <= 35) {
  if (degreeCompleted) {
    if (experience >= 2) {
      if (technicalScore >= 70) {
        if (communicationScore >= 60) {
          if (interviewCompleted) {
            if (hrApproved) {
              console.log("Selected");
            } else {
              console.log("Rejected: HR approval not received");
            }
          } else {
            console.log("Rejected: Interview not completed");
          }
        } else {
          console.log("Rejected: Communication score below 60");
        }
      } else {
        console.log("Rejected: Technical score below 70");
      }
    } else {
      console.log("Rejected: Minimum 2 years experience required");
    }
  } else {
    console.log("Rejected: Degree not completed");
  }
} else {
  console.log("Rejected: Age must be between 21 and 35");
}