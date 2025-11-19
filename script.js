const API = 'http://goweather.xyz/weather/Berlin'
const weather_info = document.querySelector(".weather_info")
const my_form = document.querySelector(".my_form")

const getData = async (city) => {
    const request = await fetch(`https://goweather.xyz/weather/${city}`)
    if (request.status != 200) {
        throw new Error("Error" + request.status)
    }
    const data = await request.json()
    console.log(data);
    return data
}

const UI = (weather, name) => {
    weather_info.innerHTML = `
        <h2>${name}</h2>
        <h4>${weather.description}</h4>
        <h1>${weather.temperature}</h1>
        <h3>${weather.wind}</h3>
    `
}

my_form.addEventListener('submit', (e) => {
    e.preventDefault()
    const city = my_form.city.value.trim()
    getData(city)
        .then(data => UI(data, city))
        .catch(err => weather_info.innerHTML = `<p>${err.message}</p>`)
})

// ead45831b745968253da7746281a136a
// const request = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=xonqa&units=metric&appid=ead45831b745968253da7746281a136a`)