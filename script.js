const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("songTitle");
const moodTitle = document.getElementById("moodTitle");
const player = document.getElementById("player");
const progress = document.getElementById("progress");

let currentMood = '';
let currentSongIndex = 0;

const playlists = {
  happy: [
    { title: "Sunny Day", file: "happy.mp3", cover: "happy.webp" },
    { title: "Smile Vibes", file: "happy2.mp3", cover: "happy.webp" }
  ],
  sad: [
    { title: "Alone Thoughts", file: "sad1.mp3", cover: "sad.jpeg" },
    { title: "Raindrop Tears", file: "sad2.mp3", cover: "sad.jpeg" }
  ],
  energetic: [
    { title: "Power On", file: "energetic1.mp3", cover: "energetic.jpeg" },
    { title: "Workout Beats", file: "energetic2.mp3", cover: "energetic.jpeg" }
  ],
  chill: [
    { title: "Ocean Breeze", file: "chill1.mp3", cover: "chill.webp" },
    { title: "Evening Calm", file: "chill2.mp3", cover: "chill.webp" }
  ]
};

function setMood(mood) {
    currentMood = mood;
    currentSongIndex = 0;
    loadSong();
    player.style.display = "block";
    moodTitle.textContent = `${mood.charAt(0).toUpperCase() + mood.slice(1)} Playlist`;
  
    // Set background color by mood
    switch (mood) {
      case 'happy':
        document.body.style.backgroundColor = "#ffe066"; // bright yellow
        break;
      case 'sad':
        document.body.style.backgroundColor = "#4b4b4b"; // greyish
        break;
      case 'energetic':
        document.body.style.backgroundColor = "#ff4d4d"; // red
        break;
      case 'chill':
        document.body.style.backgroundColor = "#88e0ef"; // teal blue
        break;
      default:
        document.body.style.backgroundColor = "#121212"; // fallback
    }
  }
  

function loadSong() {
  const song = playlists[currentMood][currentSongIndex];
  audio.src = song.file;
  cover.src = song.cover;
  songTitle.textContent = song.title;
  audio.play();
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % playlists[currentMood].length;
  loadSong();
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + playlists[currentMood].length) % playlists[currentMood].length;
  loadSong();
}

audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progress.style.width = percent + "%";
});

function setProgress(e) {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
}
