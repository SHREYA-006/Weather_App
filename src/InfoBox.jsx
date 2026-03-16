import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import cloudImg from "./assets/cloud.jpg";
import rainImg from "./assets/rain.jpg";
import clearImg from "./assets/clear.jpg";
import hazeImg from "./assets/haze.webp";

export default function InfoBox({info}){

    let weather = info.wether.toLowerCase();
    let imgUrl="";

    if (weather.includes("clouds")) {
        imgUrl = cloudImg;
    } 
    else if (weather.includes("rain")) {
        imgUrl = rainImg;
    } 
    else if (weather.includes("clear")) {
        imgUrl = clearImg;
    } 
    else if (weather.includes("haze") || weather.includes("mist")) {
        imgUrl = hazeImg;
    } 
    else {
        imgUrl = "https://openweathermap.org/img/wn/02d@4x.png";
    }
    
    return(
        <div className="infoBox">
            <h1>"{info.wether}" in {info.city}</h1>
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={imgUrl}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={'span'}>
                        <p>Temperature = {info.temp}&deg;C</p>
                        <p>Maximum Temperature = {info.tempMax}</p>
                        <p>Minimum Temperature = {info.tempMin}</p>
                        <p>Humidity = {info.humidity}</p>
                        <p>Feels Like = {info.feelsLike}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
            </div>
        </div>
    )
}