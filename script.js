document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const searchButton = document.getElementById('search-button');
    const weatherInfo = document.getElementById('weather-info');
    const message = document.getElementById('message');

    const cityName = document.getElementById('city-name');
    const weatherDescription = document.getElementById('weather-description');
    const temperature = document.getElementById('temperature');
    const humidity = document.getElementById('humidity');
    const windSpeed = document.getElementById('wind-speed');
    const weatherIcon = document.getElementById('weather-icon');

    
    const apiKey = '6a7da16a9623360b306641c4cfe056da';

    const fetchWeather = async (city) => {
        if (!city) {
            message.textContent = 'Please enter a city name.';
            message.style.display = 'block';
            weatherInfo.style.display = 'none';
            return;
        }

        message.textContent = 'Fetching weather data...';
        message.style.display = 'block';
        weatherInfo.style.display = 'none';

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            console.log('API Response:', data);

            if (data.cod !== 200) {
                message.textContent = data.message.charAt(0).toUpperCase() + data.message.slice(1);
                message.style.display = 'block';
                return;
            }

            cityName.textContent = data.name;
            weatherDescription.textContent = data.weather[0].description;
            temperature.textContent = `${Math.round(data.main.temp)}°C`;
            humidity.textContent = `${data.main.humidity}%`;
            windSpeed.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
            weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            
            message.style.display = 'none';
            weatherInfo.style.display = 'flex';
            setTimeout(() => {
                weatherInfo.style.opacity = 1;
            }, 10);
        } catch (error) {
            console.error('Error fetching weather data:', error);
            message.textContent = 'Failed to fetch weather data. Please try again.';
            message.style.display = 'block';
        }
    };

    const handleSearch = () => {
        const city = cityInput.value.trim();
        fetchWeather(city);
    };

    searchButton.addEventListener('click', handleSearch);

    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });
});
