// Mengambil semua halaman
const pages = document.querySelectorAll(".page-section");

// Mengambil semua menu navigasi
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

// Halaman pertama yang ditampilkan
let currentPage = document.querySelector("#home");

currentPage.classList.add("active");

// Fungsi berpindah halaman
function showPage(targetId) {
    const nextPage = document.querySelector(targetId);

    if (!nextPage || nextPage === currentPage) {
        return;
    }

    // Menentukan arah perpindahan
    const currentIndex = [...pages].indexOf(currentPage);
    const nextIndex = [...pages].indexOf(nextPage);

    const direction = nextIndex > currentIndex ? 1 : -1;

    // Menghilangkan halaman sebelumnya
    currentPage.classList.remove("active", "exit-left");

    // Menentukan posisi awal halaman berikutnya
    nextPage.style.transition = "none";
    nextPage.style.transform =
        direction > 0 ? "translateX(100%)" : "translateX(-100%)";

    nextPage.classList.add("active");

    // Menjalankan animasi
    requestAnimationFrame(() => {
        nextPage.style.transition = "";
        nextPage.style.transform = "";
    });

    // Mengubah menu aktif
    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const activeLink = document.querySelector(
        `.navbar-nav .nav-link[href="${targetId}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

    currentPage = nextPage;
}

// Event klik menu
navLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetId = this.getAttribute("href");

        showPage(targetId);

        // Menutup menu navbar di HP
        const navbarMenu = document.querySelector(".navbar-collapse");

        if (navbarMenu && navbarMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
        }
    });
});