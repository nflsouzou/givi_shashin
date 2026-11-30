/* ============================================================================
   ATELIER | Photography Portfolio
   Static HTML + CSS + Vanilla JS + Firebase modular CDN (v12.11.0)
   Image hosting: user-managed ImageKit.io URLs (no Firebase Storage).
   Hosting: GitHub Pages, any HTTPS static host, or local dev server.

   SETUP: Paste the Firebase WEB app config values in firebaseConfig below.
   Firebase configuration keys are public identifiers, NOT secret credentials.
   Security must be enforced by Firestore Security Rules (see firestore.rules).
   ============================================================================ */

const firebaseConfig = {
  apiKey: 'AIzaSyDrQPZ8VKwY7go8sNL366lpzm4Pl75h6kk',
  authDomain: 'givi-cca58.firebaseapp.com',
  projectId: 'givi-cca58',
  storageBucket: 'givi-cca58.firebasestorage.app',
  messagingSenderId: '390668829442',
  appId: '1:390668829442:web:61f4230072315405d7b81b',
  measurementId: 'G-32F8BRRMXC'
};

// Optional extra UI gate. Leave empty for any Firebase Auth account to see admin UI.
// For real admin-only access, put the same UID in the stricter rules in README.md.
const ADMIN_UID = '';
const FIREBASE_VERSION = '12.11.0';
const FIREBASE_CDN = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;

