/* =========================================================
   ПЕРЕГЛЯД ГРАМОТ У POPUP
   ========================================================= */

/* =========================================================
   POPUP ДЛЯ ГРАМОТ — СЛАЙДИ 8 І 9
   ========================================================= */

const certificateModal = document.querySelector("#certificateModal");
const certificateModalImage = document.querySelector("#certificateModalImage");
const certificateModalClose = document.querySelector(".certificate-modal__close");

// Відкриття грамоти
function openCertificate(name, folder) {
    const extension = name === "d5v" ? "JPG" : "jpg";
    certificateModalImage.src = `images/${folder}/${name}.${extension}`;
    certificateModal.classList.add("is-open");
    document.body.style.overflow = "hidden";
}

// Закриття
function closeCertificate() {
    certificateModal.classList.remove("is-open");
    certificateModalImage.src = "";
    document.body.style.overflow = "";
}

// Клік по будь-якій грамоті на слайдах 8 і 9

document.addEventListener("click", event => {
    const card = event.target.closest(
        ".certificates__card, .results__card, .grand-prix__zoom"
    );

    if (!card) return;

    // Изображения слайда 10
    if (card.dataset.image) {
        certificateModalImage.src = card.dataset.image;
        certificateModal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        return;
    }

    // Грамоти слайдів 8 і 9
    const name = card.dataset.certificate;
    const folder = card.dataset.folder || "8/origin";

    openCertificate(name, folder);
});

// Закриття кнопкою
certificateModalClose.addEventListener("click", closeCertificate);

// Закриття кліком поза грамотою
certificateModal.addEventListener("click", event => {
    if (event.target === certificateModal) {
        closeCertificate();
    }
});

// Закриття клавішею Escape
document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        certificateModal.classList.contains("is-open")
    ) {
        closeCertificate();
    }
});

/* =========================================================
   ГАЛЕРЕЯ ГРАМОТ — СЛАЙД 9
   ========================================================= */

const resultsVertical = document.querySelector("#resultsVertical");
const resultsHorizontal = document.querySelector("#resultsHorizontal");
const resultsBrainring = document.querySelector("#resultsBrainring");

const verticalCertificates = ["d3v", "d4v", "d5v"];

const horizontalCertificates = [
    "d1", "d2"
];

const brainringCertificates = [
    "d6", "d7", "d8", "d9", "d10",
    "d11", "d12", "d13", "d14", "d15", "d16"
];

function createResultCard(name) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "results__card";
    button.dataset.certificate = name;
    button.dataset.folder = "9/origin";

    const image = document.createElement("img");
    const extension = name === "d5v" ? "JPG" : "jpg";
    image.src = `images/9/origin/${name}.${extension}`;
    // image.src = `images/9/origin/${name}.jpg`;
    image.alt = "Грамота";

    button.append(image);

    return button;
}

if (resultsVertical && resultsHorizontal && resultsBrainring) {

    verticalCertificates.forEach(name => {
        resultsVertical.append(createResultCard(name));
    });

    horizontalCertificates.forEach(name => {
        resultsHorizontal.append(createResultCard(name));
    });

    brainringCertificates.forEach(name => {
        resultsBrainring.append(createResultCard(name));
    });
}

/* =========================================================
   ПЕРЕГЛЯД ПРЕЗЕНТАЦІЇ — ПЕРЕМИКАННЯ СЛАЙДІВ
   ========================================================= */

const presentation = document.querySelector(".presentation");
const slides = document.querySelectorAll(".presentation__slide");

const prevButton = document.querySelector(".presentation__arrow--prev");
const nextButton = document.querySelector(".presentation__arrow--next");
const progressBar = document.querySelector(".presentation__progress-bar");

let currentSlide = 0;

// Аудіосупровід слайдів
const slideAudio = {
    0: ["01-1.mp3", "01-2.mp3"],
    1: ["02-1.mp3", "02-2.mp3"],
    2: ["03.mp3"],
    3: ["04.mp3"],
    4: ["05.mp3"],
    5: ["06.mp3"],
    6: ["07.mp3"],
    7: ["08.mp3"],
    8: ["09.mp3"],
    9: ["10.mp3"],
    10: ["11.mp3"]
};

let currentAudio = null;
let audioQueue = [];
let audioIndex = 0;

// Стан звуку
let soundEnabled = true;

const soundButton = document.querySelector(".presentation__sound");
const soundIcon = soundButton.querySelector("i");

// Перемикання звуку
soundButton.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    soundIcon.className = soundEnabled
        ? "fas fa-volume-up"
        : "fas fa-volume-mute";

    soundButton.setAttribute(
        "aria-label",
        soundEnabled ? "Вимкнути звук" : "Увімкнути звук"
    );

    soundButton.title = soundEnabled
        ? "Вимкнути звук"
        : "Увімкнути звук";

    if (soundEnabled) {
        playSlideAudio(currentSlide);
    } else if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
});

// Відтворення аудіо поточного слайда
let audioSession = 0;

// Відтворення аудіо поточного слайда
function playSlideAudio(index) {

    // Скасовуємо попередню аудіосесію
    audioSession++;

    const session = audioSession;

    // Зупиняємо попередній запис
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio.onended = null;
        currentAudio = null;
    }

    if (!soundEnabled) return;

    audioQueue = slideAudio[index] || [];
    audioIndex = 0;

    playNextAudio(session);
}

// Послідовне відтворення аудіофайлів
function playNextAudio(session) {

    // Перевіряємо, чи не змінився слайд
    if (session !== audioSession || !soundEnabled) return;

    if (audioIndex >= audioQueue.length) {
        currentAudio = null;
        return;
    }

    currentAudio = new Audio(
        `audio/${audioQueue[audioIndex]}`
    );

    currentAudio.addEventListener("ended", () => {

        if (session !== audioSession) return;

        audioIndex++;
        playNextAudio(session);
    });

    currentAudio.play().catch(error => {
        console.warn("Не вдалося відтворити аудіо:", error);
    });
}

// Послідовне відтворення аудіофайлів
function playNextAudio() {

    if (audioIndex >= audioQueue.length) return;

    currentAudio = new Audio(
        `audio/${audioQueue[audioIndex]}`
    );

    currentAudio.addEventListener("ended", () => {
        audioIndex++;
        playNextAudio();
    });

    currentAudio.play().catch(error => {
        console.warn("Не вдалося відтворити аудіо:", error);
    });
}


// Показ потрібного слайда
function showSlide(index) {

    if (index < 0 || index >= slides.length) return;

    currentSlide = index;
    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
    playSlideAudio(currentSlide);

    slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === currentSlide);
    });

    // Стан кнопок
    prevButton.disabled = currentSlide === 0;
    nextButton.disabled = currentSlide === slides.length - 1;

    progressBar.style.width =
        `${((currentSlide + 1) / slides.length) * 100}%`;
}

// Початок перегляду
function startPresentation() {

    presentationStarted = true;
    showSlide(0);
}

// Наступний слайд
function nextSlide() {



    showSlide(currentSlide + 1);
}

// Попередній слайд
function prevSlide() {



    showSlide(currentSlide - 1);
}


// Кнопки навігації
prevButton.addEventListener("click", prevSlide);
nextButton.addEventListener("click", nextSlide);

// Керування клавіатурою
document.addEventListener("keydown", event => {

    if (!presentationStarted) return;

    if (certificateModal.classList.contains("is-open")) return;

    if (event.key === "ArrowRight") {
        nextSlide();
    }

    if (event.key === "ArrowLeft") {
        prevSlide();
    }
});

// Початковий стан
showSlide(0);