
const AppleRSSProvider = require("./providers/AppleRSSProvider");

async function testAppleRSS() {
    const provider = new AppleRSSProvider();

    try {
        const musics = await provider.getTop10();

        console.log("Provider :", provider.name);
        console.log("Nombre de musiques :", musics.length);
        console.log("Résultats :");

        console.table(musics);

    } catch (error) {
        console.error("Erreur de test :", error.message);
    }
}

testAppleRSS();