const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=86`;

const DEFAULT_SITE = {
  brandName: 'ATELIER.',
  defaultLanguage: 'en',
  autoSlideSeconds: 6,
  accentColor: '#E11D48',
  typography: { tySmall:13,tyBody:16,tyNav:13,tyButton:13,tyAlbum:28,tySection:72,tyHero:144,tyStory:112,tyContact:96 },
  uiText: {},
  musicEnabled: false,
  musicUrl: '',
  musicVolume: 25,
  brandTagline: 'PHOTO STORIES',
  profileName: 'YOUR NAME',
  profileRole: 'PHOTOGRAPHER · VISUAL STORYTELLER',
  profileBio: 'Saya mengabadikan manusia, perjalanan, dan cerita melalui cahaya.',
  profilePhotoUrl: '',
  profilePhotoSizeDesktop: 140,
  profilePhotoSizeMobile: 116,
  profilePhotoPositionX: 50,
  profilePhotoPositionY: 35,
  contactEmail: 'hello@example.com',
  instagramUrl: 'https://www.instagram.com/',
  storyEyebrow: 'THE ART OF OBSERVING',
  storyTitle: 'EVERY FRAME\nHAS A STORY',
  storyDescription: 'Sebuah perjalanan tentang cahaya, ruang, manusia, dan momen yang hanya hadir sekali.',
  storyImageUrl: unsplash('photo-1519681393784-d120267933ba', 2200),
  storyThumbOneUrl: unsplash('photo-1528360983277-13d401cdc186', 600),
  storyThumbTwoUrl: unsplash('photo-1500534623283-312aade485b7', 600),
  aboutIntro: "I believe the best photographs don't just show us the world — they make us feel it.",
  highlights: [
    {
      label: 'LANDSCAPES', kicker: 'ART IN EVERY MOMENT',
      headline: 'BEYOND\nTHE FRAME',
      description: 'Menangkap cerita yang tak selalu dapat diungkapkan dengan kata-kata.',
      imageUrl: unsplash('photo-1493976040374-85c8e12f0c0e', 2200),
      cardTitle: 'QUIET JOURNEYS', cardDescription: 'Finding beauty in distant corners.'
    },
    {
      label: 'PORTRAITS', kicker: 'PEOPLE · LIGHT · EMOTION',
      headline: 'HUMAN\nCONNECTIONS',
      description: 'Setiap wajah menyimpan ribuan cerita. Cahaya membantu kita mendengarkannya.',
      imageUrl: unsplash('photo-1534528741775-53994a69daeb', 2200),
      cardTitle: 'HUMAN STORIES', cardDescription: 'Real moments, honest expressions.'
    },
    {
      label: 'AFTER HOURS', kicker: 'NIGHTFALL CHRONICLES',
      headline: 'CHASE\nTHE LIGHT',
      description: 'Di antara senja dan malam, dunia memperlihatkan sisi yang berbeda.',
      imageUrl: unsplash('photo-1519608487953-e999c86e7455', 2200),
      cardTitle: 'AFTER DARK', cardDescription: 'City lights and the in-between.'
    }
  ]
};

const demoPhoto = (id, url, title, description, category, exif = {}) =>
  ({ id, url, title, description, category, exif });

const DEMO_ALBUMS = [
  {
    id: 'demo-quiet-places', title: 'QUIET PLACES', category: 'TRAVEL',
    description: 'Finding stillness in a moving world.', sortOrder: 1,
    coverUrl: unsplash('photo-1493976040374-85c8e12f0c0e', 950),
    photos: [
      demoPhoto('q1', unsplash('photo-1493976040374-85c8e12f0c0e'), 'Morning in Kyoto', 'Sebuah pagi yang tenang di jalanan Kyoto.', 'Travel', { camera:'Sony A7 IV', lens:'35mm f/1.4', focalLength:'35mm', shutter:'1/250s', aperture:'f/2.8', iso:'200' }),
      demoPhoto('q2', unsplash('photo-1528360983277-13d401cdc186'), 'Timeless Japan', 'Sudut arsitektur dan suasana Jepang.', 'Architecture'),
      demoPhoto('q3', unsplash('photo-1492684223066-81342ee5ff30'), 'After the Rain', 'Cahaya dan manusia di sebuah pertemuan.', 'Documentary'),
      demoPhoto('q4', unsplash('photo-1528164344705-47542687000d'), 'Between Seasons', 'Keheningan di antara musim.', 'Travel'),
      demoPhoto('q5', unsplash('photo-1480796927426-f609979314bd'), 'Street Notes', 'Perjalanan melalui detail kecil kota.', 'Street')
    ]
  },
  {
    id: 'demo-human-stories', title: 'HUMAN STORIES', category: 'PORTRAIT',
    description: 'A study of faces and feelings.', sortOrder: 2,
    coverUrl: unsplash('photo-1534528741775-53994a69daeb', 950),
    photos: [
      demoPhoto('h1', unsplash('photo-1534528741775-53994a69daeb'), 'Unspoken', 'Potret candid dengan cahaya alami.', 'Portrait', { camera:'Canon EOS R5', lens:'RF 85mm f/1.2', focalLength:'85mm', shutter:'1/500s', aperture:'f/1.8', iso:'100' }),
      demoPhoto('h2', unsplash('photo-1500648767791-00dcc994a43e'), 'The Storyteller', 'Ekspresi apa adanya.', 'Portrait'),
      demoPhoto('h3', unsplash('photo-1517841905240-472988babdf9'), 'Morning Light', 'Momen tenang yang tak dibuat-buat.', 'Portrait'),
      demoPhoto('h4', unsplash('photo-1524504388940-b1c1722653e1'), 'Soft Focus', 'Cahaya lembut dan sebuah cerita.', 'Portrait'),
      demoPhoto('h5', unsplash('photo-1531123897727-8f129e1688ce'), 'Still Here', 'Ruang dan ekspresi.', 'Portrait')
    ]
  },
  {
    id: 'demo-after-dark', title: 'AFTER DARK', category: 'NIGHT',
    description: 'Where shadows learn to glow.', sortOrder: 3,
    coverUrl: unsplash('photo-1519608487953-e999c86e7455', 950),
    photos: [
      demoPhoto('n1', unsplash('photo-1519608487953-e999c86e7455'), 'Purple Hours', 'Transisi dari langit senja menuju malam.', 'Night', { camera:'Nikon Z7 II', lens:'24-70mm f/2.8', focalLength:'24mm', shutter:'15s', aperture:'f/4', iso:'800' }),
      demoPhoto('n2', unsplash('photo-1519681393784-d120267933ba'), 'Stargazing', 'Bintang dan gunung pada malam yang jernih.', 'Landscape'),
      demoPhoto('n3', unsplash('photo-1477959858617-67f85cf4f1df'), 'City Glows', 'Kota dari sudut yang berbeda.', 'Cityscape'),
      demoPhoto('n4', unsplash('photo-1500534623283-312aade485b7'), 'Last Light', 'Cahaya terakhir di alam terbuka.', 'Landscape')
    ]
  },
  {
    id: 'demo-coastlines', title: 'COASTLINES', category: 'NATURE',
    description: 'The beautiful edges of the earth.', sortOrder: 4,
    coverUrl: unsplash('photo-1507525428034-b723cf961d3e', 950),
    photos: [
      demoPhoto('c1', unsplash('photo-1507525428034-b723cf961d3e'), 'Open Water', 'Warna pantai dan garis horizon.', 'Nature', { camera:'Fujifilm X-T5', lens:'16-55mm f/2.8', focalLength:'23mm', shutter:'1/1000s', aperture:'f/8', iso:'125' }),
      demoPhoto('c2', unsplash('photo-1470252649378-9c29740c9fa8'), 'Golden Hour', 'Cahaya senja di cakrawala.', 'Landscape'),
      demoPhoto('c3', unsplash('photo-1441974231531-c6227db76b6e'), 'Wild Silence', 'Keheningan alam dalam warna hijau.', 'Nature'),
      demoPhoto('c4', unsplash('photo-1500530855697-b586d89ba3ee'), 'Slow Morning', 'Berjalan tanpa tujuan.', 'Travel'),
      demoPhoto('c5', unsplash('photo-1464822759023-fed622ff2c3b'), 'Blue Distance', 'Pegunungan di kejauhan.', 'Landscape')
    ]
  }
];

const LANGUAGES = ['en','id','ja'];
const SITE_TRANSLATABLE = ['brandTagline','profileRole','profileBio','storyEyebrow','storyTitle','storyDescription','aboutIntro'];
const HIGHLIGHT_TRANSLATABLE = ['label','kicker','headline','description','cardTitle','cardDescription'];
const ALBUM_TRANSLATABLE = ['title','description'];
const PHOTO_TRANSLATABLE = ['title','description'];
const TRANSLATIONS = {
  en: {
    navHome:'HOME',navAlbums:'ALBUMS',navAbout:'ABOUT',navContact:'CONTACT',
    explore:'EXPLORE MY WORK', featuredHighlights:'FEATURED HIGHLIGHTS', scrollDiscover:'SCROLL TO DISCOVER',
    behindLens:'BEHIND THE LENS', collection:'A COLLECTION OF MOMENTS', selected:'SELECTED', albums:'ALBUMS',
    albumsSubtitle:'Different perspectives, one language: light.',
    contactEyebrow:'YOUR STORY, THROUGH MY LENS',contactHead1:"LET’S MAKE", contactHead2:'IT TIMELESS.',
    contactBody:'Planning a portrait session, editorial project or collaboration? I would love to hear it.',
    letsTalk:"LET’S TALK", all:'ALL', photo:'PHOTO',photos:'PHOTOS',
    results:'Showing {shown} of {total} albums',loadMore:'LOAD MORE',albumExample:'DEMO · edit to publish',
    addHighlight:'+ ADD HIGHLIGHT', added:'Highlight saved.', removed:'Highlight removed.',
    noExif:'EXIF information is unavailable for this photo.',
    albumEmpty:'No matching albums', albumEmptyText:'Try another search or category.',
    create:'LET’S CREATE SOMETHING', selectedWork:'SELECTED WORK',
    footerDescriptor:'INDEPENDENT PHOTOGRAPHY PORTFOLIO',rights:'ALL RIGHTS RESERVED',noPhotos:'No photos yet in this album.',resetFilter:'RESET FILTER',addAlbum:'+ ADD ALBUM',editProfile:'EDIT PROFILE ↗',editAlbum:'EDIT ALBUM',addPhoto:'+ ADD PHOTO',editSite:'Edit Header / Showcase', viewMoreAlbums:'VIEW MORE ALBUMS',collapseAlbums:'COLLAPSE ALBUMS',albumFootnote:'THE BEAUTY IS IN THE IN-BETWEEN', searchPlaceholder:'Search albums, categories, stories…',instagramLabel:'INSTAGRAM',viewPhoto:'VIEW PHOTO',deleteAlbum:'DELETE',editPhoto:'EDIT',deletePhoto:'DELETE'
  },
  id: {
    navHome:'BERANDA',navAlbums:'ALBUM',navAbout:'TENTANG',navContact:'KONTAK',
    explore:'JELAJAHI KARYA',featuredHighlights:'HIGHLIGHT PILIHAN',scrollDiscover:'GULIR UNTUK MELIHAT',
    behindLens:'DI BALIK LENSA',collection:'KOLEKSI MOMEN',selected:'ALBUM',albums:'PILIHAN',
    albumsSubtitle:'Berbagai sudut pandang, satu bahasa: cahaya.',
    contactEyebrow:'CERITAMU, MELALUI LENSANYA',contactHead1:'ABADIKAN',contactHead2:'MOMEN BERHARGA.',
    contactBody:'Punya ide pemotretan, proyek editorial, atau kolaborasi? Saya ingin mendengarnya.',
    letsTalk:'HUBUNGI SAYA',all:'SEMUA', photo:'FOTO',photos:'FOTO',
    results:'Menampilkan {shown} dari {total} album',loadMore:'LIHAT LAGI',albumExample:'DEMO · edit untuk menerbitkan',
    addHighlight:'+ TAMBAH HIGHLIGHT',added:'Highlight tersimpan.',removed:'Highlight dihapus.',
    noExif:'Data EXIF tidak tersedia untuk foto ini.',
    albumEmpty:'Album tidak ditemukan', albumEmptyText:'Coba pencarian atau kategori lainnya.',
    create:'MARI BERKOLABORASI',selectedWork:'KARYA PILIHAN',
    footerDescriptor:'PORTOFOLIO FOTOGRAFI',rights:'HAK CIPTA DILINDUNGI',noPhotos:'Album ini belum memiliki foto.',resetFilter:'RESET FILTER',addAlbum:'+ TAMBAH ALBUM',editProfile:'EDIT PROFIL ↗',editAlbum:'EDIT ALBUM',addPhoto:'+ TAMBAH FOTO',editSite:'Edit Header / Showcase',viewMoreAlbums:'LIHAT SEMUA ALBUM',collapseAlbums:'CIUTKAN ALBUM',albumFootnote:'KEINDAHAN ADA DI ANTARA MOMEN',searchPlaceholder:'Cari album, kategori, cerita…',instagramLabel:'INSTAGRAM',viewPhoto:'LIHAT FOTO',deleteAlbum:'HAPUS',editPhoto:'EDIT',deletePhoto:'HAPUS'
  },
  ja: {
    navHome:'ホーム',navAlbums:'アルバム',navAbout:'プロフィール',navContact:'お問い合わせ',
    explore:'作品を見る',featuredHighlights:'注目のハイライト',scrollDiscover:'スクロールして見る',
    behindLens:'レンズの向こう',collection:'瞬間のコレクション',selected:'厳選',albums:'アルバム',
    albumsSubtitle:'さまざまな視点をつなぐ、ひとつの光。',
    contactEyebrow:'あなたの物語を、私のレンズで',contactHead1:'大切な瞬間を',contactHead2:'永遠に。',
    contactBody:'撮影やコラボレーションについて、お気軽にご相談ください。',
    letsTalk:'お問い合わせ',all:'すべて',photo:'写真',photos:'写真',
    results:'{total}件中 {shown}件を表示',loadMore:'もっと見る',albumExample:'デモ · 編集して公開',
    addHighlight:'+ ハイライトを追加',added:'ハイライトを保存しました。',removed:'ハイライトを削除しました。',
    noExif:'EXIF情報はありません。',
    albumEmpty:'アルバムが見つかりません', albumEmptyText:'別のキーワードやカテゴリをお試しください。',
    create:'一緒に作品を作りましょう',selectedWork:'注目の作品',
    footerDescriptor:'フォトグラフィーポートフォリオ',rights:'無断転載を禁じます',noPhotos:'このアルバムにはまだ写真がありません。',resetFilter:'絞り込みを解除',addAlbum:'+ アルバムを追加',editProfile:'プロフィールを編集 ↗',editAlbum:'アルバムを編集',addPhoto:'+ 写真を追加',editSite:'サイトを編集',viewMoreAlbums:'すべてのアルバム',collapseAlbums:'閉じる',albumFootnote:'美しさはその合間にある',searchPlaceholder:'アルバムやカテゴリを検索…',instagramLabel:'インスタグラム',viewPhoto:'写真を見る',deleteAlbum:'削除',editPhoto:'編集',deletePhoto:'削除'
  }
};

/* Revisi 10: UI strings (separate from user-authored content translations). */
const ADMIN_LOCALE = {
 "en": {
  "PRIVATE ACCESS": "PRIVATE ACCESS",
  "ADMIN LOGIN": "ADMIN LOGIN",
  "Masuk menggunakan akun Email/Password yang telah dibuat di Firebase Authentication.": "Sign in using the email and password registered in Firebase Authentication.",
  "Mode demo aktif. Lengkapi konfigurasi Firebase pada": "Demo mode is active. Complete the Firebase configuration in",
  "untuk mengaktifkan login.": "to enable sign-in.",
  "Email": "Email",
  "Password": "Password",
  "MASUK": "SIGN IN",
  "EDITOR · GLOBAL SETTINGS": "EDITOR · GLOBAL SETTINGS",
  "EDIT HEADER & STORY": "EDIT SITE SETTINGS",
  "HERO / LANGUAGE SETTINGS": "HERO / LANGUAGE SETTINGS",
  "Auto slide (detik, 0 = OFF)": "Auto slide (seconds; 0 = OFF)",
  "Bahasa default website": "Default website language",
  "Edit teks untuk bahasa": "Edit content in language",
  "Ubah bahasa di sini untuk mengisi judul/bio/deskripsi per bahasa. URL gambar dan nama brand digunakan bersama.": "Select a language to edit titles, bio and descriptions. Image URLs and brand name are shared.",
  "APPEARANCE · ACCENT COLOR": "APPEARANCE · ACCENT COLOR",
  "Custom color": "Custom color",
  "Kode warna HEX": "HEX color code",
  "RESET COLOR ↺": "RESET COLOR ↺",
  "Warna background dan tulisan tetap dark navy / putih. Hanya aksen, garis, ikon, outline, tombol, dan hover yang berubah.": "The navy background and white text stay unchanged. Only accents, lines, icons, outlines, buttons and hover colors change.",
  "TYPOGRAPHY · LIVE PREVIEW": "TYPOGRAPHY · LIVE PREVIEW",
  "Small Label": "Small Label",
  "Body / Description": "Body / Description",
  "Menu / Navigation": "Menu / Navigation",
  "Button": "Button",
  "Album Title": "Album Title",
  "Section Heading": "Section Heading",
  "Hero Headline": "Hero Headline",
  "Showcase Headline": "Showcase Headline",
  "Contact Headline": "Contact Headline",
  "RESET TYPOGRAPHY ↺": "RESET TYPOGRAPHY ↺",
  "AMBIENT MUSIC · SINGLE TRACK": "AMBIENT MUSIC · SINGLE TRACK",
  "Aktifkan musik ambient di navbar (default mencoba ON)": "Enable navbar ambient music (autoplay attempted by default)",
  "Public URL file musik (MP3 / audio)": "Public music file URL (MP3 / audio)",
  "Volume default": "Default volume",
  "Gunakan musik milik sendiri atau dengan izin publik. Saat website dibuka, musik otomatis dicoba dalam batas kebijakan browser. Jika diblokir, klik ikon nada untuk memainkan. Pilihan OFF pengunjung akan diingat; tanpa player/playlist.": "Use music you own or are licensed to play. The site attempts autoplay where browsers permit it. If blocked, music can start after a user interaction. Visitors’ OFF preference is remembered. No player or playlist.",
  "WEBSITE LABELS · EDITABLE FOR 3 LANGUAGES": "WEBSITE LABELS · THREE LANGUAGES",
  "Bahasa teks website": "Website content language",
  "Atur teks menu, tombol, judul section, kontak, footer, dan galeri. Konten hero/album/foto tetap diedit di editor masing-masing.": "Edit menu items, buttons, section headings, contact, footer and gallery labels. Hero, album and photo content are edited in their own editors.",
  "Nama brand": "Brand name",
  "Tagline brand": "Brand tagline",
  "Email kontak": "Contact email",
  "URL Instagram": "Instagram URL",
  "PROFIL FOTOGRAFER · BAGIAN RINGKAS DI BAWAH HERO": "PHOTOGRAPHER PROFILE · BELOW HERO",
  "Nama fotografer": "Photographer name",
  "Profesi / tagline singkat": "Profession / short tagline",
  "Bio singkat (maksimal 160 karakter)": "Short bio (max. 160 characters)",
  "URL foto profil (unggah dahulu ke ImageKit)": "Profile photo URL (upload to ImageKit first)",
  "PREVIEW": "PREVIEW",
  "Tempel URL ImageKit untuk memeriksa gambar.": "Paste an ImageKit URL to check the image.",
  "BUKA FOTO ASLI ↗": "OPEN ORIGINAL PHOTO ↗",
  "Foto akan tampil dalam lingkaran 140px (desktop) / 116px (HP). Gunakan URL publik asli dari ImageKit; website mengutamakan URL asli, dengan alternatif otomatis jika diperlukan.": "Profile photo displays in a 140px circle on desktop and 116px on mobile. Use the original public ImageKit URL; alternatives are tried if necessary.",
  "FEATURED STORY & KONTAK": "FEATURED SHOWCASE & CONTACT",
  "Label kecil section story": "Story section small label",
  "Judul story (gunakan Enter untuk baris baru)": "Story headline (Enter for a new line)",
  "Deskripsi story": "Story description",
  "URL gambar background story": "Story background image URL",
  "URL thumbnail story 1": "Story thumbnail 1 URL",
  "URL thumbnail story 2": "Story thumbnail 2 URL",
  "Keterangan pendek story": "Short story introduction",
  "BATAL": "CANCEL",
  "SIMPAN PERUBAHAN ↗": "SAVE CHANGES ↗",
  "EDITOR · HERO SLIDE": "EDITOR · HERO HIGHLIGHT",
  "EDIT HIGHLIGHT": "EDIT HIGHLIGHT",
  "TAMBAH HIGHLIGHT": "ADD HIGHLIGHT",
  "Edit teks highlight untuk bahasa": "Highlight content language",
  "Headline dan deskripsi dapat berbeda per bahasa. Background tetap satu URL untuk semua bahasa.": "Headlines and descriptions can differ by language. The background image URL is shared.",
  "Label di navigasi kanan": "Right navigation label",
  "Label kecil di atas headline": "Small label above headline",
  "Headline besar (gunakan Enter untuk 2 baris)": "Main headline (Enter for a second line)",
  "Deskripsi hero": "Hero description",
  "URL gambar hero / background": "Hero background image URL",
  "Judul kartu ringkas": "Short highlight title",
  "Subteks kartu ringkas": "Short highlight description",
  "HAPUS HIGHLIGHT": "DELETE HIGHLIGHT",
  "SIMPAN HIGHLIGHT ↗": "SAVE HIGHLIGHT ↗",
  "EDITOR · COLLECTION": "EDITOR · COLLECTION",
  "EDIT ALBUM": "EDIT ALBUM",
  "TAMBAH ALBUM": "ADD ALBUM",
  "Bahasa judul & deskripsi album": "Album title & description language",
  "Isi judul dan deskripsi secara manual untuk setiap bahasa; kategori dan URL gambar digunakan bersama.": "Write a title and description for each language. Category and image URL are shared.",
  "Judul album": "Album title",
  "Kategori": "Category",
  "Urutan tampilan": "Display order",
  "Deskripsi singkat": "Short description",
  "URL cover dari ImageKit / HTTPS lainnya": "Cover URL from ImageKit or another HTTPS host",
  "SIMPAN ALBUM ↗": "SAVE ALBUM ↗",
  "EDITOR · PHOTO": "EDITOR · PHOTO",
  "EDIT FOTO": "EDIT PHOTO",
  "TAMBAH FOTO": "ADD PHOTO",
  "Bahasa judul & deskripsi foto": "Photo title & description language",
  "Judul dan cerita foto dapat diedit per bahasa. EXIF serta URL foto tetap sama.": "Photo titles and captions can differ by language. EXIF and image URLs are shared.",
  "Cara menambahkan: upload file terlebih dahulu di": "To add a photo, upload it to",
  "ImageKit Media Library ↗": "ImageKit Media Library ↗",
  ", salin URL publik foto, lalu tempel di kolom berikut. Website tidak mengunggah file langsung.": ", copy its public URL and paste it below. The site does not upload files directly.",
  "URL foto ImageKit / HTTPS lainnya": "Image URL from ImageKit or another HTTPS host",
  "Judul foto": "Photo title",
  "Kategori foto": "Photo category",
  "Deskripsi / cerita foto": "Photo description / story",
  "METADATA EXIF (OPSIONAL, DIISI MANUAL)": "EXIF METADATA (OPTIONAL, ENTER MANUALLY)",
  "Kamera": "Camera",
  "Lensa": "Lens",
  "Focal length": "Focal length",
  "Shutter speed": "Shutter speed",
  "Aperture": "Aperture",
  "ISO": "ISO",
  "SIMPAN FOTO ↗": "SAVE PHOTO ↗",
  "ADMIN MODE": "ADMIN MODE",
  "EDIT SITE": "EDIT SITE",
  "+ ALBUM": "+ ALBUM",
  "+ HIGHLIGHT": "+ HIGHLIGHT",
  "IMPORT DEMO": "IMPORT DEMO",
  "LOGOUT ↗": "LOG OUT ↗",
  "PHOTO ALBUM": "PHOTO ALBUM",
  "ALBUM TITLE": "ALBUM TITLE",
  "+ TAMBAH FOTO": "+ ADD PHOTO",
  "Album ini belum memiliki foto.": "There are no photos in this album yet.",
  "NAVBAR": "NAVBAR",
  "PROFILE & ALBUMS": "PROFILE & ALBUMS",
  "SHOWCASE & CONTACT": "SHOWCASE & CONTACT",
  "GALERI & TOMBOL": "GALLERY & BUTTONS",
  "Home menu": "Home menu",
  "Albums menu": "Albums menu",
  "About menu": "About menu",
  "Contact menu": "Contact menu",
  "Label highlight kanan": "Right highlight heading",
  "Scroll label": "Scroll label",
  "Label profil": "Profile label",
  "Label di atas Selected Albums": "Label above Selected Albums",
  "Judul album - kata pertama": "Album heading — first word",
  "Judul album - kata kedua": "Album heading — second word",
  "Subjudul album": "Album subtitle",
  "Label setiap kartu highlight": "Highlight card label",
  "Tombol buka semua album": "Expand albums button",
  "Tombol collapse": "Collapse button",
  "Tombol Load More": "Load More button",
  "Catatan bawah album": "Album footer text",
  "Semua kategori": "All categories",
  "Jumlah album (gunakan {shown} dan {total})": "Album count (use {shown} and {total})",
  "Judul album kosong": "No-results heading",
  "Deskripsi album kosong": "No-results description",
  "Tombol reset filter": "Reset filter button",
  "Placeholder pencarian": "Search placeholder",
  "Tombol showcase": "Showcase button",
  "Label contact": "Contact label",
  "Deskripsi contact": "Contact description",
  "Tombol email": "Email button",
  "Label Instagram": "Instagram label",
  "Deskripsi footer": "Footer description",
  "Teks copyright": "Copyright text",
  "Singular foto": "Singular photo label",
  "Plural foto": "Plural photo label",
  "Keterangan jika tidak ada EXIF": "No EXIF message",
  "Album tanpa foto": "Empty album text",
  "Label album demo": "Demo album label",
  "Tombol edit profil": "Edit profile button",
  "Tombol edit album": "Edit album button",
  "Tombol tambah album": "Add album button",
  "Tombol tambah foto": "Add photo button",
  "Tombol tambah highlight": "Add highlight button",
  "Tombol edit site": "Edit site button",
  "Teks hover foto": "View photo hover text",
  "Tombol hapus album": "Delete album button",
  "Tombol edit foto": "Edit photo button",
  "Tombol hapus foto": "Delete photo button",
  "Akun ini tidak diizinkan mengedit.": "This account is not authorized to edit.",
  "Autentikasi bermasalah:": "Authentication error:",
  "Gagal membaca site_settings:": "Unable to load site settings:",
  "Gagal membaca albums:": "Unable to load albums:",
  "Email atau password salah.": "Incorrect email or password.",
  "Format email tidak valid.": "Invalid email address.",
  "Terlalu banyak percobaan login. Coba kembali nanti.": "Too many sign-in attempts. Please try again later.",
  "Koneksi ke Firebase terputus.": "Firebase connection failed.",
  "Akses ditolak oleh Firestore Security Rules.": "Access denied by Firestore Security Rules.",
  "Layanan Firestore tidak tersedia. Periksa koneksi.": "Firestore is unavailable. Check your connection.",
  "Terjadi kesalahan tak dikenal.": "An unexpected error occurred.",
  "Silakan login dengan akun admin Firebase yang berwenang.": "Sign in with an authorized Firebase admin account.",
  "Firebase belum dikonfigurasi. Isi firebaseConfig dalam app.js.": "Firebase is not configured. Fill in firebaseConfig in app.js.",
  "UID akun ini tidak diizinkan sebagai admin.": "This account UID is not authorized as admin.",
  "Login berhasil. Mode admin aktif.": "Signed in successfully. Admin mode is active.",
  "Anda sudah logout. Tampilan pengunjung aktif.": "Signed out. Visitor view is active.",
  "URL HTTPS tidak valid:": "Invalid HTTPS URL:",
  "URL Instagram harus HTTPS.": "Instagram URL must use HTTPS.",
  "URL musik harus HTTPS.": "Music URL must use HTTPS.",
  "Aktifkan musik hanya setelah mengisi URL audio publik.": "Enter a public audio URL before enabling music.",
  "Teks, tipografi, tema, musik, dan pengaturan website berhasil disimpan.": "Website text, typography, theme and music settings saved.",
  "URL background hero harus HTTPS.": "Hero background URL must use HTTPS.",
  "Isi label, judul hero, dan judul kartu.": "Enter a label and hero and highlight titles.",
  "Hapus highlight": "Delete highlight",
  "Cover album harus menggunakan URL HTTPS.": "Album cover URL must use HTTPS.",
  "Judul dan kategori album wajib diisi.": "Album title and category are required.",
  "Album berhasil diperbarui.": "Album updated successfully.",
  "Album berhasil ditambahkan.": "Album added successfully.",
  "Hapus album": "Delete album",
  "beserta seluruh referensi fotonya? URL asli di ImageKit tidak akan terhapus.": "and all its photo references? Original ImageKit files will not be deleted.",
  "Album dihapus dari Firestore. File ImageKit tidak terpengaruh.": "Album deleted from Firestore. ImageKit files are unaffected.",
  "Album tidak ditemukan.": "Album not found.",
  "URL foto harus HTTPS.": "Photo URL must use HTTPS.",
  "Judul foto wajib diisi.": "Photo title is required.",
  "Foto berhasil diperbarui.": "Photo updated successfully.",
  "Foto berhasil ditambahkan ke album.": "Photo added to album.",
  "Hapus referensi foto": "Delete photo reference",
  "Foto dihapus dari album. File di ImageKit tidak dihapus.": "Photo removed from album. The ImageKit file remains unchanged.",
  "Import hanya tersedia saat koleksi albums kosong.": "Import is only available when the albums collection is empty.",
  "Publikasikan 4 album demo dan pengaturan halaman awal ke Firestore? Data akan dapat diedit setelah import.": "Publish four demo albums and initial settings to Firestore? You can edit them after import.",
  "Empat album demo berhasil dipublikasikan ke Firestore.": "Four demo albums published to Firestore.",
  "Browser memerlukan klik untuk memutar musik.": "The browser requires a user interaction to play music.",
  "Musik tidak dapat diputar. Periksa URL MP3 publik.": "Unable to play music. Check the public MP3 URL.",
  "Audio tidak dapat dimuat. Periksa URL soundtrack.": "Unable to load audio. Check the soundtrack URL.",
  "URL tidak valid. Gunakan URL HTTPS publik.": "Invalid URL. Use a public HTTPS URL.",
  "Memeriksa gambar...": "Checking image…",
  "Gagal dimuat. Periksa URL asli, izin publik, dan batas ImageKit.": "Image failed to load. Check the original URL, public access and ImageKit limits.",
  "✓ Gambar asli berhasil dimuat.": "✓ Original image loaded.",
  "✓ Gambar berhasil dimuat dari URL alternatif.": "✓ Image loaded from an alternative URL.",
  "Login admin": "Admin sign-in",
  "Tutup": "Close",
  "Tutup foto": "Close photo",
  "Tutup galeri": "Close gallery",
  "Pratinjau foto layar penuh": "Fullscreen photo preview",
  "Pilih warna aksen": "Choose an accent color",
  "Cari dan filter album": "Search and filter albums",
  "Buka menu": "Open menu",
  "Pilih sorotan foto": "Choose a featured highlight",
  "Previous highlights": "Previous highlights",
  "Next highlights": "Next highlights",
  "Scroll highlights with mouse wheel": "Scroll highlights using the mouse wheel",
  "Swipe or scroll to view highlights": "Swipe or scroll through highlights",
  "Previous album": "Previous album",
  "Next album": "Next album",
  "Perkecil foto": "Zoom out",
  "Perbesar foto": "Zoom in",
  "Tampilkan seluruh foto": "Fit entire photo",
  "Cari album, kategori, cerita...": "Search albums, categories, stories…",
  "Nama Anda": "Your name",
  "Ceritakan gaya dan fokus fotografi Anda secara singkat.": "Briefly describe your photography style and focus.",
  "You are here": "You are here",
  "Loading portfolio…": "Loading portfolio…",
  "RELOAD ↗": "RELOAD ↗",
  "Select a language to edit content": "Select a language to edit content"
 },
 "id": {
  "PRIVATE ACCESS": "AKSES PRIVAT",
  "ADMIN LOGIN": "LOGIN ADMIN",
  "Masuk menggunakan akun Email/Password yang telah dibuat di Firebase Authentication.": "Masuk menggunakan akun Email/Password yang telah dibuat di Firebase Authentication.",
  "Mode demo aktif. Lengkapi konfigurasi Firebase pada": "Mode demo aktif. Lengkapi konfigurasi Firebase pada",
  "untuk mengaktifkan login.": "untuk mengaktifkan login.",
  "Email": "Email",
  "Password": "Kata sandi",
  "MASUK": "MASUK",
  "EDITOR · GLOBAL SETTINGS": "EDITOR · PENGATURAN WEBSITE",
  "EDIT HEADER & STORY": "EDIT PENGATURAN WEBSITE",
  "HERO / LANGUAGE SETTINGS": "HERO / PENGATURAN BAHASA",
  "Auto slide (detik, 0 = OFF)": "Slide otomatis (detik; 0 = MATI)",
  "Bahasa default website": "Bahasa default website",
  "Edit teks untuk bahasa": "Edit teks untuk bahasa",
  "Ubah bahasa di sini untuk mengisi judul/bio/deskripsi per bahasa. URL gambar dan nama brand digunakan bersama.": "Pilih bahasa untuk mengedit judul, bio, dan deskripsi. URL gambar dan nama brand digunakan bersama.",
  "APPEARANCE · ACCENT COLOR": "TAMPILAN · WARNA AKSEN",
  "Custom color": "Warna khusus",
  "Kode warna HEX": "Kode warna HEX",
  "RESET COLOR ↺": "RESET WARNA ↺",
  "Warna background dan tulisan tetap dark navy / putih. Hanya aksen, garis, ikon, outline, tombol, dan hover yang berubah.": "Latar navy dan teks putih tetap. Hanya aksen, garis, ikon, outline, tombol, dan warna hover yang berubah.",
  "TYPOGRAPHY · LIVE PREVIEW": "TIPOGRAFI · PRATINJAU LANGSUNG",
  "Small Label": "Label Kecil",
  "Body / Description": "Teks / Deskripsi",
  "Menu / Navigation": "Menu / Navigasi",
  "Button": "Tombol",
  "Album Title": "Judul Album",
  "Section Heading": "Judul Bagian",
  "Hero Headline": "Judul Utama Hero",
  "Showcase Headline": "Judul Showcase",
  "Contact Headline": "Judul Kontak",
  "RESET TYPOGRAPHY ↺": "RESET TIPOGRAFI ↺",
  "AMBIENT MUSIC · SINGLE TRACK": "MUSIK AMBIENT · SATU LAGU",
  "Aktifkan musik ambient di navbar (default mencoba ON)": "Aktifkan musik ambient di navbar (default mencoba ON)",
  "Public URL file musik (MP3 / audio)": "URL publik file musik (MP3 / audio)",
  "Volume default": "Volume default",
  "Gunakan musik milik sendiri atau dengan izin publik. Saat website dibuka, musik otomatis dicoba dalam batas kebijakan browser. Jika diblokir, klik ikon nada untuk memainkan. Pilihan OFF pengunjung akan diingat; tanpa player/playlist.": "Gunakan musik milik sendiri atau berizin. Website mencoba autoplay sesuai kebijakan browser. Jika diblokir, musik bisa menyala setelah interaksi. Pilihan OFF pengunjung diingat. Tanpa player atau playlist.",
  "WEBSITE LABELS · EDITABLE FOR 3 LANGUAGES": "LABEL WEBSITE · TIGA BAHASA",
  "Bahasa teks website": "Bahasa teks website",
  "Atur teks menu, tombol, judul section, kontak, footer, dan galeri. Konten hero/album/foto tetap diedit di editor masing-masing.": "Atur teks menu, tombol, judul section, kontak, footer, dan galeri. Konten hero, album, dan foto diedit di editor masing-masing.",
  "Nama brand": "Nama brand",
  "Tagline brand": "Tagline brand",
  "Email kontak": "Email kontak",
  "URL Instagram": "URL Instagram",
  "PROFIL FOTOGRAFER · BAGIAN RINGKAS DI BAWAH HERO": "PROFIL FOTOGRAFER · DI BAWAH HERO",
  "Nama fotografer": "Nama fotografer",
  "Profesi / tagline singkat": "Profesi / tagline singkat",
  "Bio singkat (maksimal 160 karakter)": "Bio singkat (maks. 160 karakter)",
  "URL foto profil (unggah dahulu ke ImageKit)": "URL foto profil (unggah dahulu ke ImageKit)",
  "PREVIEW": "PRATINJAU",
  "Tempel URL ImageKit untuk memeriksa gambar.": "Tempel URL ImageKit untuk memeriksa gambar.",
  "BUKA FOTO ASLI ↗": "BUKA FOTO ASLI ↗",
  "Foto akan tampil dalam lingkaran 140px (desktop) / 116px (HP). Gunakan URL publik asli dari ImageKit; website mengutamakan URL asli, dengan alternatif otomatis jika diperlukan.": "Foto ditampilkan dalam lingkaran 140px (desktop) dan 116px (HP). Gunakan URL publik asli ImageKit; alternatif dicoba bila diperlukan.",
  "FEATURED STORY & KONTAK": "SHOWCASE PILIHAN & KONTAK",
  "Label kecil section story": "Label kecil section story",
  "Judul story (gunakan Enter untuk baris baru)": "Judul story (Enter untuk baris baru)",
  "Deskripsi story": "Deskripsi story",
  "URL gambar background story": "URL gambar background story",
  "URL thumbnail story 1": "URL thumbnail story 1",
  "URL thumbnail story 2": "URL thumbnail story 2",
  "Keterangan pendek story": "Keterangan pendek story",
  "BATAL": "BATAL",
  "SIMPAN PERUBAHAN ↗": "SIMPAN PERUBAHAN ↗",
  "EDITOR · HERO SLIDE": "EDITOR · HIGHLIGHT HERO",
  "EDIT HIGHLIGHT": "EDIT HIGHLIGHT",
  "TAMBAH HIGHLIGHT": "TAMBAH HIGHLIGHT",
  "Edit teks highlight untuk bahasa": "Bahasa teks highlight",
  "Headline dan deskripsi dapat berbeda per bahasa. Background tetap satu URL untuk semua bahasa.": "Headline dan deskripsi bisa berbeda per bahasa. URL background digunakan bersama.",
  "Label di navigasi kanan": "Label navigasi kanan",
  "Label kecil di atas headline": "Label kecil di atas headline",
  "Headline besar (gunakan Enter untuk 2 baris)": "Headline besar (Enter untuk 2 baris)",
  "Deskripsi hero": "Deskripsi hero",
  "URL gambar hero / background": "URL gambar hero / background",
  "Judul kartu ringkas": "Judul highlight singkat",
  "Subteks kartu ringkas": "Deskripsi highlight singkat",
  "HAPUS HIGHLIGHT": "HAPUS HIGHLIGHT",
  "SIMPAN HIGHLIGHT ↗": "SIMPAN HIGHLIGHT ↗",
  "EDITOR · COLLECTION": "EDITOR · KOLEKSI",
  "EDIT ALBUM": "EDIT ALBUM",
  "TAMBAH ALBUM": "TAMBAH ALBUM",
  "Bahasa judul & deskripsi album": "Bahasa judul dan deskripsi album",
  "Isi judul dan deskripsi secara manual untuk setiap bahasa; kategori dan URL gambar digunakan bersama.": "Isi judul dan deskripsi untuk setiap bahasa. Kategori dan URL gambar digunakan bersama.",
  "Judul album": "Judul album",
  "Kategori": "Kategori",
  "Urutan tampilan": "Urutan tampilan",
  "Deskripsi singkat": "Deskripsi singkat",
  "URL cover dari ImageKit / HTTPS lainnya": "URL cover ImageKit atau HTTPS lain",
  "SIMPAN ALBUM ↗": "SIMPAN ALBUM ↗",
  "EDITOR · PHOTO": "EDITOR · FOTO",
  "EDIT FOTO": "EDIT FOTO",
  "TAMBAH FOTO": "TAMBAH FOTO",
  "Bahasa judul & deskripsi foto": "Bahasa judul dan deskripsi foto",
  "Judul dan cerita foto dapat diedit per bahasa. EXIF serta URL foto tetap sama.": "Judul dan cerita foto bisa berbeda per bahasa. EXIF dan URL foto digunakan bersama.",
  "Cara menambahkan: upload file terlebih dahulu di": "Untuk menambah foto, unggah file terlebih dahulu ke",
  "ImageKit Media Library ↗": "ImageKit Media Library ↗",
  ", salin URL publik foto, lalu tempel di kolom berikut. Website tidak mengunggah file langsung.": ", salin URL publik foto, lalu tempel di bawah. Website tidak mengunggah file secara langsung.",
  "URL foto ImageKit / HTTPS lainnya": "URL foto ImageKit atau HTTPS lain",
  "Judul foto": "Judul foto",
  "Kategori foto": "Kategori foto",
  "Deskripsi / cerita foto": "Deskripsi / cerita foto",
  "METADATA EXIF (OPSIONAL, DIISI MANUAL)": "METADATA EXIF (OPSIONAL, ISI MANUAL)",
  "Kamera": "Kamera",
  "Lensa": "Lensa",
  "Focal length": "Panjang fokus",
  "Shutter speed": "Kecepatan rana",
  "Aperture": "Bukaan",
  "ISO": "ISO",
  "SIMPAN FOTO ↗": "SIMPAN FOTO ↗",
  "ADMIN MODE": "MODE ADMIN",
  "EDIT SITE": "EDIT WEBSITE",
  "+ ALBUM": "+ ALBUM",
  "+ HIGHLIGHT": "+ HIGHLIGHT",
  "IMPORT DEMO": "IMPOR DEMO",
  "LOGOUT ↗": "KELUAR ↗",
  "PHOTO ALBUM": "ALBUM FOTO",
  "ALBUM TITLE": "JUDUL ALBUM",
  "+ TAMBAH FOTO": "+ TAMBAH FOTO",
  "Album ini belum memiliki foto.": "Album ini belum memiliki foto.",
  "NAVBAR": "NAVBAR",
  "PROFILE & ALBUMS": "PROFIL & ALBUM",
  "SHOWCASE & CONTACT": "SHOWCASE & KONTAK",
  "GALERI & TOMBOL": "GALERI & TOMBOL",
  "Home menu": "Menu Beranda",
  "Albums menu": "Menu Album",
  "About menu": "Menu Tentang",
  "Contact menu": "Menu Kontak",
  "Label highlight kanan": "Label highlight kanan",
  "Scroll label": "Label scroll",
  "Label profil": "Label profil",
  "Label di atas Selected Albums": "Label di atas Selected Albums",
  "Judul album - kata pertama": "Judul album — kata pertama",
  "Judul album - kata kedua": "Judul album — kata kedua",
  "Subjudul album": "Subjudul album",
  "Label setiap kartu highlight": "Label setiap kartu highlight",
  "Tombol buka semua album": "Tombol buka semua album",
  "Tombol collapse": "Tombol collapse",
  "Tombol Load More": "Tombol Load More",
  "Catatan bawah album": "Catatan bawah album",
  "Semua kategori": "Semua kategori",
  "Jumlah album (gunakan {shown} dan {total})": "Jumlah album (gunakan {shown} dan {total})",
  "Judul album kosong": "Judul hasil kosong",
  "Deskripsi album kosong": "Deskripsi hasil kosong",
  "Tombol reset filter": "Tombol reset filter",
  "Placeholder pencarian": "Placeholder pencarian",
  "Tombol showcase": "Tombol showcase",
  "Label contact": "Label kontak",
  "Deskripsi contact": "Deskripsi kontak",
  "Tombol email": "Tombol email",
  "Label Instagram": "Label Instagram",
  "Deskripsi footer": "Deskripsi footer",
  "Teks copyright": "Teks hak cipta",
  "Singular foto": "Label foto tunggal",
  "Plural foto": "Label beberapa foto",
  "Keterangan jika tidak ada EXIF": "Keterangan tanpa EXIF",
  "Album tanpa foto": "Teks album tanpa foto",
  "Label album demo": "Label album demo",
  "Tombol edit profil": "Tombol edit profil",
  "Tombol edit album": "Tombol edit album",
  "Tombol tambah album": "Tombol tambah album",
  "Tombol tambah foto": "Tombol tambah foto",
  "Tombol tambah highlight": "Tombol tambah highlight",
  "Tombol edit site": "Tombol edit website",
  "Teks hover foto": "Teks hover foto",
  "Tombol hapus album": "Tombol hapus album",
  "Tombol edit foto": "Tombol edit foto",
  "Tombol hapus foto": "Tombol hapus foto",
  "Akun ini tidak diizinkan mengedit.": "Akun ini tidak diizinkan mengedit.",
  "Autentikasi bermasalah:": "Autentikasi bermasalah:",
  "Gagal membaca site_settings:": "Gagal membaca site_settings:",
  "Gagal membaca albums:": "Gagal membaca albums:",
  "Email atau password salah.": "Email atau password salah.",
  "Format email tidak valid.": "Format email tidak valid.",
  "Terlalu banyak percobaan login. Coba kembali nanti.": "Terlalu banyak percobaan login. Coba lagi nanti.",
  "Koneksi ke Firebase terputus.": "Koneksi ke Firebase terputus.",
  "Akses ditolak oleh Firestore Security Rules.": "Akses ditolak oleh aturan keamanan Firestore.",
  "Layanan Firestore tidak tersedia. Periksa koneksi.": "Layanan Firestore tidak tersedia. Periksa koneksi.",
  "Terjadi kesalahan tak dikenal.": "Terjadi kesalahan tak dikenal.",
  "Silakan login dengan akun admin Firebase yang berwenang.": "Silakan login dengan akun admin Firebase yang berwenang.",
  "Firebase belum dikonfigurasi. Isi firebaseConfig dalam app.js.": "Firebase belum dikonfigurasi. Isi firebaseConfig di app.js.",
  "UID akun ini tidak diizinkan sebagai admin.": "UID akun ini tidak diizinkan menjadi admin.",
  "Login berhasil. Mode admin aktif.": "Login berhasil. Mode admin aktif.",
  "Anda sudah logout. Tampilan pengunjung aktif.": "Berhasil keluar. Tampilan pengunjung aktif.",
  "URL HTTPS tidak valid:": "URL HTTPS tidak valid:",
  "URL Instagram harus HTTPS.": "URL Instagram harus HTTPS.",
  "URL musik harus HTTPS.": "URL musik harus HTTPS.",
  "Aktifkan musik hanya setelah mengisi URL audio publik.": "Isi URL audio publik sebelum mengaktifkan musik.",
  "Teks, tipografi, tema, musik, dan pengaturan website berhasil disimpan.": "Teks, tipografi, tema, musik, dan pengaturan website berhasil disimpan.",
  "URL background hero harus HTTPS.": "URL background hero harus HTTPS.",
  "Isi label, judul hero, dan judul kartu.": "Isi label, judul hero, dan judul highlight.",
  "Hapus highlight": "Hapus highlight",
  "Cover album harus menggunakan URL HTTPS.": "URL cover album harus HTTPS.",
  "Judul dan kategori album wajib diisi.": "Judul dan kategori album wajib diisi.",
  "Album berhasil diperbarui.": "Album berhasil diperbarui.",
  "Album berhasil ditambahkan.": "Album berhasil ditambahkan.",
  "Hapus album": "Hapus album",
  "beserta seluruh referensi fotonya? URL asli di ImageKit tidak akan terhapus.": "beserta seluruh referensi fotonya? File asli di ImageKit tidak akan dihapus.",
  "Album dihapus dari Firestore. File ImageKit tidak terpengaruh.": "Album dihapus dari Firestore. File ImageKit tidak terpengaruh.",
  "Album tidak ditemukan.": "Album tidak ditemukan.",
  "URL foto harus HTTPS.": "URL foto harus HTTPS.",
  "Judul foto wajib diisi.": "Judul foto wajib diisi.",
  "Foto berhasil diperbarui.": "Foto berhasil diperbarui.",
  "Foto berhasil ditambahkan ke album.": "Foto berhasil ditambahkan ke album.",
  "Hapus referensi foto": "Hapus referensi foto",
  "Foto dihapus dari album. File di ImageKit tidak dihapus.": "Foto dihapus dari album. File ImageKit tidak dihapus.",
  "Import hanya tersedia saat koleksi albums kosong.": "Impor hanya tersedia ketika koleksi albums kosong.",
  "Publikasikan 4 album demo dan pengaturan halaman awal ke Firestore? Data akan dapat diedit setelah import.": "Publikasikan 4 album demo dan pengaturan awal ke Firestore? Data bisa diedit setelah impor.",
  "Empat album demo berhasil dipublikasikan ke Firestore.": "Empat album demo berhasil dipublikasikan ke Firestore.",
  "Browser memerlukan klik untuk memutar musik.": "Browser membutuhkan interaksi untuk memutar musik.",
  "Musik tidak dapat diputar. Periksa URL MP3 publik.": "Musik tidak dapat diputar. Periksa URL MP3 publik.",
  "Audio tidak dapat dimuat. Periksa URL soundtrack.": "Audio tidak dapat dimuat. Periksa URL soundtrack.",
  "URL tidak valid. Gunakan URL HTTPS publik.": "URL tidak valid. Gunakan URL HTTPS publik.",
  "Memeriksa gambar...": "Memeriksa gambar...",
  "Gagal dimuat. Periksa URL asli, izin publik, dan batas ImageKit.": "Gagal dimuat. Periksa URL asli, akses publik, dan batas ImageKit.",
  "✓ Gambar asli berhasil dimuat.": "✓ Gambar asli berhasil dimuat.",
  "✓ Gambar berhasil dimuat dari URL alternatif.": "✓ Gambar berhasil dimuat dari URL alternatif.",
  "Login admin": "Login admin",
  "Tutup": "Tutup",
  "Tutup foto": "Tutup foto",
  "Tutup galeri": "Tutup galeri",
  "Pratinjau foto layar penuh": "Pratinjau foto layar penuh",
  "Pilih warna aksen": "Pilih warna aksen",
  "Cari dan filter album": "Cari dan filter album",
  "Buka menu": "Buka menu",
  "Pilih sorotan foto": "Pilih sorotan foto",
  "Previous highlights": "Highlight sebelumnya",
  "Next highlights": "Highlight berikutnya",
  "Scroll highlights with mouse wheel": "Gulir highlight dengan roda mouse",
  "Swipe or scroll to view highlights": "Geser untuk melihat highlight",
  "Previous album": "Album sebelumnya",
  "Next album": "Album berikutnya",
  "Perkecil foto": "Perkecil foto",
  "Perbesar foto": "Perbesar foto",
  "Tampilkan seluruh foto": "Tampilkan seluruh foto",
  "Cari album, kategori, cerita...": "Cari album, kategori, cerita…",
  "Nama Anda": "Nama Anda",
  "Ceritakan gaya dan fokus fotografi Anda secara singkat.": "Ceritakan gaya dan fokus fotografi Anda secara singkat.",
  "You are here": "Anda di sini",
  "Loading portfolio…": "Memuat portofolio…",
  "RELOAD ↗": "MUAT ULANG ↗",
  "Select a language to edit content": "Pilih bahasa untuk mengedit konten"
 },
 "ja": {
  "PRIVATE ACCESS": "管理者専用",
  "ADMIN LOGIN": "管理者ログイン",
  "Masuk menggunakan akun Email/Password yang telah dibuat di Firebase Authentication.": "Firebase Authentication に登録したメールとパスワードでログインしてください。",
  "Mode demo aktif. Lengkapi konfigurasi Firebase pada": "デモモードです。Firebase の設定を",
  "untuk mengaktifkan login.": "に入力するとログインできます。",
  "Email": "メールアドレス",
  "Password": "パスワード",
  "MASUK": "ログイン",
  "EDITOR · GLOBAL SETTINGS": "エディター · 全体設定",
  "EDIT HEADER & STORY": "サイト設定を編集",
  "HERO / LANGUAGE SETTINGS": "ヒーロー・言語設定",
  "Auto slide (detik, 0 = OFF)": "自動切替（秒、0＝オフ）",
  "Bahasa default website": "サイトの初期言語",
  "Edit teks untuk bahasa": "編集するコンテンツの言語",
  "Ubah bahasa di sini untuk mengisi judul/bio/deskripsi per bahasa. URL gambar dan nama brand digunakan bersama.": "言語ごとに見出し・プロフィール・説明文を編集します。画像URLとブランド名は共通です。",
  "APPEARANCE · ACCENT COLOR": "外観 · アクセントカラー",
  "Custom color": "カスタムカラー",
  "Kode warna HEX": "HEX カラーコード",
  "RESET COLOR ↺": "色をリセット ↺",
  "Warna background dan tulisan tetap dark navy / putih. Hanya aksen, garis, ikon, outline, tombol, dan hover yang berubah.": "背景のネイビーと白い文字は変わりません。アクセント・線・アイコン・ボタン等のみ変更されます。",
  "TYPOGRAPHY · LIVE PREVIEW": "文字設定 · ライブプレビュー",
  "Small Label": "小さいラベル",
  "Body / Description": "本文・説明文",
  "Menu / Navigation": "メニュー・ナビゲーション",
  "Button": "ボタン",
  "Album Title": "アルバム名",
  "Section Heading": "セクション見出し",
  "Hero Headline": "ヒーロー見出し",
  "Showcase Headline": "ショーケース見出し",
  "Contact Headline": "お問い合わせ見出し",
  "RESET TYPOGRAPHY ↺": "文字設定をリセット ↺",
  "AMBIENT MUSIC · SINGLE TRACK": "アンビエント音楽 · 1曲",
  "Aktifkan musik ambient di navbar (default mencoba ON)": "ナビバーの環境音楽を有効にする（初期設定で自動再生を試行）",
  "Public URL file musik (MP3 / audio)": "音楽ファイルの公開URL（MP3 / オーディオ）",
  "Volume default": "初期音量",
  "Gunakan musik milik sendiri atau dengan izin publik. Saat website dibuka, musik otomatis dicoba dalam batas kebijakan browser. Jika diblokir, klik ikon nada untuk memainkan. Pilihan OFF pengunjung akan diingat; tanpa player/playlist.": "権利を持つ音楽、または使用許可のある音楽を利用してください。ブラウザが許可すれば自動再生します。拒否された場合はユーザー操作後に再生できます。オフ設定は保存されます。",
  "WEBSITE LABELS · EDITABLE FOR 3 LANGUAGES": "サイト表示テキスト · 3言語",
  "Bahasa teks website": "サイト内テキストの言語",
  "Atur teks menu, tombol, judul section, kontak, footer, dan galeri. Konten hero/album/foto tetap diedit di editor masing-masing.": "メニュー・ボタン・見出し・連絡先・フッター・ギャラリー文言を編集します。ヒーロー・アルバム・写真は各編集画面から変更してください。",
  "Nama brand": "ブランド名",
  "Tagline brand": "ブランドのタグライン",
  "Email kontak": "連絡先メールアドレス",
  "URL Instagram": "Instagram URL",
  "PROFIL FOTOGRAFER · BAGIAN RINGKAS DI BAWAH HERO": "写真家プロフィール · ヒーローの下",
  "Nama fotografer": "写真家の名前",
  "Profesi / tagline singkat": "職業・短いタグライン",
  "Bio singkat (maksimal 160 karakter)": "短い自己紹介（最大160文字）",
  "URL foto profil (unggah dahulu ke ImageKit)": "プロフィール写真URL（先にImageKitにアップロード）",
  "PREVIEW": "プレビュー",
  "Tempel URL ImageKit untuk memeriksa gambar.": "ImageKitのURLを貼り付けて画像を確認してください。",
  "BUKA FOTO ASLI ↗": "元画像を開く ↗",
  "Foto akan tampil dalam lingkaran 140px (desktop) / 116px (HP). Gunakan URL publik asli dari ImageKit; website mengutamakan URL asli, dengan alternatif otomatis jika diperlukan.": "写真はデスクトップで140px、スマートフォンで116pxの円形表示です。ImageKitの公開URLを使用してください。",
  "FEATURED STORY & KONTAK": "特集ショーケース・お問い合わせ",
  "Label kecil section story": "ストーリーの小ラベル",
  "Judul story (gunakan Enter untuk baris baru)": "ストーリー見出し（Enterで改行）",
  "Deskripsi story": "ストーリーの説明文",
  "URL gambar background story": "ストーリー背景画像のURL",
  "URL thumbnail story 1": "ストーリーのサムネイル1 URL",
  "URL thumbnail story 2": "ストーリーのサムネイル2 URL",
  "Keterangan pendek story": "ストーリーの短い紹介文",
  "BATAL": "キャンセル",
  "SIMPAN PERUBAHAN ↗": "変更を保存 ↗",
  "EDITOR · HERO SLIDE": "エディター · ヒーローハイライト",
  "EDIT HIGHLIGHT": "ハイライトを編集",
  "TAMBAH HIGHLIGHT": "ハイライトを追加",
  "Edit teks highlight untuk bahasa": "ハイライト編集言語",
  "Headline dan deskripsi dapat berbeda per bahasa. Background tetap satu URL untuk semua bahasa.": "見出しと説明文は言語ごとに編集できます。背景画像URLは共通です。",
  "Label di navigasi kanan": "右側ナビのラベル",
  "Label kecil di atas headline": "見出しの上の小ラベル",
  "Headline besar (gunakan Enter untuk 2 baris)": "大きい見出し（Enterで改行）",
  "Deskripsi hero": "ヒーローの説明文",
  "URL gambar hero / background": "ヒーロー背景画像URL",
  "Judul kartu ringkas": "短いハイライト名",
  "Subteks kartu ringkas": "短いハイライトの説明文",
  "HAPUS HIGHLIGHT": "ハイライトを削除",
  "SIMPAN HIGHLIGHT ↗": "ハイライトを保存 ↗",
  "EDITOR · COLLECTION": "エディター · コレクション",
  "EDIT ALBUM": "アルバムを編集",
  "TAMBAH ALBUM": "アルバムを追加",
  "Bahasa judul & deskripsi album": "アルバム名・説明文の言語",
  "Isi judul dan deskripsi secara manual untuk setiap bahasa; kategori dan URL gambar digunakan bersama.": "言語ごとにタイトルと説明文を入力してください。カテゴリと画像URLは共通です。",
  "Judul album": "アルバム名",
  "Kategori": "カテゴリ",
  "Urutan tampilan": "表示順",
  "Deskripsi singkat": "短い説明文",
  "URL cover dari ImageKit / HTTPS lainnya": "ImageKitなどHTTPSのカバー画像URL",
  "SIMPAN ALBUM ↗": "アルバムを保存 ↗",
  "EDITOR · PHOTO": "エディター · 写真",
  "EDIT FOTO": "写真を編集",
  "TAMBAH FOTO": "写真を追加",
  "Bahasa judul & deskripsi foto": "写真タイトル・説明文の言語",
  "Judul dan cerita foto dapat diedit per bahasa. EXIF serta URL foto tetap sama.": "写真タイトルと説明文は言語別に編集できます。EXIFと画像URLは共通です。",
  "Cara menambahkan: upload file terlebih dahulu di": "追加するには、まず写真を",
  "ImageKit Media Library ↗": "ImageKitメディアライブラリ ↗",
  ", salin URL publik foto, lalu tempel di kolom berikut. Website tidak mengunggah file langsung.": "にアップロードし、公開URLをコピーして以下に貼り付けてください。このサイトから直接アップロードはできません。",
  "URL foto ImageKit / HTTPS lainnya": "ImageKitなどHTTPSの画像URL",
  "Judul foto": "写真タイトル",
  "Kategori foto": "写真カテゴリ",
  "Deskripsi / cerita foto": "写真の説明・ストーリー",
  "METADATA EXIF (OPSIONAL, DIISI MANUAL)": "EXIFメタデータ（任意・手動入力）",
  "Kamera": "カメラ",
  "Lensa": "レンズ",
  "Focal length": "焦点距離",
  "Shutter speed": "シャッター速度",
  "Aperture": "絞り",
  "ISO": "ISO感度",
  "SIMPAN FOTO ↗": "写真を保存 ↗",
  "ADMIN MODE": "管理者モード",
  "EDIT SITE": "サイト編集",
  "+ ALBUM": "+ アルバム",
  "+ HIGHLIGHT": "+ ハイライト",
  "IMPORT DEMO": "デモを取り込む",
  "LOGOUT ↗": "ログアウト ↗",
  "PHOTO ALBUM": "写真アルバム",
  "ALBUM TITLE": "アルバム名",
  "+ TAMBAH FOTO": "+ 写真を追加",
  "Album ini belum memiliki foto.": "このアルバムにはまだ写真がありません。",
  "NAVBAR": "ナビゲーション",
  "PROFILE & ALBUMS": "プロフィール・アルバム",
  "SHOWCASE & CONTACT": "ショーケース・連絡先",
  "GALERI & TOMBOL": "ギャラリー・ボタン",
  "Home menu": "ホームメニュー",
  "Albums menu": "アルバムメニュー",
  "About menu": "紹介メニュー",
  "Contact menu": "連絡先メニュー",
  "Label highlight kanan": "右側ハイライト見出し",
  "Scroll label": "スクロールのラベル",
  "Label profil": "プロフィールラベル",
  "Label di atas Selected Albums": "アルバム見出し上のラベル",
  "Judul album - kata pertama": "アルバム見出し・前半",
  "Judul album - kata kedua": "アルバム見出し・後半",
  "Subjudul album": "アルバムのサブタイトル",
  "Label setiap kartu highlight": "ハイライトカードのラベル",
  "Tombol buka semua album": "すべて表示ボタン",
  "Tombol collapse": "折りたたみボタン",
  "Tombol Load More": "もっと見るボタン",
  "Catatan bawah album": "アルバム下部の説明",
  "Semua kategori": "すべてのカテゴリ",
  "Jumlah album (gunakan {shown} dan {total})": "アルバム数（{shown}と{total}を使用）",
  "Judul album kosong": "検索結果なし見出し",
  "Deskripsi album kosong": "検索結果なしの説明",
  "Tombol reset filter": "絞り込み解除ボタン",
  "Placeholder pencarian": "検索欄のプレースホルダー",
  "Tombol showcase": "ショーケースボタン",
  "Label contact": "連絡先のラベル",
  "Deskripsi contact": "連絡先の説明",
  "Tombol email": "メールボタン",
  "Label Instagram": "インスタグラムのラベル",
  "Deskripsi footer": "フッターの説明文",
  "Teks copyright": "著作権表示",
  "Singular foto": "写真（単数）",
  "Plural foto": "写真（複数）",
  "Keterangan jika tidak ada EXIF": "EXIFなしの説明",
  "Album tanpa foto": "写真がないアルバム",
  "Label album demo": "デモアルバムのラベル",
  "Tombol edit profil": "プロフィール編集ボタン",
  "Tombol edit album": "アルバム編集ボタン",
  "Tombol tambah album": "アルバム追加ボタン",
  "Tombol tambah foto": "写真追加ボタン",
  "Tombol tambah highlight": "ハイライト追加ボタン",
  "Tombol edit site": "サイト編集ボタン",
  "Teks hover foto": "写真表示のホバー文字",
  "Tombol hapus album": "アルバム削除ボタン",
  "Tombol edit foto": "写真編集ボタン",
  "Tombol hapus foto": "写真削除ボタン",
  "Akun ini tidak diizinkan mengedit.": "このアカウントに編集権限はありません。",
  "Autentikasi bermasalah:": "認証エラー：",
  "Gagal membaca site_settings:": "サイト設定を取得できません：",
  "Gagal membaca albums:": "アルバムを取得できません：",
  "Email atau password salah.": "メールアドレスまたはパスワードが正しくありません。",
  "Format email tidak valid.": "メールアドレスの形式が正しくありません。",
  "Terlalu banyak percobaan login. Coba kembali nanti.": "ログイン試行回数が多すぎます。後ほどお試しください。",
  "Koneksi ke Firebase terputus.": "Firebase への接続に失敗しました。",
  "Akses ditolak oleh Firestore Security Rules.": "Firestoreのセキュリティルールによってアクセスが拒否されました。",
  "Layanan Firestore tidak tersedia. Periksa koneksi.": "Firestoreを利用できません。通信を確認してください。",
  "Terjadi kesalahan tak dikenal.": "予期しないエラーが発生しました。",
  "Silakan login dengan akun admin Firebase yang berwenang.": "許可されたFirebase管理者アカウントでログインしてください。",
  "Firebase belum dikonfigurasi. Isi firebaseConfig dalam app.js.": "Firebaseが未設定です。app.jsのfirebaseConfigを設定してください。",
  "UID akun ini tidak diizinkan sebagai admin.": "このUIDには管理者権限がありません。",
  "Login berhasil. Mode admin aktif.": "ログインしました。管理者モードが有効です。",
  "Anda sudah logout. Tampilan pengunjung aktif.": "ログアウトしました。訪問者表示に戻りました。",
  "URL HTTPS tidak valid:": "HTTPS URLが無効です：",
  "URL Instagram harus HTTPS.": "Instagram URLはHTTPSにしてください。",
  "URL musik harus HTTPS.": "音楽URLはHTTPSにしてください。",
  "Aktifkan musik hanya setelah mengisi URL audio publik.": "音楽を有効にする前に公開オーディオURLを入力してください。",
  "Teks, tipografi, tema, musik, dan pengaturan website berhasil disimpan.": "テキスト・文字設定・テーマ・音楽の設定を保存しました。",
  "URL background hero harus HTTPS.": "ヒーロー背景URLはHTTPSにしてください。",
  "Isi label, judul hero, dan judul kartu.": "ラベルとヒーロー・ハイライトのタイトルを入力してください。",
  "Hapus highlight": "ハイライトを削除",
  "Cover album harus menggunakan URL HTTPS.": "アルバムカバーURLはHTTPSにしてください。",
  "Judul dan kategori album wajib diisi.": "アルバム名とカテゴリは必須です。",
  "Album berhasil diperbarui.": "アルバムを更新しました。",
  "Album berhasil ditambahkan.": "アルバムを追加しました。",
  "Hapus album": "アルバムを削除",
  "beserta seluruh referensi fotonya? URL asli di ImageKit tidak akan terhapus.": "と写真の参照をすべて削除しますか？ImageKitの元ファイルは削除されません。",
  "Album dihapus dari Firestore. File ImageKit tidak terpengaruh.": "Firestoreからアルバムを削除しました。ImageKitのファイルは変更されません。",
  "Album tidak ditemukan.": "アルバムが見つかりません。",
  "URL foto harus HTTPS.": "写真URLはHTTPSにしてください。",
  "Judul foto wajib diisi.": "写真タイトルは必須です。",
  "Foto berhasil diperbarui.": "写真を更新しました。",
  "Foto berhasil ditambahkan ke album.": "アルバムに写真を追加しました。",
  "Hapus referensi foto": "写真の参照を削除",
  "Foto dihapus dari album. File di ImageKit tidak dihapus.": "アルバムから写真を削除しました。ImageKitのファイルはそのままです。",
  "Import hanya tersedia saat koleksi albums kosong.": "アルバムコレクションが空の場合のみインポートできます。",
  "Publikasikan 4 album demo dan pengaturan halaman awal ke Firestore? Data akan dapat diedit setelah import.": "デモアルバム4件と初期設定をFirestoreに公開しますか？インポート後に編集できます。",
  "Empat album demo berhasil dipublikasikan ke Firestore.": "デモアルバム4件をFirestoreに公開しました。",
  "Browser memerlukan klik untuk memutar musik.": "音楽を再生するにはユーザー操作が必要です。",
  "Musik tidak dapat diputar. Periksa URL MP3 publik.": "音楽を再生できません。公開MP3のURLを確認してください。",
  "Audio tidak dapat dimuat. Periksa URL soundtrack.": "音楽を読み込めません。サウンドトラックURLを確認してください。",
  "URL tidak valid. Gunakan URL HTTPS publik.": "無効なURLです。公開HTTPSのURLを使用してください。",
  "Memeriksa gambar...": "画像を確認しています…",
  "Gagal dimuat. Periksa URL asli, izin publik, dan batas ImageKit.": "画像を読み込めません。元URL、公開設定、ImageKitの制限を確認してください。",
  "✓ Gambar asli berhasil dimuat.": "✓ 元の画像を読み込みました。",
  "✓ Gambar berhasil dimuat dari URL alternatif.": "✓ 代替URLから画像を読み込みました。",
  "Login admin": "管理者ログイン",
  "Tutup": "閉じる",
  "Tutup foto": "写真を閉じる",
  "Tutup galeri": "ギャラリーを閉じる",
  "Pratinjau foto layar penuh": "全画面で写真を表示",
  "Pilih warna aksen": "アクセントカラーを選択",
  "Cari dan filter album": "アルバムを検索・絞り込み",
  "Buka menu": "メニューを開く",
  "Pilih sorotan foto": "注目のハイライトを選択",
  "Previous highlights": "前のハイライト",
  "Next highlights": "次のハイライト",
  "Scroll highlights with mouse wheel": "マウスホイールでハイライトを移動",
  "Swipe or scroll to view highlights": "スワイプしてハイライトを表示",
  "Previous album": "前のアルバム",
  "Next album": "次のアルバム",
  "Perkecil foto": "縮小",
  "Perbesar foto": "拡大",
  "Tampilkan seluruh foto": "写真全体を表示",
  "Cari album, kategori, cerita...": "アルバム・カテゴリ・ストーリーを検索…",
  "Nama Anda": "お名前",
  "Ceritakan gaya dan fokus fotografi Anda secara singkat.": "写真のスタイルやテーマを簡単に紹介してください。",
  "You are here": "現在地",
  "Loading portfolio…": "ポートフォリオを読み込み中…",
  "RELOAD ↗": "再読み込み ↗",
  "Select a language to edit content": "コンテンツの編集言語を選択"
 }
};

const EXTRA_ADMIN_LOCALE = {
 "en": {
  "Belum ada URL foto. Inisial nama akan ditampilkan.": "No photo URL entered. Initials will be shown.",
  "URL tidak valid. Gunakan URL publik HTTPS dari ImageKit.": "Invalid URL. Use a public HTTPS ImageKit URL.",
  "Sedang memeriksa apakah foto bisa dibuka...": "Checking whether the photo is accessible…",
  "URL tidak berhasil dimuat. Periksa Copy URL, status publik, dan batas ukuran gambar di ImageKit.": "Image could not be loaded. Check Copy URL, public access and ImageKit size limits.",
  "Foto asli berhasil dimuat. Klik SIMPAN PERUBAHAN untuk menerapkannya.": "Original image loaded. Click SAVE CHANGES to apply.",
  "Foto berhasil dimuat memakai URL alternatif. Klik SIMPAN PERUBAHAN.": "Image loaded from an alternative URL. Click SAVE CHANGES.",
  "Mute ambient music": "Mute ambient music",
  "Play ambient music": "Play ambient music",
  "Daftar album masih dimuat. Coba lagi setelah beberapa saat.": "Albums are still loading. Try again shortly.",
  "Connecting to Firebase…": "Connecting to Firebase…",
  "Loading your latest portfolio…": "Loading your latest portfolio…",
  "Could not load the latest portfolio. Check your connection.": "Could not load the latest portfolio. Check your connection.",
  "Unable to load the latest portfolio:": "Unable to load the latest portfolio:",
  "Foto portofolio": "Portfolio photo",
  "UNTITLED FRAME": "UNTITLED FRAME",
  "CAMERA": "CAMERA",
  "LENS": "LENS",
  "FOCAL LENGTH": "FOCAL LENGTH",
  "SHUTTER": "SHUTTER",
  "APERTURE": "APERTURE",
  "All Rights Reserved": "All Rights Reserved",
  "Langsung ke album": "Skip to albums",
  "Website language": "Website language",
  "Cari berdasarkan album atau kategori": "Search by album or category",
  "CURRENT PHOTO": "CURRENT PHOTO",
  "ALBUM TITLE": "ALBUM TITLE",
  "PREVIEW": "PREVIEW",
  "RELOAD ↗": "RELOAD ↗"
 },
 "id": {
  "Belum ada URL foto. Inisial nama akan ditampilkan.": "Belum ada URL foto. Inisial nama akan ditampilkan.",
  "URL tidak valid. Gunakan URL publik HTTPS dari ImageKit.": "URL tidak valid. Gunakan URL publik HTTPS dari ImageKit.",
  "Sedang memeriksa apakah foto bisa dibuka...": "Sedang memeriksa apakah foto bisa dibuka...",
  "URL tidak berhasil dimuat. Periksa Copy URL, status publik, dan batas ukuran gambar di ImageKit.": "URL tidak berhasil dimuat. Periksa Copy URL, status publik, dan batas ukuran gambar di ImageKit.",
  "Foto asli berhasil dimuat. Klik SIMPAN PERUBAHAN untuk menerapkannya.": "Foto asli berhasil dimuat. Klik SIMPAN PERUBAHAN untuk menerapkannya.",
  "Foto berhasil dimuat memakai URL alternatif. Klik SIMPAN PERUBAHAN.": "Foto berhasil dimuat memakai URL alternatif. Klik SIMPAN PERUBAHAN.",
  "Mute ambient music": "Matikan musik ambient",
  "Play ambient music": "Putar musik ambient",
  "Daftar album masih dimuat. Coba lagi setelah beberapa saat.": "Daftar album masih dimuat. Coba lagi setelah beberapa saat.",
  "Connecting to Firebase…": "Menghubungkan ke Firebase…",
  "Loading your latest portfolio…": "Memuat portofolio terbaru…",
  "Could not load the latest portfolio. Check your connection.": "Gagal memuat portofolio terbaru. Periksa koneksi.",
  "Unable to load the latest portfolio:": "Gagal memuat portofolio terbaru:",
  "Foto portofolio": "Foto portofolio",
  "UNTITLED FRAME": "TANPA JUDUL",
  "CAMERA": "KAMERA",
  "LENS": "LENSA",
  "FOCAL LENGTH": "PANJANG FOKUS",
  "SHUTTER": "KECEPATAN RANA",
  "APERTURE": "BUKAAN",
  "All Rights Reserved": "Seluruh Hak Dilindungi",
  "Langsung ke album": "Langsung ke album",
  "Website language": "Bahasa website",
  "Cari berdasarkan album atau kategori": "Cari berdasarkan album atau kategori",
  "CURRENT PHOTO": "FOTO AKTIF",
  "ALBUM TITLE": "JUDUL ALBUM",
  "PREVIEW": "PRATINJAU",
  "RELOAD ↗": "MUAT ULANG ↗"
 },
 "ja": {
  "Belum ada URL foto. Inisial nama akan ditampilkan.": "写真URLがありません。名前のイニシャルを表示します。",
  "URL tidak valid. Gunakan URL publik HTTPS dari ImageKit.": "無効なURLです。ImageKitの公開HTTPS URLを使用してください。",
  "Sedang memeriksa apakah foto bisa dibuka...": "写真にアクセスできるか確認しています…",
  "URL tidak berhasil dimuat. Periksa Copy URL, status publik, dan batas ukuran gambar di ImageKit.": "画像を読み込めません。公開設定、URL、ImageKitの容量制限を確認してください。",
  "Foto asli berhasil dimuat. Klik SIMPAN PERUBAHAN untuk menerapkannya.": "元画像を読み込みました。「変更を保存」で適用します。",
  "Foto berhasil dimuat memakai URL alternatif. Klik SIMPAN PERUBAHAN.": "代替URLから画像を読み込みました。「変更を保存」をクリックしてください。",
  "Mute ambient music": "環境音楽をミュート",
  "Play ambient music": "環境音楽を再生",
  "Daftar album masih dimuat. Coba lagi setelah beberapa saat.": "アルバムを読み込んでいます。少し待ってからお試しください。",
  "Connecting to Firebase…": "Firebaseに接続中…",
  "Loading your latest portfolio…": "最新のポートフォリオを読み込み中…",
  "Could not load the latest portfolio. Check your connection.": "最新のポートフォリオを読み込めません。接続を確認してください。",
  "Unable to load the latest portfolio:": "最新のポートフォリオを読み込めません：",
  "Foto portofolio": "ポートフォリオ写真",
  "UNTITLED FRAME": "タイトルなし",
  "CAMERA": "カメラ",
  "LENS": "レンズ",
  "FOCAL LENGTH": "焦点距離",
  "SHUTTER": "シャッター",
  "APERTURE": "絞り",
  "All Rights Reserved": "無断転載禁止",
  "Langsung ke album": "アルバムへ移動",
  "Website language": "サイトの言語",
  "Cari berdasarkan album atau kategori": "アルバム・カテゴリで検索",
  "CURRENT PHOTO": "表示中の写真",
  "ALBUM TITLE": "アルバム名",
  "PREVIEW": "プレビュー",
  "RELOAD ↗": "再読み込み ↗"
 }
};
// Revisi 12: profile frame controls and responsive navbar locale.
const PROFILE_FRAME_LOCALE = {
  en: {
    'Pengaturan frame foto profil': 'PROFILE PHOTO FRAME',
    'Preview perangkat': 'Preview device',
    'Desktop': 'Desktop',
    'Mobile': 'Mobile',
    'Ukuran frame desktop': 'Desktop frame size',
    'Ukuran frame HP': 'Mobile frame size',
    'Posisi foto horizontal': 'Horizontal photo position',
    'Posisi foto vertikal': 'Vertical photo position',
    'Frame menyesuaikan tinggi section; nama dan bio otomatis bergeser di bawah foto.': 'The section grows with the photo frame; your name and bio remain below it.',
    'RESET UKURAN FOTO ↺': 'RESET PHOTO FRAME ↺',
    'Gunakan URL foto HTTPS publik. Ukuran dan posisi frame bisa diatur melalui slider di bawah ini.': 'Use a public HTTPS image URL. Adjust frame size and cropping using the sliders below.'
  },
  id: {
    'Pengaturan frame foto profil': 'PENGATURAN FRAME FOTO PROFIL',
    'Preview perangkat': 'Preview perangkat',
    'Desktop': 'Desktop',
    'Mobile': 'HP',
    'Ukuran frame desktop': 'Ukuran frame desktop',
    'Ukuran frame HP': 'Ukuran frame HP',
    'Posisi foto horizontal': 'Posisi foto horizontal',
    'Posisi foto vertikal': 'Posisi foto vertikal',
    'Frame menyesuaikan tinggi section; nama dan bio otomatis bergeser di bawah foto.': 'Frame menyesuaikan tinggi section; nama dan bio otomatis bergeser di bawah foto.',
    'RESET UKURAN FOTO ↺': 'RESET UKURAN FOTO ↺',
    'Gunakan URL foto HTTPS publik. Ukuran dan posisi frame bisa diatur melalui slider di bawah ini.': 'Gunakan URL foto HTTPS publik. Ukuran dan posisi frame bisa diatur melalui slider di bawah ini.'
  },
  ja: {
    'Pengaturan frame foto profil': 'プロフィール写真フレーム設定',
    'Preview perangkat': 'プレビュー端末',
    'Desktop': 'デスクトップ',
    'Mobile': 'モバイル',
    'Ukuran frame desktop': 'デスクトップの写真サイズ',
    'Ukuran frame HP': 'モバイルの写真サイズ',
    'Posisi foto horizontal': '写真の横位置',
    'Posisi foto vertikal': '写真の縦位置',
    'Frame menyesuaikan tinggi section; nama dan bio otomatis bergeser di bawah foto.': '写真サイズに合わせてセクションが広がり、名前と紹介文は写真の下に表示されます。',
    'RESET UKURAN FOTO ↺': '写真フレームをリセット ↺',
    'Gunakan URL foto HTTPS publik. Ukuran dan posisi frame bisa diatur melalui slider di bawah ini.': '公開HTTPS画像URLを使用してください。下のスライダーで写真の大きさと位置を調整できます。'
  }
};
for (const lang of LANGUAGES) Object.assign(EXTRA_ADMIN_LOCALE[lang], PROFILE_FRAME_LOCALE[lang]);
function tx(key) { return EXTRA_ADMIN_LOCALE[state.language]?.[key] ?? ADMIN_LOCALE[state.language]?.[key] ?? ADMIN_LOCALE.en[key] ?? key; }
function translateSystemMessage(message) {
  if (typeof message !== 'string') return message;
  for (const original of SYSTEM_MESSAGE_KEYS) {
    if (message.includes(original)) message = message.split(original).join(tx(original));
  }
  return message;
}
const SYSTEM_MESSAGE_KEYS = Object.keys(ADMIN_LOCALE.id).filter(k => k.length > 9).sort((a,b)=>b.length-a.length);
function refreshUiLocale() {
  document.querySelectorAll('[data-l10n]').forEach(node=>{node.textContent=tx(node.dataset.l10n);});
  document.querySelectorAll('[data-l10n-aria]').forEach(node=>node.setAttribute('aria-label',tx(node.dataset.l10nAria)));
  document.querySelectorAll('[data-l10n-title]').forEach(node=>node.title=tx(node.dataset.l10nTitle));
  document.querySelectorAll('[data-l10n-placeholder]').forEach(node=>node.placeholder=tx(node.dataset.l10nPlaceholder));
  // Dynamic modal headings are regenerated when a language is switched mid-edit.
  if (!el('albumFormModal').hidden) el('albumFormTitle').textContent = el('albumId').value ? tx('EDIT ALBUM') : tx('TAMBAH ALBUM');
  if (!el('photoFormModal').hidden) el('photoFormTitle').textContent = el('photoId').value ? tx('EDIT FOTO') : tx('TAMBAH FOTO');
  if (!el('highlightModal').hidden) el('highlightModalTitle').textContent = el('highlightIndex').value === 'new' ? tx('TAMBAH HIGHLIGHT') : `${tx('EDIT HIGHLIGHT')} ${String(Number(el('highlightIndex').value)+1).padStart(2,'0')}`;
  // Existing toast/login error may be from a different language; new messages use current language.
  if (!el('siteModal').hidden && uiTextEditorDraft && Object.keys(uiTextEditorDraft).length) {
    captureUiTextLocale();renderUiTextFields(uiTextEditorLanguage);
  }
}
const UI_TEXT_FIELDS = [
  ['NAVBAR', [['navHome','Home menu'],['navAlbums','Albums menu'],['navAbout','About menu'],['navContact','Contact menu'],['featuredHighlights','Label highlight kanan'],['scrollDiscover','Scroll label']]],
  ['PROFILE & ALBUMS', [['behindLens','Label profil'],['collection','Label di atas Selected Albums'],['selected','Judul album - kata pertama'],['albums','Judul album - kata kedua'],['albumsSubtitle','Subjudul album'],['selectedWork','Label setiap kartu highlight'],['viewMoreAlbums','Tombol buka semua album'],['collapseAlbums','Tombol collapse'],['loadMore','Tombol Load More'],['albumFootnote','Catatan bawah album'],['all','Semua kategori'],['results','Jumlah album (gunakan {shown} dan {total})'],['albumEmpty','Judul album kosong'],['albumEmptyText','Deskripsi album kosong'],['resetFilter','Tombol reset filter'],['searchPlaceholder','Placeholder pencarian']]],
  ['SHOWCASE & CONTACT', [['create','Tombol showcase'],['contactEyebrow','Label contact'],['contactBody','Deskripsi contact'],['letsTalk','Tombol email'],['instagramLabel','Label Instagram'],['footerDescriptor','Deskripsi footer'],['rights','Teks copyright']]],
  ['GALERI & TOMBOL', [['photo','Singular foto'],['photos','Plural foto'],['noExif','Keterangan jika tidak ada EXIF'],['noPhotos','Album tanpa foto'],['albumExample','Label album demo'],['editProfile','Tombol edit profil'],['editAlbum','Tombol edit album'],['addAlbum','Tombol tambah album'],['addPhoto','Tombol tambah foto'],['addHighlight','Tombol tambah highlight'],['editSite','Tombol edit site'],['viewPhoto','Teks hover foto'],['deleteAlbum','Tombol hapus album'],['editPhoto','Tombol edit foto'],['deletePhoto','Tombol hapus foto']]]
];
const ALL_UI_TEXT_KEYS = UI_TEXT_FIELDS.flatMap(([,fields]) => fields.map(([key]) => key));
const TYPOGRAPHY_RULES = {
  tySmall:[11,20,13],tyBody:[13,24,16],tyNav:[11,20,13],tyButton:[11,19,13],
  tyAlbum:[20,46,28],tySection:[42,102,72],tyHero:[75,180,144],
  tyStory:[64,156,112],tyContact:[50,136,96]
};
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
const clampRange = (value, rule) => Math.min(rule[1], Math.max(rule[0], Number.isFinite(Number(value)) ? Number(value) : rule[2]));

// Revisi 08 — Givi favicon derived from the user's original logo.
// Static favicon.png is a fallback; this PNG is repainted whenever the
// accent changes (including live preview and Firestore onSnapshot updates).
// We use the distinctive "g" monogram for legibility in tiny browser tabs.
const GIVI_FAVICON_PATH = "M299,4 L283,6 L263,13 L247,24 L237,34 L208,17 L181,8 L163,5 L125,5 L108,8 L86,15 L59,30 L33,54 L19,74 L8,98 L2,121 L0,137 L1,165 L5,185 L18,217 L34,240 L49,255 L69,269 L95,280 L115,284 L146,284 L165,280 L184,272 L204,258 L219,241 L223,239 L223,284 L216,316 L204,336 L182,355 L163,363 L147,366 L132,366 L116,363 L97,355 L83,345 L70,331 L61,315 L10,357 L25,380 L42,397 L63,412 L89,424 L120,431 L145,432 L178,427 L205,417 L231,401 L253,380 L268,359 L282,327 L289,287 L289,137 L285,111 L278,91 L278,84 L283,73 L291,66 L299,63Z M134,68 L163,69 L175,73 L191,82 L210,102 L221,128 L223,144 L221,163 L211,186 L189,209 L177,216 L162,221 L130,221 L117,217 L102,209 L87,195 L79,184 L73,172 L69,156 L70,128 L81,102 L99,83 L108,77Z";
const faviconByAccent = new Map();
let appliedFaviconAccent = null;
function applyGiviFavicon(accent) {
  const link = document.getElementById('giviFavicon');
  if (!link || appliedFaviconAccent === accent) return;
  try {
    if (!faviconByAccent.has(accent)) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 128;
      const context = canvas.getContext('2d');
      if (!context || typeof Path2D === 'undefined') throw new Error('Canvas Path2D unavailable');
      // Svg viewBox: 64x64. Original mark bounds: 300x434.
      context.scale(2, 2);
      context.translate(12.7, 4);
      context.scale(0.129, 0.129);
      context.fillStyle = accent;
      context.fill(new Path2D(GIVI_FAVICON_PATH), 'evenodd');
      faviconByAccent.set(accent, canvas.toDataURL('image/png'));
    }
    link.type = 'image/png';
    link.href = faviconByAccent.get(accent);
    appliedFaviconAccent = accent;
  } catch (error) {
    // SVG data URI fallback still follows the theme if PNG canvas is unavailable.
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="${accent}" fill-rule="evenodd" transform="translate(12.7 4) scale(.129)"><path d="${GIVI_FAVICON_PATH}"/></g></svg>`;
    link.type = 'image/svg+xml';
    link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
    appliedFaviconAccent = accent;
  }
}

