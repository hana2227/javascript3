
let accountVerified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let minBudget = 40000;
let escrowDeposited = true;

if (accountVerified) {
  if (skillsMatch) {
    if (rating >= 4.0) {
      if (activeProjects < 3) {
        if (projectBudget >= minBudget) {
          if (escrowDeposited) {
            console.log("Approved: Project assigned to freelancer");
          } else {
            console.log("Rejected: Client payment not deposited in escrow");
          }
        } else {
          console.log("Rejected: Project budget is below freelancer's minimum budget");
        }
      } else {
        console.log("Rejected: Freelancer already has 3 or more active projects");
      }
    } else {
      console.log("Rejected: Rating is below 4.0");
    }
  } else {
    console.log("Rejected: Skills do not match project requirements");
  }
} else {
  console.log("Rejected: Freelancer account not verified");
}