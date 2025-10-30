import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import {useState} from "react";

export default function Weather(){
    const [weatherInfo,setWeatherInfo]=useState({
        city:"MUMBAI",
        feelsLike: 30,
        humidity: 83,
        temp: 26.99,
        tempMax: 26.99,
        tempMin: 25.94,
        weather: "mist"
    });

    let updateInfo =(result)=>{
        setWeatherInfo(result);
    };

    return (
        <div style={{textAlign:"center"}}>
            <h1>Weather App By Kabir</h1>
            <hr></hr>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>

    );

}