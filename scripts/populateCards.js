const container = document.querySelector(".container");
const checkedElement = document.querySelector("input:checked"); //Unnecessary?

// I want to get the information from the file.
const dataURL = "./data.json";

const response = await fetch(dataURL);
const data = await response.json();

let timeframe = "weekly";

data.forEach(element => {

    const activityCard = document.createElement("div");
    activityCard.classList.add("activity-card");
    activityCard.classList.add("card");
    let title = element["title"].toLowerCase();
    title = spaceToHyphen(title); 
    activityCard.classList.add(title + "-card");

        const activityCardDecoration = document.createElement("div");
        activityCardDecoration.classList.add("activity-card-decoration");
        activityCard.appendChild(activityCardDecoration);

        const activityCardBody = document.createElement("div");
        activityCardBody.classList.add("activity-card-body");

            const activityCardHeader = document.createElement("div");
            activityCardHeader.classList.add("activity-card-header");

                const activityCardTitle = document.createElement("h2");
                activityCardTitle.classList.add("activity-card-title");
                activityCardTitle.classList.add("text-preset-5-medium");
                activityCardTitle.textContent = element["title"]; 
                activityCardHeader.appendChild(activityCardTitle);

                const activityCardIcon = document.createElement("img");
                activityCardIcon.src = "./images/icon-ellipsis.svg";
                activityCardIcon.width = 21;
                activityCardIcon.height = 5;
                activityCardIcon.alt = ""; 
                activityCardHeader.appendChild(activityCardIcon);
            activityCardBody.appendChild(activityCardHeader);

            const activityCardStats = document.createElement("div");
            activityCardStats.classList.add("activity-card-stats");

                const durationContainer = document.createElement("div");
                // durationContainer.classList.add(timeframe);  // I think this is unnecessary.

                    const activityAmount = document.createElement("span");
                    activityAmount.classList.add("activity-amount");
                    activityAmount.classList.add("activity-text-preset");
                    activityAmount.textContent = element.timeframes[timeframe]["current"] + "hrs";
                    durationContainer.appendChild(activityAmount);

                    const previousActivityAmount = document.createElement("span");
                    previousActivityAmount.classList.add("previous-activity-amount");
                    previousActivityAmount.classList.add("text-preset-6");

                    let previousMessage = prevAmountMessage(timeframe);

                    previousActivityAmount.textContent = previousMessage + element.timeframes[timeframe]["previous"] + "hrs";
                    durationContainer.appendChild(previousActivityAmount);
                activityCardStats.appendChild(durationContainer);
            activityCardBody.appendChild(activityCardStats);
        activityCard.appendChild(activityCardBody);

    container.appendChild(activityCard);

});


export function prevAmountMessage(timeframe) {
    let previousMessage = "";
    if (timeframe === "daily") {
        previousMessage += "Yesterday - ";
    } else if (timeframe === "weekly") {
        previousMessage += "Last Week - ";
    } else {
        previousMessage += "Last Month - ";
    }
    return previousMessage;
}

//line 18
export function spaceToHyphen(string) {
    let newString = ""; 
    for (const char of string) {
        if (char === " ") {
            newString += "-";
        } else {
            newString += char;
        }
    }
    return newString;
}
