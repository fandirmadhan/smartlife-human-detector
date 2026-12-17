// ==UserScript==
// @name         SmartLife WebRTC Video Human Detector (Lite + Toggle & Alert)
// @namespace    https://github.com/fandirmadhan
// @author       @fandirmadhan
// @version      1.0
// @license      MIT
// @description  Deteksi objek (person) Lightweight pada <video> WebRTC CCTV dengan toggle ON/OFF & alert
// @match        https://protect-us.ismartlife.me/*
// @grant        none
// ==/UserScript==
 
(async function() {
    'use strict';
 
    const DETECT_WIDTH = 480;         // Low Resolution - performa ringan
    const INTERVAL_MS = 600;          // Jeda antar deteksi (~1.6 FPS)
    const MIN_SCORE = 0.35;           // Ambang skor deteksi (orang) (0.0 - 1.0)
    const ENABLE_SOUND = true;        // Aktifkan/matikan bunyi bip saat mendekteksi objek
    const ALERT_COOLDOWN_MS = 5000;   // Jeda min- antar bunyi bip (ms)
 
    let detectorEnabled = true;
    let lastAlertTime = 0;
    let audioCtx = null;
 
    function playBeep() {
    if (!ENABLE_SOUND) return;
    const now = Date.now();
    if (now - lastAlertTime < ALERT_COOLDOWN_MS) return;
    lastAlertTime = now;
 
    try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
 
        const triggerTone = (offsetSec, freq, durationSec) => {
            const startAt = audioCtx.currentTime + offsetSec;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, startAt);
            gain.gain.setValueAtTime(0.3, startAt);
            gain.gain.exponentialRampToValueAtTime(0.001, startAt + durationSec);
 
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(startAt);
            osc.stop(startAt + durationSec + 0.02);
        };
 
        triggerTone(0, 980, 0.14);
        triggerTone(0.2, 1240, 0.16);
    } catch (_) {}
}
 
    function createToggleButton(onToggleChange) {
        const btn = document.createElement('button');
        btn.id = 'fandir-ai-toggle-btn';
        btn.type = 'button';
        btn.textContent = 'AI: ON';
        btn.title = 'Klik untuk ON/OFF deteksi (bisa digeser)';
 
        Object.assign(btn.style, {
            position: 'fixed',
            top: '14px',
            right: '14px',
            zIndex: '2147483647',
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid rgba(255,255,255,0.25)',
            backgroundColor: '#16a34a',
            color: '#ffffff',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: '12px',
            fontWeight: '700',
            cursor: 'grab',
            boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
            userSelect: 'none'
        });
 
        let isDragging = false;
        let moved = false;
        let startX = 0;
        let startY = 0;
        let origLeft = 0;
        let origTop = 0;
 
        btn.addEventListener('mousedown', (e) => {
            isDragging = true;
            moved = false;
            btn.style.cursor = 'grabbing';
            const rect = btn.getBoundingClientRect();
            origLeft = rect.left;
            origTop = rect.top;
            startX = e.clientX;
            startY = e.clientY;
            btn.style.right = 'auto';
            btn.style.left = `${origLeft}px`;
            btn.style.top = `${origTop}px`;
            e.preventDefault();
        });
 
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
            const maxX = Math.max(0, window.innerWidth - btn.offsetWidth);
            const maxY = Math.max(0, window.innerHeight - btn.offsetHeight);
            const nextX = Math.min(Math.max(0, origLeft + dx), maxX);
            const nextY = Math.min(Math.max(0, origTop + dy), maxY);
            btn.style.left = `${nextX}px`;
            btn.style.top = `${nextY}px`;
        });
 
        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            btn.style.cursor = 'grab';
            if (!moved) {
                detectorEnabled = !detectorEnabled;
                btn.textContent = detectorEnabled ? 'AI: ON' : 'AI: OFF';
                btn.style.backgroundColor = detectorEnabled ? '#16a34a' : '#4b5563';
                onToggleChange(detectorEnabled);
            }
        });
 
        (document.body || document.documentElement).appendChild(btn);
    }
 
    function injectExternalScript(url) {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = url;
            s.async = false;
            s.onload = () => resolve();
            s.onerror = () => reject(new Error(`Gagal memuat script dari ${url}`));
            (document.head || document.documentElement).appendChild(s);
        });
    }
 
    const overlays = [];
    createToggleButton((enabled) => {
        overlays.forEach(({ canvas, ctx, resetState }) => {
            resetState();
            if (ctx && canvas.width > 0 && canvas.height > 0) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            if (!enabled) {
                canvas.width = 0;
                canvas.height = 0;
            }
        });
        console.log(`[Simple Object Detector] Status: ${enabled ? 'AKTIF (ON)' : 'NONAKTIF (OFF)'}`);
    });
 
    console.log("[Simple Object Detector - by@fandirmadhan] Memuat TensorFlow.js & COCO-SSD...");
    let model;
    try {
        await injectExternalScript("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js");
        await injectExternalScript("https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js");
 
        if (window.tf && window.tf.getBackend() !== 'webgl') {
            try { await window.tf.setBackend('webgl'); } catch (_) {}
        }
 
        model = await window.cocoSsd.load({ base: 'lite_mobilenet_v2' });
        console.log("[Simple Object Detector] Model siap (Mode Lite)! Backend:", window.tf ? window.tf.getBackend() : 'unknown');
    } catch (err) {
        console.error("[Simple Object Detector] Gagal memuat library/model:", err);
        return;
    }
 
    function attachToVideo(video) {
        if (video.dataset.humanDetectorAttached) return;
        video.dataset.humanDetectorAttached = "1";
 
        const overlay = document.createElement('canvas');
        overlay.style.position = 'fixed';
        overlay.style.pointerEvents = 'none';
        overlay.style.zIndex = '2147483646';
        document.body.appendChild(overlay);
        const octx = overlay.getContext('2d');
 
        const grabCanvas = document.createElement('canvas');
        const gctx = grabCanvas.getContext('2d', { willReadFrequently: true });
 
        let isRunning = false;
        let lastPeople = [];
        let lastSourceW = 1;
        let lastSourceH = 1;
 
        function resetState() {
            lastPeople = [];
            isRunning = false;
        }
 
        overlays.push({ canvas: overlay, ctx: octx, resetState });
 
        function redrawOverlay(rect) {
            if (!detectorEnabled || rect.width <= 50 || rect.height <= 50) {
                overlay.width = 0;
                overlay.height = 0;
                return;
            }
            const targetW = Math.round(rect.width);
            const targetH = Math.round(rect.height);
            if (overlay.width !== targetW || overlay.height !== targetH) {
                overlay.width = targetW;
                overlay.height = targetH;
            }
            overlay.style.top = `${Math.round(rect.top)}px`;
            overlay.style.left = `${Math.round(rect.left)}px`;
 
            octx.clearRect(0, 0, overlay.width, overlay.height);
            const scaleX = overlay.width / lastSourceW;
            const scaleY = overlay.height / lastSourceH;
 
            lastPeople.forEach(pred => {
                const [x, y, w, h] = pred.bbox;
                const bx = x * scaleX;
                const by = y * scaleY;
                const bw = w * scaleX;
                const bh = h * scaleY;
 
                octx.strokeStyle = '#00FF00';
                octx.lineWidth = 2;
                octx.strokeRect(bx, by, bw, bh);
 
                octx.fillStyle = '#00FF00';
                octx.font = 'bold 12px sans-serif';
                octx.fillText(`Person ${Math.round(pred.score * 100)}%`, bx, Math.max(14, by - 4));
            });
        }
 
        async function detectStep() {
            const rect = video.getBoundingClientRect();
            const vw = video.videoWidth;
            const vh = video.videoHeight;
 
            if (!detectorEnabled || document.hidden || rect.width <= 50 || rect.height <= 50 || vw <= 0 || vh <= 0 || video.paused || video.ended || video.readyState < 2) {
                lastPeople = [];
                redrawOverlay(rect);
                setTimeout(detectStep, INTERVAL_MS);
                return;
            }
 
            if (!isRunning) {
                isRunning = true;
                try {
                    const ratio = vh / vw;
                    const gw = DETECT_WIDTH;
                    const gh = Math.max(1, Math.round(DETECT_WIDTH * ratio));
 
                    if (grabCanvas.width !== gw || grabCanvas.height !== gh) {
                        grabCanvas.width = gw;
                        grabCanvas.height = gh;
                    }
 
                    gctx.drawImage(video, 0, 0, gw, gh);
                    const predictions = await model.detect(grabCanvas);
 
                    lastSourceW = gw;
                    lastSourceH = gh;
                    lastPeople = predictions.filter(p => p.class === 'person' && p.score >= MIN_SCORE);
 
                    if (lastPeople.length > 0) {
                        playBeep();
                    }
                } catch (_) {
                    lastPeople = [];
                } finally {
                    isRunning = false;
                }
            }
 
            redrawOverlay(rect);
            setTimeout(detectStep, INTERVAL_MS);
        }
 
        detectStep();
    }
 
    setInterval(() => {
        document.querySelectorAll('video').forEach(attachToVideo);
    }, 2000);
})();
