/** * Melakukan inisialisasi variabel dengan mengambil referensi ID 
 * yang telah didefinisikan pada struktur HTML.
 */
const labelVideo = document.getElementById("video");
const labelAudio = document.getElementById("audio");
const labelYoutube = document.getElementById("video-youtube");
const labelImage = document.getElementById("image");

/**
 * Mendaftarkan Event Listener pada setiap judul.
 * Setiap klik akan memicu fungsi alert secara sinkron.
 */
labelVideo.addEventListener("click", function() {
    alert("Memutar MV Lokal: Hearts2Hearts - STYLE");
});

labelAudio.addEventListener("click", function() {
    alert("Memutar Audio: Rude Hearts2Hearts");
});

labelYoutube.addEventListener("click", function() {
    alert("Menghubungkan ke Stream YouTube: Rude - SuUEoYEDVw");
});

labelImage.addEventListener("click", function() {
    alert("Menampilkan Visual: meme-Heart2HEarts");
});