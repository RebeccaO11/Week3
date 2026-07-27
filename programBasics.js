// Module 03 Assignment - JavaScript Program Basics
// Rebecca Omdahl

let output = document.getElementById("output");

// A loop that counts from 0 to 10, each time through check if odd or even and display message
for (let count = 0; count <= 10; count++) {
	if (count % 2 === 0) {
		output.innerHTML += "Count " + count + " is even<br>";
	} else {
		output.innerHTML += "Count " + count + " is odd<br>";
	}
}
output.innerHTML += "<br><br>";
// pause one second to ask user for a number
setTimeout(function () {

	//Ask user for a number
	let myNum = parseInt(prompt("Enter a number between 5 and 20: "));

	let counter = 1;
	// do... while loop
	do {
		output.innerHTML += "Counter: " + counter + "<br>";
		counter++;
	} while (counter <= myNum);

output.innerHTML += "<br><br>";
// Creating an array
let courses = ["Accounting", "Algebra", "Programming", "Art", "Data Analytics"];
	output.innerHTML += "<br><br>";
	// Displaying the array using forEach()
courses.forEach(function (course) {
	output.innerHTML += course + "<br>";
});
	output.innerHTML += "<br><br>";
	//Join seperated by a comma
	output.innerHTML += courses.join(", ");
}, 1000);