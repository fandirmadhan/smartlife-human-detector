# SmartLife WebRTC Video Human Detector (Lite + Toggle & Alert)

**Author:** `@fandirmadhan` · **Version:** `1.0` · **License:** MIT · **Target:** `https://protect-us.ismartlife.me/*`

Userscript ringan berbasis TensorFlow.js (`lite_mobilenet_v2`) untuk mendeteksi objek manusia (`person`) pada pemutar `<video>` WebRTC di **SmartLife**, lengkap dengan *bounding box*, skor keyakinan, tombol kontrol *floating*, dan peringatan suara.

> **Kode Sumber & Unduhan:** Anda dapat melihat dan mengambil kode script ini secara langsung di [Greasy Fork](https://greasyfork.org/en/scripts/610607-smartlife-webrtc-video-human-detector-lite-toggle-alert).

## Fitur Utama

- **Performa Ringan:** Melakukan *downscale* frame sebelum inferensi dan memakai jeda siklus adaptif agar tombol serta navigasi web tetap responsif.
- **Tombol *Floating* `AI: ON / OFF`:** Klik untuk menyalakan atau mematikan deteksi sementara; tahan dan geser (*drag*) untuk memindahkan posisi tombol.
- **Alert Suara (*Double Beep*):** Memutar bunyi bip ganda saat manusia terdeteksi dengan *cooldown* agar tidak berbunyi berulang terlalu sering.
- **Hemat Daya Otomatis:** Menjeda pemrosesan saat tab tidak terlihat (`document.hidden`) atau saat video sedang *paused*/belum siap.

## Pengaturan Cepat

Ubah nilai konstanta di bagian atas kode sesuai kebutuhan:

| Variabel | Default | Fungsi |
| :--- | :--- | :--- |
| `DETECT_WIDTH` | `480` | Lebar *frame* (px) yang diproses AI |
| `INTERVAL_MS` | `600` | Jeda antar siklus deteksi (ms) |
| `MIN_SCORE` | `0.35` | Ambang skor minimum deteksi (`0.0`–`1.0`) |
| `ENABLE_SOUND` | `true` | `true` untuk aktifkan suara, `false` untuk matikan |
| `ALERT_COOLDOWN_MS` | `5000` | Jeda minimal antar bunyi bip (ms) |

## Cara Instalasi

1. Pasang ekstensi *userscript manager* di browser (misalnya **Tampermonkey** atau **Violentmonkey**).
2. Buka [halaman script di Greasy Fork](https://greasyfork.org/en/scripts/610607-smartlife-webrtc-video-human-detector-lite-toggle-alert), lalu klik **Install** dan konfirmasi penyimpanan di ekstensi.
3. Buka `https://protect-us.ismartlife.me/playback` dan jalankan *playback* video CCTV.
4. Pastikan tombol **`AI: ON`** muncul di layar saat deteksi berjalan.

## Catatan

- **Suara tidak langsung berbunyi:** Browser umumnya mengizinkan pemutaran audio setelah ada interaksi klik pertama di halaman (misalnya menekan tombol *play* atau kontrol pemutar).
- **Jika UI terasa berat:** Naikkan `INTERVAL_MS` (misalnya ke `800`–`1000`) atau turunkan `DETECT_WIDTH` (misalnya ke `320`).
- **Mengambil kode secara manual:** Kunjungi tautan [Greasy Fork](https://greasyfork.org/en/scripts/610607-smartlife-webrtc-video-human-detector-lite-toggle-alert), lalu buka tab **Code** untuk menyalin kodenya.

---
*vibe coded using Gemini 4 Hydrogen*
