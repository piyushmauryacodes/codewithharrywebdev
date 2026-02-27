console.log("script is running...");
let currentSong = new Audio();
let songs;
let currFolder;
let shadowInterval = null;
// This function starts the glowing animation on the active card
function startShadowAnimation() {
    // Find the currently active card
    const activeCard = document.querySelector('.active-card');
    if (!activeCard) return; // Do nothing if no card is active

    // Clear any previous animation to prevent multiple running at once
    if (shadowInterval) {
        clearInterval(shadowInterval);
    }

    // Start a new animation interval
    shadowInterval = setInterval(() => {
        // Generate a random RGB color
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        // Apply the new box-shadow style directly to the active card
        activeCard.style.boxShadow = `0 0 10px 2px rgb(${r}, ${g}, ${b})`;
    }, 100); // Change color every 1.5 seconds
}

// This function stops the glowing animation
function stopShadowAnimation() {
    // Stop the interval from running if it exists
    if (shadowInterval) {
        clearInterval(shadowInterval);
        shadowInterval = null; // Reset the variable
    }
}

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
}

async function getSongs(folder) {
    currFolder = folder
    // Your getSongs function is fine, no changes needed here.
    let a = await fetch(`http://127.0.0.1:3000/${folder}/`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1])
        }
    }


    //show all the song in the playlist
    let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    songUL.innerHTML = ""
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `
  <li>
      <div class="info">
         <div>${song.replaceAll("%20"," ").replaceAll("%5Csongs%5Cncs%5C","")}</div>
          <div>${song.split('-')[0].trim().replaceAll("%20", " ")}</div>
      </div>
      <div class="playnow">
          <img src="image/play.svg" alt="playbutton">
      </div>
    </li>`
    }
    //attach an evertlistener to each song
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML)
        })
    })
    return songs;

}
let currentSongIndex = 0;/****************************** */
console.log(currentSongIndex)
const playMusic = (track, pause = false) => {
    // 1. Figure out the folder name from the global 'currFolder' variable.
    // For example, if currFolder is "songs/ncs", this will get "ncs".
    const folderName = currFolder.split('/')[1];
    // 2. Find the card element that corresponds to this folder.
    const cardToActivate = document.querySelector(`.card1[data-folder="${folderName}"]`);
    // 3. Set this card as the active one.
    // This function will automatically handle removing the shadow and class from the PREVIOUS card.
    if (cardToActivate) {
        setActiveCard(cardToActivate);
    }

    // --- The rest of your function remains the same ---
    currentSong.src = `/${currFolder}/` + track;
    if (!pause) {
        currentSong.play();
        play.src = "image/pause.svg";
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track);
    document.querySelector(".songtime").innerHTML = "00:00/00:00";
}

//*************************************************************** */

currentSong.addEventListener("ended", () => {
    console.log("Song ended");
    currentSongIndex++;
    // Check if we've gone past the end of the album
    if (currentSongIndex < songs.length) {
        // If there are more songs, play the next one
        playMusic(songs[currentSongIndex]);
    } else {
        // All songs have been played
        console.log("Album finished!");
        play.src = "image/play.svg";
        // Optional: loop back to the beginning
        console.log(currentSong)
        currentSongIndex = 0;
        return;
        // playMusic(songs[currentSongIndex]);
    }
});
/***************************************************************************** */
//display album
function setActiveCard(cardElement) {
    // First, find any card that is currently active
    const currentActive = document.querySelector(".active-card");
    stopShadowAnimation();
    // Check if there is an active card and if it's different from the new one
    if (currentActive && currentActive !== cardElement) {
        currentActive.classList.remove("active-card");
        currentActive.style.boxShadow = "";
    }
    // Now, add the active class to the new card that was passed in
    if (cardElement) {
        cardElement.classList.add("active-card");
    }
}