function applyAppearance(accent = state.site.accentColor, typography = state.site.typography) {
  const hex = HEX_COLOR.test(String(accent)) ? String(accent).toUpperCase() : '#E11D48';
  const root = document.documentElement;
  root.style.setProperty('--accent', hex);
  const rgb = [1,3,5].map(x => parseInt(hex.slice(x,x+2),16));
  root.style.setProperty('--accent-rgb', rgb.join(' '));
  applyGiviFavicon(hex);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content','#0B0E14');
  for (const [key, rule] of Object.entries(TYPOGRAPHY_RULES)) {
    root.style.setProperty('--'+key, `${clampRange(typography?.[key] ?? rule[2],rule)}px`);
  }
}
function renderUiTextFields(language) {
  const container = el('siteUiTextFields');
  const dict = uiTextEditorDraft[language] || {};
  container.innerHTML = UI_TEXT_FIELDS.map(([group,fields]) =>
    `<fieldset><legend>${escapeHtml(tx(group))}</legend><div class="ui-text-fields__grid">${fields.map(([key,label]) => {
      const current = dict[key] ?? TRANSLATIONS[language]?.[key] ?? TRANSLATIONS.en[key] ?? '';
      return `<label>${escapeHtml(tx(label))}<textarea rows="1" data-ui-key="${escapeHtml(key)}" spellcheck="true">${escapeHtml(current)}</textarea></label>`;
    }).join('')}</div></fieldset>`
  ).join('');
}
let uiTextEditorDraft = {};
let uiTextEditorLanguage = 'en';
function captureUiTextLocale() {
  const draft = uiTextEditorDraft[uiTextEditorLanguage] || {};
  el('siteUiTextFields').querySelectorAll('[data-ui-key]').forEach(field => {
    draft[field.dataset.uiKey] = field.value;
  });
  uiTextEditorDraft[uiTextEditorLanguage] = draft;
}
function switchUiTextLocale(language) {
  uiTextEditorLanguage = LANGUAGES.includes(language) ? language : 'en';
  el('siteUiTextLanguage').value = uiTextEditorLanguage;
  renderUiTextFields(uiTextEditorLanguage);
}
const t = (key) => state.site?.uiText?.[state.language]?.[key] || TRANSLATIONS[state.language]?.[key] || TRANSLATIONS.en[key] || key;
function translateContent(item, key) {
  const localized = item?.translations?.[state.language]?.[key];
  return typeof localized === 'string' && localized.trim() ? localized : (item?.[key] ?? '');
}
function formatted(key, vars = {}) {
  return t(key).replace(/\{(\w+)\}/g, (_,name) => String(vars[name] ?? ''));
}
function applyLanguage(shouldRender = true) {
  document.documentElement.lang = state.language;
  el('languageSelect').value = state.language;
  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  const empty = el('albumEmpty');
  if (empty) {
    const title = empty.querySelector('h3');
    const description = empty.querySelector('p');
    if (title) title.textContent = t('albumEmpty');
    if (description) description.textContent = t('albumEmptyText');
  }
  el('searchInput').placeholder = t('searchPlaceholder');
  refreshUiLocale();
  refreshContactsLocale();
  document.documentElement.style.setProperty('--view-photo-label', JSON.stringify(t('viewPhoto')));
  if (shouldRender) {
    renderBrandAndStory();
    setSlide(state.activeSlide, false);
    renderAlbums();
    if (!el('galleryModal').hidden) renderGallery();
    if (!el('lightboxModal').hidden) renderLightbox();
  }
}
function setLanguage(value, explicit = true) {
  if (!LANGUAGES.includes(value)) return;
  state.language = value;
  if (explicit) {
    state.languageExplicit = true;
    try { window.localStorage.setItem('givi-shashin-language', value); } catch { /* storage optional */ }
  }
  applyLanguage();
}
const clampSeconds = (value) => Math.max(0, Math.min(120, Number(value) || 0));
let heroAutoTimer = null;
function resetAutoSlide() {
  clearInterval(heroAutoTimer);
  heroAutoTimer = null;
  const seconds = clampSeconds(state.site.autoSlideSeconds ?? 6);
  if (!state.booted || seconds === 0 || getHighlights().length < 2 || document.hidden ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  heroAutoTimer = window.setInterval(() => {
    setSlide((state.activeSlide + 1) % getHighlights().length);
  }, seconds * 1000);
}
function updateHighlightWindow(delta) {
  const count = getHighlights().length;
  if (window.matchMedia('(max-width: 620px)').matches) {
    setSlide((state.activeSlide + delta + count) % count);
    resetAutoSlide();
    return;
  }
  const max = Math.max(0, count - 3);
  state.highlightOffset = Math.max(0, Math.min(max, state.highlightOffset + delta));
  // Make a newly revealed highlight active, so navigation provides immediate feedback.
  if (state.activeSlide < state.highlightOffset || state.activeSlide >= state.highlightOffset + 3) {
    setSlide(delta < 0 ? state.highlightOffset : Math.min(count - 1, state.highlightOffset + 2));
  } else renderHighlights();
  resetAutoSlide();
}
function ensureActiveVisible() {
  const total = getHighlights().length;
  const max = Math.max(0,total - 3);
  if (state.activeSlide < state.highlightOffset) state.highlightOffset = state.activeSlide;
  if (state.activeSlide >= state.highlightOffset + 3) state.highlightOffset = state.activeSlide - 2;
  state.highlightOffset = Math.max(0, Math.min(max, state.highlightOffset));
}
let wheelThrottleAt = 0;
function onHighlightWheel(event) {
  if (getHighlights().length <= 3 || Math.abs(event.deltaY) < 2) return;
  const direction = Math.sign(event.deltaY);
  const max = getHighlights().length - 3;
  if ((direction < 0 && state.highlightOffset <= 0) || (direction > 0 && state.highlightOffset >= max)) return;
  event.preventDefault();
  if (performance.now() - wheelThrottleAt < 350) return;
  wheelThrottleAt = performance.now();
  updateHighlightWindow(direction);
}
function finishBoot(warning = '') {
  if (state.booted) return;
  state.booted = true;
  if (warning) console.warn('[Givi Shashin]', warning);
  applyLanguage(false);
  applyAppearance();
  configureAmbientAudio();
  renderBrandAndStory();
  setSlide(Math.min(state.activeSlide, getHighlights().length - 1),true);
  renderAlbums();
  updateAdminUi();
  resetAutoSlide();
  startCarouselAnimation();
  const loader = el('bootScreen');
  document.body.classList.remove('is-booting');
  loader.hidden = true;
  onScroll();
}
function setBootMessage(message) {
  const node = el('bootMessage');
  if (node) node.textContent = tx(message);
}

const ALBUM_PAGE_SIZE = 8;

const state = {
  site: structuredClone(DEFAULT_SITE),
  albums: [], // Empty Firestore collection => visual demo albums (not saved).
  user: null,
  admin: false,
  firebaseReady: false,
  albumsLoaded: false,
  activeSlide: 0,
  highlightOffset: 0,
  language: 'en',
  languageExplicit: false,
  booted: false,
  activeAlbumId: null,
  activePhotoIndex: 0,
  currentCategory: 'ALL',
  currentQuery: '',
  visibleAlbumCount: ALBUM_PAGE_SIZE,
  albumsExpanded: false,
  albumCarouselHover: false,
  albumCarouselDrag: false,
  modalStack: [],
  lastFocus: null,
  backgroundSlot: 0
};
const firebase = { auth: null, db: null, authApi: null, fs: null, unsubscribers: [] };
const el = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));

