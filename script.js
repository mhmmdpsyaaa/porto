    // 1. Efek Ketik Otomatis (Typing Effect)
const roles = ["Developer", "Designer", "Freelancer", "Tech Enthusiast"];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById("typed");

function typeEffect() {
    const currentRole = roles[roleIdx];
    if (isDeleting) {
        typedEl.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
    } else {
        typedEl.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
    }

    let speed = 120;
    if (isDeleting) speed /= 2;

    if (!isDeleting && charIdx === currentRole.length) {
        speed = 2000; // jeda waktu teks penuh sebelum dihapus
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        speed = 400;
    }
    setTimeout(typeEffect, speed);
}

// Jalankan efek ketik & munculkan sambutan robot pertama kali
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeEffect, 800);
    setTimeout(() => {
        document.getElementById("aiBubble").style.display = "block";
    }, 2500);
});

// 2. Fitur Robot AI Mengarahkan Portofolio
const petunjukAI = [
    "Mau liat skill dan pengalaman Kemal? Coba klik menu <b>Resume</b> lek!",
    "Banyak projek keren yang udah diselesaikan Kemal, tengok di bagian <b>Portfolio</b> ya.",
    "Mau ngajak project bareng atau sekadar ngopi? Gass klik menu <b>Contact</b>!",
    "Kemal juga buka jasa coding dan design lho, cek detailnya di menu <b>Services</b>."
];
let petunjukIdx = 0;

function aiGuideMe() {
    const bubble = document.getElementById("aiBubble");
    bubble.style.display = "block";
    bubble.innerHTML = petunjukAI[petunjukIdx];
    
    // Loop bergantian setiap tombol robot di-klik
    petunjukIdx = (petunjukIdx + 1) % petunjukAI.length;
}