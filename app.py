# ==============================================================================
# PROGRAM PYTHON: ANALISIS MULTI-KARAKTERISTIK & PELUANG SNBT
# ==============================================================================

print("==========================================================")
print("     KALKULATOR MULTI-KARAKTERISTIK & PELUANG SNBT        ")
print("==========================================================")

nama_siswa = input("Masukkan Nama Lengkap Kamu: ")

skor_tps = float(input("Masukkan Skor TPS UTBK (skala 200-1000): "))
skor_literasi = float(input("Masukkan Skor Literasi UTBK (skala 200-1000): "))
target_skor_rata = int(input("Masukkan Target Skor Aman Rata-rata: "))

rata_rata_utbk = (skor_tps + skor_literasi) / 2
selisih_poin = rata_rata_utbk - target_skor_rata
persentase_peluang = (rata_rata_utbk / target_skor_rata) * 100

status_aman = rata_rata_utbk >= target_skor_rata

print("\n==========================================================")
print(f"       LAPORAN ANALISIS SNBT: {nama_siswa.upper()}        ")
print("==========================================================")
print(f"Rata-rata UTBK    : {rata_rata_utbk:.2f}")
print(f"Target Skor Aman  : {target_skor_rata}")
print(f"Persentase Peluang: {min(100.0, persentase_peluang):.1f}%")
print(f"Status Aman (Bool): {status_aman}")
print("==========================================================")