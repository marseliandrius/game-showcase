import { genres } from './data.js';
import { readPreferences, savePreferences, clearPreferences } from './storage.js';

const form = document.querySelector('#preferences-form');
const genreChoices = document.querySelector('#genre-choices');
const status = document.querySelector('#save-status');
const savedLink = document.querySelector('#saved-selection-link');

Object.entries(genres).forEach(([value, name]) => {
    const label = document.createElement('label');
    label.className = 'choice';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'genres';
    input.value = value;

    const text = document.createElement('span');
    text.textContent = name;

    label.append(input, text);
    genreChoices.append(label);
});

const preferences = readPreferences();
if (preferences) {
    form.querySelectorAll('[name="genres"]').forEach((input) => {
        input.checked = preferences.genres.includes(input.value);
    });
    form.elements.mode.value = preferences.mode;
    status.textContent = 'Загружены сохранённые предпочтения.';
    savedLink.hidden = false;
}

form.addEventListener('change', () => {
    status.textContent = 'Есть изменения. Сохраните их, чтобы обновить подборку.';
    status.classList.remove('error-message');
    savedLink.hidden = true;
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const saved = savePreferences({
        genres: data.getAll('genres'),
        mode: data.get('mode')
    });

    status.classList.toggle('error-message', !saved);
    status.textContent = saved
        ? 'Предпочтения сохранены. Ваша подборка обновлена.'
        : 'Браузер не разрешил сохранить настройки. Разрешите сайту хранить данные и попробуйте ещё раз.';
    savedLink.hidden = !saved;
});

document.querySelector('#reset-preferences').addEventListener('click', () => {
    if (!clearPreferences()) {
        status.classList.add('error-message');
        status.textContent = 'Не удалось сбросить настройки. Проверьте разрешение на хранение данных.';
        return;
    }

    form.reset();
    status.classList.remove('error-message');
    status.textContent = 'Предпочтения сброшены. Можно выбрать заново.';
    savedLink.hidden = true;
});
