document.addEventListener("DOMContentLoaded", () => {

    const searchInputList = document.getElementById("searchInput");
    const filterSelectList = document.getElementById("filterKategori");
    const bookTable = document.getElementById("bookTable");

    if (bookTable && searchInputList && filterSelectList) {
        const rows = bookTable.querySelectorAll("tbody tr");

        function filterTable() {
            const search = searchInputList.value.toLowerCase();
            const kategori = filterSelectList.value;

            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                const rowKategori = row.dataset.kategori;
                const cocokSearch = text.includes(search);
                const cocokKategori = (kategori === "semua" || kategori === rowKategori);
                row.style.display = (cocokSearch && cocokKategori) ? "table-row" : "none";
            });
        }

        searchInputList.addEventListener("input", filterTable);
        filterSelectList.addEventListener("change", filterTable);

        const params = new URLSearchParams(window.location.search);
        const searchQuery = params.get("search");

        if (searchQuery) {
            searchInputList.value = searchQuery;
            filterTable();
        }
    }

    const searchFormHome = document.getElementById("searchFormHome");
    if (searchFormHome) {
        searchFormHome.addEventListener("submit", (event) => {
            event.preventDefault();
            const searchInputHome = document.getElementById("searchInput");
            const query = searchInputHome.value;
            window.location.href = `list.html?search=${encodeURIComponent(query)}`;
        });
    }

    const detailContainer = document.getElementById("detailContainer");

    if (detailContainer) {
        const params = new URLSearchParams(window.location.search);
        const buku = params.get("buku");

        let comicPages = '';
        for (let i = 1; i <= 342; i++) {
            comicPages += `<img src="../foto/EriKomik/img${i}.jpg" alt="Halaman ${i}">\n`;
        }

        // "Database" mini
        const daftar = {
            html: {
                judul: "Sehat Setengah Hati",
                deskripsi: "Interpretasi paradoks dari teori health belief model",
                konten: `<h3>Bab 1: Pendahuluan</h3><p>Ini adalah isi...</p><img src="../images/Sehat-cover.png" alt="Cover" width="200">`
            },
            cssdasar: {
                judul: "CSS Dasar",
                deskripsi: "Belajar dasar-dasar pemrograman CSS.",
                konten: `<p>CSS adalah bahasa...</p>`
            },
            csslayout: {
                judul: "CSS Layout",
                deskripsi: "Mengenal layouting dan desain halaman web.",
                konten: `<p>...</p>`
            },
            goodbyeeri: {
                judul: "Goodbye, Eri",
                deskripsi: "Manga one-shot karya Tatsuki Fujimoto.",
                konten: `
                    <p>Manga Sayonara Eri yang dibuat oleh komikus bernama Fujimoto Tatsuki ini
                        bercerita tentang Oneshot 200 halaman baru oleh pencipta Chainsaw Man dan 
                        Look Back, Fujimoto Tatsuki. Dengan kematian ibunya, Yuta mencoba untuk 
                        menangkap hari-hari terakhirnya di teleponnya. Setelah kematiannya, Yuta menuju 
                        ke atap rumah sakit untuk bunuh diri, tetapi pertemuan dengan seorang gadis aneh 
                        membawanya ke jalan untuk membuat film.</p>
                    <hr> 
                    <div class="comic-reader">
                        ${comicPages} 
                    </div>
                `
            },
            classroomoftheelite: {
                judul: "Classroom of the Elite",
                deskripsi: "Light Novel Sekolah karya Tomose Shunsaku dan Ilustrator Kinugasa Shogo.",
                konten: `
                    <p>Bercerita tentang pertarungan di sekolah elite</p>
                    <hr> 
                    <div class="comic-reader">
                    <img src="../foto/cover cote.webp" alt="Cover COTE">
                    </div>
                `
            },
            sololeveling: {
                judul: "Solo Leveling",
                deskripsi: "Manhwa Populer tentang Hunter terlemah yang menjadi yang terkuat.",
                konten: `
                    <p>Bercerita tentang Sung Jinwoo...</p>
                    <hr> 
                    <div class="comic-reader">
                    </div>
                `
            },
            perubahan: {
                judul: "Perubahan Kecil Memberikan Hasil Luar Biasa",
                deskripsi: "Buku tentang self-improvement dan bagaimana kebiasaan kecil membentuk hidup kita.",
                konten: `
                    <h3>Bab 1: Kekuatan Kebiasaan</h3>
                    <p>Ini adalah isi dari buku 'Perubahan Kecil'...</p>
                    <img src="../images/perubahan-cover.png" alt="Cover" width="200">
                `
            }
            
        };

        const detail = daftar[buku];
        if (detail) {
            detailContainer.innerHTML = `
                <h2>${detail.judul}</h2>
                <p>${detail.deskripsi}</p>
                <hr>
                <div class="isi-buku">${detail.konten}</div>
                <br>
                <a href="list.html" class="btn-small">⬅ Kembali ke daftar</a>
            `;
        } else {
            detailContainer.innerHTML = `
                <p>Buku tidak ditemukan.</p>
                <a href="list.html" class="btn-small">⬅ Kembali ke daftar</a>
            `;
        }
    }

});