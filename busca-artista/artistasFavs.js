const FAVORITES_KEY = "favoriteArtists";

export function getFavorites(){
    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : [];
}

export function addFavorite(artist){
    const favorites = getFavorites();
}

export function removeFavorite(id){
    let favorites = getFavorites();
    favorites = favorites.filter((fav) => fav.id !== id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function isFavorite(id){
    return getFavorites().some((fav) => fav.id === id);
}