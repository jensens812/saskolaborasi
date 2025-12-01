const typingElement = document.getElementById("typingText");

const texts = [
    "Selamat Datang di Website Generasi Westernisasi!",
    "Website Proyek SAS Kolaborasi",
    "Explore Kultur dan Peristiwa Sejarah"
];

let textIndex = 0;
let charIndex = 0;
let typingSpeed = 70;      // kecepatan ketik
let eraseSpeed = 20;       // kecepatan hapus
let delayBetweenTexts = 3000; // jeda setelah selesai mengetik

function type() {
    if (charIndex < texts[textIndex].length) {
        typingElement.textContent += texts[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        // selesai mengetik → tunggu 3 detik → mulai hapus
        setTimeout(erase, delayBetweenTexts);
    }
}

function erase() {
    if (charIndex > 0) {
        typingElement.textContent = texts[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, eraseSpeed);
    } else {
        // pindah ke teks berikutnya
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 400);
    }
}

// mulai
type();