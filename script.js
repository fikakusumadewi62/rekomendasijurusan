// ==========================================
// DATABASE 55 KARAKTERISTIK LENGKAP (SESUAI PANDUAN)
// ==========================================
const masterDataKarakteristik = [
    // --- KATEGORI: HUKUM & SOSIAL POLITIK ---
    { id: 1, kategori: "Hukum & Sosial", trait: "Suka debat, kritis, hobi nonton film detektif/persidangan, dan anti ketidakadilan.", target: 700, jurusan: "Ilmu Hukum", kampus: ["UI", "UGM", "UNAIR", "UNPAD", "UNDIP"] },
    { id: 2, kategori: "Hukum & Sosial", trait: "Suka ngurusin organisasi, paham kebijakan publik, dan tertarik cara kerja birokrasi negara.", target: 655, jurusan: "Ilmu Pemerintahan", kampus: ["UNDIP", "UGM", "UNPAD", "UB", "IPDN"] },
    { id: 3, kategori: "Hukum & Sosial", trait: "Suka berargumen tentang kekuasaan, doyan mengikuti berita pemilu/kampanye, dan senang bernegosiasi.", target: 672, jurusan: "Ilmu Politik", kampus: ["UI", "UGM", "UNAIR", "UB"] },

    // --- KATEGORI: EKONOMI & BISNIS ---
    { id: 4, kategori: "Ekonomi & Bisnis", trait: "Jiwa pemimpinnya kuat, suka mengatur acara (event), dan senang merencanakan strategi.", target: 705, jurusan: "Manajemen", kampus: ["UI", "UGM", "ITB (SBM)", "UNAIR"] },
    { id: 5, kategori: "Ekonomi & Bisnis", trait: "Teliti banget sama angka, nggak suka selisih uang sekecil apa pun (balance), dan rapi.", target: 702, jurusan: "Akuntansi", kampus: ["UI", "UGM", "UNAIR", "UB", "UNPAD"] },
    { id: 6, kategori: "Ekonomi & Bisnis", trait: "Peduli isu kemiskinan, suka menganalisis data besar seperti kenapa harga barang naik/turun secara makro.", target: 675, jurusan: "Ekonomi Pembangunan", kampus: ["UGM", "UI", "UNDIP", "UB"] },
    { id: 7, kategori: "Ekonomi & Bisnis", trait: "Ingin mendalami bisnis atau perbankan dengan prinsip syariah dan bebas dari riba.", target: 655, jurusan: "Ekonomi Islam", kampus: ["UNAIR", "IPB", "UI", "UIN Jakarta"] },
    { id: 8, kategori: "Ekonomi & Bisnis", trait: "Suka main media sosial, paham tren internet, dan pengen bikin startup atau jualan online.", target: 675, jurusan: "Bisnis Digital", kampus: ["UNPAD", "Telkom University", "BINUS", "UB"] },
    { id: 9, kategori: "Ekonomi & Bisnis", trait: "Bermental baja, suka ambil risiko, dan punya banyak ide bisnis kreatif untuk dijual ke orang lain.", target: 685, jurusan: "Kewirausahaan", kampus: ["ITB (SBM)", "Prasetiya Mulya", "Ciputra", "UB"] },

    // --- KATEGORI: KESEHATAN & MEDIS ---
    { id: 10, kategori: "Kesehatan", trait: "Suka menghafal teks tebal, tahan belajar lama di bawah tekanan, dan penasaran soal tubuh manusia.", target: 762, jurusan: "Kedokteran", kampus: ["UI", "UGM", "UNAIR", "UNPAD", "UNHAS"] },
    { id: 11, kategori: "Kesehatan", trait: "Sabar banget, punya empati setinggi langit, dan suka merawat orang lain secara langsung.", target: 650, jurusan: "Ilmu Keperawatan", kampus: ["UI", "UNAIR", "UNPAD", "UB"] },
    { id: 12, kategori: "Kesehatan", trait: "Suka meracik sesuatu, penasaran dengan reaksi kimia obat, dan teliti di laboratorium.", target: 700, jurusan: "Farmasi", kampus: ["ITB", "UGM", "UNAIR", "UNPAD"] },
    { id: 13, kategori: "Kesehatan", trait: "Suka dengerin curhatan teman, peka sama ekspresi/perilaku orang, dan hobi analisis kepribadian.", target: 700, jurusan: "Psikologi", kampus: ["UI", "UGM", "UNPAD", "UNAIR"] },
    { id: 14, kategori: "Kesehatan", trait: "Suka sosialisasi, peduli kebersihan lingkungan, dan senang mengedukasi soal gaya hidup sehat.", target: 662, jurusan: "Ilmu Kesehatan Masyarakat", kampus: ["UI", "UNAIR", "UNDIP", "UNHAS"] },

    // --- KATEGORI: KEGURUAN & PENDIDIKAN ---
    { id: 15, kategori: "Keguruan & Pendidikan", trait: "Suka ngatur sistem di sekolah, bikin jadwal, dan mengurus administrasi lembaga pendidikan.", target: 595, jurusan: "Administrasi Pendidikan", kampus: ["UPI", "UM", "UNY"] },
    { id: 16, kategori: "Keguruan & Pendidikan", trait: "Jadi tempat pelarian teman untuk curhat dan senang mencarikan solusi masalah hidup orang lain.", target: 610, jurusan: "Bimbingan Konseling", kampus: ["UM", "UPI", "UNY", "UNNES"] },
    { id: 17, kategori: "Keguruan & Pendidikan", trait: "Suka baca novel, hobi nulis puisi/cerpen, dan grammar bahasa Indonesianya harus rapi.", target: 600, jurusan: "Pendidikan Bahasa & Sastra Indonesia", kampus: ["UNY", "UPI", "UM"] },
    { id: 18, kategori: "Keguruan & Pendidikan", trait: "Suka nonton film barat tanpa subtitle, hobi ngobrol bahasa Inggris, dan pengen ngajarin orang lain.", target: 620, jurusan: "Pendidikan Bahasa Inggris", kampus: ["UPI", "UM", "UNY"] },
    { id: 19, kategori: "Keguruan & Pendidikan", trait: "Suka ngeliat tanaman/hewan, hobi praktikum mikroskop, dan mau mengajarkannya ke murid.", target: 605, jurusan: "Pendidikan Biologi", kampus: ["UPI", "UNY", "UM"] },
    { id: 20, kategori: "Keguruan & Pendidikan", trait: "Suka ngatur uang jajan, paham dasar keuangan, dan senang menjelaskan materi ekonomi sederhana.", target: 605, jurusan: "Pendidikan Ekonomi", kampus: ["UPI", "UNY", "UM"] },
    { id: 21, kategori: "Keguruan & Pendidikan", trait: "Suka bongkar pasang alat, penasaran kenapa lampu menyala, dan suka rumus hitung logika alam.", target: 595, jurusan: "Pendidikan Fisika", kampus: ["UPI", "UNY", "UM"] },
    { id: 22, kategori: "Keguruan & Pendidikan", trait: "Sabar luar biasa, suka anak kecil, dan jiwanya masih ceria serta kreatif bikin mainan anak.", target: 585, jurusan: "PGPAUD", kampus: ["UPI", "UNJ", "UNY", "UM"] },
    { id: 23, kategori: "Keguruan & Pendidikan", trait: "Suka dunia anak-anak sekolah dasar dan sabar mengajari semua mata pelajaran sekaligus.", target: 615, jurusan: "PGSD", kampus: ["UPI", "UNJ", "UNY", "UM"] },
    { id: 24, kategori: "Keguruan & Pendidikan", trait: "Suka bereksperimen dengan warna cairan atau perubahan zat di laboratorium sekolah.", target: 600, jurusan: "Pendidikan Kimia", kampus: ["UPI", "UNY", "UM"] },
    { id: 25, kategori: "Keguruan & Pendidikan", trait: "Suka teka-teki angka, hobi mecahin soal sulit, dan sabar ngajarin rumus ke orang lain.", target: 620, jurusan: "Pendidikan Matematika", kampus: ["UPI", "UNY", "UM"] },
    { id: 26, kategori: "Keguruan & Pendidikan", trait: "Suka aturan, hafal UUD 1945, dan hobi bahas soal nasionalisme atau bela negara.", target: 590, jurusan: "PPKn", kampus: ["UPI", "UNY", "UNS"] },
    { id: 27, kategori: "Keguruan & Pendidikan", trait: "Suka nonton film dokumenter masa lalu dan hobi mendengarkan cerita-cerita tempo dulu.", target: 595, jurusan: "Pendidikan Sejarah", kampus: ["UPI", "UNY", "UNS"] },
    { id: 28, kategori: "Keguruan & Pendidikan", trait: "Suka seni kaligrafi dan tertarik mendalami tata bahasa Al-Qur'an.", target: 585, jurusan: "Pendidikan Bahasa Arab", kampus: ["UIN Malang", "UIN Jakarta", "UPI"] },
    
    // --- KATEGORI: SENI & HUMANIORA ---
    { id: 29, kategori: "Seni & Humaniora", trait: "Suka petualangan, penasaran sama fosil atau candi kuno, dan betah kotor-kotoran di alam.", target: 635, jurusan: "Arkeologi", kampus: ["UGM", "UI", "UNUD", "UNHAS"] },
    { id: 30, kategori: "Seni & Humaniora", trait: "Suka riset mendalam di perpustakaan tua dan hobi menulis kisah masa lalu secara akurat.", target: 645, jurusan: "Ilmu Sejarah", kampus: ["UGM", "UI", "UNDIP", "UNPAD"] },
    { id: 31, kategori: "Seni & Humaniora", trait: "Kritikus seni/buku sejati, suka membedah makna tersirat dalam sebuah karya tulis.", target: 652, jurusan: "Sastra Indonesia", kampus: ["UI", "UGM", "UNPAD", "UNAIR"] },
    { id: 32, kategori: "Seni & Humaniora", trait: "Bakat seninya tinggi, suka tampil di atas panggung, dan hobi menari/bernyanyi/akting.", target: 572, jurusan: "Seni Drama Tari dan Musik", kampus: ["ISI Yogyakarta", "IKJ", "UPI"] },
    { id: 33, kategori: "Seni & Humaniora", trait: "Atletis, hobi keringetan di lapangan, dan suka ngatur strategi fisik atau olahraga tim.", target: 577, jurusan: "Kepelatihan / Pend. Olahraga", kampus: ["UNJ", "UPI", "UNESA", "UNY"] },
    { id: 34, kategori: "Seni & Humaniora", trait: "Cinta budaya lokal, hobi nabuh gamelan, atau mendengarkan musik tradisional.", target: 562, jurusan: "Seni Karawitan", kampus: ["ISI Surakarta", "ISI Yogyakarta"] },

    // --- KATEGORI: PERTANIAN & ALAM ---
    { id: 35, kategori: "Pertanian & Alam", trait: "Suka dagang tapi fokusnya ke produk-produk hasil bumi dan rantai pasok pangan.", target: 645, jurusan: "Agribisnis", kampus: ["IPB", "UGM", "UB", "UNPAD"] },
    { id: 36, kategori: "Pertanian & Alam", trait: "Suka bercocok tanam, hobi merawat tanaman hias, dan penasaran gimana bikin tanah subur.", target: 640, jurusan: "Agroekoteknologi", kampus: ["IPB", "UGM", "UB", "UNPAD"] },
    { id: 37, kategori: "Pertanian & Alam", trait: "Suka mesin traktor, hobi oprek alat-alat besar, dan suka inovasi teknologi buat petani.", target: 642, jurusan: "Teknik Pertanian", kampus: ["IPB", "UGM", "UB"] },
    { id: 38, kategori: "Pertanian & Alam", trait: "Suka bikin makanan/minuman awetan, hobi masak, atau penasaran pabrik makanan kemasan.", target: 665, jurusan: "Teknologi Hasil Pertanian", kampus: ["IPB", "UGM", "UB"] },
    { id: 39, kategori: "Pertanian & Alam", trait: "Suka manajemen pabrik besar yang mengolah hasil alam jadi barang industri.", target: 652, jurusan: "Teknologi Industri Pertanian", kampus: ["IPB", "UB", "UGM"] },
    { id: 40, kategori: "Pertanian & Alam", trait: "Jiwa nature lover sejati, suka naik gunung, menjelajah hutan, dan peduli pelestarian alam.", target: 625, jurusan: "Kehutanan", kampus: ["IPB", "UGM", "UNMUL", "UNHAS"] },
    { id: 41, kategori: "Pertanian & Alam", trait: "Suka sama hewan ternak (sapi, kambing, ayam), tertarik ngurus pakan, dan industri daging/susu.", target: 617, jurusan: "Peternakan", kampus: ["IPB", "UGM", "UB", "UNPAD"] },
    { id: 42, kategori: "Pertanian & Alam", trait: "Suka main ke laut, hobi memancing, paham navigasi kapal, atau suka dunia perikanan tangkap.", target: 612, jurusan: "Pemanfaatan Sumberdaya Perikanan", kampus: ["IPB", "UNDIP", "UB", "UNHAS"] },

    // --- KATEGORI: SAINS & TEKNOLOGI ---
    { id: 43, kategori: "Sains & Teknologi", trait: "Otaknya encer banget buat mikir rumus abstrak, angka rumit, dan logika murni.", target: 685, jurusan: "Matematika", kampus: ["ITB", "UGM", "UI", "ITS"] },
    { id: 44, kategori: "Sains & Teknologi", trait: "Suka neliti makhluk hidup sekecil bakteri sampai ekosistem hutan.", target: 667, jurusan: "Biologi", kampus: ["ITB", "UGM", "UI", "IPB"] },
    { id: 45, kategori: "Sains & Teknologi", trait: "Penasaran sama rahasia alam semesta, gravitasi, energi, dan fenomena materi.", target: 667, jurusan: "Fisika", kampus: ["ITB", "UGM", "UI", "ITS"] },
    { id: 46, kategori: "Sains & Teknologi", trait: "Suka campur-campur cairan kimia di lab dan teliti melihat perubahan molekul.", target: 672, jurusan: "Kimia", kampus: ["ITB", "UGM", "UI", "ITS"] },
    { id: 47, kategori: "Sains & Teknologi", trait: "Suka ngobrol sama orang tapi juga paham cara bikin dan merancang sistem/alur aplikasi.", target: 715, jurusan: "Sistem Informasi", kampus: ["ITS", "UI", "BINUS", "Telkom University"] },
    { id: 48, kategori: "Sains & Teknologi", trait: "Suka ngecek gempa, pakai alat canggih buat mendeteksi isi perut bumi.", target: 687, jurusan: "Teknik Geofisika", kampus: ["ITB", "UGM", "UPN Veteran Yogyakarta", "UNPAD"] },
    { id: 49, kategori: "Sains & Teknologi", trait: "Suka mengoleksi batu, hobi naik gunung, dan penasaran sama sejarah pembentukan bumi.", target: 690, jurusan: "Teknik Geologi", kampus: ["ITB", "UGM", "UPN Veteran Yogyakarta", "UNPAD"] },
    { id: 50, kategori: "Sains & Teknologi", trait: "Suka kerja lapangan, nggak takut kotor, suka alat berat, dan penasaran hasil tambang bumi.", target: 700, jurusan: "Teknik Pertambangan", kampus: ["ITB", "UPN Veteran Yogyakarta", "UNSRI", "UNHAS"] },
    { id: 51, kategori: "Sains & Teknologi", trait: "Suka bongkar gadget, merakit kabel, bikin robot, atau mainan arus listrik.", target: 720, jurusan: "Teknik Elektro", kampus: ["ITB", "ITS", "UI", "Telkom University"] },
    { id: 52, kategori: "Sains & Teknologi", trait: "Mau bikin pabrik kimia raksasa, bukan cuma sekadar meracik obat di gelas ukur kecil.", target: 710, jurusan: "Teknik Kimia", kampus: ["ITB", "ITS", "UGM", "UI"] },
    { id: 53, kategori: "Sains & Teknologi", trait: "Peduli go green, hobi mikirin cara daur ulang sampah, dan ngatasi limbah pabrik.", target: 685, jurusan: "Teknik Lingkungan", kampus: ["ITB", "ITS", "UI", "UNDIP"] },
    { id: 54, kategori: "Sains & Teknologi", trait: "Suka main Lego atau desain bangunan waktu kecil, hobi hitung kekuatan struktur gedung/jembatan.", target: 705, jurusan: "Teknik Sipil", kampus: ["ITB", "ITS", "UGM", "UI"] },
    { id: 55, kategori: "Sains & Teknologi", trait: "Suka coding, hobi ngulik software, bikin game, atau penasaran kecerdasan buatan (AI).", target: 750, jurusan: "Informatika", kampus: ["ITB", "ITS", "UI", "BINUS", "Telkom University"] }
];

