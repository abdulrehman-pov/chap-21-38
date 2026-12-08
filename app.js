
// ==========================================
// ASSIGNMENT # 21-25
// JAVASCRIPT STRING METHODS
// ==========================================


// Q1. First Name and Last Name
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName + " " + lastName;
alert("Hello " + fullName);


// Q2. Favorite Mobile Phone Model
var phone = prompt("Enter your favorite mobile phone model:");

document.write("My favorite phone is: " + phone + "<br>");
document.write("Length of string: " + phone.length + "<br><br>");


// Q3. Index of Letter 'n' in Pakistani
var word = "Pakistani";

document.write("String: " + word + "<br>");
document.write("Index of 'n': " + word.indexOf("n") + "<br><br>");


// Q4. Last Index of Letter 'l'
var message = "Hello World";

document.write("String: " + message + "<br>");
document.write("Last index of 'l': " + message.lastIndexOf("l") + "<br><br>");


// Q5. Character at 3rd Index
var country = "Pakistani";

document.write("String: " + country + "<br>");
document.write("Character at index 3: " + country.charAt(3) + "<br><br>");


// Q6. Full Name Using concat()
var first = prompt("Enter your first name:");
var last = prompt("Enter your last name:");

var full = first.concat(" ", last);
alert("Hello " + full);


// Q7. Replace Hyder with Islam
var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");


// Q8. Replace All 'and' with '&'
var msg = "Ali and Sami are best friends. They play cricket and football together.";

var newMessage = msg.replace(/and/g, "&");

document.write(newMessage + "<br><br>");


// Q9. Convert String into Number
var value = "472";
var number = Number(value);

document.write("Value: " + value + "<br>");
document.write("Type: " + typeof value + "<br>");
document.write("Value: " + number + "<br>");
document.write("Type: " + typeof number + "<br><br>");


// Q10. Convert Input into Uppercase
var userInput = prompt("Enter some text:");

document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase() + "<br><br>");


// Q11. Convert Input into Title Case
var input = prompt("Enter a word or sentence:");

