import React, { useState,useEffect } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import weather_icon from '../assets/weather.png'
import cloudy_icon from '../assets/cloudy.png'
import sun_icon from '../assets/sun.png'
import wind_icon from '../assets/wind.png.png'
import humidity_icon from '../assets/humidity.png'

const weather = () => {
    const [weatherData, setWeatherData]= useState(null);
    const allIcons = {
        "01d": sun_icon,
        "01n": sun_icon,
        "02d": cloudy_icon,
        "02n": cloudy_icon,
    };

const[city,setcity] = useState("");

    const search = async (city) => {
        if(city === ""){
            alert("Enter city name");
            return;
        }
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            const response  = await fetch(url);
            const data = await response.json();

            if(!response.ok){
                alert(data.message);
                return;
            }

            console.log(data);
            const icon = allIcons[data.weather[0].icon] || sun_icon;
            setWeatherData({
               humidity: data.main.humidity,
               windSpeed: data.wind.speed,
               temperature: Math.floor(data.main.temp),
               location: data.name,
               icon: icon
            });
        } catch (error) {
            setWeatherData(null);
            console.error("Error fetching weather:",error);
        }
    }; 

    useEffect(()=>{
        search("Delhi");
    },[])

    return (
        <div className='weather'>
            <div className='search-bar'>
                <input type="text" placeholder='search city' value={city} onChange={(e) => setcity(e.target.value)} onKeyDown={(e)=> e.key === "Enter" && search(city) } />
            <img src={search_icon} alt="search"  className=''  onClick={()=> search(city)}/>
            </div>
            {weatherData&&(
            <>
             
            <img src={weatherData.icon} alt="weather icon" className='weather-icon' />
            <p className='temperature'>{weatherData.temperature}°C</p>
            <p className='location'>{weatherData.location}</p>
            <div className="weather-data">
                <div className="col">
                    <img src={humidity_icon} alt="" />
                </div>
                <p>{weatherData.humidity} %</p>
                <span>Humidity</span>
            </div>
            <div className="col">
                <img src={wind_icon} alt="" />
                <div>
                    <p>{weatherData.windSpeed} km/h</p>
                    <span>Wind Speed</span>
                </div>
            </div>
            </>
            )}
        </div>
    );
};

export default weather;
