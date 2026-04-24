import { apiModule } from "./api.js";

const weatherModule = (function () {

    const getWeatherLocation = async function (searchedItem) {
        try {
            const location = await apiModule.fetchWeatherData(searchedItem);
            return (location.location);
        } catch (error) {
            return error;
        }
    }

    const getWeatherTemperature = async function (searchedItem) {
        try {
            const temperature = await apiModule.fetchWeatherData(searchedItem);
            return (temperature.temperature);
        } catch (error) {
            return error;
        }
    }

    const getWeatherDescription = async function (searchedItem) {
        try {
            const description = await apiModule.fetchWeatherData(searchedItem);
            return (description.description);
        } catch (error) {
            return error;
        }
    }

    const getWeatherFeelsLike = async function (searchedItem) {
        try {
            const feelsLike = await apiModule.fetchWeatherData(searchedItem);
            return (feelsLike.feelsLike);
        } catch (error) {
            return error;
        }
    }

    const getWeatherIcon = async function (searchedItem) {
        try {
            const icon = await apiModule.fetchWeatherData(searchedItem);
            return (icon.icon);
        } catch (error) {
            return error;
        }
    }

    const getWeatherGif = async function (searchedItem) {
        try {
            const gif = await apiModule.fetchWeatherData(searchedItem);
            return (gif.gif);
        } catch (error) {
            return error;
        }
    }

    const getDate = async function () {
        try {
            const date = await apiModule.fetchDateData();
            return (date);
        } catch (error) {
            return error;
        }
    }

    const convertToFahrenheit = async function (tempValue) {
        try {
            const param1 = 9/5;
            const param2 = 32;
            const convertedResult = await (tempValue * param1) + param2;
            return (convertedResult);
        } catch (error) {
            return error;
        }
    }

    const convertToCelsius = async function (tempValue) {
        try {
            const param1 = 5/9;
            const param2 = 32;
            const convertedResult = await (tempValue - param2) * param1;
            return (convertedResult);
        } catch (error) {
            return error;
        }
    }
    
    return{
        getWeatherLocation,
        getWeatherTemperature,
        getWeatherDescription,
        getWeatherFeelsLike,
        getWeatherIcon,
        getWeatherGif,
        convertToFahrenheit,
        convertToCelsius,
        getDate
    }
})();

export{weatherModule};