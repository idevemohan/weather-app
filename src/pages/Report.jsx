import React, { useState } from "react";
import axios from "axios"
import logo from "../assets/cloudy.png"

const Report = () => {

    const [city, setCity] = useState("")
    const [weather, setWeather] = useState("")
    const [temperature, setTemperature] = useState("")
    const [humidity, setHumidity] = useState("")
    const [windspeed, setWindspeed] = useState("")

    function getBackground() {
        switch (weather){
            case "Clear": return "bg-[url('./assets/sunny.jpg')]";
            case "Clouds": return "bg-[url('./assets/bgimg4.jpg')]";
            case "Rain": return "bg-[url('./assets/rainy.jpg')]";
            case "Snow": return "bg-[url('./assets/snow.jpg')]";
            default: return "bg-[url('./assets/bgimg4.jpg')]";
        }
    }

        function handleCity(event) {
            setCity(event.target.value)
        }

        function getWeather() {
            var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=33e9957de8b6069f56c138fabf473818`)
            weatherData.then(function (success) {

                setWeather(success.data.weather[0].main)
                setTemperature(success.data.main.temp)
                setHumidity(success.data.main.humidity)
                setWindspeed(success.data.wind.speed)


            })
        }
        return (

            <div className={`${getBackground()} h-screen bg-cover w-full bg-center flex flex-col items-center justify-center`}>
                <div className=" text-white border backdrop-blur-lg rounded-xl mx-auto p-10 w-[500px] ">
                    <h1 className="text-4xl font-bold flex gap-2">
                        Weather Report  <img src={logo} alt="App logo" className="h-10 w-10" />
                    </h1>
                    <h4 className="text-2xl mt-4">Let the weather be your guide!!</h4>
                    <div>
                        <input onChange={handleCity} type="text" placeholder="Enter city name" className="text-blue-700 text-xl mt-6 rounded-lg p-3 outline-none border border-blue-400" />
                        <button onClick={getWeather} className="text-xl ml-4 border rounded-lg p-2 hover:bg-white hover:text-blue-700">Get Report</button>

                        <div className="mt-6 ">
                            <h1 className="mt-2 text-2xl"><b>Weather 🌦️:</b> {weather}</h1>
                            <p className="mt-2 text-2xl"><b>Temperature 🌡️:</b>{temperature}</p>
                            <p className="mt-2 text-2xl"><b>Humidity :</b>{humidity}</p>
                            <p className="mt-2 text-2xl"><b>Wind Speed :</b>{windspeed}</p>

                        </div>
                    </div>


                </div>

            </div>
        )
    }

    export default Report