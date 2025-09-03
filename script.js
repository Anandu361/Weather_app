const API_KEY =  "6e487c67b21eea7c7152d6819fcb90eb";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchbtn");
const error = document.getElementById("errorMessage");
const errorMessage = document.getElementById("errorMessage");

const weatherDisplay = document.getElementById("weatherDisplay");
const loading = document.getElementById("loading");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");
const feelsLike = document.getElementById("feelslike");
const humidity = document.getElementById("humidity");
const windspeed = document.getElementById("windspeed");

console.log(searchBtn)
searchBtn.addEventListener("click", handleSearch)
cityInput.addEventListener("keydown", (event)=>{
  if(event.key==="Enter"){
    handleSearch();
  }
});
function handleSearch() {
  console.log("Button Clicked / Enter Pressed")
  const city = cityInput.value.trim()
  if(!city){
    showError("Please Enter a City!");
    return;
  }

  hideAllSections()
  showLoading()

  fetchWeatherData(city)
}

async function fetchWeatherData(city) {
  try{
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    if(!response.ok){
      if(response.status===404){
        throw new Error("City not found, please check the data.")
      }
      else if(response.status===401){
        throw new Error("Invalid API key")
      }
      else{
        throw new Error("Failed to Fetch Weather Data")
      }
    }
    const data = await response.json();
    displayWeatherData(data);
  }
  catch (e) {
    console.error("Error while fetching the data", e.message)
    hideLoading()
    showError(e.message)
  }
}

function displayWeatherData(data){
  hideLoading();

  const cityNameText = `${data.name}, ${data.sys.country}`;
  const temp = Math.round(data.main.temp);
  const description = data.weather[0].description;
  const feelsLikeTemp = Math.round(data.main.feels_like);
  const humidityValue = data.main.humidity;
  const windSpeedValue = Math.round(data.wind.speed);
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}.png`;

  cityName.textContent = cityNameText;
  temperature.textContent = temp;
  weatherDescription.textContent = description;
  feelsLike.textContent = feelsLikeTemp;
  humidity.textContent = humidityValue;
  windspeed.textContent = windSpeedValue;
  
  const weatherIcon = document.getElementById("weather-icon");
  weatherIcon.src = iconUrl;
  weatherIcon.alt = description;

  showWeatherDisplay();
  cityInput.value = "";
}

function showLoading(){
  loading.classList.remove("hidden")
}

function hideLoading(){
  loading.classList.add("hidden")
}

/**
 * Shows an error message on the screen
 * @param {string} message - The error message to display
 */
function showError(message){
  errorMessage.textContent = message;
  error.classList.remove("hidden")
}

function hideError(message){
  error.classList.add("hidden")
}

function showWeatherDisplay(){
  weatherDisplay.classList.remove("hidden")
}

function hideWeatherDisplay(){
  weatherDisplay.classList.add("hidden")
}

function hideAllSections(){
  hideError();
  hideLoading();
  hideWeatherDisplay();
}

function clearInput(){
  cityInput.value = ""
}