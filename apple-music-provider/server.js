
const express = require('express');
const DeezerProvider = require('./providers/DeezerProvider');
const AppleMusicProvider = require('./providers/AppleMusicProvider');
const AppleRSSProvider = require('./providers/AppleRSSProvider');

const app = express();

const PORT = 3000;

// Création des deux providers
const deezerProvider = new DeezerProvider();
const appleProvider = new AppleMusicProvider();
const appleRSSProvider = new AppleRSSProvider();

// Route 1 : Provider simulé
app.get('/top10', (req, res) => {

    const musics = appleProvider.getTop10();

    res.json({
        provider: appleProvider.name,
        type: 'Simulation',
        total: musics.length,
        musics: musics
    });

});

// Route 2 : Apple RSS réel
app.get('/apple-rss', async (req, res) => {

    try {
        const musics = await appleRSSProvider.getTop10();

        res.json({
            provider: appleRSSProvider.name,
            type: 'Real Data - Apple RSS',
            total: musics.length,
            musics: musics
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }

});

app.get('/deezer', async (req, res) => {
    try {
        const musics = await deezerProvider.getTop10();

        res.json({
            provider: deezerProvider.name,
            type: 'Real Data - Deezer',
            total: musics.length,
            musics: musics
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

// Démarrage du serveur
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Music Provider running on port ${PORT}`);
});