// HTTPS-only URL guard: blocks javascript:, data:, and insecure image sources.
function safeUrl(raw, fallback = '') {
  try {
    const url = new URL(String(raw ?? '').trim());
    return url.protocol === 'https:' ? url.href : fallback;
  } catch { return fallback; }
}

// Use the public original first, everywhere. Transformations are a secondary
// candidate only (not forced), because ImageKit can reject transformations of
// high-resolution originals even when its unmodified URL works.
function originalImageUrl(rawUrl) {
  const input = safeUrl(rawUrl);
  if (!input) return '';
  const url = new URL(input);
  if (url.hostname.toLowerCase() !== 'ik.imagekit.io') return url.href;
  url.searchParams.delete('tr');
  // ImageKit also supports path-based transformations: /tr:w-600,q-80/...
  url.pathname = url.pathname.replace(/\/tr:[^/]+(?=\/)/g, '');
  return url.href;
}

// Revisi 11 — dynamic contact list. Existing installations with legacy
// contactEmail/instagramUrl retain those entries until the admin saves changes.
const CONTACT_WORDS = {
  en: {editorHeading:'CONTACT MANAGEMENT',editorHint:'Add, remove or reorder contact methods. Display values and click actions are configurable.',addContact:'ADD CONTACT',editorLimit:'The first 3 contacts are displayed. Show More opens the full contact list.',type:'Type',label:'Label',value:'Address / Number / URL',action:'Click action',target:'Optional target URL',moveUp:'Move up',moveDown:'Move down',remove:'Remove contact',auto:'Automatic',link:'Open hyperlink',whatsapp:'Open WhatsApp',copy:'Copy to clipboard',none:'No action',email:'Email',instagram:'Instagram',phone:'Phone / WhatsApp',website:'Website',behance:'Behance',pinterest:'Pinterest',youtube:'YouTube',tiktok:'TikTok',linkedin:'LinkedIn',custom:'Custom',showMore:'SHOW MORE',allContacts:'ALL CONTACTS',moreEyebrow:'CONNECT WITH ME',copied:'Copied to clipboard',copyFailed:'Unable to copy. Please copy manually.',invalidContact:'Please check contact details and HTTPS URLs.',maxContacts:'Maximum 50 contact methods.',noContacts:'No contact methods available yet.',visitContact:'Open contact',copyContact:'Copy contact',noAction:'No action configured'},
  id: {editorHeading:'KELOLA KONTAK',editorHint:'Tambah, hapus, atau atur urutan kontak. Atur informasi yang tampil dan aksi saat diklik.',addContact:'TAMBAH KONTAK',editorLimit:'Tiga kontak pertama ditampilkan. Show More membuka seluruh daftar kontak.',type:'Jenis',label:'Nama kontak',value:'Alamat / Nomor / URL',action:'Aksi saat diklik',target:'URL tujuan (opsional)',moveUp:'Naikkan',moveDown:'Turunkan',remove:'Hapus kontak',auto:'Otomatis',link:'Buka hyperlink',whatsapp:'Buka WhatsApp',copy:'Salin ke clipboard',none:'Tanpa aksi',email:'Email',instagram:'Instagram',phone:'Telepon / WhatsApp',website:'Website',behance:'Behance',pinterest:'Pinterest',youtube:'YouTube',tiktok:'TikTok',linkedin:'LinkedIn',custom:'Lainnya',showMore:'LIHAT LAINNYA',allContacts:'SEMUA KONTAK',moreEyebrow:'HUBUNGI SAYA',copied:'Berhasil disalin',copyFailed:'Gagal menyalin. Silakan salin manual.',invalidContact:'Periksa kembali informasi kontak dan URL HTTPS.',maxContacts:'Maksimal 50 metode kontak.',noContacts:'Belum ada kontak.',visitContact:'Buka kontak',copyContact:'Salin kontak',noAction:'Tidak ada aksi'},
  ja: {editorHeading:'連絡先の管理',editorHint:'連絡先の追加・削除・並べ替え、表示内容とクリック時の操作を設定できます。',addContact:'連絡先を追加',editorLimit:'最初の3件を表示し、残りは「もっと見る」から開けます。',type:'種類',label:'表示名',value:'メール・電話番号・URL',action:'クリック時の操作',target:'リンク先URL（任意）',moveUp:'上へ',moveDown:'下へ',remove:'削除',auto:'自動',link:'リンクを開く',whatsapp:'WhatsAppを開く',copy:'クリップボードにコピー',none:'操作なし',email:'メール',instagram:'Instagram',phone:'電話 / WhatsApp',website:'ウェブサイト',behance:'Behance',pinterest:'Pinterest',youtube:'YouTube',tiktok:'TikTok',linkedin:'LinkedIn',custom:'カスタム',showMore:'もっと見る',allContacts:'すべての連絡先',moreEyebrow:'お問い合わせ',copied:'コピーしました',copyFailed:'コピーできませんでした。手動でコピーしてください。',invalidContact:'入力内容とHTTPSのリンクを確認してください。',maxContacts:'連絡先は最大50件です。',noContacts:'連絡先が登録されていません。',visitContact:'連絡先を開く',copyContact:'コピー',noAction:'アクションなし'}
};
const CONTACT_TYPES = ['email','instagram','phone','website','behance','pinterest','youtube','tiktok','linkedin','custom'];
const CONTACT_ACTIONS = ['auto','link','whatsapp','copy','none'];
let contactEditorDraft = [];
let contactIdSequence = 0;
const ct = key => CONTACT_WORDS[state.language]?.[key] || CONTACT_WORDS.en[key] || key;
const contactId = () => `contact-${Date.now().toString(36)}-${(++contactIdSequence).toString(36)}`;
const isEmailAddress = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
const cleanPhone = value => String(value || '').replace(/[^0-9]/g,'');
function contactUrl(value) {
  const raw = String(value||'').trim();
  if (!raw) return '';
  const input = /^https:\/\//i.test(raw) ? raw : /^(?:[a-z0-9-]+\.)+[a-z]{2,}(?:[\/:?#]|$)/i.test(raw) ? `https://${raw}` : '';
  return input ? safeUrl(input) : '';
}
function validContact(raw) {
  const type = CONTACT_TYPES.includes(raw?.type) ? raw.type : 'custom';
  const action = CONTACT_ACTIONS.includes(raw?.action) ? raw.action : 'auto';
  return {id:String(raw?.id||contactId()).slice(0,80),type,label:String(raw?.label||'').trim().slice(0,90),value:String(raw?.value||'').trim().slice(0,250),action,target:String(raw?.target||'').trim().slice(0,600)};
}
function getContacts(site = state.site) {
  if (Array.isArray(site.contacts)) return site.contacts.slice(0,50).map(validContact);
  const legacy=[];
  if (isEmailAddress(site.contactEmail)) legacy.push(validContact({id:'legacy-email',type:'email',label:'Email',value:site.contactEmail,action:'auto'}));
  if (contactUrl(site.instagramUrl)) legacy.push(validContact({id:'legacy-instagram',type:'instagram',label:'Instagram',value:site.instagramUrl,action:'auto'}));
  return legacy;
}
const typeIcon = type => ({email:'✉',instagram:'◎',phone:'◌',website:'↗',behance:'Bē',pinterest:'P',youtube:'▶',tiktok:'♪',linkedin:'in',custom:'↗'}[type]||'↗');
function contactDestination(item) {
  const value=String(item.value||'').trim();
  const target=contactUrl(item.target);
  if (item.action === 'none') return {kind:'none'};
  if (item.action === 'copy') return {kind:'copy',value};
  if (item.action === 'whatsapp') {
    if (target) return {kind:'link',url:target};
    const digits = cleanPhone(value);
    return digits.length>=8 && digits.length<=15 ? {kind:'link',url:`https://wa.me/${digits}`} : {kind:'copy',value};
  }
  if (item.action === 'link') {
    const url=target || contactUrl(value);
    return url ? {kind:'link',url} : {kind:'none'};
  }
  if (item.type === 'email') {
    return isEmailAddress(value) ? {kind:'mail',url:`mailto:${value}`} : {kind:'none'};
  }
  if (item.type === 'phone') {
    return target ? {kind:'link',url:target} : {kind:'copy',value};
  }
  const url = target || contactUrl(value);
  return url ? {kind:'link',url} : {kind:'none'};
}
function contactHtml(item) {
  const label=item.label || ct(item.type);
  const action=contactDestination(item);
  const inner=`<span class="contact-entry__icon" aria-hidden="true">${escapeHtml(typeIcon(item.type))}</span><span class="contact-entry__text"><strong>${escapeHtml(label)}</strong><small>${escapeHtml(item.value)}</small></span>${action.kind==='link'||action.kind==='mail'?'<span class="contact-entry__arrow" aria-hidden="true">↗</span>':action.kind==='copy'?'<span class="contact-entry__arrow" aria-hidden="true">⧉</span>':''}`;
  if (action.kind==='link'||action.kind==='mail') return `<a class="contact-entry" href="${escapeHtml(action.url)}" ${action.kind==='link'?'target="_blank" rel="noopener noreferrer"':''} aria-label="${escapeHtml(label)}: ${escapeHtml(item.value)}">${inner}</a>`;
  if (action.kind==='copy') return `<button class="contact-entry" type="button" data-copy-contact="${escapeHtml(item.value)}" aria-label="${escapeHtml(ct('copyContact'))}: ${escapeHtml(item.value)}">${inner}</button>`;
  return `<div class="contact-entry contact-entry--static">${inner}</div>`;
}
function renderContacts() {
  const contacts=getContacts();
  el('publicContactList').innerHTML=contacts.slice(0,3).map(contactHtml).join('');
  el('allContactList').innerHTML=contacts.map(contactHtml).join('') || `<p class="field-hint">${escapeHtml(ct('noContacts'))}</p>`;
  const more=el('contactShowMore');
  more.hidden=contacts.length<=3;
  el('contactShowMoreLabel').textContent=`${ct('showMore')} (${contacts.length-3})`;
}
function contactEditorOption(value, selected, text) {
  return `<option value="${escapeHtml(value)}" ${value===selected?'selected':''}>${escapeHtml(text)}</option>`;
}
function renderContactEditor() {
  el('contactEditor').innerHTML=contactEditorDraft.map((contact,index)=>`<fieldset class="contact-editor__item" data-contact-index="${index}">
   <legend>${String(index+1).padStart(2,'0')} · ${escapeHtml(contact.label || ct(contact.type))}</legend>
   <div class="contact-editor__row"><label>${escapeHtml(ct('type'))}<select data-contact-field="type">${CONTACT_TYPES.map(k=>contactEditorOption(k,contact.type,ct(k))).join('')}</select></label>
   <label>${escapeHtml(ct('label'))}<input type="text" maxlength="90" data-contact-field="label" value="${escapeHtml(contact.label)}" placeholder="${escapeHtml(ct(contact.type))}"></label></div>
   <label>${escapeHtml(ct('value'))}<input type="text" maxlength="250" data-contact-field="value" value="${escapeHtml(contact.value)}" placeholder="name@example.com / +62 8... / https://..."></label>
   <div class="contact-editor__row"><label>${escapeHtml(ct('action'))}<select data-contact-field="action">${CONTACT_ACTIONS.map(k=>contactEditorOption(k,contact.action,ct(k))).join('')}</select></label>
   <label>${escapeHtml(ct('target'))}<input type="text" maxlength="600" data-contact-field="target" value="${escapeHtml(contact.target)}" placeholder="https://wa.me/... / https://..."></label></div>
   <div class="contact-editor__actions"><button type="button" data-contact-order="-1" data-contact-index="${index}" ${index===0?'disabled':''} aria-label="${escapeHtml(ct('moveUp'))}">↑ ${escapeHtml(ct('moveUp'))}</button><button type="button" data-contact-order="1" data-contact-index="${index}" ${index===contactEditorDraft.length-1?'disabled':''} aria-label="${escapeHtml(ct('moveDown'))}">↓ ${escapeHtml(ct('moveDown'))}</button><button type="button" class="contact-editor__remove" data-contact-remove="${index}" aria-label="${escapeHtml(ct('remove'))}">− ${escapeHtml(ct('remove'))}</button></div>
  </fieldset>`).join('');
}
function captureContactEditor() {
  el('contactEditor').querySelectorAll('[data-contact-index].contact-editor__item').forEach(item=>{
    const index=Number(item.dataset.contactIndex);
    const entry=contactEditorDraft[index];
    if (!entry) return;
    item.querySelectorAll('[data-contact-field]').forEach(input=>entry[input.dataset.contactField]=input.value);
  });
}
function validateContacts(contacts) {
  for (const item of contacts) {
    if (!item.value) return false;
    if (item.type==='email' && !isEmailAddress(item.value) && item.action==='auto') return false;
    if (item.target && !contactUrl(item.target)) return false;
    if (['link'].includes(item.action) && !contactUrl(item.target || item.value)) return false;
    if (item.action==='auto' && item.type!=='email' && item.type!=='phone' && !contactUrl(item.target || item.value)) return false;
  }
  return true;
}
function refreshContactsLocale() {
  document.querySelectorAll('[data-contact-i18n]').forEach(node=>{node.textContent=ct(node.dataset.contactI18n)});
  if (el('siteModal') && !el('siteModal').hidden) { captureContactEditor();renderContactEditor(); }
  renderContacts();
}
async function copyContact(value) {
  try {
    if (!navigator.clipboard?.writeText) throw Error('Clipboard unavailable');
    await navigator.clipboard.writeText(String(value||''));
    toast(ct('copied'));
  } catch {
    // Some embedded browsers (e.g. in-app webviews) restrict the clipboard.
    toast(`${ct('copyFailed')} ${value}`,true);
  }
}

