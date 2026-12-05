import { games, genres, modeLabels } from './data.js';
import { renderGames } from './common.js';

const id = new URLSearchParams(location.search).get('id');
const game = games.find((item) => item.id === id);

if (!game) {
    document.querySelector('#game-content').hidden = true;
    document.querySelector('#game-not-found').hidden = false;
    document.title = 'Игра не найдена — Игровая витрина';
} else {
    document.title = `${game.title} — Игровая витрина`;
    document.querySelector('meta[name="description"]').content = game.summary;
    document.querySelector('#breadcrumb-title').textContent = game.title;
    document.querySelector('#game-title').textContent = game.title;
    document.querySelector('#game-genre').textContent = `${genres[game.genre]} · ${game.year}`;
    document.querySelector('#game-summary').textContent = game.summary;
    document.querySelector('#game-developer').textContent = game.developer;
    document.querySelector('#game-year').textContent = game.year;
    document.querySelector('#game-modes').textContent = game.modes.map((mode) => modeLabels[mode]).join(', ');
    document.querySelector('#game-platform').textContent = game.platform;

    const cover = document.querySelector('#game-cover');
    cover.src = game.cover;
    cover.alt = `Обложка ${game.title}`;

    const description = document.querySelector('#game-description');
    game.description.forEach((paragraph) => {
        const text = document.createElement('p');
        text.textContent = paragraph;
        description.append(text);
    });

    const gallery = document.querySelector('#game-gallery');
    game.screenshots.forEach((src, index) => {
        const link = document.createElement('a');
        link.href = src;
        link.target = '_blank';
        link.rel = 'noopener';
        link.setAttribute('aria-label', `Открыть снимок ${index + 1} из игры ${game.title}`);

        const image = document.createElement('img');
        image.src = src;
        image.alt = `Игровой кадр ${index + 1} — ${game.title}`;
        image.width = 960;
        image.height = 540;
        image.loading = 'lazy';
        link.append(image);
        gallery.append(link);
    });

    renderGames(
        document.querySelector('#related-games'),
        games.filter((item) => item.genre === game.genre && item.id !== game.id)
    );
}
