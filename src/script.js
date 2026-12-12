
//GETS THE COORDINATES FROM TYPED CITY NAME[get_coordinates(cityName)]

export async function get_coordinates(city){
    const baseURL = "https://geocoding-api.open-meteo.com/v1/search";
    const params = new URLSearchParams({
        name: city,
        count:1,
        language:'en',
        format:"json"
    });
    const URL = `${baseURL}?${params}`;
    console.log(URL);

	try{
    const response = await fetch(URL);
    const data = await response.json();
	console.log(data.results)
    return data.results[0];
	}
	catch(error){
		return
	}
}

//GETS THE WEATHERDATA FROM FORECAST [get_weather(latitude, longitude)]

export async function get_weather(latitude, longitude){
    const baseURL = "https://api.open-meteo.com/v1/forecast"
    const params = new URLSearchParams({
        latitude:latitude,
        longitude:longitude,
        daily: ["weather_code", "temperature_2m_max", "temperature_2m_min"],
        current: ["temperature_2m", "relative_humidity_2m", "precipitation", "wind_speed_10m", "weather_code", "is_day"],
	    timezone: "auto",
        forecast_days: 4
    });
    const URL = `${baseURL}?${params}`
    console.log(URL)
    
    const response = await fetch(URL);
    const data = await response.json();
    return data;
}

//GETS THE WEATHER FROM WEATHER CODE [get_code(weatherCode)]
export function get_code(code){

    const weatherCodes = {
	"0": "Clear sky",
	"1": "Mainly clear",
	"2": "Partly cloudy",
	"3": "Overcast",
	"45": "Fog",
	"48": "Depositing rime fog",
	"51": "Light drizzle",
	"53": "Moderate drizzle",
	"55": "Dense drizzle",
	"56": "Light freezing drizzle",
	"57": "Dense freezing drizzle",
	"61": "Slight rain",
	"63": "Moderate rain",
	"65": "Heavy rain",
	"66": "Light freezing rain",
	"67": "Heavy freezing rain",
	"71": "Slight snowfall",
	"73": "Moderate snowfall",
	"75": "Heavy snowfall",
	"77": "Snow grains",
	"80": "Slight rain showers",
	"81": "Moderate rain showers",
	"82": "Violent rain showers",
	"85": "Slight snow showers",
	"86": "Heavy snow showers",
	"95": "Thunderstorm",
	"96": "Thunderstorm with slight hail",
	"97": "Heavy thunderstorm",
	"99": "Thunderstorm with heavy hail"
}
return (weatherCodes[code])
}

//GETS THE FORMATTED DATE IN (LIKE: 13th Aug) [get_formatted_date(date:str)]
export function get_formatted_date(dateString, fmonth){
	const date = new Date(`${dateString}T00:00:00`)
	const month = date.toLocaleString('en-US', {month:fmonth})

	const day = date.getDate();
	const getDatePostfix = (n)=>{
		if(n>3 && n<21) return "th"
		switch(n%10){
			case 1:
				return "st"
			case 2:
				return "nd"
			case 3:
				return "rd"
			default:
				return "th"
		}
	};

	return `${day}${getDatePostfix(day)} ${month}`
}

//GETS THE LOCAL TIME WITH IANATimeZone string [get_localTime(ianaTimeZone:str)]

export function get_localTime(timezone){
	const instance = new Date()
	return instance.toLocaleTimeString('en-US', {
		timeZone:timezone,
		hour:'2-digit',
		minute:'2-digit',
		hour12: true
	})

}