function imagekitUrl(rawUrl, mode = 'thumb') {
  const original = originalImageUrl(rawUrl);
  if (!original) return '';
  const url = new URL(original);
  if (url.hostname.toLowerCase() === 'ik.imagekit.io') {
    url.searchParams.set('tr', mode === 'large' ? 'w-1800,q-90' : 'w-600,q-80');
  }
  return url.href;
}
function imageCandidates(rawUrl, mode = 'thumb') {
  const raw = safeUrl(rawUrl);
  if (!raw) return [];
  const original = originalImageUrl(raw);
  const list = [original, raw];
  if (new URL(raw).hostname.toLowerCase() === 'ik.imagekit.io') {
    list.push(imagekitUrl(original, mode));
  }
  return [...new Set(list.filter(Boolean))];
}
// Local placeholder is shown only if *all* provider URLs fail. It is not uploaded
// to Firestore and does not replace the user's saved image URL.
const IMAGE_FALLBACK = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><rect width="640" height="480" fill="#182131"/><path d="M120 348l114-120 75 81 99-111 112 150" fill="none" stroke="#526074" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="208" cy="139" r="29" fill="#526074"/><text x="320" y="408" fill="#94A3B8" font-family="Arial,sans-serif" text-anchor="middle" font-size="24" letter-spacing="3">IMAGE UNAVAILABLE</text></svg>'
);

function setResilientImage(element, rawUrl, mode = 'thumb') {
  const raw = safeUrl(rawUrl);
  const candidates = imageCandidates(raw, mode);
  element.dataset.imageSource = raw;
  element.dataset.imageMode = mode;
  element.dataset.imageAttempt = '0';
  element.src = candidates[0] || IMAGE_FALLBACK;
}
function resilientImageAttrs(rawUrl, mode = 'thumb') {
  const source = safeUrl(rawUrl);
  const first = imageCandidates(source, mode)[0] || IMAGE_FALLBACK;
  return `src="${escapeHtml(first)}" data-image-source="${escapeHtml(source)}" data-image-mode="${mode}" data-image-attempt="0"`;
}
// Capturing error events also handles images inserted later by renderAlbums /
// renderGallery. A source is never retried twice, so broken links cannot loop.
function onImageError(event) {
  const node = event.target;
  if (!(node instanceof HTMLImageElement) || !node.hasAttribute('data-image-source')) return;
  const candidates = imageCandidates(node.dataset.imageSource, node.dataset.imageMode || 'thumb');
  const nextIndex = Number(node.dataset.imageAttempt || 0) + 1;
  if (nextIndex < candidates.length) {
    node.dataset.imageAttempt = String(nextIndex);
    node.src = candidates[nextIndex];
    return;
  }
  console.warn('[Givi Shashin] URL gambar tidak tersedia:', node.dataset.imageSource);
  node.removeAttribute('data-image-source');
  node.src = IMAGE_FALLBACK;
}

function loadImageUrl(rawUrl, mode = 'large', fallbackUrl = '') {
  const candidates = [...new Set([...imageCandidates(rawUrl, mode), ...imageCandidates(fallbackUrl, mode)])];
  return new Promise(resolve => {
    let index = 0;
    const attempt = () => {
      if (index >= candidates.length) { resolve(''); return; }
      const candidate = candidates[index++];
      const image = new Image();
      image.onload = () => resolve(candidate);
      image.onerror = attempt;
      image.src = candidate;
    };
    attempt();
  });
}

const e = escapeHtml;
const albumsToDisplay = () => state.albums.length ? state.albums : (state.site.albumsInitialized ? [] : DEMO_ALBUMS);
const isDemoAlbum = (album) => album.id.startsWith('demo-') && !state.albums.some((a) => a.id === album.id);
const bySortOrder = (a,b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) || String(a.title).localeCompare(String(b.title));
const getAlbum = (id) => albumsToDisplay().find((a) => a.id === id);
const normalizedPhotos = (album) => Array.isArray(album?.photos) ? album.photos : [];
const capitalizeId = (index) => String(index + 1).padStart(2, '0');

function toast(message, isError = false) {
  message = translateSystemMessage(message);
  const target = el('toast');
  target.textContent = message;
  target.classList.toggle('is-error', isError);
  target.hidden = false;
  clearTimeout(toast.timeout);
  toast.timeout = setTimeout(() => { target.hidden = true; }, 4400);
}

function setHeadline(id, text) {
  // Only explicit line breaks from admin content become <br> markup.
  const clean = String(text || '').trim().replace(/[.!]+$/, '');
  el(id).innerHTML = clean.split(/\r?\n/).map(e).join('<br>') + '<span class="title-period">.</span>';
}

// Profile framing is persisted in site_settings/main and kept independent of typography.
const PROFILE_FRAME_DEFAULTS = Object.freeze({
  profilePhotoSizeDesktop: 140,
  profilePhotoSizeMobile: 116,
  profilePhotoPositionX: 50,
  profilePhotoPositionY: 35
});
const PROFILE_FRAME_LIMITS = Object.freeze({
  profilePhotoSizeDesktop: [80,240],
  profilePhotoSizeMobile: [70,180],
  profilePhotoPositionX: [0,100],
  profilePhotoPositionY: [0,100]
});
function profileSetting(value,key) {
  const [low,high] = PROFILE_FRAME_LIMITS[key];
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(high,Math.max(low,Math.round(n))) : PROFILE_FRAME_DEFAULTS[key];
}
function getProfileFrameValues(site=state.site) {
  return Object.fromEntries(Object.keys(PROFILE_FRAME_DEFAULTS).map(key=>[
    key, profileSetting(site?.[key] ?? PROFILE_FRAME_DEFAULTS[key],key)
  ]));
}
function applyProfileFrame(site=state.site) {
  const settings=getProfileFrameValues(site);
  const strip=el('profile');
  strip.style.setProperty('--profile-size-desktop',`${settings.profilePhotoSizeDesktop}px`);
  strip.style.setProperty('--profile-size-mobile',`${settings.profilePhotoSizeMobile}px`);
  strip.style.setProperty('--profile-position-x',`${settings.profilePhotoPositionX}%`);
  strip.style.setProperty('--profile-position-y',`${settings.profilePhotoPositionY}%`);
}
function syncProfileFrameEditor(settings=state.site) {
  const values=getProfileFrameValues(settings);
  for(const [key,value] of Object.entries(values)) el('siteForm').elements.namedItem(key).value=value;
  updateProfileFramePreview();
}
function updateProfileFramePreview() {
  const form=el('siteForm');
  const values=Object.fromEntries(Object.keys(PROFILE_FRAME_DEFAULTS).map(key=>[
    key,profileSetting(form.elements.namedItem(key).value,key)
  ]));
  const device=el('profileFramePreviewDevice').value;
  const size=device==='mobile'?values.profilePhotoSizeMobile:values.profilePhotoSizeDesktop;
  const avatar=el('profileFrameLiveAvatar');
  avatar.style.width=`${size}px`;
  avatar.style.height=`${size}px`;
  avatar.style.setProperty('--profile-position-x',`${values.profilePhotoPositionX}%`);
  avatar.style.setProperty('--profile-position-y',`${values.profilePhotoPositionY}%`);
  el('profileSizeDesktopOut').textContent=`${values.profilePhotoSizeDesktop} px`;
  el('profileSizeMobileOut').textContent=`${values.profilePhotoSizeMobile} px`;
  el('profilePositionXOut').textContent=`${values.profilePhotoPositionX}%`;
  el('profilePositionYOut').textContent=`${values.profilePhotoPositionY}%`;
  const name=String(form.elements.namedItem('profileName').value||state.site.profileName||'GIVI SHASHIN');
  el('profileFrameLiveName').textContent=name;
  const initials=name.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'GS';
  el('profileFrameLiveInitials').textContent=initials;
  el('profileFrameLiveRole').textContent=form.elements.namedItem('profileRole').value||'PHOTOGRAPHER';
  el('profileFrameLiveBio').textContent=form.elements.namedItem('profileBio').value||'';
}
// Profile uses the same robust original-first loader as every other image.
// The initials appear only when neither the original nor the optional fallback works.
let avatarLoadVersion = 0;
function renderProfile() {
  const site = state.site;
  applyProfileFrame(site);
  const name = String(site.profileName || DEFAULT_SITE.profileName).trim();
  el('profileName').textContent = name;
  el('profileRole').textContent = translateContent(site, 'profileRole') || DEFAULT_SITE.profileRole;
  el('profileBio').textContent = translateContent(site, 'profileBio') || DEFAULT_SITE.profileBio;
  const initials = name.split(/\s+/).filter(Boolean).slice(0,2)
    .map(part => part[0]).join('').toUpperCase() || 'ME';
  const placeholder = el('profileAvatarPlaceholder');
  const avatar = el('profileAvatar');
  placeholder.textContent = initials;
  avatar.alt = `Foto profil ${name}`;
  const inputUrl = safeUrl(site.profilePhotoUrl);
  if (avatar.dataset.profileSource === inputUrl) return;
  avatar.dataset.profileSource = inputUrl;
  const version = ++avatarLoadVersion;
  avatar.hidden = true;
  placeholder.hidden = false;
  avatar.removeAttribute('src');
  if (!inputUrl) return;
  loadImageUrl(inputUrl, 'thumb').then(url => {
    if (version !== avatarLoadVersion) return;
    if (!url) {
      console.warn('[Givi Shashin] Foto profil tidak bisa dimuat:', inputUrl);
      return;
    }
    avatar.src = url;
    avatar.hidden = false;
    placeholder.hidden = true;
  });
}

let profilePreviewCounter = 0;
let profilePreviewDebounce;
// Show a real image loading test inside the admin form. Does not use Firebase
// or ImageKit's SDK and therefore works with normal HTTPS public images too.
function checkProfilePhotoUrl() {
  const input = el('siteProfilePhoto');
  const preview = el('profileUrlPreview');
  const frameImage = el('profileFrameLiveImage');
  const fallback = el('profileUrlPreviewFallback');
  const status = el('profileUrlStatus');
  const openLink = el('profileUrlOpen');
  const current = ++profilePreviewCounter;
  const raw = input.value.trim();
  const url = safeUrl(raw);
  preview.hidden = true;
  frameImage.hidden = true;
  frameImage.removeAttribute('src');
  el('profileFrameLiveInitials').hidden = false;
  fallback.hidden = false;
  openLink.hidden = !url;
  if (url) openLink.href = url;
  else openLink.removeAttribute('href');

  if (!raw) {
    status.textContent = tx('Belum ada URL foto. Inisial nama akan ditampilkan.');
    status.dataset.status = 'idle';
    return;
  }
  if (!url) {
    status.textContent = tx('URL tidak valid. Gunakan URL publik HTTPS dari ImageKit.');
    status.dataset.status = 'error';
    return;
  }
  status.textContent = tx('Sedang memeriksa apakah foto bisa dibuka...');
  status.dataset.status = 'loading';
  loadImageUrl(url, 'thumb').then(usable => {
    if (current !== profilePreviewCounter) return;
    if (!usable) {
      status.textContent = tx('URL tidak berhasil dimuat. Periksa Copy URL, status publik, dan batas ukuran gambar di ImageKit.');
      status.dataset.status = 'error';
      return;
    }
    preview.src = usable;
    frameImage.src = usable;
    frameImage.hidden = false;
    el('profileFrameLiveInitials').hidden = true;
    preview.hidden = false;
    fallback.hidden = true;
    status.textContent = usable === originalImageUrl(url)
      ? tx('Foto asli berhasil dimuat. Klik SIMPAN PERUBAHAN untuk menerapkannya.')
      : tx('Foto berhasil dimuat memakai URL alternatif. Klik SIMPAN PERUBAHAN.');
    status.dataset.status = 'ok';
  });
}

function renderBrandAndStory() {
  const site = state.site;
  renderProfile();
  el('brandName').textContent = site.brandName || DEFAULT_SITE.brandName;
  el('brandTagline').textContent = translateContent(site, 'brandTagline') || 'PHOTO STORIES';
  el('footerBrand').textContent = site.brandName || DEFAULT_SITE.brandName;
  document.title = `${site.brandName || 'ATELIER.'} — Photography Portfolio`;
  el('storyEyebrow').textContent = translateContent(site, 'storyEyebrow') || '';
  setHeadline('storyTitle', translateContent(site, 'storyTitle') || DEFAULT_SITE.storyTitle);
  el('storyDescription').textContent = translateContent(site, 'storyDescription') || '';
  el('aboutIntro').textContent = translateContent(site, 'aboutIntro') || '';
  renderStoryBackground(site.storyImageUrl);
  const thumbs = [site.storyThumbOneUrl, site.storyThumbTwoUrl].filter((url) => safeUrl(url));
  el('storyThumbs').innerHTML = thumbs.map((url, i) =>
    `<div class="showcase-thumb"><img loading="lazy" ${resilientImageAttrs(url)} alt="Preview story ${i + 1}"></div>`
  ).join('');
  renderContacts();
}

function getHighlights() {
  const raw = state.site.highlights;
  if (Array.isArray(raw) && raw.length) {
    return raw.map((item,i) => ({...DEFAULT_SITE.highlights[i % DEFAULT_SITE.highlights.length], ...item}));
  }
  return structuredClone(DEFAULT_SITE.highlights);
}

let storyBackgroundVersion = 0;
function renderStoryBackground(rawUrl) {
  const version = ++storyBackgroundVersion;
  loadImageUrl(rawUrl, 'large', DEFAULT_SITE.storyImageUrl).then(source => {
    if (version !== storyBackgroundVersion) return;
    el('storyBackground').style.backgroundImage = source ? `url("${source}")` : 'none';
  });
}

let heroBackgroundVersion = 0;
let lastHeroImageUrl = null;
function changeBackground(url, firstRender = false) {
  const version = ++heroBackgroundVersion;
  loadImageUrl(url, 'large', DEFAULT_SITE.highlights[0].imageUrl).then(source => {
    if (version !== heroBackgroundVersion) return;
    const current = el(state.backgroundSlot === 0 ? 'heroBgA' : 'heroBgB');
    if (firstRender) {
      current.style.backgroundImage = source ? `url("${source}")` : 'none';
      current.classList.add('is-visible');
      return;
    }
    const nextSlot = state.backgroundSlot === 0 ? 1 : 0;
    const next = el(nextSlot === 0 ? 'heroBgA' : 'heroBgB');
    next.style.backgroundImage = source ? `url("${source}")` : 'none';
    next.classList.remove('is-visible');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (version !== heroBackgroundVersion) return;
      next.classList.add('is-visible');
      current.classList.remove('is-visible');
    }));
    state.backgroundSlot = nextSlot;
  });
}

