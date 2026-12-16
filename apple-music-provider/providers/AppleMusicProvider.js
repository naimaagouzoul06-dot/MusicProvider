
class AppleMusicProvider {

    constructor() {
        this.name = "Apple Music";
    }

    getTop10() {
        const musics = [
            { title: "Song 1", artist: "Artist 1" },
            { title: "Song 2", artist: "Artist 2" },
            { title: "Song 3", artist: "Artist 3" },
            { title: "Song 4", artist: "Artist 4" },
            { title: "Song 5", artist: "Artist 5" },
            { title: "Song 6", artist: "Artist 6" },
            { title: "Song 7", artist: "Artist 7" },
            { title: "Song 8", artist: "Artist 8" },
            { title: "Song 9", artist: "Artist 9" },
            { title: "Song 10", artist: "Artist 10" }
        ];

        return musics;
    }
}

module.exports = AppleMusicProvider;
