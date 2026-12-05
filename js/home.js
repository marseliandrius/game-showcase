import { games } from './data.js';
import { readPreferences } from './storage.js';
import { renderGames, describePreferences } from './common.js';

renderGames(document.querySelector('#home-games'), games.filter((game) => game.featured));

function updateHomeSelection() {
    const preferences = readPreferences();
    const text = document.querySelector('#home-preferences');
    const link = document.querySelector('#home-selection-link');

    text.textContent = preferences
        ? describePreferences(preferences)
        : 'Выберите любимые жанры и режим игры — сохраним их для следующих посещений.';
    link.href = preferences ? 'recommendations.html' : 'preferences.html';
    link.textContent = preferences ? 'Открыть мою подборку' : 'Выбрать предпочтения';
}

window.addEventListener('pageshow', updateHomeSelection);
window.addEventListener('storage', updateHomeSelection);
