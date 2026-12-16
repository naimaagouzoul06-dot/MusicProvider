
const musicList = document.getElementById('musicList');
const status = document.getElementById('status');
const refreshBtn = document.getElementById('refreshBtn');

async function loadMusics() {

    status.textContent = 'Chargement des musiques...';
    musicList.innerHTML = '';

    try {
        // Demander les données au Provider Apple Music
        const response = await fetch('/api/top10');

        if (!response.ok) {
            throw new Error('Erreur lors de la récupération');
        }

        // Convertir la réponse JSON en objet JavaScript
        const data = await response.json();

        // Afficher chaque musique
        data.musics.forEach((music, index) => {

            const card = document.createElement('div');
            card.className = 'music-card';

            const rank = document.createElement('span');
            rank.className = 'rank';
            rank.textContent = index + 1;

            const info = document.createElement('div');
            info.className = 'music-info';

            const title = document.createElement('h3');
            title.textContent = music.title;

            const artist = document.createElement('p');
            artist.textContent = music.artist;

            info.appendChild(title);
            info.appendChild(artist);

            card.appendChild(rank);
            card.appendChild(info);

            musicList.appendChild(card);
        });

        status.textContent =
            `${data.total} musiques récupérées depuis ${data.provider}`;

    } catch (error) {
        status.textContent = 'Impossible de récupérer les musiques.';
        console.error(error);
    }
}

// Charger les musiques au démarrage
loadMusics();

// Actualiser les musiques avec le bouton
refreshBtn.addEventListener('click', loadMusics);
