import './components.css'
import { get_localTime, get_formatted_date } from '../script';
import { useEffect, useState } from 'react';


function TimeRegion({timezone}){

    const [time, setTime] = useState('');
    const [fulldate, setDate] = useState('');

//FOR DATE UPDATION
    useEffect(()=>{
        const parts= new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday:'long',
            day: 'numeric',
            month:'numeric',
            year:'numeric'
        }).formatToParts(new Date());

        const map = Object.fromEntries(parts.map(part =>[part.type, part.value]));

        const dateStr = `${map.year}-${map.month}-${map.day}`
        const fdate = get_formatted_date(dateStr, 'long');
        setDate(`${map.weekday}, ${fdate} ${map.year}`)
    }, [timezone]);

//FOR TIME UPDATION
    useEffect(()=>{

    const update = ()=>{ 
       const ftime = get_localTime(timezone);
        setTime(ftime);
    }

    update();
    const timer = setInterval(update, 1000)

    return ()=> clearInterval(timer)
    }, [timezone]);
    

    return(
    <div className='time-region'>
        <h1 className='time'>{time}</h1>
        <h4 className='date'>{fulldate}</h4>
    </div>
    );
}
export default TimeRegion