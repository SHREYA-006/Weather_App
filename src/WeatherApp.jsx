import { useStepperContext } from '@mui/material/Stepper'
import InfoBox from './InfoBox'
import SearchBox from './SearchBox'
import { useState } from 'react'
export default function WeatherApp(){

    const [weatherInfo,setWeatherInfo] = useState({
        city : "jaipur",
        feelsLike : 32.17,
        humidity : 10,
        temp : 34.81,
        tempMax : 34.81,
        tempMin : 34.81,
        wether : "clear sky"
    });

    let newWeatherInfo = (result)=>{
        setWeatherInfo(result);
    }

    return (
        <div style={{textAlign:"center"}}>
            <h2>Weather App by Shreya</h2>
            <SearchBox newWeatherInfo={newWeatherInfo}></SearchBox>
            <InfoBox info={weatherInfo}></InfoBox>
        </div>
    )
}