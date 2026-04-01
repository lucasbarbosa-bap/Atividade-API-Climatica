const apiKey= '817a06ecd32aaec1df7b217d049849ea'


async function getWeather(city) {
    try {
        const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=pt_br`
        );

        if (!response.ok) {
            throw new Error('Cidade não encontrada');
        }

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        showError(error.message);
    }
}



function displayWeather(data) {
    const weatherDisplay = document.getElementById('weatherDisplay');

    weatherDisplay.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperatura: ${data.main.temp}°C</p>
        <p>Condição: ${data.weather[0].description}</p>
        <p>Umidade: ${data.main.humidity}%</p>
    `;
}

function showError(message) {
    const weatherDisplay = document.getElementById('weatherDisplay');
    weatherDisplay.innerHTML = `<p style="color:red;">${message}</p>`;
}

document.getElementById('getWeatherBtn').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;

    if (city === '') {
        showError('Digite uma cidade!');
        return;
    }

    getWeather(city);
});