let selectedTraits = new Set(); // Menyimpan ID kartu yang dipilih user
let currentCategory = "";

// ==========================================
// RENDER SIDEBAR & KARTU MENYAMPING (SIDE TABS)
// ==========================================
window.onload = function() {
    const sidebar = document.getElementById("categorySidebar");
    if (!sidebar) return;
    
    sidebar.innerHTML = "";

    // Kelompokkan data berdasarkan 'kategori'
    const groupedData = masterDataKarakteristik.reduce((acc, item) => {
        if (!acc[item.kategori]) {
            acc[item.kategori] = [];
        }
        acc[item.kategori].push(item);
        return acc;
    }, {});

    const categories = Object.keys(groupedData);
    if (categories.length > 0) {
        currentCategory = categories[0];
    }

    // Buat tombol tab kategori di sebelah kiri (sidebar)
    categories.forEach((kategori) => {
        const btn = document.createElement("button");
        btn.className = `tab-btn ${kategori === currentCategory ? 'active' : ''}`;
        btn.textContent = `📁 ${kategori} (${groupedData[kategori].length})`;
        
        btn.onclick = function() {
            currentCategory = kategori;
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderCategoryContent(groupedData[kategori]);
        };

        sidebar.appendChild(btn);
    });

    if (currentCategory) {
        renderCategoryContent(groupedData[currentCategory]);
    }
};

