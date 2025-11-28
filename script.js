const API_KEY = "DEMO_KEY"; 
const API_URL = "https://api.nasa.gov/planetary/apod";

const apod = document.getElementById("apod");
const searchBtn = document.getElementById("searchBtn");
const dateInput = document.getElementById("dateInput");
const favBtn = document.getElementById("favBtn");
const favoritesList = document.getElementById("favorites");

fetchAPOD();

function fetchAPOD(date = "") {

    let url = `${API_URL}?api_key=${API_KEY}`;
    if (date) url += `&date=${date}`;

    fetch(url)
        .then(response => response.json())
        .then(data => mostrarAPOD(data))
        .catch(error => console.error(error));
}

function mostrarAPOD(data) {

    apod.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.date}</p>
        ${data.media_type === "image"
            ? `<img src="${data.url}">`
            : `<iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`
        }
        <p>${data.explanation}</p>
    `;

    apod.dataset.apod = JSON.stringify(data);
}

searchBtn.addEventListener("click", () => {

    const selectedDate = dateInput.value;
    const today = new Date().toISOString().split("T")[0];

    if (!selectedDate) {
        alert("Recuerda que debes seleccionar la fecha antes de buscar");
        return;
    }

    if (selectedDate > today) {
        alert("¡Oops! Recuerda que no se permiten fechas futuras");
        return;
    }

    fetchAPOD(selectedDate);
});

favBtn.addEventListener("click", () => {

    const data = apod.dataset.apod;
    if (!data) return;

    let favorites = JSON.parse(localStorage.getItem("apodFavorites")) || [];
    const parsed = JSON.parse(data);
    if (favorites.some(item => item.date === parsed.date)) {
        alert("¡oops! Esta fecha ya está en favoritos");
        return;
    }

    favorites.push(parsed);
    localStorage.setItem("apodFavorites", JSON.stringify(favorites));

    mostrarFavoritos();
});

function mostrarFavoritos() {

    const favorites = JSON.parse(localStorage.getItem("apodFavorites")) || [];
    favoritesList.innerHTML = "";

    favorites.forEach(item => {

        const li = document.createElement("li");
        li.textContent = `${item.date} - ${item.title}`;

        li.addEventListener("click", () => fetchAPOD(item.date));
        favoritesList.appendChild(li);
    });
}


mostrarFavoritos();