var titleCase = input
    .toLowerCase()
    .split(" ")
    .map(function(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");

document.write("User input: " + input + "<br>");
document.write("Title case: " + titleCase + "<br><br>");


// Q12. Convert Number into String and Remove Dot
var num = 35.36;

var str = num.toString();
var result = str.replace(".", "");

document.write("Number: " + num + "<br>");
document.write("Result: " + result + "<br><br>");


// Q13. Check Valid Username
var username = prompt("Enter your username:");

while (
    username.includes("@") ||
    username.includes(".") ||
    username.includes(",") ||
    username.includes("!")
) {
    alert("Please enter a valid username");
    username = prompt("Enter your username again:");
}

alert("Valid username: " + username);


// Q14. Search Item in Bakery Array
var A = ["cake", "apple pie", "cookie", "chips", "patties"];

var search = prompt("Welcome to ABC Bakery. What do you want to order?");

var index = A.indexOf(search.toLowerCase());

if (index !== -1) {
    alert(search + " is available at index " + index + " in our bakery");
} else {
    alert("We are sorry. " + search + " is not available in our bakery");
}


// Q15. Password Validation
var password = prompt("Enter your password:");

function isValidPassword(pass) {
    var hasLetter = /[a-zA-Z]/.test(pass);
    var hasNumber = /[0-9]/.test(pass);
    var startsWithNumber = /^[0-9]/.test(pass);

    return (
        pass.length >= 6 &&
        hasLetter &&
        hasNumber &&
        !startsWithNumber
    );
}

while (!isValidPassword(password)) {
    alert("Please enter a valid password. It must be at least 6 characters, contain letters and numbers, and not start with a number.");
    password = prompt("Enter a valid password:");
}

alert("Valid password!");


// Q16. Convert String into Array Using split()
var university = "University of Karachi";

var universityArray = university.split(" ");

document.write("University Array:<br>");

for (var i = 0; i < universityArray.length; i++) {
    document.write(universityArray[i] + "<br>");
}

document.write("<br>");


// Q17. Display Last Character of User Input
var userText = prompt("Enter any text:");

var lastCharacter = userText.charAt(userText.length - 1);

document.write("User input: " + userText + "<br>");
document.write("Last character of input: " + lastCharacter + "<br><br>");


// Q18. Count Occurrences of Word 'the'
var sentence = "The quick brown fox jumps over the lazy dog";

var count = (sentence.match(/\bthe\b/gi) || []).length;

document.write("Text: " + sentence + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");








// ==========================================
// ASSIGNMENT # 26-30
// JAVASCRIPT MATH METHODS
// ==========================================


// Q1. Positive Number: Round, Floor and Ceil
var positiveNum = parseFloat(prompt("Enter a positive number:"));

document.write("<h3>Q1. Positive Number</h3>");
document.write("Number: " + positiveNum + "<br>");
document.write("Round off value: " + Math.round(positiveNum) + "<br>");
document.write("Floor value: " + Math.floor(positiveNum) + "<br>");
document.write("Ceil value: " + Math.ceil(positiveNum) + "<br><br>");


// Q2. Negative Floating Point Number
var negativeNum = parseFloat(prompt("Enter a negative floating point number:"));

document.write("<h3>Q2. Negative Number</h3>");
document.write("Number: " + negativeNum + "<br>");
document.write("Round off value: " + Math.round(negativeNum) + "<br>");
document.write("Floor value: " + Math.floor(negativeNum) + "<br>");
document.write("Ceil value: " + Math.ceil(negativeNum) + "<br><br>");


// Q3. Absolute Value
var num = -4;

document.write("<h3>Q3. Absolute Value</h3>");
document.write("The absolute value of " + num + " is " + Math.abs(num) + "<br><br>");


// Q4. Simulate a Dice
var dice = Math.floor(Math.random() * 6) + 1;

document.write("<h3>Q4. Random Dice Value</h3>");
document.write("Random dice value: " + dice + "<br><br>");


// Q5. Simulate a Coin Toss
var coin = Math.floor(Math.random() * 2) + 1;

document.write("<h3>Q5. Random Coin Value</h3>");

if (coin === 1) {
    document.write("1<br>");
    document.write("Random coin value: Tails<br><br>");
} else {
    document.write("2<br>");
    document.write("Random coin value: Heads<br><br>");
}


// Q6. Random Number Between 1 and 100
var randomNumber = Math.floor(Math.random() * 100) + 1;

document.write("<h3>Q6. Random Number</h3>");
document.write("Random number between 1 and 100: " + randomNumber + "<br><br>");


// Q7. Ask User Weight and Parse Input
var weight = prompt("Enter your weight in kilograms:");

var parsedWeight = parseFloat(weight);

document.write("<h3>Q7. User Weight</h3>");
document.write("The weight of user is " + parsedWeight + " kilograms<br><br>");


// Q8. Guess the Secret Number
var secretNumber = Math.floor(Math.random() * 10) + 1;

var userGuess = parseInt(
    prompt("Enter a number between 1 and 10:")
);

document.write("<h3>Q8. Secret Number Game</h3>");

if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the secret number.");
    document.write("Congratulations! You guessed the secret number.");
} else {
    alert("Try again! The secret number was " + secretNumber);
    document.write("Try again! The secret number was " + secretNumber);
}







// ==========================================
// ASSIGNMENT # 31-34
// JAVASCRIPT DATE METHODS
// ==========================================


// Q1. Display Current Date and Time
var currentDate = new Date();

document.write("<h2>Q1. Current Date and Time</h2>");
document.write(currentDate + "<br><br>");


// Q2. Alert Current Month in Words
var months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

var currentMonth = new Date().getMonth();

alert("Current month: " + months[currentMonth]);


// Q3. First Three Letters of Current Day
var days = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

var today = new Date().getDay();

alert("Today is " + days[today].slice(0, 3));


// Q4. Check It's Fun Day
var todayDay = new Date().getDay();

document.write("<h2>Q4. Fun Day</h2>");

if (todayDay === 0 || todayDay === 6) {
    document.write("It's Fun day<br><br>");
}


// Q5. First Fifteen or Last Days of Month
var date = new Date().getDate();

document.write("<h2>Q5. Days of Month</h2>");

if (date < 16) {
    document.write("First fifteen days of the month<br><br>");
} else {
    document.write("Last days of the month<br><br>");
}


// Q6. Minutes Since January 1, 1970
var currentTime = new Date();

window.elapsedMinutes = currentTime.getTime() / (1000 * 60);

document.write("<h2>Q6. Minutes Since 1970</h2>");
document.write("Current Date: " + currentTime + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: "
    + currentTime.getTime() + "<br>");
document.write("Elapsed minutes since January 1, 1970: "
    + window.elapsedMinutes + "<br><br>");


// Q7. Check AM or PM
var currentHour = new Date().getHours();

document.write("<h2>Q7. AM or PM</h2>");

if (currentHour < 12) {
    alert("It's AM");
    document.write("It's AM<br><br>");
} else {
    alert("It's PM");
    document.write("It's PM<br><br>");
}


// Q8. Last Day of December 2020
var laterDate = new Date(2020, 11, 31);

document.write("<h2>Q8. Later Date</h2>");
document.write("Later date: " + laterDate + "<br><br>");


// Q9. Days Passed Since 1st Ramadan 2015
var ramadanDate = new Date(2015, 5, 18);
var todayDate = new Date();

var difference = todayDate.getTime() - ramadanDate.getTime();

var daysPassed = Math.floor(
    difference / (1000 * 60 * 60 * 24)
);

alert(daysPassed + " days have passed since 1st Ramadan, 2015");

document.write("<h2>Q9. Ramadan Days</h2>");
document.write(daysPassed +
    " days have passed since 1st Ramadan, 2015<br><br>");


// Q10. Seconds Passed Since Beginning of 2015
var referenceDate = new Date();
var beginningOf2015 = new Date(2015, 0, 1);

var secondsPassed = Math.floor(
    (referenceDate - beginningOf2015) / 1000
);

document.write("<h2>Q10. Seconds Passed</h2>");
document.write("On reference date " + referenceDate + ",<br>");
document.write(secondsPassed +
    " seconds had passed since beginning of 2015<br><br>");


// Q11. Create Date Object and Set One Hour Ahead
var current = new Date();

var oneHourAhead = new Date(current);

oneHourAhead.setHours(oneHourAhead.getHours() + 1);

document.write("<h2>Q11. One Hour Ahead</h2>");
document.write("Current date: " + current + "<br>");
document.write("One hour ahead: " + oneHourAhead + "<br><br>");


// Q12. Date 100 Years Back
var currentDate2 = new Date();

var hundredYearsBack = new Date(currentDate2);

hundredYearsBack.setFullYear(
    hundredYearsBack.getFullYear() - 100
);

document.write("<h2>Q12. Date 100 Years Back</h2>");
document.write("Current date: " + currentDate2 + "<br>");
document.write("100 years back: " + hundredYearsBack + "<br><br>");

alert("100 years back, it was " + hundredYearsBack);


// Q13. Ask User Age and Calculate Birth Year
var age = parseInt(prompt("Enter your age:"));

var birthYear = new Date().getFullYear() - age;

document.write("<h2>Q13. Calculate Birth Year</h2>");
document.write("Your age is " + age + "<br>");
document.write("Your birth year is " + birthYear + "<br><br>");


// Q14. Generate K-Electric Bill
var customerName = prompt("Enter customer name:");

var units = parseFloat(prompt("Enter number of units:"));

var chargesPerUnit = parseFloat(
    prompt("Enter charges per unit:")
);

var lateSurcharge = parseFloat(
    prompt("Enter late payment surcharge:")
);

var netAmount = units * chargesPerUnit;

var grossAmount = netAmount + lateSurcharge;

var monthName = months[new Date().getMonth()];

document.write("<h2>K-Electric Bill</h2>");

document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + monthName + "</b><br>");
document.write("Number of units: <b>" + units + "</b><br>");
document.write("Charges per unit: <b>" +
    chargesPerUnit.toFixed(2) + "</b><br><br>");

document.write("Net Amount Payable (within Due Date): <b>" +
    netAmount.toFixed(2) + "</b><br>");

document.write("Late Payment Surcharge: <b>" +
    lateSurcharge.toFixed(2) + "</b><br>");

document.write("Gross Amount Payable (after Due Date): <b>" +
    grossAmount.toFixed(2) + "</b><br>");









// ==========================================
// ASSIGNMENT # 35-38
// JAVASCRIPT FUNCTIONS
// ==========================================


// Q1. Display Current Date and Time
function showDateTime() {
    var currentDate = new Date();
    document.write("<h3>Q1. Current Date and Time</h3>");
    document.write(currentDate + "<br><br>");
}

showDateTime();


// Q2. Greet User with Full Name
function greetUser(firstName, lastName) {
    var fullName = firstName + " " + lastName;
    return "Hello " + fullName;
}

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

document.write("<h3>Q2. Greeting</h3>");
document.write(greetUser(firstName, lastName) + "<br><br>");


// Q3. Add Two Numbers
function addNumbers(num1, num2) {
    return num1 + num2;
}

var number1 = Number(prompt("Enter first number:"));
var number2 = Number(prompt("Enter second number:"));

document.write("<h3>Q3. Addition</h3>");
document.write("Sum: " + addNumbers(number1, number2) + "<br><br>");


// Q4. Calculator
function calculator(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
    } else {
        return "Invalid operator";
    }
}