function setSlide(index, initial = false) {
  const slides = getHighlights();
  if (!Number.isInteger(index) || index < 0 || index >= slides.length) return;
  const changed = index !== state.activeSlide;
  state.activeSlide = index;
  ensureActiveVisible();
  const slide = slides[index];
  el('heroKicker').textContent = translateContent(slide, 'kicker') || '';
  setHeadline('heroTitle', translateContent(slide,'headline'));
  el('heroDescription').textContent = translateContent(slide,'description') || '';
  // Keep existing hero image on language-only changes; avoid an unwanted flash.
  if (initial || changed || lastHeroImageUrl !== slide.imageUrl || !el('heroBgA').style.backgroundImage) {
    lastHeroImageUrl = slide.imageUrl;
    changeBackground(slide.imageUrl, initial);
  }
  renderHighlights();
}
function renderHighlights() {
  const slides = getHighlights();
  const mobileHighlights = window.matchMedia('(max-width: 620px)').matches;
  const visible = mobileHighlights ? slides : slides.slice(state.highlightOffset, state.highlightOffset + 3);
  const items = visible.map((slide,index) => ({slide, index: mobileHighlights ? index : state.highlightOffset + index}));
  const highlightList = el('highlightList');
  const previousScroll = highlightList.scrollLeft;
  highlightList.innerHTML = items.map(({slide,index:i}) => `
    <div class="highlight-item ${i === state.activeSlide ? 'is-active' : ''}">
      <button class="highlight-item__select" type="button" data-slide="${i}" aria-pressed="${i === state.activeSlide}">
        <span>${e(translateContent(slide,'label'))}</span><span class="highlight-item__number">${capitalizeId(i)}</span>
      </button>
      ${state.admin ? `<button type="button" class="highlight-item__edit" data-edit-highlight="${i}" aria-label="${e(tx("EDIT HIGHLIGHT"))} ${i+1}">${e(t("editPhoto"))}</button>` : ''}
    </div>`).join('');
  // Revisi 09: old Selected Work teaser cards are removed entirely.
  // On phones the full strip is naturally scrollable via touch/swipe.
  if (mobileHighlights) {
    const active = highlightList.querySelector(`[data-slide="${state.activeSlide}"]`);
    const item = active?.closest('.highlight-item');
    if (item) {
      const left = item.offsetLeft - highlightList.offsetLeft;
      const right = left + item.offsetWidth;
      if (left < previousScroll || right > previousScroll + highlightList.clientWidth) {
        highlightList.scrollTo({left: Math.max(0, left - 12), behavior:'smooth'});
      } else highlightList.scrollLeft = previousScroll;
    }
  }
  const total = slides.length;
  const status = el('highlightWindowStatus');
  status.textContent = `${capitalizeId(state.highlightOffset)}–${String(Math.min(total, state.highlightOffset+3)).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
  document.querySelectorAll('[data-highlight-nav]').forEach(button => {
    button.disabled = !mobileHighlights && (total <= 3 || (Number(button.dataset.highlightNav) < 0 ? state.highlightOffset === 0 : state.highlightOffset >= total - 3));
  });
  el('addHighlightButton').textContent = t('addHighlight');
}

function renderFilters() {
  const available = Array.from(new Set(albumsToDisplay().map((a) => String(a.category || '').trim().toUpperCase()).filter(Boolean))).sort();
  const categories = ['ALL', ...available];
  if (!categories.includes(state.currentCategory)) state.currentCategory = 'ALL';
  el('categoryFilters').innerHTML = categories.map((category) =>
    `<button type="button" class="filter-chip ${state.currentCategory === category ? 'is-selected':''}" data-filter="${e(category)}" aria-pressed="${state.currentCategory === category}">${category === 'ALL' ? e(t('all')) : e(category)}</button>`
  ).join('');
}

// Album carousel is the default view. Expanded view remains paginated by 8.
// Three repeated segments allow seamless wrapping without cloning Firestore data.
let carouselRaf = 0;
let carouselLastFrame = 0;
let carouselAutoFraction = 0;
let carouselIdleUntil = 0;
let carouselSegment = 0;
let carouselDragState = null;
const CAROUSEL_IDLE_MS = 5000;
const CAROUSEL_SPEED_PX = 15;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function postponeCarouselAuto(ms = CAROUSEL_IDLE_MS) {
  carouselIdleUntil = performance.now() + ms;
}
function normalizeCarouselPosition() {
  if (state.albumsExpanded || !carouselSegment) return;
  const vp = el('albumCarouselViewport');
  if (vp.scrollLeft < carouselSegment * .5) vp.scrollLeft += carouselSegment;
  else if (vp.scrollLeft >= carouselSegment * 1.5) vp.scrollLeft -= carouselSegment;
}
function resetCarouselPosition() {
  if (state.albumsExpanded) return;
  const vp = el('albumCarouselViewport');
  const first = el('albumGrid').querySelector('.album-card');
  if (!first) {carouselSegment = 0;return;}
  const gap = parseFloat(getComputedStyle(el('albumGrid')).gap) || 0;
  const count = Number(el('albumGrid').dataset.albumCount || 0);
  carouselSegment = (first.getBoundingClientRect().width + gap) * count;
  vp.scrollLeft = carouselSegment;
  postponeCarouselAuto();
}
function renderAlbumCard(album, index, duplicate = false) {
  const demo = isDemoAlbum(album);
  const cover = safeUrl(album.coverUrl) || safeUrl(normalizedPhotos(album)[0]?.url) || DEFAULT_SITE.highlights[0].imageUrl;
  const title = translateContent(album,'title');
  return `<article class="album-card" ${duplicate ? 'aria-hidden="true"' : ''}>
    <button class="album-card__link" type="button" data-open-album="${e(album.id)}" aria-label="Open album ${e(title)}" ${duplicate ? 'tabindex="-1"' : ''}>
      <span class="album-card__image-wrap"><img class="album-card__image" loading="lazy" ${resilientImageAttrs(cover)} alt="Cover album ${e(title)}">
        <span class="album-card__type">${e(album.category || 'PORTFOLIO')}</span><span class="album-card__sequence">${capitalizeId(index)}</span></span>
      <span class="album-card__info"><strong class="album-card__title">${e(title)}</strong><span class="album-card__description">${e(translateContent(album,'description'))}</span></span>
    </button>
    ${state.admin ? `<div class="album-card__actions"><button class="mini-button" type="button" data-edit-album="${e(album.id)}" ${duplicate ? 'tabindex="-1"' : ''}>${e(t('editAlbum'))}</button><button class="mini-button mini-button--danger" type="button" data-delete-album="${e(album.id)}" ${duplicate ? 'tabindex="-1"' : ''}>${e(t('deleteAlbum'))}</button></div>${demo ? `<p class="demo-tag">${e(t('albumExample'))}</p>` : ''}` : ''}
  </article>`;
}
function getFilteredAlbums() {
  const query = state.currentQuery.trim().toLocaleLowerCase('id-ID');
  return albumsToDisplay().slice().sort(bySortOrder).filter(album => {
    const matchesCategory = state.currentCategory === 'ALL' || String(album.category || '').toUpperCase() === state.currentCategory;
    const text = [album.title,album.description,album.category,translateContent(album,'title'),translateContent(album,'description')].join(' ').toLocaleLowerCase();
    return matchesCategory && (!query || text.includes(query));
  });
}
function renderAlbums() {
  const selected = getFilteredAlbums();
  // Search and category filters need the whole current result set, not auto-moving covers.
  const expanded = state.albumsExpanded || state.currentQuery.trim() !== '' || state.currentCategory !== 'ALL';
  const grid = el('albumGrid');
  const carousel = el('albumCarousel');
  carousel.classList.toggle('is-expanded',expanded);
  grid.classList.toggle('is-carousel',!expanded);
  grid.dataset.albumCount = String(selected.length);
  if (expanded) {
    const visible = selected.slice(0,state.visibleAlbumCount);
    grid.innerHTML = visible.map((album,i) => renderAlbumCard(album,i)).join('');
    el('albumExpand').hidden = true;
    el('albumCollapse').hidden = !state.albumsExpanded;
    const remaining = Math.max(0,selected.length-visible.length);
    el('albumLoadMore').hidden = remaining === 0;
    if (remaining) el('albumLoadMoreCount').textContent = String(Math.min(ALBUM_PAGE_SIZE,remaining));
    el('albumPagerStatus').hidden = selected.length <= ALBUM_PAGE_SIZE;
    el('albumPagerStatus').textContent = formatted('results',{shown:visible.length,total:selected.length});
  } else {
    // When only one album exists, no repeated DOM is necessary.
    const duplicate = selected.length > 1;
    const base = selected.map((a,i) => renderAlbumCard(a,i));
    const clones = duplicate ? selected.map((a,i) => renderAlbumCard(a,i,true)) : [];
    grid.innerHTML = [...clones,...base,...clones].join('');
    el('albumExpand').hidden = selected.length <= 4;
    el('albumCollapse').hidden = true;
    el('albumLoadMore').hidden = true;
    el('albumPagerStatus').hidden = true;
    requestAnimationFrame(resetCarouselPosition);
  }
  carousel.classList.toggle('is-single',selected.length <= 1);
  el('albumEmpty').hidden = selected.length > 0;
  renderFilters();
  refreshImportButton();
}
function expandAlbums() {
  state.albumsExpanded = true;
  state.visibleAlbumCount = ALBUM_PAGE_SIZE;
  renderAlbums();
}
function collapseAlbums() {
  state.albumsExpanded = false;
  state.visibleAlbumCount = ALBUM_PAGE_SIZE;
  state.currentCategory = 'ALL';
  state.currentQuery = '';
  el('searchInput').value = '';
  renderAlbums();
  el('albums').scrollIntoView({behavior: reducedMotion() ? 'auto':'smooth',block:'start'});
}
function scrollAlbumCarousel(direction) {
  if (state.albumsExpanded || carouselSegment === 0) return;
  postponeCarouselAuto(5500);
  const vp = el('albumCarouselViewport');
  const card = el('albumGrid').querySelector('.album-card');
  const gap = parseFloat(getComputedStyle(el('albumGrid')).gap) || 0;
  if (!card) return;
  vp.scrollBy({left:(card.getBoundingClientRect().width+gap)*direction,behavior:reducedMotion()?'auto':'smooth'});
}
function startCarouselAnimation() {
  if (carouselRaf) return;
  postponeCarouselAuto();
  function tick(now) {
    const dt = carouselLastFrame ? Math.min(60,now-carouselLastFrame) : 16;
    carouselLastFrame = now;
    const vp = el('albumCarouselViewport');
    const box = vp.getBoundingClientRect();
    const visible = box.bottom > 0 && box.top < window.innerHeight;
    if (state.booted && !state.albumsExpanded && !state.albumCarouselHover &&
        !state.albumCarouselDrag && !document.hidden && visible &&
        now >= carouselIdleUntil && carouselSegment > 0 && !reducedMotion() &&
        !state.modalStack.length && getFilteredAlbums().length > 1) {
      // Preserve fractional pixels: some browsers round scrollLeft to integers.
      carouselAutoFraction += CAROUSEL_SPEED_PX * dt / 1000;
      const wholePixels = Math.floor(carouselAutoFraction);
      if (wholePixels > 0) {
        vp.scrollLeft += wholePixels;
        carouselAutoFraction -= wholePixels;
        normalizeCarouselPosition();
      }
    }
    carouselRaf = requestAnimationFrame(tick);
  }
  carouselRaf = requestAnimationFrame(tick);
}

function refreshImportButton() {
  const button = el('adminImportDemo');
  button.hidden = !(state.admin && state.firebaseReady && state.albumsLoaded && state.albums.length === 0);
}

function updateAdminUi() {
  document.querySelectorAll('.admin-only').forEach((node) => { node.hidden = !state.admin; });
  el('loginTrigger').hidden = state.admin;
  renderHighlights();
  renderAlbums();
  if (!el('galleryModal').hidden) renderGallery();
  refreshImportButton();
}

function openModal(id) {
  const node = el(id);
  if (!node || !node.hidden) return;
  state.lastFocus = document.activeElement;
  node.hidden = false;
  state.modalStack.push(id);
  document.body.classList.add('modal-open');
  const focused = node.querySelector('input:not([type=hidden]), button:not([disabled])');
  if (focused) requestAnimationFrame(() => focused.focus());
}
function closeModal(id) {
  if (id === 'siteModal') applyAppearance();
  const node = el(id);
  if (!node || node.hidden) return;
  node.hidden = true;
  state.modalStack = state.modalStack.filter((modalId) => modalId !== id);
  if (!state.modalStack.length) document.body.classList.remove('modal-open');
  if (id === 'galleryModal') state.activeAlbumId = null;
  if (id === 'lightboxModal') {
    lightboxZoom.photoKey = '';
    lightboxZoom.pointers.clear();
    el('lightboxViewport').classList.remove('is-dragging');
  }
  if (state.lastFocus && typeof state.lastFocus.focus === 'function') state.lastFocus.focus();
}
function closeTopModal() { if (state.modalStack.length) closeModal(state.modalStack[state.modalStack.length - 1]); }

function openAlbum(id) {
  const album = getAlbum(id);
  if (!album) return;
  state.activeAlbumId = id;
  renderGallery();
  openModal('galleryModal');
}
function renderGallery() {
  const album = getAlbum(state.activeAlbumId);
  if (!album) { if (!el('galleryModal').hidden) closeModal('galleryModal'); return; }
  const photos = normalizedPhotos(album);
  const demo = isDemoAlbum(album);
  el('galleryTitle').textContent = translateContent(album,'title') || 'PHOTO ALBUM';
  el('galleryCategory').textContent = album.category || 'PORTFOLIO';
  el('galleryDescription').textContent = translateContent(album,'description') || '';
  el('galleryCount').textContent = `${photos.length} ${t(photos.length === 1 ? 'photo' : 'photos')}`;
  el('addPhotoButton').hidden = !state.admin;
  el('editGalleryAlbum').hidden = !state.admin;
  el('galleryEmpty').hidden = photos.length > 0;
  el('galleryMasonry').innerHTML = photos.map((photo,i) => `
    <article class="masonry-item">
      <button type="button" class="masonry-item__view" data-open-photo="${i}" aria-label="Open photo ${e(translateContent(photo,'title') || `Foto ${i+1}`)}">
        <img loading="lazy" ${resilientImageAttrs(photo.url)} alt="${e(translateContent(photo,'title') || `Foto ${i+1}`)}">
      </button>
      <span class="masonry-item__label">${e(translateContent(photo,'title') || `FRAME ${capitalizeId(i)}`)}</span>
      ${state.admin ? `<div class="masonry-item__admin"><button type="button" class="mini-button" data-edit-photo="${e(photo.id)}">${e(t('editPhoto'))}</button><button type="button" class="mini-button mini-button--danger" data-delete-photo="${e(photo.id)}">${e(t('deletePhoto'))}</button></div>` : ''}
    </article>`).join('');
}

function openLightbox(index) {
  const album = getAlbum(state.activeAlbumId);
  if (!album || !normalizedPhotos(album)[index]) return;
  state.activePhotoIndex = index;
  renderLightbox();
  openModal('lightboxModal');
  requestAnimationFrame(fitLightboxImage);
}
function renderLightbox() {
  const album = getAlbum(state.activeAlbumId);
  const photos = normalizedPhotos(album);
  const photo = photos[state.activePhotoIndex];
  if (!photo) { if (!el('lightboxModal').hidden) closeModal('lightboxModal'); return; }
  const photoKey = `${state.activeAlbumId}::${state.activePhotoIndex}::${photo.url}`;
  if (lightboxZoom.photoKey !== photoKey) {
    lightboxZoom.photoKey = photoKey;
    lightboxZoom.ready = false;
    el('lightboxImage').classList.remove('is-ready');
    setResilientImage(el('lightboxImage'), photo.url, 'large');
  }
  el('lightboxImage').alt = translateContent(photo,'title') || tx('Foto portofolio');
  el('lightboxCounter').textContent = `${album.title} · ${capitalizeId(state.activePhotoIndex)} / ${String(photos.length).padStart(2,'0')}`;
  el('lightboxTitle').textContent = translateContent(photo,'title') || tx('UNTITLED FRAME');
  el('lightboxDescription').textContent = translateContent(photo,'description') || '';
  const meta = photo.exif || {};
  const fields = [
    [tx('CAMERA'), meta.camera], [tx('LENS'), meta.lens], [tx('FOCAL LENGTH'), meta.focalLength],
    [tx('SHUTTER'), meta.shutter], [tx('APERTURE'), meta.aperture], ['ISO', meta.iso]
  ].filter(([,value]) => value !== '' && value != null);
  el('lightboxExif').innerHTML = fields.length ? fields.map(([key,value]) =>
    `<div><dt>${e(key)}</dt><dd>${e(value)}</dd></div>`).join('')
    : `<span class="exif-grid__missing">${e(t('noExif'))}</span>`;
  el('prevPhoto').hidden = photos.length <= 1;
  el('nextPhoto').hidden = photos.length <= 1;
}
function navigatePhoto(delta) {
  const count = normalizedPhotos(getAlbum(state.activeAlbumId)).length;
  if (!count) return;
  state.activePhotoIndex = (state.activePhotoIndex + delta + count) % count;
  renderLightbox();
  requestAnimationFrame(fitLightboxImage);
}


// ---- Fullscreen lightbox: fit the ORIGINAL aspect ratio into the actual
// visible viewport, then zoom around the position under the pointer.
const lightboxZoom = {
  photoKey: '', ready: false,
  scale: 1, minScale: 1, maxScale: 6,
  baseWidth: 0, baseHeight: 0, x: 0, y: 0,
  pointers: new Map(), lastPinchDistance: 0, lastPinchCenter: null
};
const zoomViewport = () => el('lightboxViewport');
function clampPhotoPosition() {
  const viewport = zoomViewport();
  const w = viewport.clientWidth, h = viewport.clientHeight;
  const scaledWidth = lightboxZoom.baseWidth * lightboxZoom.scale;
  const scaledHeight = lightboxZoom.baseHeight * lightboxZoom.scale;
  lightboxZoom.x = scaledWidth <= w ? (w - scaledWidth) / 2
    : Math.max(w - scaledWidth, Math.min(0, lightboxZoom.x));
  lightboxZoom.y = scaledHeight <= h ? (h - scaledHeight) / 2
    : Math.max(h - scaledHeight, Math.min(0, lightboxZoom.y));
}
function paintLightboxZoom() {
  const img = el('lightboxImage');
  img.style.transform = `translate3d(${lightboxZoom.x}px,${lightboxZoom.y}px,0) scale(${lightboxZoom.scale})`;
  el('lightboxZoomLevel').textContent = `${Math.round(lightboxZoom.scale * 100)}%`;
  zoomViewport().classList.toggle('is-zoomed', lightboxZoom.scale > 1.005);
  el('zoomOutPhoto').disabled = !lightboxZoom.ready || lightboxZoom.scale <= 1.005;
  el('zoomInPhoto').disabled = !lightboxZoom.ready || lightboxZoom.scale >= lightboxZoom.maxScale - .005;
  el('zoomResetPhoto').disabled = !lightboxZoom.ready || lightboxZoom.scale <= 1.005;
}
function fitLightboxImage() {
  if (el('lightboxModal').hidden) return;
  const img = el('lightboxImage');
  const viewport = zoomViewport();
  if (!img.complete || !img.naturalWidth || !img.naturalHeight || !viewport.clientWidth || !viewport.clientHeight) return;
  // A small margin makes the entire photo frame visible, including its edges.
  const fitRatio = Math.min(
    (viewport.clientWidth - 10) / img.naturalWidth,
    (viewport.clientHeight - 10) / img.naturalHeight
  );
  lightboxZoom.baseWidth = Math.max(1, img.naturalWidth * fitRatio);
  lightboxZoom.baseHeight = Math.max(1, img.naturalHeight * fitRatio);
  lightboxZoom.scale = 1;
  lightboxZoom.x = (viewport.clientWidth - lightboxZoom.baseWidth) / 2;
  lightboxZoom.y = (viewport.clientHeight - lightboxZoom.baseHeight) / 2;
  lightboxZoom.ready = true;
  // Switching photos must fit instantly, not animate through the previous
  // photo's size and position (which briefly crops the new image).
  img.style.transition = 'none';
  img.style.width = `${lightboxZoom.baseWidth}px`;
  img.style.height = `${lightboxZoom.baseHeight}px`;
  paintLightboxZoom();
  img.classList.add('is-ready');
  void img.offsetWidth; // commit the fit transform before restoring smooth zoom
  requestAnimationFrame(() => { img.style.removeProperty('transition'); });
}
function lightboxZoomAt(nextScale, atX, atY) {
  if (!lightboxZoom.ready) return;
  const prevScale = lightboxZoom.scale;
  const next = Math.max(lightboxZoom.minScale, Math.min(lightboxZoom.maxScale, nextScale));
  if (Math.abs(next - prevScale) < .0001) return;
  const ratio = next / prevScale;
  lightboxZoom.x = atX - (atX - lightboxZoom.x) * ratio;
  lightboxZoom.y = atY - (atY - lightboxZoom.y) * ratio;
  lightboxZoom.scale = next;
  clampPhotoPosition();
  paintLightboxZoom();
}
function zoomFromCenter(factor) {
  const v = zoomViewport();
  lightboxZoomAt(lightboxZoom.scale * factor, v.clientWidth / 2, v.clientHeight / 2);
}
function resetLightboxZoom() {
  if (!lightboxZoom.ready) return;
  const v = zoomViewport();
  lightboxZoomAt(1, v.clientWidth / 2, v.clientHeight / 2);
}
function onLightboxWheel(event) {
  if (!lightboxZoom.ready || el('lightboxModal').hidden) return;
  event.preventDefault();
  const rect = zoomViewport().getBoundingClientRect();
  const delta = Math.max(-90, Math.min(90, event.deltaY));
  const factor = Math.exp(-delta * .003);
  lightboxZoomAt(lightboxZoom.scale * factor, event.clientX - rect.left, event.clientY - rect.top);
}
function onLightboxPointerDown(event) {
  if (!lightboxZoom.ready) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const viewport = zoomViewport();
  lightboxZoom.pointers.set(event.pointerId, {x:event.clientX,y:event.clientY});
  viewport.setPointerCapture?.(event.pointerId);
  if (lightboxZoom.pointers.size === 1 && lightboxZoom.scale > 1) viewport.classList.add('is-dragging');
  if (lightboxZoom.pointers.size === 2) {
    viewport.classList.remove('is-dragging');
    const [a,b] = [...lightboxZoom.pointers.values()];
    lightboxZoom.lastPinchDistance = Math.hypot(a.x-b.x,a.y-b.y);
    lightboxZoom.lastPinchCenter = {x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  }
}
function onLightboxPointerMove(event) {
  if (!lightboxZoom.pointers.has(event.pointerId)) return;
  const prev = lightboxZoom.pointers.get(event.pointerId);
  lightboxZoom.pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
  const pointers = [...lightboxZoom.pointers.values()];
  if (pointers.length === 2) {
    const [a,b] = pointers;
    const distance = Math.hypot(a.x-b.x,a.y-b.y);
    const center = {x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    if (lightboxZoom.lastPinchDistance > 0) {
      const bounds = zoomViewport().getBoundingClientRect();
      lightboxZoomAt(lightboxZoom.scale * distance / lightboxZoom.lastPinchDistance,
        center.x-bounds.left,center.y-bounds.top);
      if (lightboxZoom.lastPinchCenter && lightboxZoom.scale > 1) {
        lightboxZoom.x += center.x - lightboxZoom.lastPinchCenter.x;
        lightboxZoom.y += center.y - lightboxZoom.lastPinchCenter.y;
        clampPhotoPosition(); paintLightboxZoom();
      }
    }
    lightboxZoom.lastPinchDistance = distance;
    lightboxZoom.lastPinchCenter = center;
  } else if (lightboxZoom.scale > 1) {
    lightboxZoom.x += event.clientX - prev.x;
    lightboxZoom.y += event.clientY - prev.y;
    clampPhotoPosition();
    paintLightboxZoom();
  }
}
function onLightboxPointerUp(event) {
  lightboxZoom.pointers.delete(event.pointerId);
  if (zoomViewport().hasPointerCapture?.(event.pointerId)) zoomViewport().releasePointerCapture(event.pointerId);
  if (lightboxZoom.pointers.size < 2) {
    lightboxZoom.lastPinchDistance = 0;
    lightboxZoom.lastPinchCenter = null;
  }
  if (!lightboxZoom.pointers.size) zoomViewport().classList.remove('is-dragging');
}
function installLightboxZoom() {
  const viewport = zoomViewport();
  el('lightboxImage').addEventListener('load', () => requestAnimationFrame(fitLightboxImage));
  viewport.addEventListener('wheel', onLightboxWheel, {passive:false});
  viewport.addEventListener('dblclick', event => {
    event.preventDefault();
    const rect=viewport.getBoundingClientRect();
    lightboxZoomAt(lightboxZoom.scale > 1.05 ? 1 : 2.5,
      event.clientX-rect.left,event.clientY-rect.top);
  });
  viewport.addEventListener('pointerdown', onLightboxPointerDown);
  viewport.addEventListener('pointermove', onLightboxPointerMove);
  viewport.addEventListener('pointerup', onLightboxPointerUp);
  viewport.addEventListener('pointercancel', onLightboxPointerUp);
  el('zoomOutPhoto').addEventListener('click', () => zoomFromCenter(1 / 1.4));
  el('zoomInPhoto').addEventListener('click', () => zoomFromCenter(1.4));
  el('zoomResetPhoto').addEventListener('click', resetLightboxZoom);
  // Layout changes affect the fit area; recalculating prevents cropped photos.
  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(() => {
      if (!el('lightboxModal').hidden && lightboxZoom.ready) fitLightboxImage();
    });
    resizeObserver.observe(viewport);
  } else window.addEventListener('resize', () => requestAnimationFrame(fitLightboxImage));
  paintLightboxZoom();
}

// One-track ambient soundtrack — Smart Autoplay (Revisi 06).
// A real sound-on autoplay attempt is made after Firestore settings are loaded.
// Browser policy may reject the attempt. The icon reflects actual playback,
// and a visitor's explicit OFF choice is remembered locally (not in Firestore).
const AMBIENT_PREF_KEY = 'givi-shashin-ambient-preference-v1';
let ambientFadeFrame = 0;
let ambientPlaying = false;
let ambientDesiredVolume = 0.25;
let ambientRequestId = 0; // Ignore late play() resolutions after OFF or source changes.
let ambientAutoplayAttemptedUrl = ''; // Never retry automatically on Firestore snapshots.

// If sound-on autoplay is denied, retry exactly once on a qualifying user
// interaction. The first interaction itself calls audio.play() synchronously,
// preserving the browser's transient user-activation permission.
let ambientGestureArmed = false;
function onAmbientFirstInteraction(event) {
  if (!ambientGestureArmed) return;
  if (event.type === 'keydown' &&
      (event.repeat || event.altKey || event.ctrlKey || event.metaKey ||
       ['Tab','Escape','Shift','Control','Alt','Meta'].includes(event.key))) return;
  // The audio icon has its own toggle handler; never intercept it, otherwise
  // the same click could play and then immediately mute the track.
  if (event.target instanceof Element && event.target.closest('#ambientToggle')) return;
  if (readAmbientPreference() === 'off' ||
      state.site.musicEnabled !== true || !safeUrl(state.site.musicUrl)) {
    disarmAmbientGesture();
    return;
  }
  disarmAmbientGesture();
  void startAmbientMusic({auto:true});
}
function armAmbientGesture() {
  if (ambientGestureArmed || readAmbientPreference() === 'off') return;
  ambientGestureArmed = true;
  document.addEventListener('click', onAmbientFirstInteraction, true);
  document.addEventListener('keydown', onAmbientFirstInteraction, true);
}
function disarmAmbientGesture() {
  if (!ambientGestureArmed) return;
  ambientGestureArmed = false;
  document.removeEventListener('click', onAmbientFirstInteraction, true);
  document.removeEventListener('keydown', onAmbientFirstInteraction, true);
}


function readAmbientPreference() {
  try {
    const value = window.localStorage.getItem(AMBIENT_PREF_KEY);
    return value === 'off' || value === 'on' ? value : null;
  } catch { return null; } // Storage can be disabled by private browsing/policies.
}
function rememberAmbientPreference(value) {
  try { window.localStorage.setItem(AMBIENT_PREF_KEY, value); } catch { /* Optional */ }
}
function fadeAmbientTo(target, pauseAfter = false) {
  const audio = el('ambientAudio');
  cancelAnimationFrame(ambientFadeFrame);
  const from = audio.volume;
  const start = performance.now();
  const duration = 460;
  const volume = Math.max(0, Math.min(1, Number(target) || 0));
  function frame(now) {
    const fraction = Math.min(1, (now - start) / duration);
    const eased = fraction * fraction * (3 - 2 * fraction);
    audio.volume = Math.max(0, Math.min(1, from + (volume - from) * eased));
    if (fraction < 1) ambientFadeFrame = requestAnimationFrame(frame);
    else if (pauseAfter && !ambientPlaying) audio.pause();
  }
  ambientFadeFrame = requestAnimationFrame(frame);
}
function updateAmbientButton() {
  const button = el('ambientToggle');
  const usable = state.site.musicEnabled === true && !!safeUrl(state.site.musicUrl);
  button.hidden = !usable;
  // Icons must reflect actual playback, never merely the desired autoplay state.
  const playingNow = usable && ambientPlaying && !el('ambientAudio').paused;
  button.classList.toggle('is-playing', playingNow);
  button.setAttribute('aria-pressed', String(playingNow));
  button.setAttribute('aria-label', playingNow ? tx('Mute ambient music') : tx('Play ambient music'));
  button.title = playingNow ? tx('Mute ambient music') : tx('Play ambient music');
}
async function startAmbientMusic({ auto = false } = {}) {
  const audio = el('ambientAudio');
  const url = safeUrl(state.site.musicUrl);
  if (state.site.musicEnabled !== true || !url || audio.getAttribute('src') !== url) return false;
  const requestId = ++ambientRequestId;
  cancelAnimationFrame(ambientFadeFrame);
  audio.volume = 0; // Gentle fade in once playback is actually permitted.
  try {
    await audio.play();
    // Ignore stale promises from an old URL or an earlier user action.
    // Do not pause() here: a newer request may already be playing this element.
    if (requestId !== ambientRequestId) return false;
    if (state.site.musicEnabled !== true || audio.getAttribute('src') !== url ||
        (auto && readAmbientPreference() === 'off')) {
      audio.pause();
      updateAmbientButton();
      return false;
    }
    ambientPlaying = true;
    disarmAmbientGesture();
    fadeAmbientTo(ambientDesiredVolume);
    if (!auto) rememberAmbientPreference('on');
    updateAmbientButton();
    return true;
  } catch (error) {
    if (requestId !== ambientRequestId) return false;
    ambientPlaying = false;
    audio.pause();
    if (auto && error?.name === 'NotAllowedError' && readAmbientPreference() !== 'off') {
      armAmbientGesture();
    } else {
      disarmAmbientGesture();
    }
    updateAmbientButton();
    // NotAllowedError is expected on many first visits. Do not show a noisy toast.
    if (!auto) {
      const message = error?.name === 'NotAllowedError'
        ? 'Browser memerlukan klik untuk memutar musik.'
        : 'Musik tidak dapat diputar. Periksa URL MP3 publik.';
      toast(message, true);
    } else if (error?.name !== 'NotAllowedError') {
      console.warn('[Givi Shashin] Ambient autoplay unavailable:', error);
    }
    return false;
  }
}
function configureAmbientAudio() {
  const audio = el('ambientAudio');
  const url = safeUrl(state.site.musicUrl);
  const enabled = state.site.musicEnabled === true && !!url;
  ambientDesiredVolume = Math.min(1, Math.max(0, Number(state.site.musicVolume ?? 25) / 100));
  if (!enabled) {
    disarmAmbientGesture();
    ambientRequestId++;
    cancelAnimationFrame(ambientFadeFrame);
    ambientPlaying = false;
    audio.pause();
    if (audio.hasAttribute('src')) {
      audio.removeAttribute('src');
      audio.load();
    }
    ambientAutoplayAttemptedUrl = '';
  } else if (audio.getAttribute('src') !== url) {
    disarmAmbientGesture();
    ambientRequestId++;
    cancelAnimationFrame(ambientFadeFrame);
    ambientPlaying = false;
    audio.pause();
    audio.src = url;
    audio.load();
    ambientAutoplayAttemptedUrl = '';
  } else if (ambientPlaying && !audio.paused) {
    fadeAmbientTo(ambientDesiredVolume);
  }
  audio.loop = true;
  updateAmbientButton();
  // Default is ON: make one best-effort audible attempt per loaded track.
  // If the browser blocks autoplay, the icon stays muted until a real click.
  if (enabled && readAmbientPreference() !== 'off' &&
      ambientAutoplayAttemptedUrl !== url && !ambientPlaying) {
    ambientAutoplayAttemptedUrl = url;
    armAmbientGesture();
    void startAmbientMusic({ auto: true });
  }
}
function toggleAmbientMusic() {
  const audio = el('ambientAudio');
  if (state.site.musicEnabled !== true || !safeUrl(state.site.musicUrl)) return;
  if (ambientPlaying && !audio.paused) {
    // Explicit OFF survives reload, even if autoplay was permitted earlier.
    rememberAmbientPreference('off');
    disarmAmbientGesture();
    ambientRequestId++;
    ambientPlaying = false;
    fadeAmbientTo(0, true);
    updateAmbientButton();
    return;
  }
  // An OFF click while autoplay is pending must cancel that request, too.
  // A click to enable media invokes play() directly in this click handler.
  disarmAmbientGesture();
  return startAmbientMusic({ auto: false });
}
function isFirebaseConfigured() {
  return ['apiKey','authDomain','projectId','appId'].every((key) =>
    typeof firebaseConfig[key] === 'string' &&
    firebaseConfig[key].trim().length > 0 &&
    !firebaseConfig[key].startsWith('YOUR_'));
}

async function startFirebase() {
  el('firebaseNotice').hidden = isFirebaseConfigured();
  if (!isFirebaseConfigured()) {
    finishBoot('Firebase belum diatur; menampilkan contoh.');
    return;
  }
  try {
    setBootMessage('Connecting to Firebase…');
    const [appSdk, authSdk, firestoreSdk] = await Promise.all([
      import(`${FIREBASE_CDN}/firebase-app.js`),
      import(`${FIREBASE_CDN}/firebase-auth.js`),
      import(`${FIREBASE_CDN}/firebase-firestore.js`)
    ]);
    const app = appSdk.initializeApp(firebaseConfig);
    firebase.authApi = authSdk;
    firebase.fs = firestoreSdk;
    firebase.auth = authSdk.getAuth(app);
    firebase.db = firestoreSdk.getFirestore(app);
    state.firebaseReady = true;
    el('firebaseNotice').hidden = true;

    authSdk.onAuthStateChanged(firebase.auth, user => {
      state.user = user;
      state.admin = !!user && (!ADMIN_UID || user.uid === ADMIN_UID);
      if (state.booted) updateAdminUi();
      if (user && !state.admin) toast('Akun ini tidak diizinkan mengedit.', true);
    }, error => toast(`Autentikasi bermasalah: ${friendlyError(error)}`, true));

    const settingsDoc = firestoreSdk.doc(firebase.db, 'site_settings', 'main');
    const albumsCol = firestoreSdk.collection(firebase.db, 'albums');
    // Server-first: do NOT render the built-in demo until both latest server
    // snapshots are available. This prevents stale/default content flashing.
    setBootMessage('Loading your latest portfolio…');
    const [settingsSnapshot, albumsSnapshot] = await Promise.all([
      firestoreSdk.getDocFromServer(settingsDoc),
      firestoreSdk.getDocsFromServer(albumsCol)
    ]);
    applySettingsSnapshot(settingsSnapshot);
    applyAlbumsSnapshot(albumsSnapshot);
    finishBoot();
    // Continue listening to changes from this and other admin sessions.
    firebase.unsubscribers.push(firestoreSdk.onSnapshot(settingsDoc, snapshot => {
      if (!state.booted) return;
      applySettingsSnapshot(snapshot);
      applyAppearance();
      configureAmbientAudio();
      applyLanguage();
      resetAutoSlide();
    }, error => toast(`Gagal membaca site_settings: ${friendlyError(error)}`, true)));
    firebase.unsubscribers.push(firestoreSdk.onSnapshot(albumsCol, snapshot => {
      applyAlbumsSnapshot(snapshot);
      if (state.booted) {
        renderAlbums();
        if (!el('galleryModal').hidden) renderGallery();
        if (!el('lightboxModal').hidden) renderLightbox();
      }
    }, error => toast(`Gagal membaca albums: ${friendlyError(error)}`, true)));
  } catch (error) {
    // When the configured Firestore is unavailable, never show an out-of-date
    // default portfolio as though it were the user's actual data.
    console.error('[Givi Shashin] Tidak dapat mengambil data Firestore terbaru:', error);
    setBootMessage(`${tx('Unable to load the latest portfolio:')} ${friendlyError(error)}`);
    el('bootRetry').hidden = false;
  }
}
function applySettingsSnapshot(snapshot) {
  state.site = snapshot.exists()
    ? { ...structuredClone(DEFAULT_SITE), ...snapshot.data() }
    : structuredClone(DEFAULT_SITE);
  const localLang = (() => {
    try { return window.localStorage.getItem('givi-shashin-language'); }
    catch { return null; }
  })();
  if (!state.languageExplicit) state.language = LANGUAGES.includes(localLang) ? localLang :
    (LANGUAGES.includes(state.site.defaultLanguage) ? state.site.defaultLanguage : 'en');
  state.activeSlide = Math.max(0,Math.min(state.activeSlide,getHighlights().length - 1));
  ensureActiveVisible();
}
function applyAlbumsSnapshot(snapshot) {
  state.albums = snapshot.docs.map(docSnap => ({
    ...docSnap.data(), id:docSnap.id,
    photos:Array.isArray(docSnap.data().photos) ? docSnap.data().photos : []
  }));
  state.albumsLoaded = true;
}

function friendlyError(error) {
  const code = error?.code || '';
  const explanations = {
    'auth/invalid-credential':'Email atau password salah.',
    'auth/invalid-email':'Format email tidak valid.',
    'auth/too-many-requests':'Terlalu banyak percobaan login. Coba kembali nanti.',
    'auth/network-request-failed':'Koneksi ke Firebase terputus.',
    'permission-denied':'Akses ditolak oleh Firestore Security Rules.',
    'unavailable':'Layanan Firestore tidak tersedia. Periksa koneksi.'
  };
  return explanations[code] ? tx(explanations[code]) : (error?.message ? translateSystemMessage(error.message) : tx('Terjadi kesalahan tak dikenal.'));
}
function requireAdmin() {
  if (!state.firebaseReady || !firebase.db || !state.admin || !firebase.auth?.currentUser) {
    toast('Silakan login dengan akun admin Firebase yang berwenang.', true);
    return false;
  }
  return true;
}

async function doLogin(event) {
  event.preventDefault();
  const message = el('loginError');
  message.hidden = true;
  if (!firebase.auth) {
    message.textContent = tx('Firebase belum dikonfigurasi. Isi firebaseConfig dalam app.js.');
    message.hidden = false;
    return;
  }
  const button = el('loginSubmit');
  button.disabled = true;
  try {
    const credential = await firebase.authApi.signInWithEmailAndPassword(
      firebase.auth, el('loginEmail').value.trim(), el('loginPassword').value
    );
    if (ADMIN_UID && credential.user.uid !== ADMIN_UID) {
      await firebase.authApi.signOut(firebase.auth);
      throw new Error('UID akun ini tidak diizinkan sebagai admin.');
    }
    closeModal('loginModal');
    el('loginForm').reset();
    toast('Login berhasil. Mode admin aktif.');
  } catch (error) {
    message.textContent = friendlyError(error);
    message.hidden = false;
  } finally { button.disabled = false; }
}
async function doLogout() {
  if (!firebase.auth) return;
  try {
    await firebase.authApi.signOut(firebase.auth);
    toast('Anda sudah logout. Tampilan pengunjung aktif.');
  } catch (error) { toast(friendlyError(error), true); }
}

function syncAccentEditor(hex) {
  const value = HEX_COLOR.test(String(hex)) ? String(hex).toUpperCase() : '#E11D48';
  el('siteAccentHex').value = value;
  el('siteAccentPicker').value = value.toLowerCase();
  document.querySelectorAll('[data-theme-color]').forEach(b => b.classList.toggle('is-selected', b.dataset.themeColor.toUpperCase() === value));
  applyAppearance(value, previewTypographyValues());
}
function previewTypographyValues() {
  const form = el('siteForm');
  const obj={};
  for (const key of Object.keys(TYPOGRAPHY_RULES)) obj[key] = clampRange(form.elements.namedItem(key)?.value, TYPOGRAPHY_RULES[key]);
  return obj;
}
function syncTypographyEditor(typography) {
  for (const [key,rule] of Object.entries(TYPOGRAPHY_RULES)) {
    const value = clampRange(typography?.[key] ?? rule[2],rule);
    el('siteForm').elements.namedItem(key).value = value;
    el(`${key}Out`).textContent = `${value} px`;
  }
  applyAppearance(el('siteAccentHex').value,previewTypographyValues());
}
function setMusicEditorValues() {
  el('siteMusicEnabled').checked = state.site.musicEnabled === true;
  el('siteMusicUrl').value = state.site.musicUrl || '';
  el('siteMusicVolume').value = state.site.musicVolume ?? 25;
  el('siteMusicVolumeOut').textContent = `${state.site.musicVolume ?? 25}%`;
}
let siteEditorDraft = {};
let siteEditorCurrentLanguage = 'en';
function captureSiteLocale() {
  const form = el('siteForm');
  const draft = siteEditorDraft[siteEditorCurrentLanguage] || {};
  for (const key of SITE_TRANSLATABLE) draft[key] = form.elements.namedItem(key).value;
  siteEditorDraft[siteEditorCurrentLanguage] = draft;
}
function showSiteLocale(language) {
  const form = el('siteForm');
  siteEditorCurrentLanguage = language;
  const draft = siteEditorDraft[language] || {};
  for (const key of SITE_TRANSLATABLE) {
    form.elements.namedItem(key).value = draft[key] ?? state.site[key] ?? '';
  }
}
function openSiteEditor() {
  if (!requireAdmin()) return;
  const form = el('siteForm');
  contactEditorDraft = structuredClone(getContacts());
  renderContactEditor();
  for (const key of ['brandName','profileName','profilePhotoUrl','storyImageUrl']) {
    if (form.elements.namedItem(key)) form.elements.namedItem(key).value = state.site[key] || '';
  }
  for (const key of ['storyThumbOneUrl','storyThumbTwoUrl']) {
    form.elements.namedItem(key).value = state.site[key] || '';
  }
  form.elements.namedItem('autoSlideSeconds').value = clampSeconds(state.site.autoSlideSeconds ?? 6);
  form.elements.namedItem('defaultLanguage').value = LANGUAGES.includes(state.site.defaultLanguage) ? state.site.defaultLanguage : 'en';
  siteEditorDraft = structuredClone(state.site.translations || {});
  uiTextEditorDraft = structuredClone(state.site.uiText || {});
  switchUiTextLocale(state.language);
  syncAccentEditor(state.site.accentColor || '#E11D48');
  syncTypographyEditor(state.site.typography);
  setMusicEditorValues();
  siteEditorCurrentLanguage = state.language;
  el('siteEditLanguage').value = state.language;
  showSiteLocale(state.language);
  syncProfileFrameEditor();
  checkProfilePhotoUrl();
  openModal('siteModal');
  validateVisibleImageFields('siteModal');
}
async function saveSite(event) {
  event.preventDefault();
  if (!requireAdmin()) return;
  captureSiteLocale();
  captureUiTextLocale();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  captureContactEditor();
  data.contacts = contactEditorDraft.map(validContact);
  if (!validateContacts(data.contacts)) return toast(ct('invalidContact'),true);
  // Maintain old fields for backward compatibility with prior website releases.
  data.contactEmail = data.contacts.find(x=>x.type==='email' && isEmailAddress(x.value))?.value || '';
  data.instagramUrl = data.contacts.find(x=>x.type==='instagram' && contactUrl(x.target || x.value))?.target || data.contacts.find(x=>x.type==='instagram' && contactUrl(x.value))?.value || '';
  for (const key of Object.keys(PROFILE_FRAME_DEFAULTS)) data[key]=profileSetting(data[key],key);
  data.musicEnabled = el('siteMusicEnabled').checked;
  data.musicVolume = Math.min(100,Math.max(0,Number(data.musicVolume || 0)));
  data.accentColor = HEX_COLOR.test(String(data.accentColor)) ? data.accentColor.toUpperCase() : '#E11D48';
  data.typography = previewTypographyValues();
  data.uiText = structuredClone(uiTextEditorDraft);
  for (const key of Object.keys(TYPOGRAPHY_RULES)) delete data[key];
  for (const key of ['profilePhotoUrl','storyImageUrl','storyThumbOneUrl','storyThumbTwoUrl']) {
    if (data[key] && !safeUrl(data[key])) return toast(`URL HTTPS tidak valid: ${key}`, true);
  }
  if (data.instagramUrl && !safeUrl(data.instagramUrl)) return toast('URL Instagram harus HTTPS.', true);
  if (data.musicUrl && !safeUrl(data.musicUrl)) return toast('URL musik harus HTTPS.',true);
  if (data.musicEnabled && !safeUrl(data.musicUrl)) return toast('Aktifkan musik hanya setelah mengisi URL audio publik.',true);
  data.autoSlideSeconds = clampSeconds(data.autoSlideSeconds);
  data.defaultLanguage = LANGUAGES.includes(data.defaultLanguage) ? data.defaultLanguage : 'en';
  data.translations = structuredClone(siteEditorDraft);
  // Compatibility with pre-existing Firestore fields / future older clients.
  for (const key of SITE_TRANSLATABLE) data[key] =
    siteEditorDraft[data.defaultLanguage]?.[key] || state.site[key] || DEFAULT_SITE[key] || '';
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    await firebase.fs.setDoc(firebase.fs.doc(firebase.db,'site_settings','main'), {
      ...data, updatedAt: firebase.fs.serverTimestamp()
    }, {merge:true});
    state.site = {...state.site,...data};
    applyAppearance();
    configureAmbientAudio();
    applyLanguage();
    closeModal('siteModal');
    toast('Teks, tipografi, tema, musik, dan pengaturan website berhasil disimpan.');
  } catch(error) { toast(friendlyError(error),true); }
  finally { button.disabled = false; }
}

let highlightEditorDraft = {};
let highlightEditorCurrentLanguage = 'en';
function captureHighlightLocale() {
  const form = el('highlightForm');
  const draft = highlightEditorDraft[highlightEditorCurrentLanguage] || {};
  for (const key of HIGHLIGHT_TRANSLATABLE) draft[key] = form.elements.namedItem(key).value;
  highlightEditorDraft[highlightEditorCurrentLanguage] = draft;
}
function showHighlightLocale(language) {
  const form = el('highlightForm');
  const index = el('highlightIndex').value;
  const slide = index === 'new' ? null : getHighlights()[Number(index)];
  highlightEditorCurrentLanguage = language;
  const draft = highlightEditorDraft[language] || {};
  for (const key of HIGHLIGHT_TRANSLATABLE) form.elements.namedItem(key).value =
    draft[key] ?? slide?.[key] ?? '';
}
function openHighlightEditor(index = 'new') {
  if (!requireAdmin()) return;
  const isNew = index === 'new';
  const slide = isNew ? null : getHighlights()[Number(index)];
  if (!isNew && !slide) return;
  const form = el('highlightForm');
  form.reset();
  el('highlightModalTitle').textContent = isNew ? tx('TAMBAH HIGHLIGHT') : `${tx('EDIT HIGHLIGHT')} ${capitalizeId(index)}`;
  el('highlightIndex').value = index;
  form.elements.namedItem('imageUrl').value = slide?.imageUrl || '';
  highlightEditorDraft = structuredClone(slide?.translations || {});
  el('highlightEditLanguage').value = state.language;
  showHighlightLocale(state.language);
  el('deleteHighlightButton').hidden = isNew || getHighlights().length <= 1;
  openModal('highlightModal');
  validateVisibleImageFields('highlightModal');
}
async function saveHighlight(event) {
  event.preventDefault();
  if (!requireAdmin()) return;
  captureHighlightLocale();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const isNew = data.highlightIndex === 'new';
  const index = isNew ? getHighlights().length : Number(data.highlightIndex);
  if (!isNew && (!Number.isInteger(index) || index < 0 || index >= getHighlights().length)) return;
  if (!safeUrl(data.imageUrl)) return toast('URL background hero harus HTTPS.',true);
  const nextHighlights = getHighlights().map(item => structuredClone(item));
  const original = isNew ? {} : nextHighlights[index];
  const defaultLang = LANGUAGES.includes(state.site.defaultLanguage) ? state.site.defaultLanguage : 'en';
  const result = { ...original, imageUrl: safeUrl(data.imageUrl), translations:structuredClone(highlightEditorDraft) };
  for (const key of HIGHLIGHT_TRANSLATABLE) result[key] =
    highlightEditorDraft[defaultLang]?.[key] || highlightEditorDraft[highlightEditorCurrentLanguage]?.[key] || original[key] || '';
  if (!result.headline || !result.label || !result.cardTitle) return toast('Isi label, judul hero, dan judul kartu.', true);
  nextHighlights[index] = result;
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    await firebase.fs.setDoc(firebase.fs.doc(firebase.db,'site_settings','main'), {
      highlights:nextHighlights,updatedAt:firebase.fs.serverTimestamp()
    }, {merge:true});
    closeModal('highlightModal');
    state.activeSlide = index;
    ensureActiveVisible();
    toast(t('added'));
  } catch(error) { toast(friendlyError(error),true); }
  finally { button.disabled = false; }
}
async function deleteHighlight() {
  if (!requireAdmin()) return;
  const index = Number(el('highlightIndex').value);
  const current = getHighlights();
  if (!Number.isInteger(index) || current.length <= 1 || !current[index]) return;
  if (!window.confirm(`${tx("Hapus highlight")} ${capitalizeId(index)}?`)) return;
  const nextHighlights = current.filter((_,i) => i !== index);
  try {
    await firebase.fs.setDoc(firebase.fs.doc(firebase.db,'site_settings','main'), {
      highlights:nextHighlights,updatedAt:firebase.fs.serverTimestamp()
    },{merge:true});
    state.activeSlide = Math.max(0,Math.min(state.activeSlide,nextHighlights.length-1));
    state.highlightOffset = Math.max(0,Math.min(state.highlightOffset,nextHighlights.length-3));
    closeModal('highlightModal');
    toast(t('removed'));
  } catch(error) { toast(friendlyError(error),true); }
}

// On first admin save, materialize all four preview albums as editable Firestore
// documents. This keeps the other preview albums visible after editing one.
let demoSeedPromise = null;
async function persistDemoAlbumsIfNeeded() {
  if (!state.albumsLoaded) throw new Error(tx('Daftar album masih dimuat. Coba lagi setelah beberapa saat.'));
  if (state.albums.length || state.site.albumsInitialized) return;
  if (!demoSeedPromise) {
    demoSeedPromise = (async () => {
      const batch = firebase.fs.writeBatch(firebase.db);
      for (const album of DEMO_ALBUMS) {
        const { id, ...data } = album;
        batch.set(firebase.fs.doc(firebase.db, 'albums', id), {
          ...structuredClone(data),
          createdAt: firebase.fs.serverTimestamp(), updatedAt: firebase.fs.serverTimestamp()
        });
      }
      batch.set(firebase.fs.doc(firebase.db, 'site_settings', 'main'), { albumsInitialized: true }, { merge: true });
      await batch.commit();
      state.site.albumsInitialized = true;
    })().catch((error) => { demoSeedPromise = null; throw error; });
  }
  return demoSeedPromise;
}

let albumEditorDraft = {};
let albumEditorCurrentLanguage = 'en';
function captureAlbumLocale() {
  const form = el('albumForm');
  const draft = albumEditorDraft[albumEditorCurrentLanguage] || {};
  for (const key of ALBUM_TRANSLATABLE) draft[key] = form.elements.namedItem(key).value;
  albumEditorDraft[albumEditorCurrentLanguage] = draft;
}
function showAlbumLocale(language) {
  const form = el('albumForm');
  albumEditorCurrentLanguage = language;
  const album = el('albumId').value ? getAlbum(el('albumId').value) : null;
  const draft = albumEditorDraft[language] || {};
  for (const key of ALBUM_TRANSLATABLE) form.elements.namedItem(key).value = draft[key] ?? album?.[key] ?? '';
}
function openAlbumEditor(id = '') {
  if (!requireAdmin()) return;
  const album = id ? getAlbum(id) : null;
  el('albumFormTitle').textContent = album ? tx('EDIT ALBUM') : tx('TAMBAH ALBUM');
  el('albumForm').reset();
  el('albumId').value = album?.id || '';
  for (const key of ['category','coverUrl','sortOrder']) {
    el('albumForm').elements.namedItem(key).value = album?.[key] ?? (key === 'sortOrder' ? String(state.albums.length+1) : '');
  }
  albumEditorDraft = structuredClone(album?.translations || {});
  el('albumEditLanguage').value = state.language;
  showAlbumLocale(state.language);
  openModal('albumFormModal');
  validateVisibleImageFields('albumFormModal');
}
async function saveAlbum(event) {
  event.preventDefault();
  if (!requireAdmin()) return;
  captureAlbumLocale();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  if (!safeUrl(data.coverUrl)) return toast('Cover album harus menggunakan URL HTTPS.',true);
  const albumId = data.albumId;
  const old = albumId ? getAlbum(albumId) : null;
  const defaultLang = LANGUAGES.includes(state.site.defaultLanguage) ? state.site.defaultLanguage : 'en';
  const textLocale = albumEditorDraft[defaultLang] || albumEditorDraft[albumEditorCurrentLanguage] || {};
  const payload = {
    title: textLocale.title?.trim() || old?.title || data.title.trim(),
    description: textLocale.description?.trim() || old?.description || data.description.trim(),
    translations: structuredClone(albumEditorDraft),
    category: data.category.trim(),coverUrl:safeUrl(data.coverUrl),
    sortOrder:Math.max(0,Number(data.sortOrder)||0),updatedAt:firebase.fs.serverTimestamp()
  };
  if (!payload.title || !payload.category) return toast('Judul dan kategori album wajib diisi.',true);
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    await persistDemoAlbumsIfNeeded();
    if (albumId) await firebase.fs.updateDoc(firebase.fs.doc(firebase.db,'albums',albumId),payload);
    else await firebase.fs.addDoc(firebase.fs.collection(firebase.db,'albums'),{
      ...payload,photos:[],createdAt:firebase.fs.serverTimestamp()
    });
    closeModal('albumFormModal');
    toast(albumId ? 'Album berhasil diperbarui.' : 'Album berhasil ditambahkan.');
  } catch(error) { toast(friendlyError(error),true); }
  finally { button.disabled = false; }
}

async function deleteAlbum(id) {
  if (!requireAdmin()) return;
  const album = getAlbum(id);
  if (!album) return;
  if (!window.confirm(`${tx("Hapus album")} "${album.title}" ${tx("beserta seluruh referensi fotonya? URL asli di ImageKit tidak akan terhapus.")}`)) return;
  try {
    await persistDemoAlbumsIfNeeded();
    await firebase.fs.setDoc(firebase.fs.doc(firebase.db,'site_settings','main'), {albumsInitialized: true}, {merge: true});
    await firebase.fs.deleteDoc(firebase.fs.doc(firebase.db,'albums',id));
    if (state.activeAlbumId === id) closeModal('galleryModal');
    toast('Album dihapus dari Firestore. File ImageKit tidak terpengaruh.');
  } catch (error) { toast(friendlyError(error), true); }
}

function photoKey() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID() : `p_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}
let photoEditorDraft = {};
let photoEditorCurrentLanguage = 'en';
function capturePhotoLocale() {
  const form = el('photoForm');
  const draft = photoEditorDraft[photoEditorCurrentLanguage] || {};
  for (const key of PHOTO_TRANSLATABLE) draft[key] = form.elements.namedItem(key).value;
  photoEditorDraft[photoEditorCurrentLanguage] = draft;
}
function showPhotoLocale(language) {
  const form = el('photoForm');
  photoEditorCurrentLanguage = language;
  const photoId = el('photoId').value;
  const album = getAlbum(el('photoAlbumId').value);
  const photo = normalizedPhotos(album).find(p => p.id === photoId);
  const draft = photoEditorDraft[language] || {};
  for (const key of PHOTO_TRANSLATABLE) form.elements.namedItem(key).value = draft[key] ?? photo?.[key] ?? '';
}
function openPhotoEditor(photoId = '') {
  if (!requireAdmin()) return;
  const album = getAlbum(state.activeAlbumId);
  if (!album) return;
  const photo = normalizedPhotos(album).find(p => p.id === photoId);
  const form = el('photoForm');
  form.reset();
  el('photoFormTitle').textContent = photo ? tx('EDIT FOTO') : tx('TAMBAH FOTO');
  el('photoAlbumId').value = album.id;
  el('photoId').value = photo?.id || '';
  for (const key of ['url','category']) form.elements.namedItem(key).value = photo?.[key] ?? '';
  for (const key of ['camera','lens','focalLength','shutter','aperture','iso']) form.elements.namedItem(key).value = photo?.exif?.[key] ?? '';
  photoEditorDraft = structuredClone(photo?.translations || {});
  el('photoEditLanguage').value = state.language;
  showPhotoLocale(state.language);
  openModal('photoFormModal');
  validateVisibleImageFields('photoFormModal');
}
async function savePhoto(event) {
  event.preventDefault();
  if (!requireAdmin()) return;
  capturePhotoLocale();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const album = getAlbum(data.photoAlbumId);
  if (!album) return toast('Album tidak ditemukan.',true);
  if (!safeUrl(data.url)) return toast('URL foto harus HTTPS.',true);
  const photos = [...normalizedPhotos(album)];
  const existingIndex = photos.findIndex(p => p.id === data.photoId);
  const old = existingIndex >= 0 ? photos[existingIndex] : null;
  const defaultLang = LANGUAGES.includes(state.site.defaultLanguage) ? state.site.defaultLanguage : 'en';
  const textLocale = photoEditorDraft[defaultLang] || photoEditorDraft[photoEditorCurrentLanguage] || {};
  const payload = {
    id:data.photoId || photoKey(),url:safeUrl(data.url),
    title:textLocale.title?.trim() || old?.title || data.title.trim(),
    description:textLocale.description?.trim() || old?.description || data.description.trim(),
    translations: structuredClone(photoEditorDraft),
    category:data.category.trim(),
    exif:Object.fromEntries(['camera','lens','focalLength','shutter','aperture','iso'].map(key => [key,data[key].trim()]))
  };
  if (!payload.title) return toast('Judul foto wajib diisi.',true);
  if (existingIndex >= 0) photos[existingIndex] = payload;
  else photos.push(payload);
  const button = form.querySelector('[type="submit"]');
  button.disabled = true;
  try {
    await persistDemoAlbumsIfNeeded();
    await firebase.fs.updateDoc(firebase.fs.doc(firebase.db,'albums',album.id),{
      photos, updatedAt:firebase.fs.serverTimestamp()
    });
    closeModal('photoFormModal');
    toast(existingIndex >= 0 ? 'Foto berhasil diperbarui.' : 'Foto berhasil ditambahkan ke album.');
  } catch(error) { toast(friendlyError(error),true); }
  finally { button.disabled = false; }
}

