js
// RUSH - random multi-part video
// One random clip is picked from each array, in order,
// so the story always moves forward but every replay is a different cut.

// ---------- ACT 1: THE STREET ----------

// 1. Noah and Trell walk the block
const streetWalk = [
  { src: "clip01a.mp4", caption: "Another night of content." },
  { src: "clip01b.mp4", caption: "Everything is footage." },
  { src: "clip02.mp4",  caption: "He only needed one good clip." },
  { src: "clip03.mp4",  caption: "Then someone noticed them." }
];

// 2. The question goes too far
const streetQuestion = [
  { src: "clip04a.mp4", caption: "Say something awful. Keep rolling." },
  { src: "clip05a.mp4", caption: "That one made the cut." }
];

// 3. The reaction
const streetReaction = [
  { src: "clip04b.mp4", caption: "Everybody has a limit." },
  { src: "clip05b.mp4", caption: "Did you get that?" }
];

// 4. The confrontation
const streetFight = [
  { src: "clip06.mp4", caption: "Somebody was watching." },
  { src: "clip07.mp4", caption: "Nobody put the camera down." }
];

// 5. The walk to the house
const walkToHouse = [
  { src: "clip08.mp4",  caption: "They should have gone home." },
  { src: "clip01c.mp4", caption: "Something was already wrong." }
];

// ---------- ACT 2: THE HOUSE ----------

// 6. Freddy lets them in
const theDoor = [
  { src: "clip14a.mp4", caption: "You're gonna love this initiation." },
  { src: "clip14b.mp4", caption: "Bring the camera." }
];

// 7. The basement
const initiation = [
  { src: "clip11a.mp4", caption: "Answer. Then drink." },
  { src: "clip11b.mp4", caption: "Until you physically can't." },
  { src: "clip12a.mp4", caption: "No one was allowed to stop." },
  { src: "clip12b.mp4", caption: "They stood in silence." }
];

// ---------- ACT 3: THE AFTERMATH ----------

// 8. Trell finds out
const discovery = [
  { src: "clip15.mp4",  caption: "He heard it through the door." },
  { src: "clip16a.mp4", caption: "He saw what they did." }
];

// 9. The ending
const aftermath = [
  { src: "clip13.mp4",  caption: "Noah never got up." },
  { src: "clip16b.mp4", caption: "Nobody called anyone." },
  { src: "clip10.mp4",  caption: "They let him walk." }
];

// The order the story plays in
const story = [
  streetWalk,
  streetQuestion,
  streetReaction,
  streetFight,
  walkToHouse,
  theDoor,
  initiation,
  discovery,
  aftermath
];

// Music: one random track plays under the whole video
const musicTracks = [
  "music01.mp3",
  "music02.mp3",
  "music03.mp3",
  "music04.mp3"
];

const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText");
const bgMusic = document.getElementById("bgMusic");
const replayBtn = document.getElementById("replayBtn");

let playlist = [];
let currentIndex = 0;
let fadeInterval = null;

function picker(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

function buildVideo() {
  replayBtn.style.display = "none";
  titleOverlay.classList.remove("ending");
  titleOverlay.classList.add("playing");
  player.classList.add("fullscreen");

  // Pick one clip from each part of the story
  playlist = story.map(picker);

  clearInterval(fadeInterval); // stop an old fade from muting the replay
  bgMusic.src = picker(musicTracks);
  bgMusic.volume = 0.5;
  bgMusic.play().catch(err => console.warn("Music:", err));

  currentIndex = 0;
  playCurrent();
}

function playCurrent() {
  const current = playlist[currentIndex];
  titleText.textContent = current.caption;
  player.src = current.src;
  player.play().catch(err => console.warn("Video:", err));
}

function playNext() {
  currentIndex++;
  if (currentIndex < playlist.length) {
    playCurrent();
  } else {
    showEnding();
  }
}

function showEnding() {
  titleOverlay.classList.remove("playing");
  titleOverlay.classList.add("ending");
  titleText.textContent = "RUSH";
  fadeOutMusic();
  replayBtn.style.display = "block";
}

function fadeOutMusic() {
  const volumeStep = bgMusic.volume / 30;

  fadeInterval = setInterval(() => {
    bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
    if (bgMusic.volume <= 0.01) {
      bgMusic.pause();
      clearInterval(fadeInterval);
    }
  }, 100);
}

// Advance when a clip ends, or skip it if the file is missing
player.addEventListener("ended", playNext);
player.addEventListener("error", () => {
  console.warn("Could not load:", playlist[currentIndex].src);
  playNext();
});

// Click the title screen to start
titleOverlay.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);