// Tampilkan kartu di area kanan sesuai kategori yang aktif
function renderCategoryContent(items) {
    const contentArea = document.getElementById("categoryContentArea");
    if (!contentArea) return;
    
    contentArea.innerHTML = "";

    const grid = document.createElement("div");
    grid.className = "folder-grid-side";

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = `trait-card ${selectedTraits.has(item.id) ? 'selected' : ''}`;
        card.innerHTML = `
            <h4>Karakteristik #${item.id}</h4>
            <p>${item.trait}</p>
        `;
        
        card.onclick = function() {
            if (selectedTraits.has(item.id)) {
                selectedTraits.delete(item.id);
                card.classList.remove("selected");
            } else {
                selectedTraits.add(item.id);
                card.classList.add("selected");
            }
        };
        
        grid.appendChild(card);
    });

    contentArea.appendChild(grid);
}

// ==========================================
// NAVIGASI HALAMAN & KALKULASI HASIL
// ==========================================
function goToPage2() {
    const nama = document.getElementById("inputNama").value.trim();
    if (!nama) {
        alert("Mohon masukkan nama lengkap kamu terlebih dahulu!");
        return;
    }
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");
}

function goToPage1() {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page1").classList.remove("hidden");
}

function goToPage3() {
    document.getElementById("page2").classList.add("hidden");
    document.getElementById("page3").classList.remove("hidden");
}

