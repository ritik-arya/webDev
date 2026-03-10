import TextField from '@mui/material/TextField';
import Buttons from './Button';
import "./SearchBox.css"
import { useState } from 'react';


export default function Search({ updateweather }) {

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "0eb15ad14628e37a30b2a6059bb8e27e"
    let genWheaterInfo = async () => {
        try {
            let responce = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let data = await responce.json();

            let result = {
                city: city,
                temp: data.main.temp,
                tempMax: data.main.temp_max,
                tempMin: data.main.temp_min,
                feelsLike: data.main.feels_like,
                humidity: data.main.humidity,
                weather: data.weather[0].description
            }
          
            return result
        } catch (err) {
            throw err;
        }

    }
    let handleChange = (event) => (

        setCity(event.target.value)
    )
    let handleSubmit = async (event) => {
        try {
            event.preventDefault()
            setCity("")
            let newInfo = await genWheaterInfo();
            updateweather(newInfo)
        } catch (err) {
            setError(true)
            setTimeout(() => {
                setError(false)
            }, 2000)
        }

    }

    return (
        <div className="searchBox">
            <form onSubmit={handleSubmit}  >

                {/* <TextField 
                    required
                    id="city"
                    label="City Name"
                    value={city}
                    onChange={handleChange}
                    sx={{
                        width: "00px",
                        "& .MuiOutlinedInput-root": {
                            borderRadius: "50px",   // round shape
                            backgroundColor: "#f1f3f4",
                            paddingLeft: "10px"
                        },
                        "& .MuiOutlinedInput-notchedOutline": {
                            border: "none"          // border remove
                        }
                    }}
                /> */
                    <input type="text"
                        // required
                        id="city"
                        placeholder="Search city..."
                        value={city}
                        onChange={handleChange}
                        style={{
                            width: "300px",
                            padding: "12px 20px",
                            marginLeft:"90px",
                            borderRadius: "50px",
                            border: "1px solid #dfe1e5",
                            outline: "none"
                            
                        }}
                    />}
                <Buttons />
            </form>
            {error && <p style={{ color: "red", fontWeigth: 0.7 }}>No such place are exists</p>}
        </div>
    )
}