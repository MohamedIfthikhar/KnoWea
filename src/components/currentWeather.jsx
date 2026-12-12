import './components.css'

function CurrentWeather({ humidity, precipitation, windspeed }){

    
    return(
    <div className='current-weather'>
        <div className='current-card'>
            <h1 className='current-index'>Humidity</h1>
            {humidity?<h3>{humidity} %</h3>:<h3>no data</h3>}
            
        </div>
        <div className='current-card'>
            <h1 className='current-index'>Precipitation</h1>
            {precipitation!=null && precipitation != undefined?<h2>{precipitation} %</h2>:<h3>no data</h3>}
        </div>
        <div className='current-card'>
            <h1 className='current-index'>Wind Speed</h1>
            {windspeed?<h3>{windspeed} km/hr</h3>:<h3>no data</h3>}
        </div>
    </div>
    );
}
export default CurrentWeather