var n1 = Number(prompt("Enter first number:"));
var n2 = Number(prompt("Enter second number:"));
var op = prompt("Enter operator (+, -, *, /):");

document.write("<h3>Q4. Calculator</h3>");
document.write("Result: " + calculator(n1, n2, op) + "<br><br>");


// Q5. Square of a Number
function square(number) {
    return number * number;
}

var squareNum = Number(prompt("Enter a number to find square:"));

document.write("<h3>Q5. Square</h3>");
document.write("Square: " + square(squareNum) + "<br><br>");


// Q6. Factorial of a Number
function factorial(number) {
    var result = 1;

    for (var i = 1; i <= number; i++) {
        result = result * i;
    }

    return result;
}

var factNum = Number(prompt("Enter a number for factorial:"));

document.write("<h3>Q6. Factorial</h3>");
document.write("Factorial: " + factorial(factNum) + "<br><br>");


// Q7. Counting from Start to End
function counting(start, end) {
    document.write("<h3>Q7. Counting</h3>");

    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }

    document.write("<br><br>");
}

var startNum = Number(prompt("Enter starting number:"));
var endNum = Number(prompt("Enter ending number:"));

counting(startNum, endNum);


// Q8. Calculate Hypotenuse Using Nested Function
function calculateHypotenuse(base, perpendicular) {

    function calculateSquare(number) {
        return number * number;
    }

    var baseSquare = calculateSquare(base);
    var perpendicularSquare = calculateSquare(perpendicular);

    return Math.sqrt(baseSquare + perpendicularSquare);
}

