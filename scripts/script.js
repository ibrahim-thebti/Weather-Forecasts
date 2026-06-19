let wlcmBtn = document.querySelector("#wlcm");
let wlcmSection = document.querySelector(".welcome");
let weatherSection = document.querySelector(".weather");
wlcmBtn.addEventListener("click",()=>{
    wlcmSection.classList.add("off");
    setTimeout(() => {
        weatherSection.classList.remove("off");
    }, 700);

})
let searchBtn = document.querySelector(".search");
let weatherBox = document.querySelector(".weatherBox");
let error = document.querySelector(".error");
let weatherId = document.getElementById("weather");
searchBtn.addEventListener("click",()=>{
    let cityName = document.getElementById("location").value.trim();
    let apiKey = "de3787d8ca19f510b96614bfbe00d5c4";
    let timeAnimation = 200;
    function animate(item){
        console.log(timeAnimation);
            item.style.transition = "none";
            item.style.opacity = "0";
            item.style.transform = "translateY(-20px)";
            setTimeout(() => {
            item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
            }, timeAnimation);
            timeAnimation+=70;
    }
    async function getWeather(cityName){
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
        const response = await fetch(url);
        if(response.ok){
            weatherBox.classList.remove("off");
           error.classList.add("off");
           weatherId.style.height="500px";
            const data = await response.json();
            let cityZone = document.getElementById("city_name");
            animate(cityZone);
            cityZone.innerHTML = data.name;
            let tempZone = document.getElementById("temp");
            animate(tempZone);
            tempZone.innerHTML=Math.round(data.main.temp)+"°";
            let condZone = document.getElementById("status");
            animate(condZone);
            condZone.innerHTML=data.weather[0].main;
            const backgrounds = {
                Thunderstorm: "thunderstorm.png",
                Drizzle: "shower rain.png",
                Rain: "rain.png",
                Snow: "snow.png",
                Mist: "mist.png",
                Smoke: "mist.png",
                Haze: "mist.png",
                Dust: "mist.png",
                Fog: "mist.png",
                Sand: "mist.png",
                Ash: "mist.png",
                Squall: "rain.png",
                Tornado: "thunderstorm.png",
                Clear: "clear sky.png",
                Clouds: "broken clouds.png"};
            let imgZone = document.getElementById("condition");
            animate(imgZone);
            imgZone.style.backgroundImage = `url('../images/${backgrounds[data.weather[0].main]}')`;
            let detailsZone = document.getElementById("details");
            animate(detailsZone);
            let humZone = document.getElementById("hum_value");
            animate(humZone);
            humZone.innerHTML=data.main.humidity+"%";
            let windZone = document.getElementById("wind_value");
            animate(windZone);
            windZone.innerHTML=Math.round(data.wind.speed)+" km/h";
        }
        else{
            let errorZone = document.getElementById("error");
            animate(errorZone);
           weatherBox.classList.add("off");
           error.classList.remove("off");
           weatherId.style.height="440px";
        }
    }
    getWeather(cityName);
})