async function deletePhoto(photoId) {
  if (!requireAdmin()) return;
  const album = getAlbum(state.activeAlbumId);
  if (!album) return;
  const photo = normalizedPhotos(album).find((p) => p.id === photoId);
  if (!photo || !window.confirm(`${tx("Hapus referensi foto")} "${photo.title}" ${state.language === "en" ? "from this album?" : state.language === "ja" ? "をこのアルバムから削除しますか？" : "dari album?"}`)) return;
  const photos = normalizedPhotos(album).filter((p) => p.id !== photoId);
  try {
    await persistDemoAlbumsIfNeeded();
    await firebase.fs.updateDoc(firebase.fs.doc(firebase.db,'albums',album.id), {
      photos, updatedAt: firebase.fs.serverTimestamp()
    });
    toast('Foto dihapus dari album. File di ImageKit tidak dihapus.');
  } catch (error) { toast(friendlyError(error), true); }
}

async function importDemoContent() {
  if (!requireAdmin()) return;
  if (!state.albumsLoaded || state.albums.length) return toast('Import hanya tersedia saat koleksi albums kosong.', true);
  if (!window.confirm(tx('Publikasikan 4 album demo dan pengaturan halaman awal ke Firestore? Data akan dapat diedit setelah import.'))) return;
  const button = el('adminImportDemo');
  button.disabled = true;
  try {
    const batch = firebase.fs.writeBatch(firebase.db);
    const settings = firebase.fs.doc(firebase.db,'site_settings','main');
    batch.set(settings, { ...state.site, albumsInitialized: true, updatedAt: firebase.fs.serverTimestamp() }, { merge: true });
    for (const album of DEMO_ALBUMS) {
      const ref = firebase.fs.doc(firebase.db,'albums',album.id);
      const { id: _demoId, ...payload } = album;
      batch.set(ref, { ...structuredClone(payload), createdAt: firebase.fs.serverTimestamp(), updatedAt: firebase.fs.serverTimestamp() });
    }
    await batch.commit();
    state.site.albumsInitialized = true;
    toast('Empat album demo berhasil dipublikasikan ke Firestore.');
  } catch (error) { toast(friendlyError(error), true); }
  finally { button.disabled = false; }
}

