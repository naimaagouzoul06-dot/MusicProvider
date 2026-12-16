
class AppleRSSProvider {
    constructor() {
        this.name = "Apple Music RSS";
        this.url = "https://rss.marketingtools.apple.com/api/v2/ma/music/most-played/10/songs.json";
    }

    async getTop10() {
        try {
           const response = await fetch(this.url, {
    headers: {
        'User-Agent': 'Mozilla/5.0'
    }
});
            if (!response.ok) {
    const details = await response.text();

    throw new Error(
        `HTTP ${response.status} : ${response.statusText}. ${details}`
    );
}

            const data = await response.json();

            const musics = data.feed.results.map(song => ({
                title: song.name,
                artist: song.artistName,
                image: song.artworkUrl100,
                url: song.url
            }));

            return musics;

        } catch (error) {
            console.error("Apple RSS Error:", error.message);
            throw error;
        }
    }
}

module.exports = AppleRSSProvider;
