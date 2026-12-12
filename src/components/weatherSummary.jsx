import './components.css'
import { get_code } from '../script';
import location_icon from '../assets/location-icon.png';
function WeatherSummary({city, temperature, weather_code, btnclick}){
    
    
    return(
    <div className='weather-summary'>
        <h1 className='display-city'>{city}</h1>
        {temperature?<h1>{temperature} ℃</h1>:<h1>no data</h1>}
        {weather_code!=null && weather_code != undefined?<h1>{get_code(weather_code)}</h1>:<h1>no data</h1>}
        <span className='location-space' >
            <img className = 'location-icon' src={location_icon} alt="" />
            <button className = "change-location" onClick={btnclick}>change location</button>
        </span>
		
    </div>
    );
   
}
export default WeatherSummary