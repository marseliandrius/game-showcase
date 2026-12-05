import { games, genres } from './data.js';
import { renderGames } from './common.js';
import { findGames } from './selection.js';

const form = document.querySelector('#catalog-filters');
const search = document.querySelector('#search');
const genre = document.querySelector('#genre');
const grid = document.querySelector('#catalog-grid');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#empty-results');

Object.entries(genres).forEach(([value, name]) => {
    genre.add(new Option(name, value));
});

const requestedGenre = new URLSearchParams(location.search).get('genre');
if (Object.hasOwn(genres, requestedGenre)) genre.value = requestedGenre;

function updateCatalog() {
    const result = findGames(games, search.value, genre.value);

    renderGames(grid, result);
    count.textContent = `Найдено ${result.length} из ${games.length}`;
    empty.hidden = result.length > 0;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateCatalog();
});

search.addEventListener('input', updateCatalog);
genre.addEventListener('change', updateCatalog);

document.querySelector('#clear-filters').addEventListener('click', () => {
    search.value = '';
    genre.value = 'all';
    updateCatalog();
    search.focus();
});

updateCatalog();
