
/* OUR LITTLE WORLD - Memory Map */

const map = L.map("map").setView([28.5, -82.0], 7);

L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }
).addTo(map);

// Our memories
const memories = [
  {
    title: "Mac's - Where We First Met 🩵",
    date: "October 11th 2026",
    lat: 29.652466,
    lng:  -82.345618,

    story: `Mac's will always be a special place to me
because it's where we first met. I wasn't really
looking for anything serious, but then I met you,
and things started to feel different.

Being around you just feels easy. You make me feel
comfortable, safe, and genuinely happy, and I
really appreciate that.

I love going to Mac's with you, and I can't wait
until we get to go back and make more memories
together. 🩵`,

    photos: [
      "photos/macs/IMG_8212.jpeg",
      "photos/macs/IMG_8140.jpeg",
      "photos/macs/IMG_8165.jpeg",
    ]
  },

{
    title: "Our Atlanta Adventure 🩵",
    date: "October 31st, 2026",
    lat: 33.7550,
    lng: -84.3880,

    story: `I still can't believe we actually did this! I like that we both took a chance and just decided to go. I had such an amazing time with you, and honestly, not a single second felt boring or awkward. Even during the six-hour car rides there and back, we were laughing, talking about everything, and just being ourselves. I think that's one of my favorite things about being with you.

Thank you for all the amazing memories. I can't wait for our next road trip together! 🩵`,

    photos: [
        "photos/Atlanta/IMG_0259.jpeg",
        "photos/Atlanta/IMG_7658.jpeg",
        "photos/Atlanta/A511F999-ED30-44C2-9FD1-C8B3661DE19E_still.jpeg",
        "photos/Atlanta/IMG_7800.jpeg",
        "photos/Atlanta/IMG_7990.jpeg",
        "photos/Atlanta/IMG_8003.jpeg",
        "photos/Atlanta/IMG_8039.JPG",
    ]
  },
{
    title: "Gainesville Moments 🩵",
    date: "Our Everyday Adventures",
    lat: 29.6516,
    lng: -82.3248,

    story: `Some of my favorite memories with you aren't from big trips or special occasions, but just the little moments we get to spend together in Gainesville.

Whether we're going out, driving around, laughing about something random, or just spending time together, you somehow make even the normal days feel special.

I'm so thankful for all these little memories we've made, and I can't wait for all the ones we still have ahead of us. 🩵`,

    photos: [
        "photos/Gainesville/IMG_0277.jpeg",
        "photos/Gainesville/IMG_8104.jpeg",
        "photos/Gainesville/IMG_0368.jpeg",
        "photos/Gainesville/IMG_0374.jpeg",
        "photos/Gainesville/IMG_8039.JPG",
        "photos/Gainesville/IMG_8221.JPG",
        "photos/Gainesville/IMG_8210.JPG",
        "photos/Gainesville/IMG_8211.JPG"
    ]
  },
{
    title: "Our First Rap Concert Together 💙",
    date: "December 5th, 2026",
    lat: 28.5535,
    lng: -81.4430,

    story: `I never thought my first rap concert would be an A Boogie concert, but I'm so happy I got to experience it with you. Screaming those songs together and just having fun with you was an amazing experience. I hope this is the first of many rap concerts we get to go to together.

Even driving home at 1 AM with you asleep in the passenger seat is a little memory I'll always remember. There's something about having you next to me, even when you're asleep, that makes me happy.

And just like our favorite A Boogie song, I still think about you. Except I don't need a song to remind me of you because you're already on my mind all the time.

Thank you for another amazing memory. 🩵`,

    photos: [
        "photos/Orlando/IMG_8579.jpeg",
        "photos/Orlando/IMG_8578.jpeg",
        "photos/Orlando/IMG_8580.jpeg",
        "photos/Orlando/IMG_8582.jpeg",
        "photos/Orlando/IMG_0566.jpeg",
        "photos/Orlando/Concert.mp4"
    ]
  },
{
    title: "Night of Lights 💙",
    date: "December __, 2026",
    lat: 29.8947,
    lng: -81.3145,

    story: `I had an amazing time walking around St. Augustine with you, and I'm so happy we got to go see the lights together. I love how no matter where we go, we always manage to find the best food and have a good time just being around each other.

I've never been a big fan of taking pictures, but with you, I never want to stop. I love having all these pictures of us to look back on. Thank you for another amazing trip, and I can't wait to see where we end up next. 💙`,

    photos: [
        "photos/St.Augustine/IMG_0613.jpeg",
        "photos/St.Augustine/IMG_0627.jpeg",
        "photos/St.Augustine/IMG_8641.jpeg",
        "photos/St.Augustine/IMG_8693.jpeg",
        "photos/St.Augustine/IMG_8726.jpeg",
        "photos/St.Augustine/IMG_8727.jpeg",
        "photos/St.Augustine/IMG_8735.jpeg",
        "photos/St.Augustine/IMG_8737.jpeg"
    ]
}

];

const heartIcon = L.divIcon({
  html: "🩵",
  className: "heart-pin",
  iconSize: [36, 36],
  iconAnchor: [18, 18]
});

// Build memory cards

/* FULL-SCREEN MEMORY ALBUM */

