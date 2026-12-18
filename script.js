
const temaButonu = document.getElementById("temaButonu");

// Önceden kaydedilen temayı kontrol et.

try {
    const kayitliTema = localStorage.getItem("tema");

    if (kayitliTema === "light") {
        document.body.classList.add("light");
    }
} catch {
    // Depolama kapalıysa varsayılan tema kullanılır.
}

// Tema butonunun simgesini güncelle.

function butonuGuncelle() {
    const acikTema = document.body.classList.contains("light");

    temaButonu.textContent = acikTema ? "☾" : "☀";

    temaButonu.setAttribute(
        "aria-label",
        acikTema ? "Koyu temaya geç" : "Açık temaya geç"
    );
}

butonuGuncelle();

// Kullanıcı butona tıkladığında temayı değiştir.

temaButonu.addEventListener("click", function () {
    document.body.classList.toggle("light");

    const acikTema = document.body.classList.contains("light");

    try {
        localStorage.setItem(
            "tema",
            acikTema ? "light" : "dark"
        );
    } catch {
        // Depolama olmadan da tema değişimi çalışır.
    }

    butonuGuncelle();
});
