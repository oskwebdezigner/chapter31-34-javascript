// #1
// var TodayDate = new Date();
// console.log(TodayDate);

// #2
// var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October","November", "December"]
// var month = new Date();
// console.log("Current Month:",months[month.getMonth()]);

// #3
// var weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var currentDay = new Date();
// console.log("Today is",weekDays[currentDay.getDay()]);

// #4
// var weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var currentDay = new Date();
// var satOrSun = weekDays[currentDay.getDay()];
// if(satOrSun === 'Sat' || satOrSun === 'Sun'){
//     console.log("It's Funday")
// } else {
//     console.log("It's Working Day")
// }

// #5
// var newDate = new Date();
// var currentDate = newDate.getDate();
// if(currentDate < 16){
//     console.log("First Fifteen Days of the month");
// } else {
//     console.log("Last Fifteen Days of the month");

// }
// console.log(currentDate);

// #6
// var currentDate = new Date();
// console.log("Current Date ",currentDate);
// var getTime = currentDate.getTime();
// console.log("Miliseconds Till Jan 1, 1970",getTime)
// var convertToMinutes = getTime / (1000 * 60);
// console.log("Minutes till Jan 1, 1970",convertToMinutes)

// #7
// var currentDate = new Date();
// var getHours = currentDate.getHours();
// if(getHours <= 12){
//     console.log('Its AM');
// } else {
// console.log('Its PM');
// }

// #8
// var laterDate = new Date('31 Dec 2020');
// console.log("Later Date:",laterDate)

// #9
// var thisRamadan = new Date('17 Feb 2026').getTime();
// var currentDate = new Date().getTime();
// var firstRamadan = new Date('18 June 2015').getTime();
// var pastDaysSince1stRam = currentDate - firstRamadan;
// var remaingingDaysTillNextRam = thisRamadan - currentDate;
// // console.log(firstRamadan, thisRamadan);
// var tillToday = pastDaysSince1stRam / (1000 * 60 * 60 * 24);
// var tillNextRam = remaingingDaysTillNextRam / (1000 * 60 * 60 * 24);
// console.log("Days Past till Today",tillToday);
// console.log("Days Left From Today till Next Ramadan",tillNextRam);

// #10
// var refrenceDate = new Date('05 Dec 2015 22:50:16').getTime();
// var begin2015 = new Date('01 january 2015').getTime();

// var findingDiffer = refrenceDate - begin2015;
// var convertToseconds = Math.ceil(findingDiffer / (1000 * 60));
// console.log(convertToseconds);

// #11
// var currentDate = new Date();
// console.log(currentDate);
// var oneHourBefore = new Date();
// oneHourBefore.setHours(currentDate.getHours() - 1)
// console.log(oneHourBefore)

// #12
// var currentDate = new Date();
// var yearsBackDate = new Date('22 September 1925');
// console.log("Today",currentDate)
// console.log("100 years Back",yearsBackDate)

// #13
// var userAge = +prompt("What is your Age?");
// console.log(typeof userAge);
// var currentDate = new Date().getFullYear();
// console.log(typeof currentDate)
// var findingAge = currentDate - userAge;
// console.log(findingAge);

// #14
var custName = prompt('Please Enter Your Name');
var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October","November", "December"]
var units = [180, 240, 360, 410, 470, 600, 420, 390, 410, 290, 320, 210];

var monthName = prompt("Enter Month Name");
var getFirstChar = monthName.slice(0, 1);
var getRemainingChar = monthName.slice(1,);
var finalMonthName = getFirstChar.toUpperCase() + getRemainingChar.toLowerCase();
console.log(finalMonthName)
// var currentMonth = new Date().getMonth();
// var currentMonth = new Date('22 august 2025').getMonth();
var FinalMonth = months[finalMonthName];
var monthIndex = months.indexOf(finalMonthName);
console.log(monthIndex)
// console.log(FinalMonth);
var numOfUnits = units[monthIndex];
// console.log(numOfUnits)
var chargesPerUnit = 16.42;
var latePaymentSur = 350;

var netAmountPayable = (numOfUnits * chargesPerUnit).toFixed(2);
console.log(typeof +netAmountPayable);
var grossAmountPayable = +netAmountPayable + latePaymentSur;

document.write(`
    <h1>K-Electric Bill</h1>
    <p>Customer Name: <strong>${custName}</strong></p>
    <p>Month: <strong>${finalMonthName}</strong></p>
    <p>Number of Units: <strong>${numOfUnits}</strong></p>
    <p>Charges per Unit: <strong>${chargesPerUnit}</strong></p>
    <p>Net Amount Payable: <strong>${netAmountPayable}</strong></p>
    <p>Late Payment Surcharge: <strong>${latePaymentSur}</strong></p>
    <p>Gross Amount Payable: <strong>${grossAmountPayable.toFixed(2)}</strong></p>
    <p>Total Payable: <strong>${Math.round(grossAmountPayable)}</strong></p>
    `)





