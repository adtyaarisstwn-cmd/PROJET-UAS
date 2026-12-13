// =========================================================
// SCRIPT UTAMA SISTEM INFORMASI PENDAFTARAN SEMINAR & WEBINAR
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    renderFeaturedSeminars();
    initSeminarPage();
    renderScheduleTable();
    renderSpeakersPage();
    initRegistrationForm();
    initConfirmationPage();
    initModalEvents();
});

// =========================================================
// 1. MENU NAVIGASI RESPONSIF (MOBILE)
// =========================================================
function initMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }
}

// =========================================================
// 2. MEMBUAT KOMPONEN KARTU SEMINAR (REUSABLE)
// =========================================================
function createSeminarCardHTML(item) {
    return `
        <article class="seminar-card">
            <div class="card-img-wrap">
                <img src="${item.gambar}" alt="${item.judul}">
                <span class="card-badge">${item.kategori}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title">${item.judul}</h3>
                <p class="card-desc">${item.deskripsi}</p>
                <div class="card-meta">
                    <span><i class="fa-solid fa-calendar-days"></i> ${item.tanggal}</span>
                    <span><i class="fa-solid fa-clock"></i> ${item.waktu}</span>
                    <span><i class="fa-solid fa-location-dot"></i> ${item.lokasi}</span>
                    <span><i class="fa-solid fa-user-tie"></i> ${item.narasumber.nama}</span>
                </div>
                <div class="card-actions">
                    <button type="button" class="btn btn-outline btn-sm" onclick="openSeminarDetail(${item.id})">
                        <i class="fa-solid fa-circle-info"></i> Detail
                    </button>
                    <a href="pendaftaran.html?seminarId=${item.id}" class="btn btn-primary btn-sm">
                        <i class="fa-solid fa-pen-to-square"></i> Daftar
                    </a>
                </div>
            </div>
        </article>
    `;
}

// =========================================================
// 3. HALAMAN BERANDA: RENDER SEMINAR UNGGULAN
// =========================================================
function renderFeaturedSeminars() {
    const container = document.getElementById("featuredSeminars");
    if (!container) return;

    const unggulan = dataSeminar.filter(item => item.unggulan);
    container.innerHTML = unggulan.map(item => createSeminarCardHTML(item)).join("");
}

