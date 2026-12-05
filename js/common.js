import { genres, modeLabels } from './data.js';

export function renderGames(container, games, preferences = null) {
    container.replaceChildren();

    games.forEach((game) => {
        const card = document.createElement('article');
        card.className = 'game-card';
        card.innerHTML = `
            <a class="game-card-link">
                <img class="game-card-image" width="460" height="215" loading="lazy" alt="">
                <div class="game-card-body">
                    <p class="game-card-meta"></p>
                    <h2 class="game-card-title"></h2>
                    <p class="game-card-description"></p>
                    <p class="game-card-bottom"></p>
                </div>
            </a>
        `;

        card.querySelector('a').href = `game.html?id=${game.id}`;
        card.querySelector('img').src = game.cover;
        card.querySelector('.game-card-meta').textContent = `${genres[game.genre]} · ${game.year}`;
        card.querySelector('h2').textContent = game.title;
        card.querySelector('.game-card-description').textContent = game.summary;

        const bottom = card.querySelector('.game-card-bottom');
        bottom.textContent = game.modes.map((mode) => modeLabels[mode]).join(' · ');

        if (preferences) {
            const reasons = [];
            if (preferences.genres.includes(game.genre)) reasons.push(genres[game.genre]);
            if (preferences.mode !== 'any') reasons.push(modeLabels[preferences.mode]);
            bottom.textContent = reasons.length > 0
                ? `По вашему выбору · ${reasons.join(' · ')}`
                : 'Подходит к вашим настройкам';
            bottom.classList.add('match-reason');
        }

        container.append(card);
    });
}

export function describePreferences(preferences) {
    const genreNames = preferences.genres.map((genre) => genres[genre]).filter(Boolean);
    const genreText = genreNames.length > 0 ? genreNames.join(', ') : 'Все жанры';
    const modeText = preferences.mode === 'any' ? 'Любой режим' : modeLabels[preferences.mode];

    return `${genreText} · ${modeText}`;
}