async function displayAlbums() {
    let a = await fetch(`http://127.0.0.1:3000/songs/`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a")
    let cards = document.querySelector(".cards")
    let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];

        if (e.href.includes("/songs")) {
            let folder = e.href.split("/").slice(-2)[0]
            //get the metaadeta of the folder
            let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`);
            let response = await a.json();
            cards.innerHTML = cards.innerHTML + ` <div data-folder="${folder}" class="card1">
                            <img src="image/muniverse.svg" style="filter: invert(); alt="">
                            <img src="/songs/${folder}/cover.jpg" alt="">
                            <img class="greenicon" src="image/play.svg" id="greenplay" style="filter: invert(); width: 30px; position: absolute;
                        background-color: rgb(252, 57, 252);padding: 6px;" alt="">
                            <h2>${response.title}</h2>
                            <p>${response.description}</p>
                        </div>`
        }
    }

    // 1. Add a listener to each CARD for loading the playlist
    Array.from(document.getElementsByClassName("card1")).forEach(card => {
        card.addEventListener("click", async (item) => {
            console.log("Card clicked. Loading playlist...");
            const cardElement = item.currentTarget;
            // Use our new function to set the active card ✨
            // setActiveCard(cardElement);
            // Load the songs for the clicked card's folder
            songs = await getSongs(`songs/${cardElement.dataset.folder}`);
            // Load the first song into the player but keep it paused
            // if (songs.length > 0) {
            //     playMusic(songs[0], true);
            // }
        });
    });

    // 2. Add a SEPARATE listener to each GREEN PLAY ICON
    Array.from(document.getElementsByClassName("greenicon")).forEach(playBtn => {
        playBtn.addEventListener("click", async (event) => {
            // Stop the click from also triggering the parent card's listener
            event.stopPropagation();
            console.log("Green button clicked. Loading and playing playlist...");
            const cardElement = event.target.closest(".card1");
            // Use our new function here as well!
            setActiveCard(cardElement);
            const folder = cardElement.dataset.folder;
            songs = await getSongs(`songs/${folder}`);
            // Play the first song from the newly loaded list
            if (songs.length > 0) {
                playMusic(songs[0]);
            }
        });
    });
}

async function main() {

    //get the list of all the songs
    await getSongs("songs/English")
    playMusic(songs[0], true)
    // console.log(songs)****************************************************/
    //display album on the page
    displayAlbums()
    play.addEventListener("click", () => {
        // Check if the song is paused or hasn't started yet
        if (currentSong.paused) {
            // ADD THIS CHECK: Is the song paused because it finished?
            if (currentSong.currentTime == currentSong.duration) {
                // If the album is over, play the first song again.
                // This assumes you have a 'songs' array and 'playMusic' function.
                console.log("Album finished. Restarting from the first song.");
                playMusic(songs[0]);
            } else {
                // Otherwise, the song is just paused mid-track, so resume it.
                currentSong.play();
            }
            // Update the button icon to 'pause' in either case
            play.src = "image/pause.svg";
        } else {
            // If the song is playing, pause it.
            currentSong.pause();
            play.src = "image/play.svg";
        }
    });
    // **********************************************************************************
    //listen for time update event
    currentSong.addEventListener("timeupdate", () => {
        // console.log(currentSong.currentTime, currentSong.duration)*****************************************************
        document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
        document.querySelector(".circle").style.left = currentSong.currentTime / currentSong.duration * 100 + "%"
    })


    //add an event listener to seekbaar
    document.querySelector(".baar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100
    })
    //add an event listener for menu
    document.querySelector(".menu").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0%"
        document.querySelector(".left").style.zIndex = "4"
    })
    //add an event listener for cross
    document.querySelector(".cross").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-200%"
    })

    //add an event listener to click outside anywhere to close menu
    const menuDiv = document.querySelector('.left');
    const menuButton = document.querySelector('.menu');
    document.addEventListener('click', function (event) {
        if (!menuDiv || !menuButton) {
            return;
        }
        const isClickOnMenuButton = menuButton.contains(event.target);
        const isClickInsideMenu = menuDiv.contains(event.target);
        if (!isClickOnMenuButton && !isClickInsideMenu) {
            menuDiv.style.left = '-200%';
        }
    });

    //add event listener for pervious
    previous.addEventListener("click", () => {
        console.log("previous clicked")
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index - 1) >= 0) {
            playMusic(songs[index - 1])
        }
    })

    //add event listener for next
    next.addEventListener("click", () => {
        currentSong.pause()
        console.log("next clicked")
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index + 1) < songs.length) {
            playMusic(songs[index + 1])

        }
    })
    //add event listener for range
    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        console.log(e, e.target, e.target.value)
        let vol = (e.target.value) / 100
        currentSong.volume = vol;
        if (vol == 0) {
            console.log(document.querySelector(".button").firstElementChild.src)
            document.querySelector(".button").firstElementChild.src = "http://127.0.0.1:3000/image/mute.svg"
        }
        else {
            document.querySelector(".button").firstElementChild.src = "http://127.0.0.1:3000/image/volume.svg"
        }
    })

    // Get references to your HTML elements
    const rangeInput = document.querySelector(".range input");
    const muteButton = document.querySelector(".button img"); // Assuming the SVG is in an <img>

    // Add the event listener to the button
    muteButton.addEventListener("click", () => {
        // Check if the song is currently muted
        if (currentSong.volume === 0) {
            // --- IT IS MUTED, so UNMUTE to 5% ---
            console.log("Unmuting to 5% volume...");
            document.getElementById('myrange').style.display = "block";

            setTimeout(() => {
                document.getElementById('myrange').style.display = "none";
            }, 3000);
            // The volume property is between 0 (0%) and 1 (100%), so 5% is 0.05
            const newVolume = 0.05;

            // Set the audio volume and update the UI
            currentSong.volume = newVolume;
            rangeInput.value = newVolume;
            muteButton.src = "http://127.0.0.1:3000/image/volume.svg";

        } else {
            // --- IT IS NOT MUTED, so MUTE it ---
            console.log("Muting song...");
            setTimeout(() => {
                document.getElementById('myrange').style.display = "none";
            }, 3000);
            // Set the audio volume to 0 and update the UI
            currentSong.volume = 0;
            rangeInput.value = 0;
            muteButton.src = "http://127.0.0.1:3000/image/mute.svg";
        }
    });
    document.querySelector(".volume").addEventListener("mouseenter", () => {
        document.getElementById('myrange').style.display = "block";
        document.querySelector(".range").addEventListener("mouseenter", () => {
            document.getElementById('myrange').style.display = "block";
        })
        document.querySelector(".range").addEventListener("mouseleave", () => {
            setTimeout(() => {
                document.querySelector(".volume").addEventListener("mouseleave", () => {
                    setTimeout(() => {
                        document.getElementById('myrange').style.display = "none";
                    }, 3000);
                })
            }, 2000);
        })
    })
    // Add these listeners in your main() function
    currentSong.addEventListener('play', startShadowAnimation);
    currentSong.addEventListener('pause', stopShadowAnimation);
}

main();    