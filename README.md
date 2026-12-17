# SmartLife WebRTC Video Human Detector (Lite + Toggle & Alert)

**Author:** `@fandirmadhan` · **Version:** `1.0` · **License:** MIT · **Target:** `https://protect-us.ismartlife.me/*`[span_0](start_span)[span_0](end_span)

Userscript ringan berbasis TensorFlow.js (`lite_mobilenet_v2`) untuk mendeteksi objek manusia (`person`) pada pemutar `<video>` WebRTC di **SmartLife**, lengkap dengan *bounding box*, skor keyakinan, tombol kontrol *floating*, dan peringatan suara[span_1](start_span)[span_1](end_span).

## Fitur Utama

- **Performa Ringan:** Melakukan *downscale* frame sebelum inferensi dan memakai jeda siklus adaptif agar tombol serta navigasi web tetap responsif[span_2](start_span)[span_2](end_span).
- **Tombol *Floating* `AI: ON / OFF`:** Klik untuk menyalakan atau mematikan deteksi sementara; tahan dan geser (*drag*) untuk memindahkan posisi tombol[span_3](start_span)[span_3](end_span).
- **Alert Suara (*Double Beep*):** Memutar bunyi bip ganda saat manusia terdeteksi dengan *cooldown* agar tidak berbunyi berulang terlalu sering[span_4](start_span)[span_4](end_span).
- **Hemat Daya Otomatis:** Menjeda pemrosesan saat tab tidak terlihat (`document.hidden`) atau saat video sedang *paused*/belum siap[span_5](start_span)[span_5](end_span).

## Pengaturan Cepat

Ubah nilai konstanta di bagian atas kode sesuai kebutuhan[span_6](start_span)[span_6](end_span):

| Variabel | Default | Fungsi |
| :--- | :--- | :--- |
| `DETECT_WIDTH` | `480` | Lebar *frame* (px) yang diproses AI[span_7](start_span)[span_7](end_span) |
| `INTERVAL_MS` | `600` | Jeda antar siklus deteksi (ms)[span_8](start_span)[span_8](end_span) |
| `MIN_SCORE` | `0.35` | Ambang skor minimum deteksi (`0.0`–`1.0`)[span_9](start_span)[span_9](end_span) |
| `ENABLE_SOUND` | `true` | `true` untuk aktifkan suara, `false` untuk matikan[span_10](start_span)[span_10](end_span) |
| `ALERT_COOLDOWN_MS` | `5000` | Jeda minimal antar bunyi bip (ms)[span_11](start_span)[span_11](end_span) |

## Cara Instalasi

1. Pasang ekstensi *userscript manager* di browser (misalnya **Tampermonkey** atau **Violentmonkey**)[span_12](start_span)[span_12](end_span).
2. Klik **Install** pada [halaman script di Greasy Fork](https://greasyfork.org/en/scripts/610607-smartlife-webrtc-video-human-detector-lite-toggle-alert), lalu konfirmasi penyimpanan di ekstensi[span_13](start_span)[span_13](end_span).
3. Buka `https://protect-us.ismartlife.me/playback` dan jalankan *playback* video CCTV[span_14](start_span)[span_14](end_span).
4. Pastikan tombol **`AI: ON`** muncul di layar saat deteksi berjalan[span_15](start_span)[span_15](end_span).

## Catatan

- **Suara tidak langsung berbunyi:** Browser umumnya mengizinkan pemutaran audio setelah ada interaksi klik pertama di halaman (misalnya menekan tombol *play* atau kontrol pemutar)[span_16](start_span)[span_16](end_span).
- **Jika UI terasa berat:** Naikkan `INTERVAL_MS` (misalnya ke `800`–`1000`) atau turunkan `DETECT_WIDTH` (misalnya ke `320`)[span_17](start_span)[span_17](end_span).

---
*vibe coded using Gemini 4 Hydrogen*[span_18](start_span)[span_18](end_span)
