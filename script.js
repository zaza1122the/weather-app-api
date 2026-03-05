const apiKey = "d7e603b38a66acd2b8d882cbc0ce150a";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

searchBtn.addEventListener("click", function() {

    const city = cityInput.value.trim();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            console.log(data);

            cityName.textContent = data.name;
            temperature.textContent = "Temperature: " + data.main.temp + "°C";
            description.textContent = data.weather[0].description;

        });

});