export const getFavorites = (): number[] =>
JSON.parse(localStorage.getItem('favorites') || '[]');


export const toggleFavorite = (id: number) => {
const favs = getFavorites();
const updated = favs.includes(id)
? favs.filter(f => f !== id)
: [...favs, id];
localStorage.setItem('favorites', JSON.stringify(updated));
return updated;
};