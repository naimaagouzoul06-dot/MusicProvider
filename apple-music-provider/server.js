
const express = require('express');

const AppleMusicProvider = require('./providers/AppleMusicProvider');

const app = express();

const PORT = 3000;

// Création du Provider
const appleProvider = new AppleMusicProvider();

// Route pour récupérer le Top 10
app.get('/top10', (req, res) => {

    const musics = appleProvider.getTop10();

    res.json({
        provider: 'Apple Music',
        total: musics.length,
        musics: musics
    });

});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Apple Music Provider running on port ${PORT}`);
});
