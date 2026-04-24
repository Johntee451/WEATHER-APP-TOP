import { weatherModule } from "./weather.js";

const domModule = (function () {

    const getHTMLNodes = {
        searchBarInput : document.querySelector("#searchBarInput"),
        locationPara : document.querySelector("#locationPara"),
        tempPara : document.querySelector("#tempPara"),
        descPara : document.querySelector("#descPara"),
        feelTempPara : document.querySelector("#feelTempPara"),
        iconImg : document.querySelector("#iconImg"),
        loadingGifDiv : document.querySelector("#loadingGifDiv"),
        errorMsgDiv : document.querySelector("#errorMsgDiv"),
        dateTimePara : document.querySelector("#dateTimePara")
    }

    const displayWeatherLocation = async function (domNode) {
        try {
            domNode.textContent = await weatherModule.getWeatherLocation(getHTMLNodes.searchBarInput.value);
        } catch (error) {
            console.log(error);
        }
    }

    const displayWeatherTemperature = async function (domNode) {
        try {
            domNode.textContent = `${await weatherModule.getWeatherTemperature(getHTMLNodes.searchBarInput.value)}℃`;
        } catch (error) {
            console.log(error);
        }
    }

    const displayWeatherDescription = async function (domNode) {
        try {
            domNode.textContent = await weatherModule.getWeatherDescription(getHTMLNodes.searchBarInput.value);
        } catch (error) {
            console.log(error);
        }
    }

    const displayWeatherFeelsLike = async function (domNode) {
        try {
            domNode.textContent = `${await weatherModule.getWeatherFeelsLike(getHTMLNodes.searchBarInput.value)}℃`;
        } catch (error) {
            console.log(error);
        }
    }

    const displayWeatherIcon = async function (domNode) {
        try {
            domNode.alt = await weatherModule.getWeatherIcon(getHTMLNodes.searchBarInput.value);
        } catch (error) {
            console.log(error);
        }
    }

    const displayWeatherGif = async function (domNode) {
        try {
            domNode.src = await weatherModule.getWeatherGif(getHTMLNodes.searchBarInput.value);
        } catch (error) {
            console.log(error);
        }
    }

    const displayFahrenheit = async function () {
        try {
            const domNode1 = getHTMLNodes.tempPara.textContent;
            const domNode2 = getHTMLNodes.feelTempPara.textContent;
            if (domNode1.endsWith("℃") && domNode2.endsWith("℃")) {
                const nodeString1 = domNode1.slice(0, domNode1.length - 1);
                const nodeString2 = domNode2.slice(0, domNode2.length - 1);
                const nodeNumber1 = Number(nodeString1);
                const nodeNumber2 = Number(nodeString2);
                const tempValue1 = await weatherModule.convertToFahrenheit(nodeNumber1);
                const tempValue2 = await weatherModule.convertToFahrenheit(nodeNumber2);
                const result1 = Math.trunc(tempValue1 * 100) / 100;
                const result2 = Math.trunc(tempValue2 * 100) / 100;
                getHTMLNodes.tempPara.textContent = `${result1}°F`;
                getHTMLNodes.feelTempPara.textContent = `${result2}°F`;
            }
        } catch (error) {
            console.log(error);
        }
    }

    const displayCelsius = async function () {
        try {
            const domNode1 = getHTMLNodes.tempPara.textContent;
            const domNode2 = getHTMLNodes.feelTempPara.textContent;
            if (domNode1.endsWith("°F") && domNode2.endsWith("°F")) {
                const nodeString1 = domNode1.slice(0, domNode1.length - 2);
                const nodeString2 = domNode2.slice(0, domNode2.length - 2);
                const nodeNumber1 = Number(nodeString1);
                const nodeNumber2 = Number(nodeString2);
                const tempValue1 = await weatherModule.convertToCelsius(nodeNumber1);
                const tempValue2 = await weatherModule.convertToCelsius(nodeNumber2);
                const result1 = Math.trunc(tempValue1 * 100) / 100;
                const result2 = Math.trunc(tempValue2 * 100) / 100;
                getHTMLNodes.tempPara.textContent = `${result1}℃`;
                getHTMLNodes.feelTempPara.textContent = `${result2}℃`;
            }
        } catch (error) {
            console.log(error);
        }
    }

    const displayWeather = function () {
        displayWeatherLocation(getHTMLNodes.locationPara);
        displayWeatherTemperature(getHTMLNodes.tempPara);
        displayWeatherDescription(getHTMLNodes.descPara);
        displayWeatherFeelsLike(getHTMLNodes.feelTempPara);
        displayWeatherIcon(getHTMLNodes.iconImg);
        displayWeatherGif(getHTMLNodes.iconImg);
        getHTMLNodes.searchBarInput.value = "";
    }

    const displayDate = async function () {
        const date = await weatherModule.getDate();
        getHTMLNodes.dateTimePara.textContent = date;
    }
    
    return{
        displayWeather,
        displayFahrenheit,
        displayCelsius,
        displayDate
    }
})();

export{domModule};