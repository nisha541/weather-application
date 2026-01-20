async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "YOUR_API_KEY";

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("temp").innerText =
      "Temperature: " + data.main.temp + "°C";

    document.getElementById("humidity").innerText =
      "Humidity: " + data.main.humidity + "%";

    document.getElementById("condition").innerText =
      "Condition: " + data.weather[0].description;

  } catch (error) {
    alert("City not found");
  }
}
