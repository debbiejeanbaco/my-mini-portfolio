const modeToggle = document.getElementById("modeToggle");
const magicWorld = document.getElementById("magicWorld");
const exitMagic = document.getElementById("exitMagic");

const musicToggle = document.getElementById("musicToggle");
const volumeControl = document.getElementById("volumeControl");
const fairyMusic = document.getElementById("fairyMusic");

const normalPortrait = document.getElementById("normalPortrait");
const magicPortrait = document.getElementById("magicPortrait");

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

// INITIAL PORTRAIT SETTINGS

magicPortrait.style.display = "none";

// MUSIC

fairyMusic.volume = volumeControl.value / 100;

function startMusic() {
    fairyMusic.volume = volumeControl.value / 100;

    fairyMusic.play().catch(error => {
        console.log("Music playback error:", error);
    });
}

function stopMusic() {
    fairyMusic.pause();
    fairyMusic.currentTime = 0;
}

// TURN DEBBIEVERSE ON

function enterDebbieverse() {

    document.body.classList.add("magic-on");

    magicWorld.classList.add("active");
    magicWorld.setAttribute("aria-hidden", "false");
    magicWorld.inert = false;

    // CHANGE PROFILE PHOTO

    normalPortrait.style.display = "none";
    magicPortrait.style.display = "block";

    // UPDATE BUTTON

    modeToggle.setAttribute("aria-pressed", "true");

    // START MUSIC

    if (musicToggle.checked) {
        startMusic();
    }

    console.log("Welcome to Debbieverse!");
}

// TURN DEBBIEVERSE OFF

function exitDebbieverse() {

    document.body.classList.remove("magic-on");

    magicWorld.classList.remove("active");
    magicWorld.setAttribute("aria-hidden", "true");
    magicWorld.inert = true;

    // RESTORE ORIGINAL PHOTO

    magicPortrait.style.display = "none";
    normalPortrait.style.display = "block";

    // STOP MUSIC

    stopMusic();

    // UPDATE BUTTON

    modeToggle.setAttribute("aria-pressed", "false");

    console.log("Debbieverse turned off.");
}

// DEBBIEVERSE BUTTON

modeToggle.addEventListener("click", () => {

    if (magicWorld.classList.contains("active")) {
        exitDebbieverse();
    } else {
        enterDebbieverse();
    }

});

// EXIT BUTTON

exitMagic.addEventListener("click", exitDebbieverse);

// MUSIC CHECKBOX

musicToggle.addEventListener("change", () => {

    if (musicToggle.checked &&
        magicWorld.classList.contains("active")) {

        startMusic();

    } else {

        stopMusic();

    }

});

// VOLUME CONTROL

volumeControl.addEventListener("input", () => {

    fairyMusic.volume = volumeControl.value / 100;

});

// MOBILE NAVIGATION

menuButton.addEventListener("click", () => {

    const opened = navLinks.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(opened)
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

    });

});

// ESCAPE KEY

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        magicWorld.classList.contains("active")
    ) {

        exitDebbieverse();

    }

});

// INITIAL SETTINGS

magicWorld.inert = true;

console.log("Debbie Jean Baco Portfolio is ready!");

