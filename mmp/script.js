


let progress = document.getElementById("progress");
let song = document.getElementById("song");
let playPause = document.getElementById("play-pause");
let volume = document.getElementById("volume");
let muteBtn = document.getElementById("mute-btn");
let prevSong = document.getElementById("prev-song");
let nextSong = document.getElementById("next-song");
let song1 = document.getElementById("song1");
let song2 = document.getElementById("song2");
let song3 = document.getElementById("song3");
let song4 = document.getElementById("song4");
let songImage = document.getElementById("song-image"); 

let songs = [
  "songs/WhatsApp Audio 2025-10-28 at 18.00.12_c7f6574a.mp3",
  "songs/hanuman-chalisa-lyrics-download.mp3",
  "songs/free-soul-gayatri-mantra-v3-soothing-chanting-song-399392.mp3",
  "songs/Mahamrityunjay Mantra 108 Times - Shankar Sahney (pagalall.com).mp3"
];

// 🎨 Add matching images for each song
let images = [
  "images/cover1.jpg",
  "images/cover2.jpg",
  "images/cover3.jpeg",
  "images/cover4.jpg",
  // "images/cover4.jpg",
];

let currentSong = 0;
let isPlaying = false;
let isMuted = false;

// Load first song
song.src = songs[currentSong];
songImage.src = images[currentSong];






song.addEventListener("loadedmetadata", () => {
  progress.max = Math.floor(song.duration);
  progress.value = 0;
});

// Play / Pause toggle
playPause.addEventListener("click", () => {
  if (!isPlaying) {
    song.play();
    isPlaying = true;
    playPause.innerHTML = '<i class="fa fa-pause"></i>';
    updateProgress();
  } else {
    song.pause();
    isPlaying = false;
    playPause.innerHTML = '<i class="fa fa-play"></i>';
  }
});

// Update progress
function updateProgress() {
  if (isPlaying) {
    progress.value = song.currentTime;
    requestAnimationFrame(updateProgress);
  }
}

// Seek manually
progress.addEventListener("input", () => {
  song.currentTime = progress.value;
});

// Volume
volume.addEventListener("input", () => {
  song.volume = volume.value;
  if (song.volume === 0) {
    muteBtn.innerHTML = '<i class="fa fa-volume-xmark"></i>';
    isMuted = true;
  } else {
    muteBtn.innerHTML = '<i class="fa fa-volume-high"></i>';
    isMuted = false;
  }
});

// 🔇 Mute / Unmute functionality
muteBtn.addEventListener("click", () => {
  if (!isMuted) {
    song.muted = true;
    isMuted = true;
    muteBtn.innerHTML = '<i class="fa fa-volume-xmark"></i>';
  } else {
    song.muted = false;
    isMuted = false;
    muteBtn.innerHTML = '<i class="fa fa-volume-high"></i>';
  }
});


// Next song
nextSong.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  changeSong();
});

// Previous song
prevSong.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  changeSong();
});

// Song list buttons
song1.addEventListener("click", () => {
  currentSong = 0;
  changeSong();
});
song2.addEventListener("click", () => {
  currentSong = 1;
  changeSong();
});
song3.addEventListener("click", () => {
  currentSong = 2;
  changeSong();
});

// Change song and play
function changeSong() {

  console.log("Changing song to:", songs[currentSong]);
  console.log("Changing album art to:", images[currentSong]);

  song.src = songs[currentSong];
  // songImage.src = images[currentSong];

   // update album art with cache-bust and fade
  songImage.style.opacity = "0";
  setTimeout(() => {
    songImage.src = images[currentSong] + "?v=" + Date.now(); // force reload
    songImage.onload = () => {
      songImage.style.opacity = "1";
    };
  }, 150);


  song.load();
  song.play().then(() => {
    isPlaying = true;
    playPause.innerHTML = '<i class="fa fa-pause"></i>';
    updateProgress();
  }).catch(err => {
    console.log("Autoplay blocked, click play manually:", err);
  });

  song.addEventListener("loadedmetadata", () => {
    progress.max = Math.floor(song.duration);
    progress.value = 0;
  }, { once: true });
}

// Auto play next song when current ends
song.addEventListener("ended", () => {
  currentSong = (currentSong + 1) % songs.length;
  changeSong();
});
