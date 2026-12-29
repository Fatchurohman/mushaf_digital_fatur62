(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const el = {
    header: $('app-header'),
    surahTitle: $('current-surah-title'),
    visitorCount: $('visitor-count'),
    btnTheme: $('btn-theme-toggle'),
    btnSettings: $('btn-open-settings'),
    quranContainer: $('quran-container'),

    btnPilihSurah: $('btn-pilih-surah'),
    btnMuslimTools: $('btn-open-muslim-tools'),
    btnLastRead: $('btn-last-read'),
    btnNotes: $('btn-open-notes'),

    modalSettings: $('modal-settings'),
    btnCloseSettings: $('btn-close-settings'),
    selectQori: $('select-qori'),
    selectFont: $('select-arabic-font'),
    btnFontDec: $('btn-font-decrease'),
    btnFontInc: $('btn-font-increase'),
    fontDisplay: $('font-size-display'),
    btnToggleTrans: $('btn-toggle-translation'),
    labelToggleTrans: $('label-toggle-translation'),

    modalMuslim: $('modal-muslim-tools'),
    btnCloseMuslim: $('btn-close-muslim-tools'),
    btnRefreshLoc: $('btn-refresh-location'),
    cityLabel: $('prayer-city-label'),
    dateLabel: $('prayer-date-label'),
    countdownNote: $('prayer-countdown-note'),
    compassDial: $('compass-dial'),
    qiblaArm: $('qibla-arm'),
    qiblaAngle: $('qibla-angle-text'),
    compassStatus: $('compass-status-text'),
    btnReqCompass: $('btn-request-compass'),
    doaContainer: $('doa-list-container'),
    hijriDisplay: $('hijri-current-display'),
    masehiDisplay: $('masehi-current-display'),
    fastingList: $('fasting-reminders-list'),

    modalJump: $('modal-search-verse'),
    btnCloseJump: $('btn-close-search-verse'),
    jumpTitle: $('search-verse-title'),
    jumpDesc: $('search-verse-desc'),
    jumpInput: $('input-target-verse'),
    btnJumpSubmit: $('btn-submit-search-verse'),
    jumpError: $('search-verse-error'),

    modalSurah: $('modal-surah'),
    btnCloseSurah: $('btn-close-modal'),
    searchSurah: $('input-search-surah'),
    surahList: $('surah-list-container'),

    modalMapping: $('modal-deskripsi-mapping'),
    btnCloseMapping: $('btn-close-modal-mapping'),
    mappingTitle: $('modal-mapping-title'),
    mappingContent: $('modal-mapping-content'),

    modalNotes: $('modal-notes'),
    btnCloseNotes: $('btn-close-notes'),
    notesText: $('notes-textarea'),
    notesCanvas: $('notes-canvas'),
    toolType: $('tool-type'),
    toolPen: $('tool-pen'),
    toolEraser: $('tool-eraser'),
    noteColor: $('note-color'),
    toolClear: $('tool-clear'),
    toolPrint: $('tool-print'),

    modalAlert: $('modal-alert-bookmark'),
    alertTitle: $('modal-alert-title'),
    alertMessage: $('modal-alert-message'),
    btnAlertOk: $('btn-alert-ok')
  };

  // =========================================================
  // STATE APLIKASI
  // =========================================================
  const state = {
    surahList: [],
    currentSurah: null,
    filter: 'all',
    theme: localStorage.getItem('mushaf_theme') || 'light',
    qori: localStorage.getItem('mushaf_qori') || '05',
    arabicFont: localStorage.getItem('mushaf_arabic_font') || "'Scheherazade New', serif",
    arabicSize: parseInt(localStorage.getItem('mushaf_arabic_font_size') || '30', 10),
    showTranslation: localStorage.getItem('mushaf_show_translation') !== 'false',
    audio: null,
    playingBtn: null,
    lat: -7.7693,
    lng: 110.3777,
    qiblaBearing: 295,
    compassBound: false,
    hasAbsoluteCompass: false,
    timings: null,
    countdownTimer: null
  };

  // Data awal tiap Juz: [nomorJuz, nomorSurah, nomorAyat, rentangTeks]
  const JUZ_STARTS = [
    [1, 1, 1, "Al-Fatihah 1:1 – Al-Baqarah 2:141"],
    [2, 2, 142, "Al-Baqarah 2:142 – 2:252"],
    [3, 2, 253, "Al-Baqarah 2:253 – Ali 'Imran 3:91"],
    [4, 3, 92, "Ali 'Imran 3:92 – An-Nisa' 4:23"],
    [5, 4, 24, "An-Nisa' 4:24 – 4:147"],
    [6, 4, 148, "An-Nisa' 4:148 – Al-Ma'idah 5:82"],
    [7, 5, 83, "Al-Ma'idah 5:83 – Al-An'am 6:110"],
    [8, 6, 111, "Al-An'am 6:111 – Al-A'raf 7:87"],
    [9, 7, 88, "Al-A'raf 7:88 – Al-Anfal 8:40"],
    [10, 8, 41, "Al-Anfal 8:41 – At-Taubah 9:93"],
    [11, 9, 94, "At-Taubah 9:94 – Hud 11:5"],
    [12, 11, 6, "Hud 11:6 – Yusuf 12:52"],
    [13, 12, 53, "Yusuf 12:53 – Al-Hijr 15:1"],
    [14, 15, 2, "Al-Hijr 15:2 – An-Nahl 16:128"],
    [15, 17, 1, "Al-Isra' 17:1 – Al-Kahf 18:74"],
    [16, 18, 75, "Al-Kahf 18:75 – Thaha 20:135"],
    [17, 21, 1, "Al-Anbiya' 21:1 – Al-Hajj 22:78"],
    [18, 23, 1, "Al-Mu'minun 23:1 – Al-Furqan 25:20"],
    [19, 25, 21, "Al-Furqan 25:21 – An-Naml 27:59"],
    [20, 27, 60, "An-Naml 27:60 – Al-Ankabut 29:44"],
    [21, 29, 45, "Al-Ankabut 29:45 – Al-Ahzab 33:30"],
    [22, 33, 31, "Al-Ahzab 33:31 – Yasin 36:21"],
    [23, 36, 22, "Yasin 36:22 – Az-Zumar 39:31"],
    [24, 39, 32, "Az-Zumar 39:32 – Fussilat 41:46"],
    [25, 41, 47, "Fussilat 41:47 – Al-Jatsiyah 45:37"],
    [26, 46, 1, "Al-Ahqaf 46:1 – Adz-Dzariyat 51:30"],
    [27, 51, 31, "Adz-Dzariyat 51:31 – Al-Hadid 57:29"],
    [28, 58, 1, "Al-Mujadilah 58:1 – At-Tahrim 66:12"],
    [29, 67, 1, "Al-Mulk 67:1 – Al-Mursalat 77:50"],
    [30, 78, 1, "An-Naba' 78:1 – An-Nas 114:6"]
  ];

  const HIJRI_MONTHS = [
    "Muharram", "Safar", "Rabi'ul Awwal", "Rabi'ul Akhir",
    "Jumadil Awwal", "Jumadil Akhir", "Rajab", "Sya'ban",
    "Ramadhan", "Syawwal", "Dzulqa'dah", "Dzulhijjah"
  ];

  // Ringkasan tematik berbahasa Indonesia rapi
  const THEME_MAP = {
    1: { theme: "Induk Al-Qur'an & Peta Hidayah", desc: "Merangkum pokok akidah, pujian kepada Allah, komitmen ibadah, dan doa memohon jalan lurus dalam kehidupan." },
    2: { theme: "Fondasi Syariat & Pembinaan Umat", desc: "Menguraikan ciri kaum bertakwa, pelajaran sejarah Bani Israil, hukum muamalah, dan prinsip keadilan sosial." },
    3: { theme: "Keteguhan Iman & Pelajaran Uhud", desc: "Menegaskan tauhid, dialog lintas iman, kesatuan umat, serta evaluasi keteguhan hati dari peristiwa Perang Uhud." },
    4: { theme: "Keadilan Keluarga & Hak Sosial", desc: "Mengatur perlindungan anak yatim, hak perempuan, hukum waris, serta tata kehidupan bermasyarakat yang adil." },
    5: { theme: "Penyempurnaan Syariat & Amanah Janji", desc: "Menjelaskan aturan halal-haram, kesempurnaan risalah Islam, dan kewajiban menepati janji kepada Allah dan sesama." },
    6: { theme: "Tauhid Murni & Bukti Kekuasaan", desc: "Membantah kemusyrikan lewat argumentasi akal, tanda kebesaran Allah di alam semesta, dan keteladanan Nabi Ibrahim." },
    7: { theme: "Perjuangan Para Nabi & Pilihan Manusia", desc: "Memaparkan kisah para nabi bersama kaumnya, dialog Nabi Musa dan Fir'aun, serta peringatan atas kelalaian." },
    8: { theme: "Strategi & Pelajaran Perang Badar", desc: "Mengajarkan ketergantungan penuh kepada pertolongan Allah, kedisiplinan barisan, dan etika pengelolaan harta rampasan." },
    9: { theme: "Ketegasan Sikap & Panggilan Taubat", desc: "Membedakan iman yang jujur dari kemunafikan serta membuka lebar pintu taubat bagi kaum beriman." },
    10: { theme: "Kebenaran Wahyu & Rahmat Allah", desc: "Meneguhkan kebenaran Al-Qur'an, mengangkat kisah taubat kaum Nabi Yunus, dan menenangkan hati dalam berdakwah." },
    12: { theme: "Hikmah Kesabaran Nabi Yusuf AS", desc: "Mengisahkan perjalanan hidup Nabi Yusuf dari ujian pengkhianatan dan penjara hingga amanah kepemimpinan." },
    18: { theme: "Benteng dari Empat Fitnah Kehidupan", desc: "Menyajikan empat kisah pelindung: iman (Ashabul Kahfi), harta (pemilik kebun), ilmu (Musa & Khidir), dan kekuasaan (Zulkarnain)." },
    20: { theme: "Keteguhan Dakwah & Pentingnya Salat", desc: "Menuturkan misi dakwah Nabi Musa menghadapi Fir'aun, keutamaan menjaga salat, dan bahaya berpaling dari peringatan Allah." },
    24: { theme: "Kehormatan Diri & Cahaya Hidayah", desc: "Menjaga kesucian rumah tangga, adab pergaulan, kewajiban menjaga pandangan, serta perumpamaan cahaya petunjuk Allah." },
    36: { theme: "Inti Risalah & Kepastian Hari Akhir", desc: "Menegaskan kebenaran kenabian, tanda kekuasaan Allah dalam penciptaan, dan kepastian hari kebangkitan." },
    40: { theme: "Ampunan Allah & Keberanian Membela Kebenaran", desc: "Menyerukan tauhid, kisah seorang mukmin dari keluarga Fir'aun yang membela kebenaran, dan akibat kesombongan." },
    55: { theme: "Kelimpahan Nikmat & Syukur", desc: "Mengingatkan berulang kali atas berbagai karunia penciptaan di dunia hingga balasan surga bagi orang bertakwa." },
    56: { theme: "Tiga Golongan di Hari Kiamat", desc: "Menggambarkan peristiwa hari kiamat dan pembagian manusia menjadi golongan terdepan, golongan kanan, dan golongan kiri." },
    67: { theme: "Kerajaan Allah & Ajakan Tafakur", desc: "Mengajak merenungi keteraturan langit dan bumi serta memotivasi amal terbaik sebelum datangnya kematian." },
    112: { theme: "Kemurnian Tauhid", desc: "Menegaskan keesaan Allah sebagai tempat bergantung segala makhluk dan tiada satu pun yang setara dengan-Nya." },
    113: { theme: "Perlindungan dari Keburukan Lahir & Batin", desc: "Mengajarkan permohonan lindungan kepada Allah dari kejahatan makhluk, malam gelap, sihir, dan rasa dengki." },
    114: { theme: "Benteng dari Bisikan Keburukan", desc: "Memohon penjagaan Allah Yang Maha Menguasai manusia dari bisikan tersembunyi golongan jin maupun manusia." }
  };

  const DOA_LIST = {
    wirid: [
      {
        title: "Istighfar & Doa Keselamatan (Ba'da Salam)",
        arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ (٣×) ، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        trans: "Aku memohon ampun kepada Allah Yang Maha Agung (3x). Ya Allah, Engkau sumber keselamatan dan dari-Mu datang keselamatan; Mahasuci Engkau pemilik keagungan dan kemuliaan."
      },
      {
        title: "Dzikir Tauhid",
        arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
        trans: "Tiada sesembahan yang berhak disembah selain Allah semata, tidak ada sekutu bagi-Nya. Milik-Nya segala kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu."
      },
      {
        title: "Tasbih, Tahmid, & Takbir (33x)",
        arabic: "سُبْحَانَ اللَّهِ (٣٣×) ، الْحَمْدُ لِلَّهِ (٣٣×) ، اللَّهُ أَكْبَرُ (٣٣×)",
        trans: "Mahasuci Allah (33x), segala puji bagi Allah (33x), Allah Mahabesar (33x)."
      }
    ],
    harian: [
      {
        title: "Doa untuk Kedua Orang Tua",
        arabic: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
        trans: "Ya Tuhanku, ampunilah aku dan kedua orang tuaku, serta kasihilah keduanya sebagaimana mereka merawatku sewaktu kecil."
      },
      {
        title: "Doa Kebaikan Dunia & Akhirat",
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        trans: "Ya Tuhan kami, anugerahkanlah kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka."
      },
      {
        title: "Doa Keteguhan Hati",
        arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ",
        trans: "Wahai Dzat Yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu."
      }
    ]
  };

  // =========================================================
  // HELPER MODAL & TEMA
  // =========================================================
  function openModal(modal) {
    if (modal) modal.classList.remove('hidden');
  }

  function closeModal(modal) {
    if (modal) modal.classList.add('hidden');
  }

  function bindModalClose(modal, closeBtn) {
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modal);
      });
    }
  }

  function showAlert(message, title = 'FATUR MUSHAF DIGITAL') {
    el.alertTitle.textContent = title;
    el.alertMessage.textContent = message;
    openModal(el.modalAlert);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mushaf_theme', theme);
    el.btnTheme.textContent = theme === 'dark' ? '☀️' : '🌙';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f5f0e6');
  }

  function applyDisplaySettings() {
    document.documentElement.style.setProperty('--arabic-font-family', state.arabicFont);
    document.documentElement.style.setProperty('--arabic-font-size', `${state.arabicSize}px`);
    el.fontDisplay.textContent = `${state.arabicSize}px`;
    el.selectFont.value = state.arabicFont;
    el.selectQori.value = state.qori;
    el.labelToggleTrans.textContent = state.showTranslation ? 'Sembunyikan' : 'Tampilkan';
    el.quranContainer.classList.toggle('hide-translation', !state.showTranslation);
  }

  function getJuzNumber(surahId, ayahNum) {
    for (let i = JUZ_STARTS.length - 1; i >= 0; i--) {
      const [juz, sId, aNum] = JUZ_STARTS[i];
      if (surahId > sId || (surahId === sId && ayahNum >= aNum)) return juz;
    }
    return 1;
  }

  // =========================================================
  // AUTO-HIDE HEADER & COUNTER PENGUNJUNG
  // =========================================================
  function initScrollHeader() {
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y <= 70) {
        el.header.classList.remove('header-hidden');
      } else if (y > lastY + 10) {
        el.header.classList.add('header-hidden');
      } else if (y < lastY - 10) {
        el.header.classList.remove('header-hidden');
      }
      lastY = y;
    }, { passive: true });
  }

  function initVisitorCount() {
    let localCount = parseInt(localStorage.getItem('mushaf_visitor_count') || '128', 10);
    const alreadyCounted = sessionStorage.getItem('mushaf_visited_session');

    if (!alreadyCounted) {
      localCount += 1;
      localStorage.setItem('mushaf_visitor_count', localCount);
      sessionStorage.setItem('mushaf_visited_session', '1');

      fetch('https://api.counterapi.dev/v1/fatur62_mushaf_digital/visits/up')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.count) {
            const best = Math.max(data.count, localCount);
            localStorage.setItem('mushaf_visitor_count', best);
            el.visitorCount.textContent = best.toLocaleString('id-ID');
          }
        })
        .catch(() => {});
    }

    el.visitorCount.textContent = localCount.toLocaleString('id-ID');
  }

  // =========================================================
  // SURAH, JUZ, & RENDER AYAT
  // =========================================================
  function getSurahTheme(surah) {
    const num = surah?.nomor ?? 1;
    if (THEME_MAP[num]) return THEME_MAP[num];
    if (surah?.deskripsi) {
      const clean = surah.deskripsi.replace(/<\/?[^>]+(>|$)/g, '').trim();
      return { theme: `Kandungan Surah ${surah.namaLatin}`, desc: clean };
    }
    const place = (surah?.tempatTurun || '').toLowerCase().includes('mek') ? 'Makkiyah' : 'Madaniyah';
    return {
      theme: `Kandungan Surah ${surah?.namaLatin || ''}`,
      desc: `Surah ${place} berjumlah ${surah?.jumlahAyat || 0} ayat yang memuat tuntunan akidah dan petunjuk hidup.`
    };
  }

  async function loadSurahList() {
    el.surahList.innerHTML = '<div class="state-box">Memuat daftar 114 surah...</div>';
    try {
      const res = await fetch('https://equran.id/api/v2/surat');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      state.surahList = json?.data || [];
      renderSurahModalContent();
    } catch {
      el.surahList.innerHTML = '<div class="state-box is-error">Gagal memuat daftar surah. Periksa koneksi internet.</div>';
    }
  }

  function renderSurahModalContent() {
    const keyword = (el.searchSurah.value || '').toLowerCase().trim();

    if (state.filter === 'juz') {
      const list = JUZ_STARTS.filter(([juz, , , label]) =>
        String(juz).includes(keyword) || label.toLowerCase().includes(keyword)
      );
      if (!list.length) {
        el.surahList.innerHTML = '<div class="state-box">Juz tidak ditemukan.</div>';
        return;
      }
      el.surahList.innerHTML = `
        <div class="juz-grid">
          ${list.map(([juz, sId, ayah, label]) => `
            <div class="juz-card-item" data-juz-surah="${sId}" data-juz-ayah="${ayah}">
              <div>
                <div class="juz-title">Juz ${juz}</div>
                <div class="juz-sub">${label}</div>
              </div>
              <span>➔</span>
            </div>
          `).join('')}
        </div>
      `;
      return;
    }

    const filtered = state.surahList.filter((s) => {
      const place = (s.tempatTurun || '').toLowerCase();
      const isMekah = place.includes('mek') || place.includes('mak');
      let matchTab = true;
      if (state.filter === 'makkiyah') matchTab = isMekah;
      else if (state.filter === 'madaniyah') matchTab = !isMekah;
      else if (state.filter === 'juz30') matchTab = s.nomor >= 78 && s.nomor <= 114;

      const matchQuery =
        (s.namaLatin || '').toLowerCase().includes(keyword) ||
        String(s.nomor).includes(keyword);
      return matchTab && matchQuery;
    });

    if (!filtered.length) {
      el.surahList.innerHTML = '<div class="state-box">Surah tidak ditemukan.</div>';
      return;
    }

    el.surahList.innerHTML = filtered.map((s) => {
      const place = (s.tempatTurun || '').toLowerCase().includes('mek') ? 'Makkiyah' : 'Madaniyah';
      return `
        <div class="surah-item" data-surah-id="${s.nomor}">
          <div class="surah-info-left">
            <span class="surah-num-badge">${s.nomor}</span>
            <div>
              <span class="surah-name-latin">${s.namaLatin}</span>
              <span class="surah-type-sub">${place} • ${s.jumlahAyat} Ayat</span>
            </div>
          </div>
          <div class="surah-name-arabic">${s.nama}</div>
        </div>
      `;
    }).join('');
  }

  async function loadSurahDetail(surahNumber = 1, targetVerse = null) {
    stopAudio();
    el.quranContainer.innerHTML = '<div class="state-box">Memuat ayat dan audio...</div>';
    try {
      const res = await fetch(`https://equran.id/api/v2/surat/${surahNumber}`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const surah = json?.data;
      if (!surah || !Array.isArray(surah.ayat)) throw new Error('Invalid format');

      state.currentSurah = surah;
      el.surahTitle.innerHTML = `${surah.namaLatin} <span>🔍</span>`;
      renderSurah(surah);
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (targetVerse) scrollToVerse(targetVerse);
    } catch {
      el.quranContainer.innerHTML = '<div class="state-box is-error">Gagal memuat ayat. Silakan coba lagi.</div>';
    }
  }

  function renderSurah(surah) {
    const num = surah.nomor;
    const place = (surah.tempatTurun || '').toLowerCase().includes('mek') ? 'Makkiyah' : 'Madaniyah';
    const info = getSurahTheme(surah);
    const fullDesc = info.desc || '';
    const isLong = fullDesc.length > 200;
    const shortDesc = isLong ? fullDesc.slice(0, 200) + '...' : fullDesc;
    const showBismillah = num !== 1 && num !== 9;

    const versesHtml = surah.ayat.map((v) => {
      const audioUrl = v.audio?.[state.qori] || v.audio?.['05'] || v.audio?.['01'] || '';
      return `
        <article class="verse-card" id="verse-${v.nomorAyat}">
          <div class="verse-toolbar">
            <span class="verse-number">${v.nomorAyat}</span>
            <div class="verse-actions">
              ${audioUrl ? `<button type="button" class="verse-btn btn-audio-play" data-audio="${audioUrl}" title="Putar Murottal">▶ Putar</button>` : ''}
              <button type="button" class="verse-btn btn-mark-verse" data-verse="${v.nomorAyat}" title="Tandai Terakhir Dibaca">🔖 Tandai</button>
            </div>
          </div>
          <p class="arabic-text">${v.teksArab}</p>
          <p class="translation-text">${v.teksIndonesia}</p>
        </article>
      `;
    }).join('');

    el.quranContainer.innerHTML = `
      <section class="mapping-banner">
        <div class="mapping-banner-top">
          <span class="mapping-chip">Surah ke-${num}</span>
          <span class="mapping-place">${place} • ${surah.jumlahAyat} Ayat</span>
        </div>
        <div class="surah-hero">
          <div class="surah-hero-arabic">${surah.nama}</div>
          <div class="surah-hero-latin">${surah.namaLatin}</div>
          <div class="surah-hero-meaning">${surah.arti}</div>
        </div>
        <div class="mapping-theme-box">
          <div class="mapping-theme-title">Peta Kandungan Tematik</div>
          <p><strong>${info.theme}:</strong> ${shortDesc}</p>
          ${isLong ? `<button type="button" id="btn-read-full-mapping" class="btn-read-more">Baca selengkapnya ➔</button>` : ''}
        </div>
      </section>

      ${showBismillah ? `
        <div class="bismillah-box">
          <p class="arabic-text">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p class="translation-text">Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.</p>
        </div>
      ` : ''}

      ${versesHtml}
    `;

    if (isLong) {
      const btnMore = $('btn-read-full-mapping');
      if (btnMore) {
        btnMore.addEventListener('click', () => {
          el.mappingTitle.textContent = info.theme;
          el.mappingContent.textContent = fullDesc;
          openModal(el.modalMapping);
        });
      }
    }

    applyDisplaySettings();
  }

  function scrollToVerse(verseNum, tries = 0) {
    const node = $(`verse-${verseNum}`);
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'center' });
      node.classList.add('verse-highlight');
      setTimeout(() => node.classList.remove('verse-highlight'), 3000);
    } else if (tries < 12) {
      setTimeout(() => scrollToVerse(verseNum, tries + 1), 100);
    }
  }

  // =========================================================
  // AUDIO & BOOKMARK (EVENT DELEGATION)
  // =========================================================
  function stopAudio() {
    if (state.audio) {
      state.audio.pause();
      state.audio = null;
    }
    if (state.playingBtn) {
      state.playingBtn.textContent = '▶ Putar';
      state.playingBtn.classList.remove('is-playing');
      state.playingBtn = null;
    }
  }

  function toggleAudio(btn, url) {
    if (state.audio && state.playingBtn === btn) {
      if (state.audio.paused) {
        state.audio.play().catch(stopAudio);
        btn.textContent = '⏸ Jeda';
        btn.classList.add('is-playing');
      } else {
        state.audio.pause();
        btn.textContent = '▶ Putar';
        btn.classList.remove('is-playing');
      }
      return;
    }

    stopAudio();
    const audio = new Audio(url);
    state.audio = audio;
    state.playingBtn = btn;
    btn.textContent = '⏸ Jeda';
    btn.classList.add('is-playing');

    audio.play().catch(() => {
      stopAudio();
      showAlert('Audio gagal diputar. Periksa koneksi internetmu.');
    });
    audio.addEventListener('ended', stopAudio);
  }

  function markLastRead(verseNum) {
    if (!state.currentSurah) return;
    const surahNumber = state.currentSurah.nomor;
    const surahName = state.currentSurah.namaLatin;
    const juzNumber = getJuzNumber(surahNumber, verseNum);

    localStorage.setItem('quran_last_read', JSON.stringify({
      surahNumber,
      verseNumber: verseNum,
      surahName,
      juzNumber
    }));

    showAlert(
      `Ditandai: Surah ${surahName} Ayat ${verseNum} (Juz ${juzNumber}).\n\nSemoga Al-Qur'an menjadi penyejuk hati dan syafaat bagi kita kelak.`
    );
  }

  // =========================================================
  // FITUR MUSLIM: JADWAL SALAT, KIBLAT, DOA, KALENDER
  // =========================================================
  function parseTimeToDate(hhmm) {
    const clean = (hhmm || '').split(' ')[0];
    const [h, m] = clean.split(':').map(Number);
    if (isNaN(h) || isNaN(m)) return null;
    const d = new Date();
    d.setHours(h, m, 0, 0);
    return d;
  }

  function updatePrayerCountdown() {
    if (!state.timings) return;
    const schedule = [
      { key: 'Fajr', label: 'Subuh' },
      { key: 'Dhuhr', label: 'Dzuhur' },
      { key: 'Asr', label: 'Ashar' },
      { key: 'Maghrib', label: 'Maghrib' },
      { key: 'Isha', label: 'Isya' }
    ];

    const now = new Date();
    let next = null;

    for (const item of schedule) {
      const target = parseTimeToDate(state.timings[item.key]);
      if (target && target > now) {
        next = { ...item, time: target };
        break;
      }
    }

    if (!next) {
      const tomorrowSubuh = parseTimeToDate(state.timings.Fajr);
      if (tomorrowSubuh) {
        tomorrowSubuh.setDate(tomorrowSubuh.getDate() + 1);
        next = { key: 'Fajr', label: 'Subuh', time: tomorrowSubuh };
      }
    }

    document.querySelectorAll('.prayer-slot').forEach((slot) => {
      slot.classList.toggle('active-prayer', next && slot.dataset.prayer === next.key);
    });

    if (next) {
      const diffSec = Math.max(0, Math.floor((next.time - now) / 1000));
      const h = Math.floor(diffSec / 3600);
      const m = Math.floor((diffSec % 3600) / 60);
      el.countdownNote.textContent = `Menuju ${next.label}: ${h} jam ${m} menit lagi`;
    }
  }

  async function loadPrayerTimes() {
    el.cityLabel.textContent = 'Mengambil jadwal salat (Kemenag RI)...';
    try {
      const now = new Date();
      const dateStr = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`;
      const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${state.lat}&longitude=${state.lng}&method=20`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('API Error');
      const json = await res.json();
      const t = json?.data?.timings;
      if (!t) throw new Error('No timings');

      state.timings = t;
      $('time-imsak').textContent = (t.Imsak || '--:--').split(' ')[0];
      $('time-subuh').textContent = (t.Fajr || '--:--').split(' ')[0];
      $('time-sunrise').textContent = (t.Sunrise || '--:--').split(' ')[0];
      $('time-dzuhur').textContent = (t.Dhuhr || '--:--').split(' ')[0];
      $('time-ashar').textContent = (t.Asr || '--:--').split(' ')[0];
      $('time-maghrib').textContent = (t.Maghrib || '--:--').split(' ')[0];
      $('time-isya').textContent = (t.Isha || '--:--').split(' ')[0];

      el.cityLabel.textContent = `Koordinat ${state.lat.toFixed(2)}°, ${state.lng.toFixed(2)}° (Kemenag RI)`;
      el.dateLabel.textContent = now.toLocaleDateString('id-ID', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      });

      updatePrayerCountdown();
      clearInterval(state.countdownTimer);
      state.countdownTimer = setInterval(updatePrayerCountdown, 30000);

      calculateQibla(state.lat, state.lng);
      renderHijriPanel(json?.data);
    } catch {
      el.cityLabel.textContent = 'Gagal memuat jadwal dari server';
      el.countdownNote.textContent = 'Periksa koneksi internet lalu tekan Perbarui.';
      renderHijriPanel(null);
    }
  }

  function requestUserLocation() {
    if (!navigator.geolocation) {
      loadPrayerTimes();
      return;
    }
    el.cityLabel.textContent = 'Mencari koordinat GPS...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.lat = pos.coords.latitude;
        state.lng = pos.coords.longitude;
        loadPrayerTimes();
      },
      () => {
        el.cityLabel.textContent = 'GPS tidak aktif — memakai lokasi default';
        loadPrayerTimes();
      },
      { timeout: 7000 }
    );
  }

  function calculateQibla(lat, lng) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const kaabaLat = toRad(21.422487);
    const kaabaLng = toRad(39.826206);
    const myLat = toRad(lat);
    const dLng = kaabaLng - toRad(lng);

    const y = Math.sin(dLng);
    const x = Math.cos(myLat) * Math.tan(kaabaLat) - Math.sin(myLat) * Math.cos(dLng);
    state.qiblaBearing = Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);

    el.qiblaAngle.textContent = `Sudut Kiblat: ${state.qiblaBearing}° dari Utara`;
    el.qiblaArm.style.transform = `rotate(${state.qiblaBearing}deg)`;
  }

  function startCompass() {
    const bindListeners = () => {
      if (state.compassBound) return;
      state.compassBound = true;
      el.compassStatus.textContent = "Kompas aktif. Putar HP hingga Ka'bah tepat di panah atas.";

      const onOrientation = (e, isAbsolute) => {
        if (isAbsolute) state.hasAbsoluteCompass = true;
        else if (state.hasAbsoluteCompass) return;

        let heading = null;
        if (typeof e.webkitCompassHeading === 'number') {
          heading = e.webkitCompassHeading;
        } else if (typeof e.alpha === 'number') {
          heading = (360 - e.alpha) % 360;
        }

        if (heading !== null) {
          el.compassDial.style.transform = `rotate(${-heading}deg)`;
        }
      };

      window.addEventListener('deviceorientationabsolute', (e) => onOrientation(e, true), true);
      window.addEventListener('deviceorientation', (e) => onOrientation(e, false), true);
    };

    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      el.btnReqCompass.classList.remove('hidden');
      el.btnReqCompass.onclick = () => {
        DeviceOrientationEvent.requestPermission().then((res) => {
          if (res === 'granted') {
            el.btnReqCompass.classList.add('hidden');
            bindListeners();
          } else {
            el.compassStatus.textContent = 'Izin sensor kompas ditolak.';
          }
        });
      };
    } else if ('ondeviceorientationabsolute' in window || 'ondeviceorientation' in window) {
      bindListeners();
    } else {
      el.compassStatus.textContent = 'Perangkat ini tidak memiliki sensor kompas.';
    }
  }

  function renderDoa(category) {
    const items = DOA_LIST[category] || [];
    el.doaContainer.innerHTML = items.map((d) => `
      <div class="doa-card">
        <div class="doa-title">${d.title}</div>
        <div class="doa-arabic">${d.arabic}</div>
        <div class="doa-trans">${d.trans}</div>
      </div>
    `).join('');
  }

  function isAfterMaghrib() {
    const maghribStr = state.timings?.Maghrib || '17:45';
    const target = parseTimeToDate(maghribStr);
    return target ? new Date() >= target : false;
  }

  function renderHijriPanel(apiData) {
    const now = new Date();
    const afterMaghrib = isAfterMaghrib();
    let hDay, hMonth, hYear;

    if (apiData?.date?.hijri) {
      const h = apiData.date.hijri;
      hDay = parseInt(h.day, 10);
      const mNum = parseInt(h.month?.number, 10);
      hMonth = HIJRI_MONTHS[mNum - 1] || h.month?.en || 'Hijriah';
      hYear = parseInt(h.year, 10);

      if (afterMaghrib) {
        hDay += 1;
        if (hDay > 30) {
          hDay = 1;
          const nextIdx = mNum % 12;
          hMonth = HIJRI_MONTHS[nextIdx];
          if (nextIdx === 0) hYear += 1;
        }
      }
    } else {
      const target = new Date();
      if (afterMaghrib) target.setDate(target.getDate() + 1);
      try {
        const parts = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
          day: 'numeric', month: 'numeric', year: 'numeric'
        }).formatToParts(target);
        let mNum = 1;
        parts.forEach((p) => {
          if (p.type === 'day') hDay = parseInt(p.value, 10);
          if (p.type === 'month') mNum = parseInt(p.value, 10);
          if (p.type === 'year') hYear = parseInt(p.value, 10);
        });
        hMonth = HIJRI_MONTHS[mNum - 1] || 'Hijriah';
      } catch {
        hDay = '-'; hMonth = 'Hijriah'; hYear = '';
      }
    }

    el.hijriDisplay.textContent = `${hDay} ${hMonth} ${hYear} H`;
    const masehi = now.toLocaleDateString('id-ID', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    el.masehiDisplay.textContent = afterMaghrib ? `${masehi} • Ba'da Maghrib` : masehi;

    const upcoming = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(now.getDate() + i);
      const day = d.getDay();
      if (day === 1 || day === 4) {
        upcoming.push({
          name: day === 1 ? 'Puasa Sunnah Senin' : 'Puasa Sunnah Kamis',
          date: d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' }),
          badge: i === 0 && !afterMaghrib ? 'Hari Ini' : 'Akan Datang'
        });
      }
    }
    upcoming.push({
      name: 'Puasa Ayyamul Bidh',
      date: 'Setiap tanggal 13, 14, 15 Hijriah',
      badge: 'Bulanan'
    });

    el.fastingList.innerHTML = upcoming.map((f) => `
      <div class="fasting-item">
        <div>
          <div class="fasting-title">${f.name}</div>
          <div class="fasting-date">${f.date}</div>
        </div>
        <span class="fasting-badge">${f.badge}</span>
      </div>
    `).join('');
  }

  // =========================================================
  // CATATAN DIGITAL (KETIK + KANVAS)
  // =========================================================
  function initDigitalNotes() {
    const ctx = el.notesCanvas.getContext('2d');
    let mode = 'type';
    let drawing = false;
    let color = el.noteColor.value;

    const setMode = (nextMode) => {
      mode = nextMode;
      el.toolType.classList.toggle('active', mode === 'type');
      el.toolPen.classList.toggle('active', mode === 'pen');
      el.toolEraser.classList.toggle('active', mode === 'eraser');
      el.notesCanvas.style.pointerEvents = mode === 'type' ? 'none' : 'auto';
    };

    const saveNotes = () => {
      localStorage.setItem('mushaf_notes_text', el.notesText.value);
      localStorage.setItem('mushaf_notes_canvas', el.notesCanvas.toDataURL());
    };

    const resizeAndLoad = (loadStorage = false) => {
      const paper = el.notesCanvas.parentElement;
      if (!paper) return;
      const snapshot = el.notesCanvas.width ? el.notesCanvas.toDataURL() : null;

      el.notesCanvas.width = paper.clientWidth;
      el.notesCanvas.height = paper.clientHeight;

      const src = loadStorage ? localStorage.getItem('mushaf_notes_canvas') : snapshot;
      if (loadStorage) {
        el.notesText.value = localStorage.getItem('mushaf_notes_text') || '';
      }
      if (src) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = src;
      }
    };

    const getPoint = (e) => {
      const rect = el.notesCanvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    el.btnNotes.addEventListener('click', () => {
      openModal(el.modalNotes);
      setMode('type');
      requestAnimationFrame(() => resizeAndLoad(true));
    });

    el.toolType.addEventListener('click', () => setMode('type'));
    el.toolPen.addEventListener('click', () => setMode('pen'));
    el.toolEraser.addEventListener('click', () => setMode('eraser'));
    el.noteColor.addEventListener('input', (e) => {
      color = e.target.value;
      if (mode === 'eraser') setMode('pen');
    });

    el.toolClear.addEventListener('click', () => {
      if (confirm('Bersihkan semua ketikan dan coretan tangan?')) {
        ctx.clearRect(0, 0, el.notesCanvas.width, el.notesCanvas.height);
        el.notesText.value = '';
        saveNotes();
      }
    });

    el.toolPrint.addEventListener('click', () => window.print());
    el.notesText.addEventListener('input', saveNotes);

    el.notesCanvas.addEventListener('pointerdown', (e) => {
      if (mode === 'type') return;
      drawing = true;
      el.notesCanvas.setPointerCapture(e.pointerId);
      const pt = getPoint(e);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (mode === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
      }
    });

    el.notesCanvas.addEventListener('pointermove', (e) => {
      if (!drawing || mode === 'type') return;
      const pt = getPoint(e);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    });

    const endDraw = () => {
      if (!drawing) return;
      drawing = false;
      ctx.closePath();
      saveNotes();
    };

    el.notesCanvas.addEventListener('pointerup', endDraw);
    el.notesCanvas.addEventListener('pointercancel', endDraw);
    window.addEventListener('resize', () => {
      if (!el.modalNotes.classList.contains('hidden')) resizeAndLoad(false);
    });
  }

  // =========================================================
  // INISIALISASI EVENT & BOOTSTRAP
  // =========================================================
  function initEvents() {
    // Tutup modal via tombol X & klik backdrop
    bindModalClose(el.modalSettings, el.btnCloseSettings);
    bindModalClose(el.modalMuslim, el.btnCloseMuslim);
    bindModalClose(el.modalJump, el.btnCloseJump);
    bindModalClose(el.modalSurah, el.btnCloseSurah);
    bindModalClose(el.modalMapping, el.btnCloseMapping);
    bindModalClose(el.modalNotes, el.btnCloseNotes);
    bindModalClose(el.modalAlert, el.btnAlertOk);

    // Tema & Pengaturan
    el.btnTheme.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
    el.btnSettings.addEventListener('click', () => openModal(el.modalSettings));

    el.selectQori.addEventListener('change', (e) => {
      state.qori = e.target.value;
      localStorage.setItem('mushaf_qori', state.qori);
      stopAudio();
      if (state.currentSurah) renderSurah(state.currentSurah);
    });

    el.selectFont.addEventListener('change', (e) => {
      state.arabicFont = e.target.value;
      localStorage.setItem('mushaf_arabic_font', state.arabicFont);
      applyDisplaySettings();
    });

    el.btnFontInc.addEventListener('click', () => {
      if (state.arabicSize < 56) {
        state.arabicSize += 2;
        localStorage.setItem('mushaf_arabic_font_size', state.arabicSize);
        applyDisplaySettings();
      }
    });

    el.btnFontDec.addEventListener('click', () => {
      if (state.arabicSize > 18) {
        state.arabicSize -= 2;
        localStorage.setItem('mushaf_arabic_font_size', state.arabicSize);
        applyDisplaySettings();
      }
    });

    el.btnToggleTrans.addEventListener('click', () => {
      state.showTranslation = !state.showTranslation;
      localStorage.setItem('mushaf_show_translation', state.showTranslation);
      applyDisplaySettings();
    });

    // Delegasi klik di area ayat (Audio & Tandai)
    el.quranContainer.addEventListener('click', (e) => {
      const audioBtn = e.target.closest('.btn-audio-play');
      if (audioBtn) {
        toggleAudio(audioBtn, audioBtn.dataset.audio);
        return;
      }
      const markBtn = e.target.closest('.btn-mark-verse');
      if (markBtn) {
        markLastRead(parseInt(markBtn.dataset.verse, 10));
      }
    });

    // Lompat ke Ayat
    el.surahTitle.addEventListener('click', () => {
      if (!state.currentSurah) return;
      const total = state.currentSurah.jumlahAyat;
      el.jumpTitle.textContent = `Lompat Ayat: ${state.currentSurah.namaLatin}`;
      el.jumpDesc.textContent = `Masukkan nomor ayat (1 – ${total}):`;
      el.jumpInput.value = '';
      el.jumpInput.max = total;
      el.jumpError.classList.add('hidden');
      openModal(el.modalJump);
      setTimeout(() => el.jumpInput.focus(), 80);
    });

    const submitJump = () => {
      if (!state.currentSurah) return;
      const target = parseInt(el.jumpInput.value, 10);
      const max = state.currentSurah.jumlahAyat;
      if (isNaN(target) || target < 1 || target > max) {
        el.jumpError.textContent = `Masukkan angka antara 1 sampai ${max}.`;
        el.jumpError.classList.remove('hidden');
        return;
      }
      closeModal(el.modalJump);
      setTimeout(() => scrollToVerse(target), 120);
    };

    el.btnJumpSubmit.addEventListener('click', submitJump);
    el.jumpInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitJump();
    });

    // Daftar Surah & Juz
    el.btnPilihSurah.addEventListener('click', () => {
      openModal(el.modalSurah);
      if (!state.surahList.length) loadSurahList();
      else renderSurahModalContent();
    });

    document.querySelectorAll('.surah-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.surah-tab').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.filter = btn.dataset.filter;
        renderSurahModalContent();
      });
    });

    el.searchSurah.addEventListener('input', renderSurahModalContent);

    el.surahList.addEventListener('click', (e) => {
      const surahItem = e.target.closest('[data-surah-id]');
      if (surahItem) {
        closeModal(el.modalSurah);
        loadSurahDetail(parseInt(surahItem.dataset.surahId, 10));
        return;
      }
      const juzItem = e.target.closest('[data-juz-surah]');
      if (juzItem) {
        closeModal(el.modalSurah);
        loadSurahDetail(parseInt(juzItem.dataset.juzSurah, 10), parseInt(juzItem.dataset.juzAyah, 10));
      }
    });

    // Lanjut Baca Terakhir
    el.btnLastRead.addEventListener('click', () => {
      try {
        const saved = JSON.parse(localStorage.getItem('quran_last_read') || 'null');
        if (saved?.surahNumber && saved?.verseNumber) {
          const juz = saved.juzNumber || getJuzNumber(saved.surahNumber, saved.verseNumber);
          showAlert(`Melanjutkan Surah ${saved.surahName} Ayat ${saved.verseNumber} (Juz ${juz}).`);
          loadSurahDetail(saved.surahNumber, saved.verseNumber);
        } else {
          showAlert('Belum ada penanda bacaan terakhir. Tekan tombol "Tandai" pada ayat yang sedang dibaca.');
        }
      } catch {
        showAlert('Data penanda bacaan belum tersedia.');
      }
    });

    // Fitur Muslim
    el.btnMuslimTools.addEventListener('click', () => {
      openModal(el.modalMuslim);
      loadPrayerTimes();
      renderDoa('wirid');
    });

    document.querySelectorAll('.muslim-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.muslim-tab').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.muslim-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = $(`panel-${btn.dataset.tab}`);
        if (panel) panel.classList.add('active');
        if (btn.dataset.tab === 'kiblat') startCompass();
      });
    });

    el.btnRefreshLoc.addEventListener('click', requestUserLocation);

    document.querySelectorAll('.doa-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.doa-filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderDoa(btn.dataset.category);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    applyDisplaySettings();
    initScrollHeader();
    initVisitorCount();
    initDigitalNotes();
    initEvents();
    loadSurahDetail(1);
  });
})();