var base = Number(prompt("Enter base:"));
var perpendicular = Number(prompt("Enter perpendicular:"));

document.write("<h3>Q8. Hypotenuse</h3>");
document.write("Hypotenuse: " +
    calculateHypotenuse(base, perpendicular) + "<br><br>");


// Q9. Area of Rectangle
function calculateArea(width, height) {
    return width * height;
}

// i. Arguments as values
var area1 = calculateArea(5, 10);

// ii. Arguments as variables
var width = 8;
var height = 12;

var area2 = calculateArea(width, height);

document.write("<h3>Q9. Area of Rectangle</h3>");
document.write("Area using values: " + area1 + "<br>");
document.write("Area using variables: " + area2 + "<br><br>");


// Q10. Check Palindrome
function checkPalindrome(str) {
    var reversed = str.split("").reverse().join("");

    if (str.toLowerCase() === reversed.toLowerCase()) {
        return "It is a Palindrome";
    } else {
        return "It is not a Palindrome";
    }
}

var palindromeText = prompt("Enter a word to check palindrome:");

document.write("<h3>Q10. Palindrome</h3>");
document.write(checkPalindrome(palindromeText) + "<br><br>");


// Q11. Convert First Letter of Each Word to Uppercase
function titleCase(str) {
    return str
        .toLowerCase()
        .split(" ")
        .map(function(word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

var text = "the quick brown fox";

document.write("<h3>Q11. Title Case</h3>");
document.write("Original: " + text + "<br>");
document.write("Output: " + titleCase(text) + "<br><br>");


// Q12. Find Longest Word
function findLongestWord(str) {
    var words = str.split(" ");
    var longest = "";

    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }

    return longest;
}

var sentence = "Web Development Tutorial";

document.write("<h3>Q12. Longest Word</h3>");
document.write("Sentence: " + sentence + "<br>");
document.write("Longest word: " + findLongestWord(sentence) + "<br><br>");


// Q13. Count Occurrences of a Letter
function countLetter(str, letter) {
    var count = 0;

    for (var i = 0; i < str.length; i++) {
        if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }

    return count;
}

var sampleString = "JSResourceS.com";
var searchLetter = "o";

document.write("<h3>Q13. Count Letter</h3>");
document.write("String: " + sampleString + "<br>");
document.write("Occurrences of '" + searchLetter + "': " +
    countLetter(sampleString, searchLetter) + "<br><br>");


// Q14. The Geometrizer
// Calculate Circumference
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;

    document.write("The circumference is " +
        circumference.toFixed(2) + "<br>");
}

// Calculate Area
function calcArea(radius) {
    var area = Math.PI * radius * radius;

    document.write("The area is " + area.toFixed(2) + "<br>");
}

var radius = Number(prompt("Enter radius of circle:"));

document.write("<h3>Q14. The Geometrizer</h3>");

calcCircumference(radius);
calcArea(radius);

