// Create current date object

let today = new Date();

// Personal details
let name = "Mallikarjun Patil";
let age = 23;
let city = "Bidar, Karnataka";
let role = "Software Engineer";
let joiningDate = new Date("2025-11-04"); 

// Company details
let companyName = "NYB Infotech";
let companyLocation = "Hyderabad";


// Display details
console.log("---- Personal & Work Details ----");
console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);
console.log("Role:", role);
console.log("Company Name:", companyName);
console.log("Company Location:", companyLocation);
console.log("Joining Date:", joiningDate.toDateString());
console.log("Today's Date:", today.toDateString());