function setSearchOpen(open) {
  el('searchPanel').hidden = !open;
  el('searchToggle').setAttribute('aria-expanded', String(open));
  if (open) el('searchInput').focus();
}
function resetSearch() {
  state.currentCategory = 'ALL';
  state.currentQuery = '';
  state.visibleAlbumCount = ALBUM_PAGE_SIZE;
  state.albumsExpanded = false;
  el('searchInput').value = '';
  renderAlbums();
}
function onScroll() {
  el('siteHeader').classList.toggle('is-scrolled', window.scrollY > 35);
  const links = document.querySelectorAll('.nav__link');
  let selected = 'home';
  for (const id of ['home','albums','about','contact']) {
    const section = el(id);
    if (section && section.getBoundingClientRect().top < window.innerHeight * .38) selected = id;
  }
  links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${selected}`));
}

function attachEvents() {
  document.addEventListener('click', (event) => {
    const copy = event.target.closest('[data-copy-contact]');
    if (copy) { void copyContact(copy.dataset.copyContact); return; }
    const target = event.target.closest('button, [data-close]');
    if (!target) return;
    if (target.dataset.close) return closeModal(target.dataset.close);
    if (target.dataset.slide !== undefined) { setSlide(Number(target.dataset.slide)); resetAutoSlide(); return; }
    if (target.dataset.highlightNav !== undefined) return updateHighlightWindow(Number(target.dataset.highlightNav));
    if (target.dataset.openAlbum) return openAlbum(target.dataset.openAlbum);
    if (target.dataset.openPhoto !== undefined) return openLightbox(Number(target.dataset.openPhoto));
    if (target.dataset.editHighlight !== undefined) return openHighlightEditor(Number(target.dataset.editHighlight));
    if (target.dataset.editAlbum) return openAlbumEditor(target.dataset.editAlbum);
    if (target.dataset.deleteAlbum) return deleteAlbum(target.dataset.deleteAlbum);
    if (target.dataset.editPhoto) return openPhotoEditor(target.dataset.editPhoto);
    if (target.dataset.deletePhoto) return deletePhoto(target.dataset.deletePhoto);
    if (target.dataset.filter !== undefined) {
      state.currentCategory = target.dataset.filter;
      if (state.currentCategory !== 'ALL') state.albumsExpanded = true;
      state.visibleAlbumCount = ALBUM_PAGE_SIZE;
      renderAlbums();
    }
  });
  el('languageSelect').addEventListener('change', event => setLanguage(event.target.value));
  el('ambientToggle').addEventListener('click',toggleAmbientMusic);
  el('ambientAudio').addEventListener('error',()=>{disarmAmbientGesture();ambientRequestId++;cancelAnimationFrame(ambientFadeFrame);if(ambientPlaying)toast('Audio tidak dapat dimuat. Periksa URL soundtrack.',true);ambientPlaying=false;updateAmbientButton();});
  el('ambientAudio').addEventListener('pause',()=>{if(ambientPlaying && el('ambientAudio').paused){ambientPlaying=false;updateAmbientButton();}});
  el('siteUiTextLanguage').addEventListener('change',event=>{captureUiTextLocale();switchUiTextLocale(event.target.value);});
  el('siteAccentHex').addEventListener('input',event=>{if(HEX_COLOR.test(event.target.value))syncAccentEditor(event.target.value);});
  el('siteAccentPicker').addEventListener('input',event=>syncAccentEditor(event.target.value));
  el('themePresets').addEventListener('click',event=>{const b=event.target.closest('[data-theme-color]');if(b)syncAccentEditor(b.dataset.themeColor);});
  el('resetThemeColor').addEventListener('click',()=>syncAccentEditor('#E11D48'));
  el('typographyEditor').addEventListener('input',event=>{
    const input=event.target;
    if(!input.name || !(input.name in TYPOGRAPHY_RULES)) return;
    el(`${input.name}Out`).textContent=`${input.value} px`;
    applyAppearance(el('siteAccentHex').value,previewTypographyValues());
  });
  el('resetTypography').addEventListener('click',()=>syncTypographyEditor(Object.fromEntries(Object.entries(TYPOGRAPHY_RULES).map(([k,v])=>[k,v[2]]))));
  el('siteMusicVolume').addEventListener('input',event=>{el('siteMusicVolumeOut').textContent=`${event.target.value}%`;});
  el('siteEditLanguage').addEventListener('change', event => {
    captureSiteLocale(); showSiteLocale(event.target.value);
  });
  el('highlightEditLanguage').addEventListener('change', event => {
    captureHighlightLocale(); showHighlightLocale(event.target.value);
  });
  el('albumEditLanguage').addEventListener('change', event => {
    captureAlbumLocale(); showAlbumLocale(event.target.value);
  });
  el('photoEditLanguage').addEventListener('change', event => {
    capturePhotoLocale(); showPhotoLocale(event.target.value);
  });
  el('addHighlightButton').addEventListener('click', () => openHighlightEditor('new'));
  el('adminAddHighlight').addEventListener('click', () => openHighlightEditor('new'));
  el('deleteHighlightButton').addEventListener('click', deleteHighlight);
  el('highlightList').addEventListener('wheel', onHighlightWheel, {passive:false});
  document.addEventListener('visibilitychange', resetAutoSlide);
  el('searchToggle').addEventListener('click', () => setSearchOpen(el('searchPanel').hidden));
  el('searchInput').addEventListener('input', (event) => {
    state.currentQuery = event.currentTarget.value;
    if (state.currentQuery.trim()) state.albumsExpanded = true;
    state.visibleAlbumCount = ALBUM_PAGE_SIZE;
    renderAlbums();
  });
  el('resetFilters').addEventListener('click', resetSearch);
  el('albumLoadMore').addEventListener('click', () => {
    state.visibleAlbumCount += ALBUM_PAGE_SIZE;
    renderAlbums();
  });
  el('albumExpand').addEventListener('click',expandAlbums);
  el('albumCollapse').addEventListener('click',collapseAlbums);
  el('albumArrowPrev').addEventListener('click',()=>scrollAlbumCarousel(-1));
  el('albumArrowNext').addEventListener('click',()=>scrollAlbumCarousel(1));
  const carouselVp = el('albumCarouselViewport');
  carouselVp.addEventListener('mouseenter',()=>{state.albumCarouselHover=true;});
  carouselVp.addEventListener('mouseleave',()=>{state.albumCarouselHover=false;postponeCarouselAuto();});
  carouselVp.addEventListener('focusin',()=>{state.albumCarouselHover=true;});
  carouselVp.addEventListener('focusout',()=>{state.albumCarouselHover=false;postponeCarouselAuto();});
  carouselVp.addEventListener('scroll',normalizeCarouselPosition,{passive:true});
  // Revisi 11: hold + drag anywhere on an album cover to smoothly pan.
  // Pointer capture protects dragging outside the viewport; a movement
  // threshold separates clicks (open album) from drags (scroll only).
  let recentAlbumDragUntil = 0;
  let albumInertiaFrame = 0;
  function finishCarouselDrag(event, cancelled = false) {
    if (!carouselDragState) return;
    const drag = carouselDragState;
    carouselDragState = null;
    state.albumCarouselDrag = false;
    carouselVp.classList.remove('is-dragging');
    if (carouselVp.hasPointerCapture?.(drag.id)) {
      try {carouselVp.releasePointerCapture(drag.id)} catch {}
    }
    if (drag.moved) {
      recentAlbumDragUntil = performance.now()+450;
      // A little momentum after release, but none for reduced-motion users.
      if (!cancelled && !reducedMotion() && Math.abs(drag.velocity)>0.15) {
        let v = Math.max(-1.4,Math.min(1.4,drag.velocity));
        let previous=performance.now();
        function glide(now) {
          const dt=Math.min(32,now-previous);previous=now;
          carouselVp.scrollLeft-=v*dt;
          normalizeCarouselPosition();
          v*=Math.pow(.91,dt/16);
          if(Math.abs(v)>.025) albumInertiaFrame=requestAnimationFrame(glide);
          else albumInertiaFrame=0;
        }
        albumInertiaFrame=requestAnimationFrame(glide);
      }
    }
    postponeCarouselAuto();
  }
  carouselVp.addEventListener('dragstart',event=>event.preventDefault());
  carouselVp.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='mouse'||event.button!==0||state.albumsExpanded) return;
    cancelAnimationFrame(albumInertiaFrame);albumInertiaFrame=0;
    carouselDragState={id:event.pointerId,x:event.clientX,lastX:event.clientX,lastTime:performance.now(),left:carouselVp.scrollLeft,moved:false,velocity:0};
    state.albumCarouselDrag=true;postponeCarouselAuto();
  });
  carouselVp.addEventListener('pointermove',event=>{
    const drag=carouselDragState;
    if(!drag||event.pointerId!==drag.id||event.pointerType!=='mouse') return;
    const distance=event.clientX-drag.x;
    if(!drag.moved&&Math.abs(distance)>6) {drag.moved=true;carouselVp.classList.add('is-dragging');try {carouselVp.setPointerCapture(event.pointerId)} catch {}}
    if(!drag.moved) return;
    event.preventDefault();
    const now=performance.now();
    const dt=Math.max(1,now-drag.lastTime);
    drag.velocity=(event.clientX-drag.lastX)/dt;
    drag.lastX=event.clientX;drag.lastTime=now;
    carouselVp.scrollLeft=drag.left-distance;
    normalizeCarouselPosition();
    // Reset drag origin when wrapping around a repeated carousel segment.
    const expected=drag.left-distance;
    const delta=carouselVp.scrollLeft-expected;
    if(Math.abs(delta)>carouselSegment*.5){drag.left+=delta;}
  });
  carouselVp.addEventListener('pointerup',event=>finishCarouselDrag(event));
  carouselVp.addEventListener('pointercancel',event=>finishCarouselDrag(event,true));
  window.addEventListener('blur',()=>finishCarouselDrag(null,true));
  carouselVp.addEventListener('click',event=>{
    if(performance.now()<=recentAlbumDragUntil) {
      event.preventDefault();event.stopImmediatePropagation();
      recentAlbumDragUntil=0;
    }
  },true);
  window.addEventListener('resize',()=>{if(!state.albumsExpanded)resetCarouselPosition();renderHighlights();});
  el('mobileToggle').addEventListener('click', () => {
    const open = !el('mainNav').classList.contains('is-open');
    el('mainNav').classList.toggle('is-open', open);
    el('mobileToggle').setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav__link').forEach((link) => link.addEventListener('click', () => {
    el('mainNav').classList.remove('is-open');
    el('mobileToggle').setAttribute('aria-expanded', 'false');
    setSearchOpen(false);
  }));
  el('loginTrigger').addEventListener('click', () => openModal('loginModal'));
  el('loginForm').addEventListener('submit', doLogin);
  el('editSiteButton').addEventListener('click', openSiteEditor);
  el('editProfileButton').addEventListener('click', openSiteEditor);
  el('siteProfilePhoto').addEventListener('input', () => {
    clearTimeout(profilePreviewDebounce);
    profilePreviewDebounce = setTimeout(checkProfilePhotoUrl, 280);
  });
  el('siteProfilePhoto').addEventListener('change', checkProfilePhotoUrl);
  el('profileFrameEditor').addEventListener('input',event=>{
    if(event.target.matches('input[type="range"]')) updateProfileFramePreview();
  });
  el('profileFramePreviewDevice').addEventListener('change',updateProfileFramePreview);
  for (const id of ['siteProfileName','siteProfileRole','siteProfileBio']) {
    el(id).addEventListener('input', updateProfileFramePreview);
  }
  el('resetProfileFrame').addEventListener('click',()=>syncProfileFrameEditor(PROFILE_FRAME_DEFAULTS));

  el('editGalleryAlbum').addEventListener('click', () => openAlbumEditor(state.activeAlbumId));
  el('adminEditSite').addEventListener('click', openSiteEditor);
  el('adminAddAlbum').addEventListener('click', () => openAlbumEditor());
  el('addAlbumButton').addEventListener('click', () => openAlbumEditor());
  el('adminLogout').addEventListener('click', doLogout);
  el('adminImportDemo').addEventListener('click', importDemoContent);
  el('addPhotoButton').addEventListener('click', () => openPhotoEditor());
  el('contactShowMore').addEventListener('click',()=>openModal('contactMoreModal'));
  el('contactAddButton').addEventListener('click',()=>{
    captureContactEditor();
    if (contactEditorDraft.length>=50) return toast(ct('maxContacts'),true);
    contactEditorDraft.push(validContact({id:contactId(),type:'custom',label:'',value:'',action:'auto',target:''}));
    renderContactEditor();
    el('contactEditor').lastElementChild?.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
  el('contactEditor').addEventListener('change',event=>{
    if (!event.target.matches('[data-contact-field="type"]')) return;
    captureContactEditor();renderContactEditor();
  });
  el('contactEditor').addEventListener('click',event=>{
    const remove=event.target.closest('[data-contact-remove]');
    const order=event.target.closest('[data-contact-order]');
    if (!remove && !order) return;
    captureContactEditor();
    if (remove) contactEditorDraft.splice(Number(remove.dataset.contactRemove),1);
    if (order) {
      const i=Number(order.dataset.contactIndex), j=i+Number(order.dataset.contactOrder);
      if (j>=0 && j<contactEditorDraft.length) [contactEditorDraft[i],contactEditorDraft[j]]=[contactEditorDraft[j],contactEditorDraft[i]];
    }
    renderContactEditor();
  });
  el('siteForm').addEventListener('submit', saveSite);
  el('highlightForm').addEventListener('submit', saveHighlight);
  el('albumForm').addEventListener('submit', saveAlbum);
  el('photoForm').addEventListener('submit', savePhoto);
  el('prevPhoto').addEventListener('click', () => navigatePhoto(-1));
  el('nextPhoto').addEventListener('click', () => navigatePhoto(1));
  installLightboxZoom();
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (state.modalStack.length) closeTopModal();
      else if (!el('searchPanel').hidden) setSearchOpen(false);
      else { el('mainNav').classList.remove('is-open'); el('mobileToggle').setAttribute('aria-expanded','false'); }
      return;
    }
    if (!el('lightboxModal').hidden && event.key === 'ArrowRight') navigatePhoto(1);
    else if (!el('lightboxModal').hidden && event.key === 'ArrowLeft') navigatePhoto(-1);
    else if (!el('lightboxModal').hidden && ['+','='].includes(event.key)) { event.preventDefault(); zoomFromCenter(1.4); }
    else if (!el('lightboxModal').hidden && ['-','_'].includes(event.key)) { event.preventDefault(); zoomFromCenter(1/1.4); }
    else if (!el('lightboxModal').hidden && event.key === '0') { event.preventDefault(); resetLightboxZoom(); }
    else if (event.key === '/' && !state.modalStack.length && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault(); setSearchOpen(true);
    }
  });
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Image URL checks in EVERY admin form, not only the profile editor.
const imageEditorFields = ['siteStoryImage','siteThumbOne','siteThumbTwo',
  'highlightImage','albumCover','photoUrl'];
const imagePreviewTimers = new Map();
const imagePreviewVersions = new Map();

function validateImageField(input) {
  const target = document.getElementById(`${input.id}ImageStatus`);
  if (!target) return;
  const value = input.value.trim();
  const version = (imagePreviewVersions.get(input.id) || 0) + 1;
  imagePreviewVersions.set(input.id, version);
  target.hidden = !value;
  if (!value) return;
  const safe = safeUrl(value);
  if (!safe) {
    target.textContent = tx('URL tidak valid. Gunakan URL HTTPS publik.');
    target.dataset.status = 'error';
    return;
  }
  target.textContent = tx('Memeriksa gambar...');
  target.dataset.status = 'loading';
  loadImageUrl(safe, input.id === 'siteStoryImage' || input.id === 'highlightImage' ? 'large' : 'thumb').then(usable => {
    if (imagePreviewVersions.get(input.id) !== version) return;
    if (!usable) {
      target.textContent = tx('Gagal dimuat. Periksa URL asli, izin publik, dan batas ImageKit.');
      target.dataset.status = 'error';
    } else {
      target.textContent = usable === originalImageUrl(safe)
        ? tx('✓ Gambar asli berhasil dimuat.')
        : tx('✓ Gambar berhasil dimuat dari URL alternatif.');
      target.dataset.status = 'ok';
    }
  });
}
function installImageFieldChecks() {
  for (const id of imageEditorFields) {
    const input = el(id);
    if (!input) continue;
    const status = document.createElement('p');
    status.id = `${id}ImageStatus`;
    status.className = 'image-url-status';
    status.setAttribute('aria-live','polite');
    status.hidden = true;
    input.insertAdjacentElement('afterend', status);
    input.addEventListener('input', () => {
      clearTimeout(imagePreviewTimers.get(id));
      imagePreviewTimers.set(id, setTimeout(() => validateImageField(input), 320));
    });
    input.addEventListener('change', () => validateImageField(input));
  }
}
function validateVisibleImageFields(modalId) {
  document.querySelectorAll(`#${modalId} .editor-form input[type="url"]`).forEach(input => {
    if (imageEditorFields.includes(input.id)) validateImageField(input);
  });
}

function init() {
  const year = String(new Date().getFullYear());
  el('currentYear').textContent = year;
  el('footerYear').textContent = year;
  document.addEventListener('error', onImageError, true);
  installImageFieldChecks();
  attachEvents();
  // Do NOT render default site before remote Firestore has returned.
  // A loading screen prevents the old/default hero from flashing on refresh.
  startFirebase();
  // Failure safety for blocked CDN/connection. Display a retry, not stale demo.
  window.setTimeout(() => {
    if (!state.booted) {
      setBootMessage('Could not load the latest portfolio. Check your connection.');
      el('bootRetry').hidden = false;
    }
  }, 14000);
}
init();

// Export for optional console testing (not used by site code).
export { imagekitUrl, imageCandidates, originalImageUrl, safeUrl, DEFAULT_SITE };
