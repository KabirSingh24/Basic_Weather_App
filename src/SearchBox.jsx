import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import {useState} from "react";


export default function SearchBox({updateInfo}){
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="1af175cc3a5ed96962ea53c3405b5d25"
    let [city,setCity]=useState("");
    let [err,setErr]=useState(false);

    let getWeatherInfo=async ()=>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse= await response.json();
            let result={
                city:city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            }
            setErr(false);
            return result;
        }catch(err){
            throw err;
        }
    };

    let handleChange=(event)=>{
        setCity(event.target.value);
    }
    let handleSubmit=async (event)=>{
        try{
            event.preventDefault();
            console.log(city);
            setCity("");
            let result=await getWeatherInfo();
            updateInfo(result);
        }catch(err){
            setErr(true);
        }
    }

    return (
        <div className="searchBox">
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="Search City"
                    variant="outlined" required value={city} onChange={handleChange}/>&nbsp;&nbsp;
                <Button variant="contained" type="submit" endIcon={<SendIcon />}>
                        Send
                </Button>
                {err && <div><h1 style={{color:"red"}}>Nai Pata Kudh Janle .!</h1></div>}
            </form>
        </div>

    );

}