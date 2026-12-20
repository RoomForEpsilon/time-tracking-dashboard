// I need to add an action event listener to the frequency class to change the 
// what numbers are being shown
// The following variables are the elements whose hidden class I need to change
const dailyInfo = document.querySelectorAll(".daily");
const weeklyInfo = document.querySelectorAll(".weekly");
const monthlyInfo = document.querySelectorAll(".monthly");

const dailyClickable = document.getElementById("daily-clickable");
const weeklyClickable = document.getElementById("weekly-clickable");
const monthlyClickable = document.getElementById("monthly-clickable"); 

const clickableElements = document.querySelectorAll(".clickable-element");

// This changes the color of the clickable elements (The li in the frequency container)
function setHidden(event) {
    clickableElements.forEach(element => {
        if (event.currentTarget === element) {
            if (element.classList.contains("not-selected-text")) {

                element.classList.remove("not-selected-text");
            }
        } else {
            element.classList.add("not-selected-text");
        }
    }); 
}

// Now I want to change the information being displayed on the activity cards.
function updateActivityCardInfo(event) {
    clickableElements.forEach(element => {
        if (event.currentTarget === element) {
            if (element.id === "daily-clickable") {

                revealDaily();

            } else if (element.id === "weekly-clickable") {

                revealWeekly();

            } else {

                revealMonthly();
            }
        } 
    });  
}

// This adds the event listeners to the clickable elements
clickableElements.forEach(element => {
    element.addEventListener("click", setHidden);
    element.addEventListener("click", updateActivityCardInfo);
});

function changeHiddenActivityCards(daily, weekly, monthly) {
    dailyInfo.forEach((item) => {
        item.hidden = daily;
    });
    weeklyInfo.forEach((item) => {
        item.hidden = weekly;
    });
    monthlyInfo.forEach((item) => {
        item.hidden = monthly;
    });
}

function revealDaily() {
    changeHiddenActivityCards(false, true, true); 
}

function revealWeekly() {
    changeHiddenActivityCards(true, false, true); 
}

function revealMonthly() {
    changeHiddenActivityCards(true, true, false);
}

