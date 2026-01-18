document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('mainCard');
    const playBtn = document.getElementById('play-btn');
    const music = document.getElementById('bgMusic');
    const status = document.getElementById('statusText');
    const interactives = document.querySelectorAll('.interactive');

    // Music Player Logic
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevents card effect
        if (music.paused) {
            music.play().then(() => {
                playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
            }).catch(() => alert("Tap the card first to unlock audio!"));
        } else {
            music.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i> Play Theme';
        }
    });

    // Card Visual Interaction
    card.addEventListener('click', () => {
        if (status.innerText === "ACTIVE") {
            status.innerText = "SACRIFICED";
            status.style.color = "#ff0000";
            card.style.borderColor = "#ff0000";
            card.style.boxShadow = "0 0 40px rgba(255, 0, 0, 0.6)";
        } else {
            status.innerText = "ACTIVE";
            status.style.color = "#fff";
            card.style.borderColor = "rgba(255, 0, 0, 0.3)";
            card.style.boxShadow = "0 20px 50px rgba(0, 0, 0, 0.8)";
        }
    });

    // Prevent socials from triggering card click
    interactives.forEach(el => {
        el.addEventListener('click', (e) => e.stopPropagation());
    });
});