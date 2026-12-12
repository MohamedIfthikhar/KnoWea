import { useEffect, useState } from 'react'
import CurrentWeather from './components/currentWeather.jsx'
import TimeRegion from './components/timeRegion.jsx'
import ForecastRegion from './components/forecastRegion.jsx'
import WeatherSummary from './components/weatherSummary.jsx'
import {get_weather, get_coordinates} from './script.js'

import './App.css'



function App() {

//USESTATES
const [city, setCity] = useState("");
const [submittedcity, setSubmittedCity] = useState("Unknown");
const [weather, setWeather] = useState(null);
const [showSearch, setShowSearch] = useState(false);
const [errormsg, setErrorMsg] = useState(null);

//INCASE OF ERRORS(HANDLING ERROR TIMEOUT)
useEffect(()=>{
  if(errormsg===null) return;

  const timer = setTimeout(()=>{
    setErrorMsg(null)
  }, 3000)
  return ()=> clearTimeout(timer)
}, [errormsg])

//HANDLES SUBMIT OF CITY
async function handle_Submit(e){

e.preventDefault()
const searchCity = city;

const coordinates = await get_coordinates(searchCity);
if(coordinates){

const weatherData = await get_weather(coordinates.latitude, coordinates.longitude);
setWeather(weatherData);

setSubmittedCity(coordinates.name);
console.log(weatherData);

setShowSearch(false);
setCity("");
}

else{
  setErrorMsg("city could not be found :(");
}console.log(errormsg);
}

//DESTRUCTURING OF THE WEATHER DATA
const { current:{temperature_2m:temperature , relative_humidity_2m:humidity, precipitation, wind_speed_10m:windspeed
          , weather_code, is_day} = {}, daily:{time:date, temperature_2m_max:temperature_max, temperature_2m_min:temperature_min, weather_code:code} = {}, timezone } = weather || {}
 
  return (
    <div className={is_day === 1? 'app day':'app night'}>
    {errormsg&&(<div className='error-display'>{errormsg}</div>)}
     <div className="top-region">

        <form className = "search-area" onSubmit={(e) => handle_Submit(e)} style={{display:showSearch?'flex':'none'}}>
          <input className = "input-area" type="text" placeholder='Enter city name' value={city} required
            onChange={(e)=>{
              setCity(e.target.value)
            }} 
             />
          <button type='submit' className='sub-btn'>Search</button>
        </form>

        <WeatherSummary city = {submittedcity}temperature = {temperature} weather_code = {weather_code} btnclick = {()=>setShowSearch(!showSearch)}/>
        <TimeRegion timezone = {timezone} dateArr = {date}/>
     </div>
     <div className='bottom-region'>
        <CurrentWeather humidity = {humidity} precipitation = {precipitation} windspeed = {windspeed}/>
        <ForecastRegion date = {date} tempMax = {temperature_max} tempMin = {temperature_min} code = {code}/>
     </div>
     
    </div>
  )
}

export default App
