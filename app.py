# ==============================================================================
# PROGRAM PYTHON: PENJELASAN FUNGSI & TUJUAN PEMBUATAN WEB
# ==============================================================================

penjelasan_web = """
🌐 Fungsi & Tujuan Pembuatan Web Ini

Web "Diagnostik Kepribadian & Peluang SNBT" ini dibuat untuk menjembatani konsep pemrograman Python dasar agar dapat langsung dipraktikkan secara nyata melalui antarmuka web interaktif. Secara spesifik, fungsi pembuatannya meliputi:   

- Penerapan Konsep Input-Output & Variabel: Mengubah cara kerja terminal teks Python tradisional (seperti input() dan print()) menjadi elemen form interaktif di web (<input> dan manipulasi DOM JavaScript) untuk mengumpulkan data siswa dan skor UTBK.   
- Implementasi Tipe Data & Type Conversion (Casting): Menerapkan konsep penyimpanan data teks (str) dari input pengguna, lalu mengubahnya menjadi angka bulat (int) atau desimal (float) agar sistem dapat melakukan perhitungan matematika dan perbandingan logika.   
- Simulasi Logika Pemrograman: Menggunakan struktur data Set (selectedTraits) untuk menampung pilihan karakteristik secara dinamis dan operator aritmetika untuk menghitung rata-rata skor UTBK serta persentase peluang kelulusan.   
- Media Edukasi Interaktif: Membantu siswa SMA/mahasiswa baru memahami kecocokan minat mereka dengan program studi di perguruan tinggi sekaligus memberikan gambaran target skor UTBK-SNBT secara transparan.
"""

print("=" * 80)
print(penjelasan_web)
print("=" * 80)

input("\n[Tekan ENTER untuk melanjutkan ke Kalkulator UTBK...]")

# ==============================================================================
# PROGRAM PYTHON: ANALISIS MULTI-KARAKTERISTIK & PELUANG SNBT
# ==============================================================================

print("\n" + "=" * 58)
print("     KALKULATOR MULTI-KARAKTERISTIK & PELUANG SNBT        ")
print("=" * 58)

nama_siswa = input("Masukkan Nama Lengkap Kamu: ")

skor_tps = float(input("Masukkan Skor TPS UTBK (skala 200-1000): "))
skor_literasi = float(input("Masukkan Skor Literasi UTBK (skala 200-1000): "))
target_skor_rata = int(input("Masukkan Target Skor Aman Rata-rata: "))

rata_rata_utbk = (skor_tps + skor_literasi) / 2
selisih_poin = rata_rata_utbk - target_skor_rata
persentase_peluang = (rata_rata_utbk / target_skor_rata) * 100

status_aman = rata_rata_utbk >= target_skor_rata

print("\n" + "=" * 58)
print(f"       LAPORAN ANALISIS SNBT: {nama_siswa.upper()}        ")
print("=" * 58)
print(f"Rata-rata UTBK    : {rata_rata_utbk:.2f}")
print(f"Target Skor Aman  : {target_skor_rata}")
print(f"Persentase Peluang: {min(100.0, persentase_peluang):.1f}%")
print(f"Status Aman (Bool): {status_aman}")
print("=" * 58)