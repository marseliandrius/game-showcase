import { games } from './data.js';
import { readPreferences } from './storage.js';
import { matchesPreferences } from './selection.js';
import { renderGames, describePreferences } from './common.js';

function updateRecommendations() {
    const preferences = readPreferences();
    const intro = document.querySelector('#selection-intro');
    const results = document.querySelector('#selection-results');

    intro.hidden = preferences !== null;
    results.hidden = preferences === null;
    if (!preferences) return;

    const selectedGames = games.filter((game) => matchesPreferences(game, preferences));

    document.querySelector('#selected-preferences').textContent = describePreferences(preferences);
    document.querySelector('#selection-count').textContent = `Подходит игр — ${selectedGames.length}`;
    document.querySelector('#empty-selection').hidden = selectedGames.length > 0;
    renderGames(document.querySelector('#selection-grid'), selectedGames, preferences);
}

window.addEventListener('pageshow', updateRecommendations);
window.addEventListener('storage', updateRecommendations);
