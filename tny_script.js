"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 9
   Tutorial Case

   Countdown Clock
   Author: Jason Chen
   Date: November 14, 2025

*/

/* Execute the function to run and display the countdown clock */
runClock();
setInterval("runClock()", 1000);

/* Function to create and run the countdown clock */
function runClock() {
   /* Store the current date and time */
   var currentDay = new Date();
   var dateStr = currentDay.toLocaleDateString();
   var timeStr = currentDay.toLocaleTimeString();

   /* Display the current date and time */
   document.getElementById("dateNow").innerHTML = dateStr + "<br/ >" + timeStr;

   /* Calculate the days until January 1st */
   var newYear = new Date("January 1, 2021");
   var nextYear = currentDay.getFullYear() + 1;
   newYear.setFullYear(nextYear);
   var daysLeft = (newYear - currentDay) / (1000 * 60 * 60 * 24);

   /* Calculate the hours left in the current day */
   var hrsLeft = (daysLeft - Math.floor(daysLeft)) * 24;

   /* Display the time left until New Year's Eve */
   var minsLeft = (hrsLeft - Math.floor(daysLeft)) * 60;
   var secsLeft = (minsLeft - Math.floor(daysLeft)) * 60;

   /* Display the time left until New Year's Eve */
   document.getElementById("days").textContext = Math.floor(daysLeft);
   document.getElementById("hrs").textContext = Math.floor(hrsLeft);
   document.getElementById("mins").textContext = Math.floor(minsLeft);
   document.getElementById("secs").textContext = Math.floor(secsLeft);
}
