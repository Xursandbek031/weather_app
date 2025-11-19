const weather_info = document.querySelector(".weather_info")
const my_form = document.querySelector(".my_form")

const getData = async (city) => {
    const request = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ead45831b745968253da7746281a136a`)
    if (request.status != 200) {
        throw new Error("Error" + request.status)
    }
    const data = await request.json()
    console.log(data);
    return data
}

const UI = (weather) => {
    weather_info.innerHTML = `
        <h2>${weather.name}, ${weather.sys.country}</h2>
        <h4>${weather.weather[0].main}</h4>
        <h1>${Math.round(weather.main.temp)} &deg C</h1>
        <h3>${Math.round(weather.wind.speed)} km/h</h3>
    `
}

my_form.addEventListener('submit', (e) => {
    e.preventDefault()
    const city = my_form.city.value.trim()
    getData(city)
        .then(data => UI(data))
        .catch(err => weather_info.innerHTML = `<p>${err.message}</p>`)
})

// ead45831b745968253da7746281a136a
// const request = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=xonqa&units=metric&appid=ead45831b745968253da7746281a136a`)