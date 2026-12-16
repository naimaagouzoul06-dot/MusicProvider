const musicList = document.getElementById('musicList');
const status = document.getElementById('status');
const refreshBtn = document.getElementById('refreshBtn');
const providerSelect = document.getElementById('providerSelect');

async function loadMusics() {

    // Récupérer le fournisseur choisi
    const provider = providerSelect.value;

    status.textContent = 'Chargement des musiques...';
    musicList.innerHTML = '';

    refreshBtn.disabled = true;

    try {
        // Construire la route selon le fournisseur
        const response = await fetch(`/api/${provider}`);

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        const data = await response.json();

        // Vérifier que la réponse contient des musiques
        if (!Array.isArray(data.musics)) {
            throw new Error('Format de données invalide');
        }

        // Afficher chaque musique
        data.musics.forEach((music, index) => {

            const card = document.createElement('div');
            card.className = 'music-card';

            const rank = document.createElement('span');
            rank.className = 'rank';
            rank.textContent = index + 1;

            // Afficher la pochette si elle existe
            if (music.image) {
                const image = document.createElement('img');
                image.className = 'music-image';
                image.src = music.image;
                image.alt = `Pochette de ${music.title}`;
                image.loading = 'lazy';

                card.appendChild(image);
            }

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

            // Ajouter un lien Apple Music si disponible
            if (music.url) {
                const link = document.createElement('a');
                link.href = music.url;
                link.textContent = 'Écouter';
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.className = 'music-link';

                card.appendChild(link);
            }

            musicList.appendChild(card);
        });

        status.textContent =
            `${data.total} musiques récupérées depuis ${data.provider}`;

    } catch (error) {
        status.textContent = 'Impossible de récupérer les musiques.';
        console.error('Erreur :', error);
    } finally {
        refreshBtn.disabled = false;
    }
}

// Charger les musiques au démarrage
loadMusics();

// Actualiser les musiques
refreshBtn.addEventListener('click', loadMusics);

// Charger automatiquement les musiques quand le fournisseur change
providerSelect.addEventListener('change', loadMusics);