import "./styles.css";
import { apiModule } from "./modules/api.js";
import { weatherModule } from "./modules/weather.js";
import { domModule } from "./modules/dom.js";

const searchButton = document.querySelector("#searchButton");
const farenheitBTN = document.querySelector("#farenheitBTN");
const celsiusBTN = document.querySelector("#celsiusBTN");

searchButton.addEventListener("click", function () {
    domModule.displayWeather();
});

farenheitBTN.addEventListener("click", function () {
    celsiusBTN.style.backgroundColor = "white";
    farenheitBTN.style.backgroundColor = "#3b82f6";
    farenheitBTN.style.color = "white";
    celsiusBTN.style.color = "black";
    domModule.displayFahrenheit();
});

celsiusBTN.addEventListener("click", function () {
    celsiusBTN.style.backgroundColor = "#3b82f6";
    farenheitBTN.style.backgroundColor = "white";
    farenheitBTN.style.color = "black";
    celsiusBTN.style.color = "white";
    domModule.displayCelsius();
});

domModule.displayDate();