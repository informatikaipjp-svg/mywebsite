
// Menunggu seluruh komponen HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    
    // Mengambil elemen tombol berdasarkan ID
    const tombolAlert = document.getElementById("btn-alert");

    // Memberikan aksi ketika tombol diklik
    tombolAlert.addEventListener("click", () => {
        alert("Halo! Terima kasih telah mencoba fitur interaktif JavaScript ini.");
    });
    
});