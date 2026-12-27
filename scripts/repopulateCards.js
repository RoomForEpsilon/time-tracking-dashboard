import { spaceToHyphen } from "./populateCards.js";
import { prevAmountMessage } from "./populateCards.js";

const clickables = document.getElementsByName("time-duration");
clickables.forEach(element => {
    element.addEventListener("change", repopulate);
});


async function repopulate() {

    // const activityAmount = document.querySelectorAll(".activity-amount");
    // const previousAmount = document.querySelectorAll(".previous-activity-amount");
    const checkedElement = document.querySelector("input:checked");
    const timeframe = checkedElement.value;

    const response = await fetch("./data.json");
    const data = await response.json();

    data.forEach(element => {
        const activityAmount = getActivityAmountElement(element, "activity");

        let newTime = element.timeframes[timeframe]["current"];
        newTime += "hrs";
        activityAmount.textContent = newTime;
        
        let newPreviousTime = "";
        newPreviousTime += prevAmountMessage(timeframe);
        newPreviousTime += element.timeframes[timeframe]["previous"];
        const previousActivityAmount = getActivityAmountElement(element, "previous-activity");
        newPreviousTime += "hrs";
        previousActivityAmount.textContent = newPreviousTime;

    });

}

/** 
 * amountType should either be "activity" or "previous-activity"
 */
function getActivityAmountElement(element, amountType) {
    let selector = ".";
    selector += spaceToHyphen(element["title"].toLowerCase());
    selector += `-card .${amountType}-amount`;
    const activityAmount = document.querySelector(selector);
    return activityAmount;
}
