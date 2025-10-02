const APIkey = "628972b973fb2a4cd6faf3220ad159b1";
const search = document.getElementById("search");
const form = document.getElementById("form");
const weather = document.getElementById("Weather");

const getWeather = async () => {
  let city = search.value;
  if (city === "") {
    alert("Enter City name");
    return;
  }

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}&units=metric`;
  const response = await fetch(url);
  const data = await response.json();
  console.log("API Response:", data); 
    return showWeather(data);
};

const showWeather = (data) => {
  if (data.cod !== 200) {
    weather.innerHTML = `<h3>${data.message}</h3>`;
    return;
  }

    const icon = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`

  weather.innerHTML = `
   <div>
   <img src="${icon}" alt="Weather Icon">
    </div>
    <div>
      <h2>${data.name}</h2>
      <h3>${data.main.temp} °C</h3>
      <h4>${data.weather[0].description}</h4>
    </div>
  `;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getWeather(search.value);
  

});
