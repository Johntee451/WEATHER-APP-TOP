const apiModule = (function () {

    const fetchWeatherData = async function (searchedItem) {
        try {
            const weatherDataObject = {};
            const weatherData = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchedItem}?key=YBHJY5M66XS7MKBKFJBP22XBQ`);
            const weatherDataJSONed = await weatherData.json();
            const searchedItemLatitude = weatherDataJSONed.latitude
            const searchedItemLongitude = weatherDataJSONed.longitude
            const countryInfo = await fetch(`https://api-bdc.io/data/reverse-geocode-client?latitude=${searchedItemLatitude}&longitude=${searchedItemLongitude}&localityLanguage=en`);
            const countryInfoJSONed = await countryInfo.json();
            const countryName = await countryInfoJSONed.countryName;
            const countryCity = await countryInfoJSONed.city;
            const location = `${countryCity}, ${countryName}`;
            const temperature = await weatherDataJSONed.days[0].temp;
            const description = await weatherDataJSONed.days[0].description;
            const feelsLike = await weatherDataJSONed.days[0].feelslike;
            const icon = await weatherDataJSONed.days[0].icon;
            const gif = await `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/58c79610addf3d4d91471abbb95b05e96fb43019/SVG/4th%20Set%20-%20Color/${icon}.svg`;
    
            weatherDataObject.location = location;
            weatherDataObject.temperature = temperature;
            weatherDataObject.description = description;
            weatherDataObject.feelsLike = feelsLike;
            weatherDataObject.icon = icon;
            weatherDataObject.gif = gif;
    
            return(weatherDataObject);
            
        } catch (error) {
            console.log(error);
            return error;
        }
    }

    const fetchDateData = async function () {
        try {
            const dateData = await fetch(`https://timezone.abstractapi.com/v1/current_time/?api_key=954552d0718548db8e8bd846018e9da7&location=Nigeria`);
            const dateDataJSONed = await dateData.json();
            const date = await dateDataJSONed.datetime;
            const rawDate = await new Date(date);
            const longFormat = new Intl.DateTimeFormat('en-US', {
                dateStyle: 'full'
            }).format(rawDate);

            return(longFormat);

        } catch (error) {
            console.log(error);
            return error;
        }
    }

    return{
        fetchWeatherData,
        fetchDateData
    }
})();

export{apiModule};