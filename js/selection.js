export function matchesPreferences(game, preferences) {
    const matchesGenre = preferences.genres.length === 0
        || preferences.genres.includes(game.genre);
    const matchesMode = preferences.mode === 'any'
        || game.modes.includes(preferences.mode);

    return matchesGenre && matchesMode;
}

export function findGames(games, query, genre) {
    const searchText = query.trim().toLocaleLowerCase('ru');

    return games.filter((game) => {
        const matchesTitle = game.title.toLocaleLowerCase('ru').includes(searchText);
        const matchesGenre = genre === 'all' || game.genre === genre;

        return matchesTitle && matchesGenre;
    });
}
