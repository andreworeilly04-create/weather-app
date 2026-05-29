'use client'
import { WeatherData } from '@/types/weather';
import dynamic from 'next/dynamic';
import './globals.css'

const WeatherChart = dynamic(() => import('./components/WeatherChart'), {
  ssr: false,
});



export default function Home() {
  return (
    <>
      <div className="search__location--container">
        <input className="search__location" type="text" placeholder="Search City, State, etc"></input>
      </div>
      <div className="city__container">
        <h1 className="city_and_state">Atlanta Georgia</h1>
        <h3 className="temperature">25&deg; F</h3>
        <p className="condition">snow</p>
        <p className="updated">Updated as of 7:08 PM</p>
      </div>
      <div className="status__container">
        <h3 className="feels_like">Feels Like: 17&deg;F </h3>
        <h3 className="wind">Wind: 8mph</h3>
        <h3 className="visibility">Visibility: 9.9 mi</h3>
        <h3 className="barometer">Barometer: 30.09 in</h3>
        <h3 className="humiditity">Humiditity: 46%;</h3>
        <h3 className="dew_point">Dew Point: 12&deg;F</h3>
      </div>
      <div className="daily__container">
        <h2 className="daily">Daily</h2>
        <div className="forecast__container">
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
          <div className="forecast">
            <p className="day">Thu 24</p>
            <p className="temperature">36&deg;F</p>
            <p className="weather__condition">Mostly Sunny</p>
          </div>
        </div>
      </div>
      <h2 className="hourly">Hourly</h2>
      <div className="hourly-container">
        <div className="hourly-card">
          <WeatherChart />
          <div className="hours__container">
            <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
             <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
             <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
              <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
              <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
              <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
              <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
              <div className="hours">
            <span className="hourly-time">3 PM</span>
            <span className="hourly-time">95&deg;</span>
            </div>
              
          </div>
        </div>

      </div>
    </>
  );
}
