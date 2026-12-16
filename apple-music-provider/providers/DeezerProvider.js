
class DeezerProvider {
    constructor() {
        this.name = "Deezer";
        this.url = "https://api.deezer.com/chart/0/tracks?limit=10";
    }

    async getTop10() {
        try {
            const response = await fetch(this.url);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error.message);
            }

            const musics = data.data.map(song => ({
                title: song.title,
                artist: song.artist.name,
                image: song.album.cover_medium,
                url: song.link
            }));

            return musics;

        } catch (error) {
            console.error("Deezer Error:", error.message);
            throw error;
        }
    }
}

module.exports = DeezerProvider;
