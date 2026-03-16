import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
import { useState } from 'react';

export default function SerarchBox({newWeatherInfo}){

    let [city,setCity] = useState("");
    let [error,setError] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;
    
    console.log("URL:", API_URL, "KEY:", API_KEY); // <--- Debug here
    console.log(import.meta.env);

    let getWeatherInfo = async() =>{
        try{
            let response = await fetch(`${API_URL}q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResp = await response.json();
            let res = {
                city : city,
                temp : jsonResp.main.temp,
                humidity : jsonResp.main.humidity,
                feelsLike : jsonResp.main.feels_like,
                tempMin : jsonResp.main.temp_min,
                tempMax : jsonResp.main.temp_max,
                wether : jsonResp.weather[0].description
            }
            console.log(res);
            return res;
        }catch(err){
            throw err;
        }
        
    }

    let handleChange = (event)=>{
        setCity(event.target.value)
    }

    let handleSubmit = async (event)=>{
        try{
            event.preventDefault();
            console.log(city);
            setCity("")
            let newInfo = await getWeatherInfo();
            newWeatherInfo(newInfo)
        }catch(err){
            setError(true)
        }
        
    }

    return <div className='searchBox'>
        <form onSubmit={handleSubmit}>
            <TextField 
                id="city" 
                label="City name" 
                variant="outlined" 
                required
                value={city}
                onChange={handleChange}
            />
            <br></br><br></br>
            <Button variant="contained" type='submit'>Search</Button>
            {error && <p style={{color:"red"}}>No such Place Exist in our API</p> }
        </form>
    </div>
}