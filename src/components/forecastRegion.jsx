import './components.css'
import { get_code, get_formatted_date } from '../script';

function ForecastRegion({date, tempMax, tempMin, code}){
    let tempAvg = []
    if(tempMax){
    tempAvg = tempMax.slice(1).map((item, index)=>{
       return Math.round((item+tempMin[index])/2);
    })}

    const cardarr = tempAvg.map((item, index)=>{
        let tempdate = date[index +1]
        let weather = get_code(code[index+1])
        return({"date": tempdate, "tempAvg":item, "weather":weather})
    })
    return(
    <div className='forecast-region'>
        <div className = "index">
            <p>Day</p>
            <p>Avg temp</p>
            <p>Weather</p>
        </div>
        {cardarr.map((item, index)=>(
            <Card key = {index} date = {get_formatted_date(item.date, 'short')} tempAvg = {item.tempAvg} weather = {item.weather}/>
        ))}
        
    </div>
    );
}
function Card({date, tempAvg:temp, weather}){
    return(
        <div className = "card">
        <p>{date}</p>
        <p>{temp} ℃</p>
        <p>{weather}</p>
        </div>
    );
}
export default ForecastRegion