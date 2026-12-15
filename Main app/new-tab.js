
    /* =========================================================
       Defaults & static data
       ========================================================= */

    const DEFAULTS = {
      bgMode: "url",      // "url" | "local" | "none"
      bgUrl: "",
      bgName: "",
      bgType: "image",    // for local media: "image" | "video"
      bgCycleMode: "sequential",
      overlay: 45,
      clockFormat: "24",
      timeZoneMode: "auto",
      timeZone: "UTC",
      showSeconds: true,
      quoteMode: "rotate",
      showWeather: false,
      weatherLocation: "",
      showQuotes: true,
      customQuote: "",
      customAuthor: ""
    };

    const QUOTES = [
      { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
      { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
      { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
      { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
      { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
      { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
      { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
      { text: "You are never too old to set another goal or to dream a new dream.", author: "Les Brown" },
      { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
      { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
      { text: "Act as if what you do makes a difference. It does.", author: "William James" },
      { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
      { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
      { text: "It is never too late to be what you might have been.", author: "George Eliot" },
      { text: "Well done is better than well said.", author: "Benjamin Franklin" },
      { text: "Nothing will work unless you do.", author: "Maya Angelou" },
      { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
      { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
      { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
      { text: "If you can dream it, you can do it.", author: "Walt Disney" },
      { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
      { text: "Happiness depends upon ourselves.", author: "Aristotle" },
      { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
      { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
      { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
      { text: "Nothing is impossible; the word itself says ‘I'm possible!’", author: "Audrey Hepburn" },
      { text: "You must be the change you wish to see in the world.", author: "Mahatma Gandhi" },
      { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
      { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
      { text: "The mind is everything. What you think you become.", author: "Buddha" },
      { text: "Well begun is half done.", author: "Aristotle" },
      { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
      { text: "Fortune favors the bold.", author: "Virgil" },
      { text: "Knowledge is power.", author: "Francis Bacon" },
      { text: "He who has a why to live can bear almost any how.", author: "Friedrich Nietzsche" },
      { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
      { text: "The unexamined life is not worth living.", author: "Socrates" },
      { text: "To be, or not to be, that is the question.", author: "William Shakespeare" },
      { text: "Our lives are what our thoughts make it.", author: "Marcus Aurelius" },
      { text: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius" },
      { text: "No act of kindness, no matter how small, is ever wasted.", author: "Aesop" },
      { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
      { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
      { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
      { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
      { text: "If opportunity doesn't knock, build a door.", author: "Milton Berle" },
      { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
      { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
      { text: "Nothing great was ever achieved without enthusiasm.", author: "Ralph Waldo Emerson" },
      { text: "Adopt the pace of nature: her secret is patience.", author: "Ralph Waldo Emerson" },
      { text: "The only source of knowledge is experience.", author: "Albert Einstein" },
      { text: "Courage is grace under pressure.", author: "Ernest Hemingway" },
      { text: "There is nothing permanent except change.", author: "Heraclitus" },
      { text: "Wellness is the complete integration of body, mind, and spirit.", author: "Greg Anderson" },
      { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
      { text: "Try to be a rainbow in someone's cloud.", author: "Maya Angelou" },
      { text: "Success is how high you bounce when you hit bottom.", author: "George S. Patton" },
      { text: "The harder I work, the luckier I get.", author: "Samuel Goldwyn" },
      { text: "If you tell the truth, you don't have to remember anything.", author: "Mark Twain" },
      { text: "The power of imagination makes us infinite.", author: "John Muir" },
      { text: "The best way out is always through.", author: "Robert Frost" },
      { text: "Act without expectation.", author: "Lao Tzu" },
      { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
      { text: "Society is a construct of human cruelty.", author: "Masayuki Ito" },
      { text: "Nothing diminishes anxiety faster than action.", author: "Walter Anderson" },
      { text: "Great acts are made up of small deeds.", author: "Lao Tzu" }
    ];

    /* =========================================================
       Tuning constants
       ========================================================= */

    const MAX_IMAGE_MB = 25;
    const MAX_VIDEO_MB = 200;
    const MAX_DIMENSION = 1920;
    const JPEG_QUALITY = 0.85;

    const VIDEO_EXT_RE = /\.(mp4|webm|ogv|ogg|mov|m4v|mkv)(?:$|[?#])/i;

    /* =========================================================
       IndexedDB (local media is too big for localStorage)
       ========================================================= */

    const DB_NAME = "newTabMedia";
    const DB_VERSION = 1;
    const STORE = "backgrounds";
    const MEDIA_KEY = "current";

    let dbPromise = null;
    const FOLDER_HANDLE_KEY = `${MEDIA_KEY}-folder-handle`;

    function getDB() {
      if (!dbPromise) {
        dbPromise = new Promise((resolve, reject) => {
          if (!("indexedDB" in window)) {
            reject(new Error("IndexedDB is not available"));
            return;
          }
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error || new Error("IndexedDB failed to open"));
          req.onblocked = () => reject(new Error("IndexedDB blocked"));
        });
      }
      return dbPromise;
    }

    async function mediaPut(record) {
      const db = await getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(record, MEDIA_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    }

    async function mediaGet() {
      const db = await getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(MEDIA_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    }

    async function mediaPutIndex(index) {
      const db = await getDB();
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(index, `${MEDIA_KEY}-index`);
    }

    async function mediaGetIndex() {
      const db = await getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(`${MEDIA_KEY}-index`);
        req.onsuccess = () => resolve(Number.isInteger(req.result) ? req.result : null);
        req.onerror = () => reject(req.error);
      });
    }

    async function mediaAdvanceIndex(count, mode, fallbackIndex) {
      const db = await getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        const store = tx.objectStore(STORE);
        const req = store.get(`${MEDIA_KEY}-index`);
        let index;
        req.onsuccess = () => {
          const previous = Number.isInteger(req.result) ? req.result : fallbackIndex;
          index = mode === "random"
            ? Math.floor(Math.random() * count)
            : (previous + 1) % count;
          store.put(index, `${MEDIA_KEY}-index`);
        };
        req.onerror = () => reject(req.error);
        tx.oncomplete = () => resolve(index);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    }

    async function refreshFolderMedia() {
      try {
        const db = await getDB();
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(FOLDER_HANDLE_KEY);
        const handle = await new Promise((resolve, reject) => {
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
        if (!handle || (await handle.queryPermission({ mode: "read" })) !== "granted") return;
        const items = [];
        for await (const [name, entry] of handle.entries()) {
          if (entry.kind !== "file" || !/\.(avif|bmp|gif|jpe?g|png|svg|webp|mp4|webm|ogv|ogg|mov|m4v|mkv)$/i.test(name)) continue;
          const file = await entry.getFile();
          const video = file.type.startsWith("video/");
          if (file.size > (video ? MAX_VIDEO_MB : MAX_IMAGE_MB) * 1024 * 1024) continue;
          items.push({ blob: video ? file : await processImageFile(file), name, type: video ? "video" : "image" });
        }
        if (items.length) await mediaPut({ items, index: -1 });
      } catch (err) { console.warn("Could not refresh folder media:", err); }
    }

    async function chooseMediaFolder() {
      if (!window.showDirectoryPicker) { bgFolderInput.click(); return; }
      try {
        const handle = await window.showDirectoryPicker({ mode: "read" });
        const db = await getDB();
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(handle, FOLDER_HANDLE_KEY);
        await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); });
        await refreshFolderMedia();
        settings.bgMode = "local";
        await loadLocalMediaFromDB();
        saveSettings(); applyBackground(); updateBgPreview(); closePanel();
      } catch (err) { if (err.name !== "AbortError") console.warn("Could not select media folder:", err); }
    }

    async function mediaRemove() {
      const db = await getDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).delete(MEDIA_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    }

    /* =========================================================
       State
       ========================================================= */

    let legacyDataUrl = null;

    let settings = loadSettings();
    let currentQuoteIndex = Math.floor(Math.random() * QUOTES.length);
    let quoteInterval = null;
    let weatherSuggestTimer = null;
    let weatherSuggestRequest = 0;

    // What is currently on screen
    let currentMedia = { url: "", isVideo: false };
    // Blob URL we own for local media
    let localMediaUrl = null;
    let playRetryBound = false;
    let videoErrorShown = false;

    /* =========================================================
       DOM
       ========================================================= */

    const bgEl = document.getElementById("bg");
    const bgVideoEl = document.getElementById("bg-video");
    const overlayEl = document.getElementById("overlay");
    const clockEl = document.getElementById("clock");
    const dateEl = document.getElementById("date");
    const weatherEl = document.getElementById("weather");
    const quoteEl = document.getElementById("quote");
    const authorEl = document.getElementById("quote-author");
    const settingsBtn = document.getElementById("settings-btn");
    const settingsPanel = document.getElementById("settings-panel");
    const backdrop = document.getElementById("backdrop");
    const closeBtn = document.getElementById("close-settings");

    const bgFileInput = document.getElementById("bg-file");
    const bgFileBtn = document.getElementById("bg-file-btn");
    const bgFolderInput = document.getElementById("bg-folder");
    const bgFolderBtn = document.getElementById("bg-folder-btn");
    const bgClearBtn = document.getElementById("bg-clear-btn");
    const bgPreview = document.getElementById("bg-preview");
    const bgStatus = document.getElementById("bg-status");
    const bgCycleModeSelect = document.getElementById("bg-cycle-mode");
    const overlayInput = document.getElementById("overlay-opacity");
    const overlayValue = document.getElementById("overlay-value");
    const clockFormatSelect = document.getElementById("clock-format");
    const timeZoneModeSelect = document.getElementById("time-zone-mode");
    const timeZoneSelect = document.getElementById("time-zone");
    const showSecondsSelect = document.getElementById("show-seconds");
    const quoteModeSelect = document.getElementById("quote-mode");
    const showQuotesSelect = document.getElementById("show-quotes");
    const showWeatherSelect = document.getElementById("show-weather");
    const weatherLocationInput = document.getElementById("weather-location");
    const weatherSuggestions = document.getElementById("weather-suggestions");
    const customQuoteInput = document.getElementById("custom-quote");
    const customAuthorInput = document.getElementById("custom-author");
    const saveBtn = document.getElementById("save-btn");
    const newQuoteBtn = document.getElementById("new-quote-btn");
    const resetBtn = document.getElementById("reset-btn");

    const timeZones = typeof Intl.supportedValuesOf === "function"
      ? Intl.supportedValuesOf("timeZone")
      : [Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"];
    if (!timeZones.includes("UTC")) timeZones.unshift("UTC");
    for (const zone of timeZones) {
      const option = document.createElement("option");
      option.value = zone;
      option.textContent = zone.replaceAll("_", " ");
      timeZoneSelect.append(option);
    }

    // Make absolutely sure autoplay works
    bgVideoEl.muted = true;

    /* =========================================================
       Settings persistence
       ========================================================= */

    function loadSettings() {
      let raw = null;
      try {
        const stored = localStorage.getItem("newTabSettings");
        if (stored) raw = JSON.parse(stored);
      } catch (e) {
        raw = null;
      }

      if (!raw || typeof raw !== "object") return { ...DEFAULTS };

      const s = { ...DEFAULTS, ...raw };

      // Migrate the old format (which put giant data: URLs into localStorage)
      if (!raw.bgMode) {
        if (typeof raw.bgUrl === "string" && raw.bgUrl.startsWith("data:")) {
          legacyDataUrl = raw.bgUrl;
          s.bgMode = "local";
          s.bgType = raw.bgUrl.startsWith("data:video/") ? "video" : "image";
          s.bgUrl = "";
        } else if (raw.bgUrl) {
          s.bgMode = "url";
        } else {
          s.bgMode = "none";
        }
      }

      delete s._legacyDataUrl;
      return s;
    }

    function saveSettings() {
      try {
        localStorage.setItem("newTabSettings", JSON.stringify(settings));
        return true;
      } catch (err) {
        console.warn("Could not save settings:", err);
        return false;
      }
    }

    /* =========================================================
       Media helpers
       ========================================================= */

    function urlIsVideo(url, typeHint) {
      if (!url) return false;
      if (typeHint === "video") return true;
      if (typeHint === "image") return false;
      if (/^data:video\//i.test(url)) return true;
      if (/^data:image\//i.test(url)) return false;
      if (/^blob:/i.test(url)) return false;
      return VIDEO_EXT_RE.test(url);
    }

    function releaseLocalMedia() {
      if (localMediaUrl) {
        URL.revokeObjectURL(localMediaUrl);
        localMediaUrl = null;
      }
    }

    function stopVideo() {
      bgVideoEl.pause();
      if (bgVideoEl.hasAttribute("src")) {
        bgVideoEl.removeAttribute("src");
        // Reset the element so it fully releases the old media
        bgVideoEl.load();
      }
      bgVideoEl.style.display = "none";
    }

    function attemptVideoPlay() {
      const p = bgVideoEl.play();
      if (!p || typeof p.catch !== "function") return;
      p.catch(() => {
        // Autoplay was blocked — retry on the first user gesture.
        if (playRetryBound) return;
        playRetryBound = true;
        const retry = () => {
          document.removeEventListener("pointerdown", retry);
          document.removeEventListener("keydown", retry);
          playRetryBound = false;
          if (currentMedia.isVideo) bgVideoEl.play().catch(() => {});
        };
        document.addEventListener("pointerdown", retry, { once: true });
        document.addEventListener("keydown", retry, { once: true });
      });
    }

    /**
     * Puts a URL on screen. Compares against what is already displayed so
     * re-saving settings never reloads/restarts a video.
     */
    function showMedia(url, isVideo) {
      url = url || "";
      isVideo = !!isVideo && !!url;

      if (currentMedia.url === url && currentMedia.isVideo === isVideo) return;
      currentMedia = { url, isVideo };
      videoErrorShown = false;

      if (!url) {
        stopVideo();
        bgEl.style.backgroundImage = "none";
        bgEl.style.backgroundColor = "#0f172a";
        return;
      }

      if (isVideo) {
        bgEl.style.backgroundImage = "none";
        bgVideoEl.style.display = "block";
        if (bgVideoEl.getAttribute("src") !== url) {
          bgVideoEl.src = url;
          bgVideoEl.load();
        }
        attemptVideoPlay();
      } else {
        stopVideo();
        bgEl.style.backgroundColor = "#0f172a";
        bgEl.style.backgroundImage = `url(${JSON.stringify(url)})`;
      }
    }

    bgVideoEl.addEventListener("error", () => {
      if (!currentMedia.isVideo || videoErrorShown) return;
      videoErrorShown = true;
      bgStatus.textContent = "That video could not be loaded. Check the URL or try another file.";
      console.warn("Video failed to load:", currentMedia.url);
    });

    function applyBackground() {
      if (settings.bgMode === "local" && localMediaUrl) {
        showMedia(localMediaUrl, settings.bgType === "video");
      } else {
        showMedia("", false);
      }
    }

    /* =========================================================
       Local media loading
       ========================================================= */

    async function loadLocalMediaFromDB() {
      try {
        const rec = await mediaGet();
        if (rec && Array.isArray(rec.items) && rec.items.length) {
          const previousIndex = Number.isFinite(Number(rec.index)) ? Number(rec.index) : -1;
          const index = await mediaAdvanceIndex(rec.items.length, settings.bgCycleMode, previousIndex);
          const selected = rec.items[index];
          rec.blob = selected.blob;
          rec.name = selected.name;
          rec.type = selected.type;
        }
        if (!rec || !rec.blob) return false;
        releaseLocalMedia();
        localMediaUrl = URL.createObjectURL(rec.blob);
        settings.bgType = rec.type === "video" ? "video" : "image";
        if (rec.name) settings.bgName = rec.name;
        return true;
      } catch (err) {
        console.warn("Could not read local media:", err);
        return false;
      }
    }

    /**
     * Downscale big images before storing them. GIF/SVG are left untouched
     * (a canvas would flatten them). Returns a Blob.
     */
    function processImageFile(file) {
      return new Promise((resolve) => {
        if (file.type === "image/svg+xml" || file.type === "image/gif") {
          resolve(file);
          return;
        }

        const objectUrl = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
          const maxSide = Math.max(img.naturalWidth, img.naturalHeight);
          const smallEnough = maxSide <= MAX_DIMENSION && file.size <= 1500000;

          if (smallEnough) {
            URL.revokeObjectURL(objectUrl);
            resolve(file);
            return;
          }

          const scale = Math.min(1, MAX_DIMENSION / maxSide);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));

          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          const outType = file.type === "image/png" ? "image/png" : "image/jpeg";
          try {
            canvas.toBlob(
              (blob) => {
                URL.revokeObjectURL(objectUrl);
                resolve(blob || file);
              },
              outType,
              JPEG_QUALITY
            );
          } catch (e) {
            URL.revokeObjectURL(objectUrl);
            resolve(file);
          }
        };

        img.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          resolve(file);
        };

        img.src = objectUrl;
      });
    }

    async function handleMediaFile(file) {
      if (!file) return;

      const isVideo = !!file.type && file.type.startsWith("video/");
      const isImage = !!file.type && file.type.startsWith("image/");

      if (!isVideo && !isImage) {
        alert("Choose an image, GIF, or video file.");
        return;
      }

      const limitMb = isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB;
      if (file.size > limitMb * 1024 * 1024) {
        alert(
          `That file is ${(file.size / 1024 / 1024).toFixed(1)} MB. ` +
          `Please pick one under ${limitMb} MB.`
        );
        return;
      }

      bgStatus.textContent = isVideo ? "Loading video…" : "Loading image…";

      try {
        const blob = isImage ? await processImageFile(file) : file;

        // Blob URLs are instant and use no extra memory for big videos.
        releaseLocalMedia();
        localMediaUrl = URL.createObjectURL(blob);

        settings.bgMode = "local";
        settings.bgType = isVideo ? "video" : "image";
        settings.bgName = file.name || "";
        settings.bgUrl = "";

        saveSettings();
        applyBackground();
        updateBgPreview();
        closePanel();

        // Persist in IndexedDB after playback starts (localStorage would choke on video).
        let persisted = true;
        try {
          await mediaPut({
            blob,
            name: file.name || "",
            type: isVideo ? "video" : "image",
            savedAt: Date.now()
          });
        } catch (err) {
          persisted = false;
          console.warn("Could not store media in IndexedDB:", err);
        }
        if (!persisted) {
          alert(
            "This file could not be saved in the browser's local database " +
            "(it may be too large, or storage is blocked).\n\n" +
            "It is being used now, but it will not be remembered after a reload."
          );
        }
      } catch (err) {
        updateBgPreview();
        alert(err.message || "Could not load that file.");
      }
    }

    async function handleMediaFiles(fileList) {
      const files = [...(fileList || [])].filter(file => file.type.startsWith("image/") || file.type.startsWith("video/"));
      if (!files.length) return;
      const items = [];
      for (const file of files) {
        const isVideo = file.type.startsWith("video/");
        const limit = (isVideo ? MAX_VIDEO_MB : MAX_IMAGE_MB) * 1024 * 1024;
        if (file.size > limit) continue;
        items.push({ blob: isVideo ? file : await processImageFile(file), name: file.name, type: isVideo ? "video" : "image" });
      }
      if (!items.length) { alert("No supported media under the size limit was selected."); return; }
      try {
        await mediaPut({ items, index: -1 });
        settings.bgMode = "local";
        await loadLocalMediaFromDB();
        saveSettings();
        applyBackground();
        updateBgPreview();
        closePanel();
      } catch (err) {
        alert("Could not save the selected media in browser storage.");
      }
    }

    /* =========================================================
       UI sync
       ========================================================= */

    function updateBgPreview() {
      let src = "";
      let isVideo = false;

      if (settings.bgMode === "local" && localMediaUrl) {
        isVideo = settings.bgType === "video";
        src = localMediaUrl;
      }

      if (src && !isVideo) {
        bgPreview.src = src;
        bgPreview.style.display = "block";
      } else {
        bgPreview.removeAttribute("src");
        bgPreview.style.display = "none";
      }

      if (settings.bgMode === "local") {
        if (!localMediaUrl) {
          bgStatus.textContent = "Local media could not be loaded.";
        } else if (isVideo) {
          bgStatus.textContent = settings.bgName
            ? `Using local video: ${settings.bgName}`
            : "Using a local video.";
        } else {
          bgStatus.textContent = settings.bgName
            ? `Using local image: ${settings.bgName}`
            : "Using a local image from this device.";
        }
      } else {
        bgStatus.textContent = "Choose a local file or drag & drop media anywhere on the page.";
      }
    }

    function applySettings() {
      applyBackground();
      overlayEl.style.background = `rgba(0, 0, 0, ${settings.overlay / 100})`;


      overlayInput.value = settings.overlay;
      bgCycleModeSelect.value = settings.bgCycleMode || "sequential";
      overlayValue.textContent = settings.overlay + "%";
      clockFormatSelect.value = settings.clockFormat;
      timeZoneModeSelect.value = settings.timeZoneMode || "auto";
      timeZoneSelect.value = settings.timeZone || "UTC";
      timeZoneSelect.disabled = timeZoneModeSelect.value === "auto";
      showSecondsSelect.value = String(settings.showSeconds);
      quoteModeSelect.value = settings.quoteMode;
      showWeatherSelect.value = String(settings.showWeather === true);
      weatherLocationInput.value = settings.weatherLocation || "";
      updateWeather();
      showQuotesSelect.value = String(settings.showQuotes !== false);
      quoteEl.style.display = authorEl.style.display = settings.showQuotes === false ? "none" : "";
      customQuoteInput.value = settings.customQuote || "";
      customAuthorInput.value = settings.customAuthor || "";

      updateBgPreview();
      toggleCustomQuoteFields();
      updateQuote();
      startQuoteRotation();
    }

    /* =========================================================
       Clock & quotes
       ========================================================= */

    function toggleCustomQuoteFields() {
      const isCustom = quoteModeSelect.value === "custom";
      document.getElementById("custom-quote-field").style.display = isCustom ? "flex" : "none";
      document.getElementById("custom-author-field").style.display = isCustom ? "flex" : "none";
    }

    function updateClock() {
      const now = new Date();
      const timeZone = settings.timeZoneMode === "manual" ? settings.timeZone : undefined;
      const timeParts = new Intl.DateTimeFormat(undefined, {
        timeZone, hour: "numeric", minute: "2-digit", second: "2-digit",
        hour12: settings.clockFormat === "12", ...(settings.clockFormat === "24" ? { hourCycle: "h23" } : {})
      }).formatToParts(now);
      const part = type => timeParts.find(item => item.type === type)?.value || "";
      const hour = part("hour").padStart(2, "0");
      let timeStr = `${hour}:${part("minute")}`;
      if (settings.showSeconds) timeStr += `:${part("second")}`;
      if (part("dayPeriod")) timeStr += ` ${part("dayPeriod")}`;
      clockEl.textContent = timeStr;
      const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
      dateEl.textContent = new Intl.DateTimeFormat(undefined, { ...options, timeZone }).format(now);
    }

    function showQuote(quote) {
      quoteEl.classList.add("fade");
      setTimeout(() => {
        quoteEl.textContent = `"${quote.text}"`;
        authorEl.textContent = quote.author ? `— ${quote.author}` : "";
        quoteEl.classList.remove("fade");
      }, 300);
    }

    function updateQuote() {
      if (settings.showQuotes === false) return;
      if (settings.quoteMode === "custom" && settings.customQuote.trim()) {
        showQuote({ text: settings.customQuote.trim(), author: settings.customAuthor.trim() });
      } else {
        showQuote(QUOTES[currentQuoteIndex]);
      }
    }

    function nextQuote() {
      if (settings.quoteMode === "custom") return;
      let nextIndex = Math.floor(Math.random() * QUOTES.length);
      if (QUOTES.length > 1 && nextIndex === currentQuoteIndex) nextIndex = (nextIndex + 1) % QUOTES.length;
      currentQuoteIndex = nextIndex;
      updateQuote();
    }

    function startQuoteRotation() {
      if (quoteInterval) clearInterval(quoteInterval);
      if (settings.quoteMode === "rotate") {
        quoteInterval = setInterval(nextQuote, 30000);
      }
    }

    async function updateWeather() {
      weatherEl.hidden = settings.showWeather !== true;
      if (weatherEl.hidden) return;
      const locationText = (settings.weatherLocation || "").trim();
      if (!locationText) {
        weatherEl.textContent = "Choose a location in Settings";
        return;
      }
      const fetchWithTimeout = async (url) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);
        try {
          return await fetch(url, { signal: controller.signal });
        } finally {
          clearTimeout(timeout);
        }
      };
      try {
        let coords = settings.weatherCoordinates;
        if (!coords) {
          weatherEl.textContent = `Finding ${locationText}…`;
          const query = encodeURIComponent(locationText);
          const locationResponse = await fetchWithTimeout(`https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=1&language=en&format=json`);
          if (!locationResponse.ok) throw new Error("Location lookup failed");
          const locationResult = await locationResponse.json();
          if (!locationResult.results || !locationResult.results.length) throw new Error("Location not found");
          coords = locationResult.results[0];
        }
        weatherEl.textContent = "Loading current conditions…";
        const response = await fetchWithTimeout(`https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code&temperature_unit=celsius`);
        if (!response.ok) throw new Error("Weather request failed");
        const { current } = await response.json();
        if (!current || current.temperature_2m == null) throw new Error("Weather response was incomplete");
        const conditions = ({0:"Clear",1:"Mostly clear",2:"Partly cloudy",3:"Overcast",45:"Fog",48:"Fog",51:"Drizzle",53:"Drizzle",55:"Drizzle",61:"Rain",63:"Rain",65:"Heavy rain",71:"Snow",73:"Snow",75:"Heavy snow",80:"Showers",81:"Showers",82:"Heavy showers",95:"Thunderstorms"})[current.weather_code] || "Current weather";
        weatherEl.textContent = `${conditions} · ${Math.round(current.temperature_2m)}°C`;
      } catch (error) {
        weatherEl.textContent = error.name === "AbortError" ? "Weather request timed out" : "Weather unavailable; check network access";
        console.warn("Weather lookup failed:", error);
      }
    }

    /* =========================================================
       Panel & form events
       ========================================================= */

    settingsBtn.addEventListener("click", () => {
      settingsPanel.classList.add("open");
      backdrop.classList.add("visible");
    });

    function closePanel() {
      settingsPanel.classList.remove("open");
      backdrop.classList.remove("visible");
    }

    closeBtn.addEventListener("click", closePanel);
    backdrop.addEventListener("click", closePanel);

    overlayInput.addEventListener("input", () => {
      overlayValue.textContent = overlayInput.value + "%";
      overlayEl.style.background = `rgba(0, 0, 0, ${overlayInput.value / 100})`;
    });

    quoteModeSelect.addEventListener("change", toggleCustomQuoteFields);

    function closeWeatherSuggestions() {
      weatherSuggestions.classList.remove("open");
      weatherSuggestions.replaceChildren();
      weatherLocationInput.setAttribute("aria-expanded", "false");
    }

    function chooseWeatherSuggestion(location) {
      const postalCode = location.postcodes && location.postcodes[0];
      const area = [location.name, location.admin1, location.country].filter(Boolean).join(", ");
      weatherLocationInput.value = postalCode ? `${postalCode} · ${area}` : area;
      settings.weatherLocation = weatherLocationInput.value;
      settings.weatherCoordinates = { latitude: location.latitude, longitude: location.longitude };
      saveSettings();
      closeWeatherSuggestions();
      updateWeather();
    }

    weatherLocationInput.addEventListener("input", () => {
      settings.weatherCoordinates = null;
      clearTimeout(weatherSuggestTimer);
      const query = weatherLocationInput.value.trim();
      if (query.length < 2) return closeWeatherSuggestions();
      const requestId = ++weatherSuggestRequest;
      weatherSuggestTimer = setTimeout(async () => {
        try {
          const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`);
          if (!response.ok) throw new Error("Suggestions unavailable");
          const data = await response.json();
          if (requestId !== weatherSuggestRequest) return;
          weatherSuggestions.replaceChildren();
          for (const location of data.results || []) {
            const option = document.createElement("button");
            option.type = "button";
            option.setAttribute("role", "option");
            const code = location.postcodes && location.postcodes[0];
            option.textContent = `${code ? `${code} · ` : ""}${[location.name, location.admin1, location.country].filter(Boolean).join(", ")}`;
            option.addEventListener("click", () => chooseWeatherSuggestion(location));
            weatherSuggestions.append(option);
          }
          const hasOptions = weatherSuggestions.childElementCount > 0;
          weatherSuggestions.classList.toggle("open", hasOptions);
          weatherLocationInput.setAttribute("aria-expanded", String(hasOptions));
        } catch (error) {
          if (requestId === weatherSuggestRequest) closeWeatherSuggestions();
        }
      }, 250);
    });

    weatherLocationInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeWeatherSuggestions();
      if (event.key === "ArrowDown") weatherSuggestions.querySelector("button")?.focus();
    });

    weatherSuggestions.addEventListener("keydown", (event) => {
      const options = [...weatherSuggestions.querySelectorAll("button")];
      const index = options.indexOf(document.activeElement);
      if (event.key === "ArrowDown") { event.preventDefault(); options[Math.min(index + 1, options.length - 1)]?.focus(); }
      if (event.key === "ArrowUp") { event.preventDefault(); index <= 0 ? weatherLocationInput.focus() : options[index - 1].focus(); }
      if (event.key === "Escape") { closeWeatherSuggestions(); weatherLocationInput.focus(); }
    });

    showWeatherSelect.addEventListener("change", () => {
      settings.showWeather = showWeatherSelect.value === "true";
      settings.weatherLocation = weatherLocationInput.value.trim();
      saveSettings();
      updateWeather();
    });

    weatherLocationInput.addEventListener("change", () => {
      settings.weatherLocation = weatherLocationInput.value.trim();
      settings.weatherCoordinates = null;
      saveSettings();
      updateWeather();
    });

    bgFileBtn.addEventListener("click", () => bgFileInput.click());
    bgFolderBtn.addEventListener("click", () => chooseMediaFolder());

    bgFileInput.addEventListener("change", () => {
      handleMediaFiles(bgFileInput.files);
      bgFileInput.value = "";
    });

    bgFolderInput.addEventListener("change", () => {
      handleMediaFiles(bgFolderInput.files);
      bgFolderInput.value = "";
    });

    bgClearBtn.addEventListener("click", async () => {
      releaseLocalMedia();
      settings.bgMode = "none";
      settings.bgUrl = "";
      settings.bgName = "";
      try { await mediaRemove(); } catch (e) { /* ignore */ }
      saveSettings();
      applyBackground();
      updateBgPreview();
    });

    saveBtn.addEventListener("click", async () => {
      if (settings.bgMode !== "local") {
        settings.bgMode = "none";
        settings.bgUrl = "";
        settings.bgName = "";
      }

      settings.overlay = parseInt(overlayInput.value, 10);
      settings.bgCycleMode = bgCycleModeSelect.value;
      settings.clockFormat = clockFormatSelect.value;
      settings.timeZoneMode = timeZoneModeSelect.value;
      settings.timeZone = timeZoneSelect.value;
      settings.showSeconds = showSecondsSelect.value === "true";
      settings.quoteMode = quoteModeSelect.value;
      settings.showQuotes = showQuotesSelect.value === "true";
      settings.showWeather = showWeatherSelect.value === "true";
      settings.weatherLocation = weatherLocationInput.value.trim();
      settings.customQuote = customQuoteInput.value;
      settings.customAuthor = customAuthorInput.value;

      saveSettings();
      applySettings();
      closePanel();
    });

    newQuoteBtn.addEventListener("click", () => {
      if (settings.quoteMode === "custom") return;
      nextQuote();
    });

    timeZoneModeSelect.addEventListener("change", () => {
      timeZoneSelect.disabled = timeZoneModeSelect.value === "auto";
    });

    resetBtn.addEventListener("click", async () => {
      if (!confirm("Reset all settings to defaults?")) return;
      releaseLocalMedia();
      try { await mediaRemove(); } catch (e) { /* ignore */ }
      settings = { ...DEFAULTS };
      saveSettings();
      applySettings();
      closePanel();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePanel();
    });

    /* =========================================================
       Drag & drop / paste
       ========================================================= */

    let dragDepth = 0;

    const hasFiles = (e) =>
      e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files");

    window.addEventListener("dragenter", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepth++;
      document.body.classList.add("dragover");
    });

    window.addEventListener("dragover", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    });

    window.addEventListener("dragleave", () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) document.body.classList.remove("dragover");
    });

    window.addEventListener("drop", (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      dragDepth = 0;
      document.body.classList.remove("dragover");
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      handleMediaFile(file);
    });

    document.addEventListener("paste", (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      for (const item of items) {
        if (item.kind === "file" && item.type &&
            (item.type.startsWith("image/") || item.type.startsWith("video/"))) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            handleMediaFile(file);
            break;
          }
        }
      }
    });

    /* =========================================================
       Init
       ========================================================= */

    async function init() {
      // Paint a real clock immediately; IndexedDB can take noticeably longer
      // when a folder contains many large video blobs.
      updateClock();
      setInterval(updateClock, 1000);

      // Migrate any old data-URL background into IndexedDB.
      if (legacyDataUrl) {
        const dataUrl = legacyDataUrl;
        legacyDataUrl = null;
        try {
          const res = await fetch(dataUrl);
          const blob = await res.blob();
          const type = blob.type.startsWith("video/") ? "video" : "image";
          await mediaPut({ blob, name: settings.bgName || "", type, savedAt: Date.now() });
          settings.bgType = type;
          saveSettings();
        } catch (err) {
          // Couldn't store it — just use it for this session.
          console.warn("Legacy background migration failed:", err);
          settings.bgMode = "url";
          settings.bgUrl = dataUrl;
        }
      }

      if (settings.bgMode === "local") {
        const ok = await loadLocalMediaFromDB();
        if (!ok) settings.bgMode = "none";
      }

      applySettings();
    }

    init();
