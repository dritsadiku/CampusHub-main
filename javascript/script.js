console.log("Hello World");

// alert("Welcome to CampusHub");

// document.getElementById("message").innerHTML = "<h2>Welcome to CampusHub</h2>";

// document.getElementById("message").textContent = "<h2>Hello World</h2>";

// document.write("Hello Javascript");

let name = "Arta";
let age = 12;

console.log(name);
console.log(age);

/* 
 this is 
 a long
 comment
*/

let studentName = "Jane";
let studentname = "Tim";

console.log(studentName);
console.log(studentname);

let participants;

participants = 35;

console.log(participants);

const eventName = "Career Day";

// eventName = "Programming Club";

var university = "University of Prishtina";

university = "University";
console.log("university");

if (true) {
    let greeting = "Hello";
    const number = 10;
    var xy = false;
}

// console.log(greeting);
// console.log(number);
console.log(xy);

let eventLocation;
let eventDescription = null;

console.log(typeof eventName); // string
console.log(typeof participants); // number
console.log(typeof xy); // boolean
console.log(typeof eventLocation); //undefined
console.log(typeof eventDescription); // null

console.log(10 + 5);
console.log(10 - 5);
console.log(10 * 5);
console.log(10 / 5);
console.log(10 % 5);
console.log(10 ** 5);

console.log(5 === "5")


const capacity = 50;
let eventParticipants = 35;

if (eventParticipants < capacity) {
    console.log("Registration is open!");
}

let registrationOpen = true;

if (registrationOpen) {
    console.log("Registration is open!");
} else if (eventParticipants === capacity) {
    console.log("The event is full");
} else {
    console.log("Registration is closed!");
}

function showWelcomeMessage(name) {
    console.log("Name: ", name);
}
 

showWelcomeMessage("Jane");

function calculateAvailableSeats(capacity, participants) {
    return capacity - participants;
}

const result = calculateAvailableSeats(34, 12); // 22

console.log(result)


function changeMessage() {
    document.getElementById("message").textContent = "Discover events happening on campus!";

    document.getElementById("message").style.color = "red";
    document.getElementById("message").style.fontSize = "20px";

    // document.getElementById("message").style.display = "none";
    document.getElementById("message").style.display = "block";

    document.getElementById("message").src = "images/events2.jpg";

}

function showSelection(value) {
    alert("You selected: " + value );
}


function showFormMessage() {
    alert("Form submitted");
}