// =========================================================
// 4. HALAMAN DAFTAR SEMINAR: PENCARIAN & FILTER KATEGORI
// =========================================================
function initSeminarPage() {
    const seminarList = document.getElementById("seminarList");
    if (!seminarList) return;

    const searchInput = document.getElementById("searchInput");
    const categoryButtons = document.querySelectorAll(".filter-btn");
    const resultCount = document.getElementById("resultCount");

    let activeCategory = "Semua";
    let keyword = "";

    function renderFilteredSeminars() {
        const filtered = dataSeminar.filter(item => {
            const matchCategory = activeCategory === "Semua" || item.kategori === activeCategory;
            const matchKeyword =
                item.judul.toLowerCase().includes(keyword) ||
                item.narasumber.nama.toLowerCase().includes(keyword) ||
                item.kategori.toLowerCase().includes(keyword);
            return matchCategory && matchKeyword;
        });

        if (filtered.length === 0) {
            seminarList.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: #f8fafc; border-radius: 10px;">
                    <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; color: #94a3b8; margin-bottom: 10px;"></i>
                    <h3>Seminar tidak ditemukan</h3>
                    <p style="color: #64748b;">Coba gunakan kata kunci lain atau pilih kategori "Semua".</p>
                </div>
            `;
        } else {
            seminarList.innerHTML = filtered.map(item => createSeminarCardHTML(item)).join("");
        }

        if (resultCount) {
            resultCount.textContent = `Menampilkan ${filtered.length} kegiatan (${activeCategory})`;
        }
    }

    // Event input pencarian real-time
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            keyword = e.target.value.toLowerCase().trim();
            renderFilteredSeminars();
        });
    }

    // Event tombol filter kategori
    categoryButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderFilteredSeminars();
        });
    });

    // Tampilkan awal
    renderFilteredSeminars();
}

// =========================================================
// 5. MODAL DETAIL SEMINAR
// =========================================================
function openSeminarDetail(id) {
    const seminar = dataSeminar.find(item => item.id === id);
    const modal = document.getElementById("detailModal");
    const modalContent = document.getElementById("modalContent");

    if (!seminar || !modal || !modalContent) return;

    modalContent.innerHTML = `
        <img src="${seminar.gambar}" alt="${seminar.judul}" class="modal-img">
        <span class="badge-cat" style="margin-bottom: 10px;">${seminar.kategori}</span>
        <h2 style="color: #0a192f; margin-bottom: 12px; font-size: 1.35rem;">${seminar.judul}</h2>
        <p style="color: #475569; margin-bottom: 16px;">${seminar.deskripsi}</p>
        <div class="card-meta" style="margin-bottom: 20px;">
            <span><i class="fa-solid fa-calendar-days"></i> <strong>Tanggal:</strong> ${seminar.tanggal}</span>
            <span><i class="fa-solid fa-clock"></i> <strong>Waktu:</strong> ${seminar.waktu}</span>
            <span><i class="fa-solid fa-location-dot"></i> <strong>Lokasi:</strong> ${seminar.lokasi}</span>
            <span><i class="fa-solid fa-user-tie"></i> <strong>Narasumber:</strong> ${seminar.narasumber.nama} (${seminar.narasumber.profesi})</span>
            <span><i class="fa-solid fa-users"></i> <strong>Kuota:</strong> ${seminar.kuota}</span>
        </div>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button type="button" class="btn btn-light" onclick="closeSeminarDetail()">Tutup</button>
            <a href="pendaftaran.html?seminarId=${seminar.id}" class="btn btn-primary">
                <i class="fa-solid fa-pen-to-square"></i> Daftar Seminar Ini
            </a>
        </div>
    `;

    modal.classList.add("active");
}

function closeSeminarDetail() {
    const modal = document.getElementById("detailModal");
    if (modal) modal.classList.remove("active");
}

function initModalEvents() {
    const closeBtn = document.getElementById("closeModal");
    const modal = document.getElementById("detailModal");

    if (closeBtn) {
        closeBtn.addEventListener("click", closeSeminarDetail);
    }

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeSeminarDetail();
        });
    }
}

// =========================================================
// 6. HALAMAN JADWAL: RENDER TABEL JADWAL
// =========================================================
function renderScheduleTable() {
    const tbody = document.getElementById("scheduleTableBody");
    if (!tbody) return;

    tbody.innerHTML = dataSeminar.map((item, index) => `
        <tr>
            <td><strong>${index + 1}</strong></td>
            <td>${item.tanggal}</td>
            <td>${item.waktu}</td>
            <td>
                <strong>${item.judul}</strong><br>
                <span class="badge-cat">${item.kategori}</span>
            </td>
            <td><i class="fa-solid fa-location-dot" style="color: #2563eb;"></i> ${item.lokasi}</td>
            <td>
                <a href="pendaftaran.html?seminarId=${item.id}" class="btn btn-primary btn-sm">Daftar</a>
            </td>
        </tr>
    `).join("");
}

// =========================================================
// 7. HALAMAN NARASUMBER: RENDER PROFIL PEMBICARA
// =========================================================
function renderSpeakersPage() {
    const speakerList = document.getElementById("speakerList");
    if (!speakerList) return;

    speakerList.innerHTML = dataSeminar.map(item => `
        <article class="speaker-card">
            <img src="${item.narasumber.foto}" alt="${item.narasumber.nama}" class="speaker-photo">
            <h3>${item.narasumber.nama}</h3>
            <p class="speaker-role">${item.narasumber.profesi}</p>
            <p class="speaker-bio">${item.narasumber.bio}</p>
            <div class="speaker-expertise">
                <i class="fa-solid fa-award"></i> ${item.narasumber.keahlian}
            </div>
        </article>
    `).join("");
}

// =========================================================
// 8. HALAMAN PENDAFTARAN: DROPDOWN, VALIDASI & LOCALSTORAGE
// =========================================================
function initRegistrationForm() {
    const form = document.getElementById("registrationForm");
    if (!form) return;

    const selectSeminar = document.getElementById("pilihanSeminar");

    // Isi opsi dropdown dari array dataSeminar
    dataSeminar.forEach(item => {
        const option = document.createElement("option");
        option.value = item.id;
        option.textContent = `${item.judul} (${item.tanggal})`;
        selectSeminar.appendChild(option);
    });

    // Otomatis pilih seminar jika pengguna mengklik tombol "Daftar" dari kartu seminar tertentu
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedId = urlParams.get("seminarId");
    if (preselectedId) {
        selectSeminar.value = preselectedId;
    }

    // Tampilkan riwayat pendaftaran dari localStorage
    renderSavedHistory();

    // Proses submit formulir
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Ambil nilai input
        const nama = document.getElementById("namaLengkap").value.trim();
        const nim = document.getElementById("nim").value.trim();
        const email = document.getElementById("email").value.trim();
        const whatsapp = document.getElementById("whatsapp").value.trim();
        const universitas = document.getElementById("universitas").value.trim();
        const seminarId = selectSeminar.value;
        const metodeRadio = document.querySelector('input[name="metode"]:checked');
        const metode = metodeRadio ? metodeRadio.value : "";

        // Reset pesan error
        clearErrors();
        let isValid = true;

        // Validasi Nama Lengkap
        if (nama === "") {
            showError("namaLengkap", "errNama", "Nama lengkap wajib diisi.");
            isValid = false;
        }

        // Validasi NIM
        if (nim === "") {
            showError("nim", "errNim", "NIM wajib diisi.");
            isValid = false;
        }

        // Validasi Email (tidak kosong & format email valid)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            showError("email", "errEmail", "Alamat email wajib diisi.");
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError("email", "errEmail", "Format email tidak valid (contoh: nama@domain.com).");
            isValid = false;
        }

        // Validasi Nomor WhatsApp
        const phoneRegex = /^[0-9+]{9,15}$/;
        if (whatsapp === "") {
            showError("whatsapp", "errWhatsapp", "Nomor WhatsApp wajib diisi.");
            isValid = false;
        } else if (!phoneRegex.test(whatsapp)) {
            showError("whatsapp", "errWhatsapp", "Nomor WhatsApp harus berupa angka (9-15 digit).");
            isValid = false;
        }

        // Validasi Asal Universitas
        if (universitas === "") {
            showError("universitas", "errUniversitas", "Asal universitas wajib diisi.");
            isValid = false;
        }

        // Validasi Pilihan Seminar
        if (seminarId === "") {
            showError("pilihanSeminar", "errSeminar", "Silakan pilih seminar atau webinar.");
            isValid = false;
        }

        // Validasi Metode Keikutsertaan
        if (metode === "") {
            document.getElementById("errMetode").textContent = "Silakan pilih metode keikutsertaan (Online/Offline).";
            isValid = false;
        }

        // Jika ada kesalahan, tampilkan notifikasi error
        const formAlert = document.getElementById("formAlert");
        if (!isValid) {
            if (formAlert) formAlert.style.display = "flex";
            return;
        }
        if (formAlert) formAlert.style.display = "none";

        // Cari detail seminar yang dipilih
        const selectedSeminarObj = dataSeminar.find(item => item.id === parseInt(seminarId, 10));

        // Buat nomor registrasi otomatis (contoh: REG-2026-8492)
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const nomorRegistrasi = `REG-2026-${randomCode}`;

        // Catat waktu pendaftaran saat ini
        const waktuDaftar = new Date().toLocaleString("id-ID", {
            dateStyle: "long",
            timeStyle: "short"
        });

        // Objek data peserta baru
        const dataPeserta = {
            nomorRegistrasi,
            nama,
            nim,
            email,
            whatsapp,
            universitas,
            seminarJudul: selectedSeminarObj.judul,
            seminarJadwal: `${selectedSeminarObj.tanggal} | ${selectedSeminarObj.waktu} (${selectedSeminarObj.lokasi})`,
            metode,
            waktuDaftar
        };

        // Simpan ke localStorage (daftar semua pendaftaran & pendaftaran terakhir)
        const existingData = JSON.parse(localStorage.getItem("daftarPendaftaranSeminar")) || [];
        existingData.unshift(dataPeserta);
        localStorage.setItem("daftarPendaftaranSeminar", JSON.stringify(existingData));
        localStorage.setItem("pendaftaranTerakhir", JSON.stringify(dataPeserta));

        // Notifikasi berhasil dan arahkan ke halaman konfirmasi
        alert(`Pendaftaran Berhasil!
Nomor Registrasi Anda: ${nomorRegistrasi}`);
        window.location.href = "konfirmasi.html";
    });
}

function showError(inputId, errorId, message) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.add("input-error");
    if (errorEl) errorEl.textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));
    document.querySelectorAll(".error-msg").forEach(el => (el.textContent = ""));
}

// Menampilkan riwayat data tersimpan di localStorage pada halaman pendaftaran
function renderSavedHistory() {
    const container = document.getElementById("savedRegistrationsList");
    if (!container) return;

    const list = JSON.parse(localStorage.getItem("daftarPendaftaranSeminar")) || [];

    if (list.length === 0) {
        container.innerHTML = `<p style="color: #64748b; font-size: 0.88rem;">Belum ada riwayat pendaftaran tersimpan di browser ini.</p>`;
        return;
    }

    container.innerHTML = list.map((item, idx) => `
        <div class="history-item">
            <strong>${item.nama} (${item.nomorRegistrasi})</strong>
            <span>${item.seminarJudul}</span>
            <button type="button" class="btn btn-outline btn-sm" onclick="lihatBuktiDariRiwayat(${idx})">
                <i class="fa-solid fa-receipt"></i> Lihat Bukti
            </button>
        </div>
    `).join("");
}

function lihatBuktiDariRiwayat(index) {
    const list = JSON.parse(localStorage.getItem("daftarPendaftaranSeminar")) || [];
    if (list[index]) {
        localStorage.setItem("pendaftaranTerakhir", JSON.stringify(list[index]));
        window.location.href = "konfirmasi.html";
    }
}

// =========================================================
// 9. HALAMAN KONFIRMASI: TAMPILKAN BUKTI DARI LOCALSTORAGE
// =========================================================
function initConfirmationPage() {
    const regNumberEl = document.getElementById("regNumber");
    if (!regNumberEl) return;

    const dataTerakhir = JSON.parse(localStorage.getItem("pendaftaranTerakhir"));

    if (!dataTerakhir) {
        document.getElementById("successBanner").innerHTML = `
            <div class="success-icon" style="color: #dc2626;"><i class="fa-solid fa-circle-info"></i></div>
            <div>
                <h2>Belum Ada Data Pendaftaran</h2>
                <p>Silakan isi formulir pendaftaran terlebih dahulu untuk mendapatkan bukti registrasi.</p>
            </div>
        `;
        return;
    }

    // Masukkan data dari localStorage ke elemen bukti pendaftaran
    document.getElementById("regNumber").textContent = dataTerakhir.nomorRegistrasi;
    document.getElementById("confNama").textContent = dataTerakhir.nama;
    document.getElementById("confNim").textContent = dataTerakhir.nim;
    document.getElementById("confEmail").textContent = dataTerakhir.email;
    document.getElementById("confWhatsapp").textContent = dataTerakhir.whatsapp;
    document.getElementById("confUniversitas").textContent = dataTerakhir.universitas;
    document.getElementById("confSeminar").textContent = dataTerakhir.seminarJudul;
    document.getElementById("confJadwal").textContent = dataTerakhir.seminarJadwal;
    document.getElementById("confMetode").textContent = dataTerakhir.metode;
    document.getElementById("confWaktu").textContent = dataTerakhir.waktuDaftar;
}