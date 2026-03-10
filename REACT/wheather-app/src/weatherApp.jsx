import { useState } from "react"
import Search from "./Search"
import Info from "./Info"
export default function WeatherApp() {

    let [weather, setWeather] = useState({
        city: "Delhi",
        temp: 24.84,
        tempMax: 25.08,
        tempMin: 25.05,
        feelsLike: 25.05,
        humidity: 47,
        weather: "heze"
    })
    let updateweather = (result) => (
        setWeather(result)
    )
    return (
        <>
            <h2 style={{ textAlign: "center" }}>Weather App</h2>
            <div>
                <Search updateweather={updateweather} />
                <Info info={weather} />
            </div>
        </>
    )
}