console.log("script is running...")
let currentSong = new Audio();
let currentIndex = 0;
let songs = [];

async function time_formatting(currentsongtime) {
    let time = Math.floor(currentsongtime)
    let min = Math.floor(time / 60)
    let sec = Math.floor(time % 60)
    let formatted_min = min.toString().padStart(2, '0')
    let formatted_sec = sec.toString().padStart(2, '0')
    let formated_time = formatted_min + " : " + formatted_sec
    return formated_time;
}

// Function to update the specific song icon in the list
function change_song_icon() {
    let child = document.querySelectorAll("#play-specific-song");

    // First, reset all icons to the play image
    child.forEach(icon => {
        icon.src = "image/play.svg";
    });

    // then if the song is playing the change only the current index to pause
    if (!currentSong.paused) {
        child[currentIndex].src = "image/pause.svg";
    }
}


// getting current time update
async function get_time_update() {
    currentSong.addEventListener('timeupdate', async () => {
        let formated_time = await time_formatting(currentSong.currentTime)
        document.querySelector(".current-time").innerHTML = formated_time
        let seekbar = document.querySelector("#seekbar");
        if (currentSong.duration) {
            let progress = (currentSong.currentTime / currentSong.duration) * 100;
            seekbar.value = progress;
        }
    })
    currentSong.addEventListener('loadedmetadata', async () => {
        let a = currentSong.duration
        let songduration = await time_formatting(a)
        document.querySelector(".song-duration").innerHTML = `${songduration}`
    });
}

// fuction for displaying current song, current time and song length
async function display_song_name() {
    //logic for getting the name into the player of current song
    document.querySelector(".current-song-name").innerHTML = `${await cleanSongName(songs[currentIndex])}`
    change_song_icon()
}
async function cleanSongName(song) {
    let decoded = decodeURIComponent(song)
    let fileName = decoded.split("\\").pop().split(".")[0]
    return fileName;
}
async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs")
    let text = await a.text()
    let div = document.createElement("div")
    div.innerHTML = text
    let as = div.getElementsByTagName("a")
    songs = []

    for (let i = 0; i < as.length; i++) {
        const element = as[i];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href)
        }
    }
    return songs
}

async function main() {
    let song = await getSongs();
    display_song_name()
    get_time_update()
    // console.log(song[0])
    let song_list = document.querySelector(".song-list")
    song_list.innerHTML = ""
    for (const eachsong of song) {
        let fileName = await cleanSongName(eachsong)
        song_list.innerHTML = song_list.innerHTML + `<div class="flex rounded-2xl p-0 hover:bg-gray-800 bg-gray-900  justify-center"><div class="item-c w-[80%]"><li class=" rounded-full p-1 overflow-hidden h-8 m-2">${fileName}</li>
        </div>
        <div class="play-btn flex" id="specific">
        <img src="image/play.svg" class=" invert cursor-pointer" id="play-specific-song"  alt="">
        </div>
        </div>`
    }

    if (song.length > 0) {
        currentSong.src = song[0]
    }

    // 1. IMPROVED PlayMusic function
    // This now handles BOTH loading and the logic of "should it play now?"
    const playMusic = async (index, pauseByDefault = false) => {
        currentIndex = index;
        const child = document.querySelectorAll("#play-specific-song")
        child.forEach(btn => {
            btn.src = "image/play.svg"
        });

        // Always update the source to the new song immediately
        currentSong.src = songs[currentIndex];

        let songName = await cleanSongName(songs[currentIndex]);

        // If pauseByDefault is true, we just load the song and don't call .play()
        if (pauseByDefault) {
            currentSong.pause();
            document.querySelector("#play").src = "image/play.svg";
            console.log(songName + " loaded and paused via index change.");
        } else {
            currentSong.play();
            document.querySelector("#play").src = "image/pause.svg";
            console.log(songName + " is now playing.");
        }
        display_song_name()
    }

    // 2. Play/Pause Button Logic
    document.querySelector("#play").addEventListener("click", async () => {
        let songName = await cleanSongName(currentSong.src);

        if (currentSong.paused) {
            // If paused, play it
            currentSong.play();
            document.querySelector("#play").src = "image/pause.svg";
            console.log("Event: Play Button - " + songName + " started playing");
        } else {
            // If playing, pause it
            currentSong.pause();
            document.querySelector("#play").src = "image/play.svg";
            console.log("Event: Pause Button - " + songName + " paused");
        }

        // Update the list icons immediately after state change
        change_song_icon();
    });

    // 3. Next Button
    document.querySelector("#next").addEventListener("click", async () => {
        // Determine if the current song was playing or paused before clicking
        let wasPlaying = !currentSong.paused;

        currentIndex = (currentIndex + 1) % songs.length;
        console.log("Event: Next Button Clicked. Index is: " + currentIndex);

        // If it was playing, play the next one. If it was paused, load the next one paused.
        playMusic(currentIndex, !wasPlaying);
    });

    // 4. Previous Button
    document.querySelector("#prev").addEventListener("click", async () => {
        // Determine if the current song was playing or paused before clicking
        let wasPlaying = !currentSong.paused;

        currentIndex = (currentIndex - 1 + songs.length) % songs.length;
        console.log("Event: Previous Button Clicked. Index is: " + currentIndex);

        // If it was playing, play the prev one. If it was paused, load the prev one paused.
        playMusic(currentIndex, !wasPlaying);
    });

    // logic for dragging and playing the song accordingly
    document.querySelector("#seekbar").addEventListener("input", () => {
        let seek_to = (seekbar.value / 100) * currentSong.duration
        currentSong.currentTime = seek_to
    })
    //logic for looping the songs
    currentSong.addEventListener('ended', () => {
        currentIndex = (currentIndex + 1) % songs.length;
        playMusic(currentIndex);
    })

    const child = document.querySelectorAll("#play-specific-song")
    child.forEach((button, index) => {
        button.addEventListener("click", async () => {
            child.forEach(btn => {
                btn.src = "image/play.svg"
            });
            console.log(button, index)
            if (currentIndex === index && !currentSong.paused) {
                currentSong.pause();
                // Change THIS button back to play
                button.src = "image/play.svg";
                document.querySelector("#play").src = "image/play.svg";
                console.log("Paused current song");
            }
            else {
                playMusic(index)
                button.src = "image/pause.svg"
            }
        })
    });
}

main();