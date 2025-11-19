import faceLogo from "/assets/faceLogo.png";
import xLogo from "/assets/x_logo.svg";
import websiteLogo from "/assets/websiteLogo.png";

const form = document.querySelector("#search-form");
const input = document.querySelector("#artist-input");
const resultsContainer = document.querySelector("#results");
const statusElement = document.querySelector("#status");

export function onSearchSubmit(callback) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const term = input.value.trim();
        callback(term);
    });
    }

    export function showLoading() {
    statusElement.textContent = "Buscando artistas...";
    resultsContainer.innerHTML = "";
    }

    export function showError(message) {
    statusElement.textContent = message;
    resultsContainer.innerHTML = "";
    }

    export function showEmpty() {
    statusElement.textContent = "Nenhum artista encontrado.";
    resultsContainer.innerHTML = "";
    }

    function getFavorites() {
        return JSON.parse(localStorage.getItem("favorites")) || [];
    }
    function isFavorite(id) {
        const favs = getFavorites();
        return favs.some(f => f.id === id);
    }
    function addFavorite(artist){
        const favs = getFavorites();
        favs.push(artist);
        localStorage.setItem("favorites", JSON.stringify(favs));
    }
    function removeFavorite(id){
        let favs = getFavorites();
        favs = favs.filter(f => f.id !== id);
        localStorage.setItem("favorites", JSON.stringify(favs));
    }

    export function renderArtists(artists) {
    statusElement.textContent = `Encontrados ${artists.length} artista(s).`;
    resultsContainer.innerHTML = "";

    artists.forEach((artist) => {

        const card = document.createElement("article");
        card.classList.add("artist-card");

        const favBtn = document.createElement("button");
        favBtn.classList.add("fav-btn");

        const favoriteActive = isFavorite(artist.id);
        favBtn.textContent = favoriteActive ? "❤️" : "🤍";

        favBtn.addEventListener("click", () => {
            if (isFavorite(artist.id)) {
                removeFavorite(artist.id);
                favBtn.textContent = "🤍";
            } else {
                addFavorite(artist);
                favBtn.textContent = "❤️";
            }
        });

        const thumb = document.createElement("img");
        thumb.classList.add("artist-thumb");
        thumb.alt = `Foto de ${artist.name}`;
        thumb.src =
        artist.thumb ||
        "https://via.placeholder.com/150x150?text=Sem+imagem";

        const name = document.createElement("h2");
        name.classList.add("artist-name");
        name.textContent = artist.name;
        
        const meta = document.createElement("p");
        meta.classList.add("artist-meta");
        const year = artist.formedYear ? `Desde ${artist.formedYear}` : "Ano não informado";
        const style = artist.style || "Estilo não informado";
        const genre = artist.genre || "Gênero não informado";
        meta.textContent = `${year} • ${style} • ${genre}`;

        const bio = document.createElement("p");
        bio.classList.add("artist-bio");

        const bioText =
        artist.bioPT ||
        artist.bioEN ||
        "Biografia não disponível neste idioma.";

        const shortBio =
        bioText.length > 300 ? bioText.slice(0, 300) + "..." : bioText;
        bio.textContent = shortBio;

        const links = document.createElement("div");
        links.classList.add("artist-links");
        if (artist.website) {
            links.innerHTML += 
                `<a href="https://${artist.website}" target="_blank" class="btn-icon">
                    <img src="${websiteLogo}" alt="Website">
                </a>`;
        }
        if (artist.facebook) {
            links.innerHTML += `
                <a href="https://${artist.facebook}" target="_blank" class="btn-icon">
                    <img src="${faceLogo}" alt="Facebook">
                </a>`;
        }
        if (artist.twitter) {
            links.innerHTML += `
                <a href="https://${artist.twitter}" target="_blank" class="btn-icon">
                    <img src="${xLogo}" alt="Twitter">
                </a>`;
        }

        /*if(artist.country){
            links.innerHTML += `<span class="artist-country"> ${artist.country}</span>`;
        }*/

        card.appendChild(thumb);
        card.appendChild(name);
        card.appendChild(meta);
        card.appendChild(bio);
        card.appendChild(links);
        card.appendChild(favBtn);
        resultsContainer.appendChild(card);

    });
}