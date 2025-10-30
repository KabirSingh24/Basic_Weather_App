import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import  './InfoBox.css';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({info}){
//     let [info,setInfo]=useState({""});
    const INIT_URI="https://plus.unsplash.com/premium_photo-1669809948017-518b5d800d73?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400";


    const HOT_URL="https://images.unsplash.com/photo-1517439655387-0ca8990fb019?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTUxfHxob3QlMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=400";
    const RAIN_URL="https://images.unsplash.com/photo-1603304851397-2ba2ea6eabdf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHJhaW55JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=400";
    const COLD_URL="https://images.unsplash.com/photo-1641672222794-536ad524a929?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=400";

    return (
        <div className="InfoBox">
            <div className="card">
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia sx={{ height: 250 }} image={info.humidity>85?RAIN_URL: info.temp>15 ? HOT_URL:COLD_URL} title="green iguana"/>
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                                        {info.city}
                                        {info.humidity>85?<ThunderstormIcon />: info.temp>15 ?<SunnyIcon />:<AcUnitIcon />}
                        </Typography>
                        <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary' }}>
                            <p>Temperature= {info.temp}&deg;C</p>
                            <p>Humidity= {info.humidity}</p>
                            <p>Max_Temperature= {info.tempMax}&deg;C</p>
                            <p>Min_Temperature= {info.tempMin}&deg;C</p>
                            <p>The Weather can be described as <b>{info.weather}</b> and FeelsLike= {info.feelsLike}&deg;C</p>
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        </div>
    );

}