const album = document.createElement("div");
album.className = "memory-overlay";
album.innerHTML = `
  <div class="album-content">
    <button class="close-album" aria-label="Close album">✕</button>
    <p class="album-label">OUR LITTLE WORLD 🐚</p>
    <h2 id="album-title"></h2>
    <p id="album-date"></p>

  <div class="album-gallery">
    <img id="album-photo" alt="Our memory">

    <video id="album-video"
        controls
        playsinline
        preload="metadata"
        style="display: none;">
    </video>
</div>

    <div class="album-controls">
      <button id="album-prev" aria-label="Previous photo">❮</button>
      <span id="album-counter"></span>
      <button id="album-next" aria-label="Next photo">❯</button>
    </div>

    <div class="album-story">
      <h3>A little note from me 💌</h3>
      <p id="album-story-text"></p>
    </div>

    <p class="album-footer">Every place has a story 🩵</p>
  </div>
`;

document.body.appendChild(album);

let activeMemory = null;
let activePhoto = 0;

const albumPhoto = document.getElementById("album-photo");
const albumCounter = document.getElementById("album-counter");


function updateAlbumPhoto() {
    const photos = activeMemory.photos || [];
    const albumVideo = document.getElementById("album-video");

    // Stop any previously playing video
    albumVideo.pause();
    albumVideo.style.display = "none";
    albumPhoto.style.display = "none";

    if (!photos.length) {
        albumCounter.textContent = "No memories yet";
        return;
    }

    const currentFile = photos[activePhoto];

    // Check whether the file is a video
    if (/\.(mp4|mov|webm)$/i.test(currentFile)) {
        albumVideo.src = currentFile;
        albumVideo.style.display = "block";
        albumVideo.load();
    } else {
        albumPhoto.src = currentFile;
        albumPhoto.style.display = "block";
    }

    albumCounter.textContent =
        `${activePhoto + 1} / ${photos.length}`;
}


function openAlbum(memory) {
  activeMemory = memory;
  activePhoto = 0;

  document.getElementById("album-title").textContent = memory.title;
  document.getElementById("album-date").textContent = memory.date;
  document.getElementById("album-story-text").textContent = memory.story;

  updateAlbumPhoto();

  album.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeAlbum() {
  document.getElementById("album-video").pause();

  album.classList.remove("open");
  document.body.style.overflow = "";
}

document.querySelector(".close-album").addEventListener("click", closeAlbum);

document.getElementById("album-prev").addEventListener("click", () => {
  if (!activeMemory || !activeMemory.photos.length) return;

  activePhoto =
    (activePhoto - 1 + activeMemory.photos.length) %
    activeMemory.photos.length;

  updateAlbumPhoto();
});

document.getElementById("album-next").addEventListener("click", () => {
  if (!activeMemory || !activeMemory.photos.length) return;

  activePhoto = (activePhoto + 1) % activeMemory.photos.length;
  updateAlbumPhoto();
});

// Add blue hearts to the map
memories.forEach(memory => {
  const marker = L.marker([memory.lat, memory.lng], {
    icon: heartIcon
  }).addTo(map);

  marker.on("click", () => openAlbum(memory));
});


/* =====================================
   PHOTO SWIPING + SLIDE ANIMATION
   ===================================== */

const swipeArea = document.querySelector(".album-gallery");

let swipeStartX = 0;
let swipeStartY = 0;
let swipePointerId = null;
let isSliding = false;

function slidePhoto(direction) {
  if (!activeMemory || !activeMemory.photos?.length) return;
  if (isSliding || activeMemory.photos.length < 2) return;

  isSliding = true;

  const photo = document.getElementById("album-photo");

  // Slide current photo out
  photo.style.transition = "transform 180ms ease, opacity 180ms ease";
  photo.style.transform = `translateX(${-direction * 35}px)`;
  photo.style.opacity = "0";

  setTimeout(() => {
    // Change photo
    activePhoto =
      (activePhoto + direction + activeMemory.photos.length) %
      activeMemory.photos.length;

    updateAlbumPhoto();

    // Prepare next photo to slide in
    photo.style.transition = "none";
    photo.style.transform = `translateX(${direction * 35}px)`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        photo.style.transition =
          "transform 220ms ease, opacity 220ms ease";
        photo.style.transform = "translateX(0)";
        photo.style.opacity = "1";
      });
    });

    setTimeout(() => {
      isSliding = false;
    }, 240);
  }, 180);
}

// Works with both touch and mouse
swipeArea.addEventListener("pointerdown", (event) => {
  if (isSliding) return;

  swipeStartX = event.clientX;
  swipeStartY = event.clientY;
  swipePointerId = event.pointerId;
});

swipeArea.addEventListener("pointerup", (event) => {
  if (event.pointerId !== swipePointerId) return;

  const deltaX = event.clientX - swipeStartX;
  const deltaY = event.clientY - swipeStartY;

  swipePointerId = null;

  if (
    Math.abs(deltaX) > 45 &&
    Math.abs(deltaX) > Math.abs(deltaY)
  ) {
    slidePhoto(deltaX < 0 ? 1 : -1);
  }
});

swipeArea.addEventListener("pointercancel", () => {
  swipePointerId = null;
});

// Prevent browser's default image dragging
swipeArea.addEventListener("dragstart", (event) => {
  event.preventDefault();
});
