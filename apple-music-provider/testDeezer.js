
const DeezerProvider = require("./providers/DeezerProvider");

async function testDeezer() {
    const provider = new DeezerProvider();

    try {
        const musics = await provider.getTop10();

        console.log("Provider :", provider.name);
        console.log("Nombre de musiques :", musics.length);
        console.table(musics);

    } catch (error) {
        console.error("Erreur de test :", error.message);
    }
}

testDeezer();
