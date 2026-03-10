import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import SevereColdIcon from "@mui/icons-material/SevereCold";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import "./cardStyle.css"
export default function Info({ info }) {
    let IMG_URL_SUN = "https://images.unsplash.com/photo-1525490829609-d166ddb58678?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3VufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
    let IMG_URL_Cold = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600";
    let IMG_URL_RAIN = "https://images.unsplash.com/photo-1620385019253-b051a26048ce?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJhaW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600"
    return (
        <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>

                <CardMedia
                    component="img"
                    height="140"
                    image={info.humidity > 75 ? IMG_URL_RAIN : info.temp < 15 ? IMG_URL_Cold : IMG_URL_SUN}
                    alt="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div" style={{ textAlign: "center" }}>
                        {info.city}&nbsp;&nbsp;{info.humidity > 75 ? <ThunderstormIcon /> : info.temp < 20 ? < SevereColdIcon /> : <WbSunnyIcon />}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <p>Temperature={info.temp}&deg;C</p>
                        <p>Humidity={info.humidity}</p>
                        <p>Min Temp={info.tempMin}</p>
                        <p>Max Temp={info.tempMax}</p>
                        <p>Weather can be described as {info.weather} and feels like {info.feelsLike}</p>
                    </Typography>
                </CardContent>

            </Card>

        </div>
    )
}