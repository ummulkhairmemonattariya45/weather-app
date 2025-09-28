let apikey = "dcaf028eba2b955a648e02219c8b6347";

function getWeather() {
    let city = document.getElementById("city").value.trim();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            if (data.cod != 200) {
                document.getElementById("result").innerHTML = `❌ City not found: ${data.message}`;
            } else {
                document.getElementById("result").innerHTML = `
                    <h2>Weather in ${data.name}</h2>
                    🌡 Temperature: ${data.main.temp} °C <br>
                    💧 Humidity: ${data.main.humidity}% <br>
                    ☁ Condition: ${data.weather[0].main}
                `;
            }
        })
        .catch(error => {
            document.getElementById("result").innerHTML = "⚠ An error occurred: " + error;
        });
}