function generateResult() {
    if (selectedTraits.size === 0) {
        alert("Pilih minimal 1 kartu karakteristik yang sesuai dengan dirimu!");
        return;
    }

    const nama = document.getElementById("inputNama").value.trim();
    const tps = parseFloat(document.getElementById("inputTps").value);
    const lit = parseFloat(document.getElementById("inputLit").value);

    if (isNaN(tps) || isNaN(lit)) {
        alert("Mohon isi skor TPS dan Literasi dengan angka yang valid!");
        return;
    }

    goToPage3();

    const rataRata = (tps + lit) / 2;
    let matchedJurusanList = [];
    let totalTarget = 0;

    selectedTraits.forEach(id => {
        const found = masterDataKarakteristik.find(item => item.id === id);
        if (found) {
            matchedJurusanList.push(found);
            totalTarget += found.target;
        }
    });

    const targetRataRata = totalTarget / matchedJurusanList.length;
    const persentase = Math.min(100, Math.max(15, (rataRata / targetRataRata) * 100)).toFixed(1);
    const isAman = rataRata >= targetRataRata;

    // Tampilkan ke Halaman 3
    document.getElementById("resNamaSiswa").textContent = nama.toUpperCase();
    document.getElementById("resAvgScore").textContent = `Rata-rata: ${rataRata.toFixed(1)}`;
    document.getElementById("resPercent").textContent = `${persentase}%`;

    const badge = document.getElementById("resStatusBadge");
    const statusText = document.getElementById("resStatusText");
    if (isAman) {
        badge.textContent = "★ STATUS AMAN LULUS ★";
        badge.style.background = "#ffd700";
        statusText.textContent = `Mantap, ${nama}! Nilai UTBK-mu melampaui rata-rata target dari kartu pilihanmu.`;
    } else {
        badge.textContent = "◆ PERLU BOOST SKOR ◆";
        badge.style.background = "#00f2fe";
        statusText.textContent = `Semangat! Perlu sekitar ${(targetRataRata - rataRata).toFixed(1)} poin lagi untuk mencapai target aman.`;
    }

    // Render List Rekomendasi Jurusan
    const matchList = document.getElementById("resMatchList");
    matchList.innerHTML = "";
    matchedJurusanList.forEach(m => {
        const div = document.createElement("div");
        div.className = "match-item";
        div.innerHTML = `
            <strong>${m.jurusan}</strong> (Target SNBT: ${m.target})[cite: 37, 38, 39, 40, 41, 42]
            <span>🏛️ Kampus: ${m.kampus.join(", ")}</span>[cite: 37, 38, 39, 40, 41, 42]
        `;
        matchList.appendChild(div);
    });

    // Simulasi Python Console 
    document.getElementById("pythonConsoleLog").textContent = 
`>>> nama_siswa = "${nama}"
>>> total_kartu_dipilih = ${selectedTraits.size}
>>> rata_rata_utbk = ${rataRata.toFixed(1)}
>>> target_rata_rata = ${targetRataRata.toFixed(1)}
>>> status_aman = ${isAman ? "True" : "False"}
>>> print(f"Peluang {nama}: {${persentase}}%")`;

    setTimeout(() => {
        document.getElementById("progressFill").style.width = `${persentase}%`;
    }, 150);
}