export type StandGrade = 'A' | 'B' | 'C' | 'D' | 'E' | '∞' | '?';
export type StandAlignment = 'Ally' | 'Enemy';

export interface JoJoStand {
  id: string;
  name: string;
  japaneseName: string;
  user: string;
  part: 'Part 3' | 'Part 4' | 'Part 5' | 'Part 6' | 'Part 7';
  alignment: StandAlignment;
  type: string;
  battleCry?: string;
  ability: string;
  stats: {
    power: StandGrade;
    speed: StandGrade;
    range: StandGrade;
    stamina: StandGrade;
    precision: StandGrade;
    potential: StandGrade;
  };
}

export const JOJO_STANDS: JoJoStand[] = [
  // ================= PART 3: STARDUST CRUSADERS =================
  {
    id: 'star-platinum',
    name: 'Star Platinum',
    japaneseName: 'スタープラチナ',
    user: 'Jotaro Kujo',
    part: 'Part 3',
    alignment: 'Ally',
    type: 'Close-Range Power',
    battleCry: 'ORA ORA ORA!',
    ability:
      'Kekuatan fisik, kecepatan, dan presisi luar biasa. Mampu menghentikan waktu selama beberapa detik melalui Star Platinum: The World.',
    stats: { power: 'A', speed: 'A', range: 'C', stamina: 'A', precision: 'A', potential: 'A' },
  },
  {
    id: 'magicians-red',
    name: "Magician's Red",
    japaneseName: 'マジシャンズレッド',
    user: 'Muhammad Avdol',
    part: 'Part 3',
    alignment: 'Ally',
    type: 'Close-Range / Pyro',
    ability:
      'Memanipulasi api panas ekstrem yang dapat dibentuk menjadi serangan jarak jauh seperti Cross Fire Hurricane dan detektor panas.',
    stats: { power: 'B', speed: 'B', range: 'C', stamina: 'B', precision: 'C', potential: 'D' },
  },
  {
    id: 'hermit-purple',
    name: 'Hermit Purple',
    japaneseName: 'ハーミットパープル',
    user: 'Joseph Joestar',
    part: 'Part 3',
    alignment: 'Ally',
    type: 'Utility / Divination',
    ability:
      'Sulur berduri yang mampu menghasilkan foto cenayang melalui kamera, memetakan lokasi, menyalurkan Hamon, dan meretas perangkat elektronik.',
    stats: { power: 'D', speed: 'C', range: 'D', stamina: 'A', precision: 'D', potential: 'E' },
  },
  {
    id: 'hierophant-green',
    name: 'Hierophant Green',
    japaneseName: 'ハイエロファントグリーン',
    user: 'Noriaki Kakyoin',
    part: 'Part 3',
    alignment: 'Ally',
    type: 'Long-Distance',
    ability:
      'Tubuhnya dapat terurai menjadi tentakel panjang untuk mengintai atau menjebak lawan, serta menembakkan Emerald Splash.',
    stats: { power: 'C', speed: 'B', range: 'A', stamina: 'B', precision: 'C', potential: 'D' },
  },
  {
    id: 'silver-chariot',
    name: 'Silver Chariot',
    japaneseName: 'シルバーチャリオッツ',
    user: 'Jean Pierre Polnareff',
    part: 'Part 3',
    alignment: 'Ally',
    type: 'Close-Range Power',
    battleCry: 'HORA HORA HORA!',
    ability:
      'Stand kesatria berpedang rapier dengan kecepatan tebasan ekstrem. Saat melepas armornya, kecepatannya meningkat drastis.',
    stats: { power: 'C', speed: 'A', range: 'C', stamina: 'B', precision: 'B', potential: 'C' },
  },
  {
    id: 'the-fool',
    name: 'The Fool',
    japaneseName: 'ザ・フール',
    user: 'Iggy',
    part: 'Part 3',
    alignment: 'Ally',
    type: 'Materialized / Sand',
    ability:
      'Terbuat dari pasir yang dapat berubah bentuk sesuka hati menjadi perisai, sayap luncur, atau duplikat tubuh sehingga kebal terhadap serangan fisik biasa.',
    stats: { power: 'B', speed: 'C', range: 'D', stamina: 'C', precision: 'D', potential: 'C' },
  },
  {
    id: 'the-world',
    name: 'The World',
    japaneseName: 'ザ・ワールド',
    user: 'DIO',
    part: 'Part 3',
    alignment: 'Enemy',
    type: 'Close-Range Power',
    battleCry: 'MUDA MUDA MUDA!',
    ability:
      'Memiliki kekuatan fisik setara Star Platinum dan kemampuan menghentikan waktu hingga 9 detik penuh.',
    stats: { power: 'A', speed: 'A', range: 'C', stamina: 'A', precision: 'B', potential: 'B' },
  },
  {
    id: 'cream',
    name: 'Cream',
    japaneseName: 'クリーム',
    user: 'Vanilla Ice',
    part: 'Part 3',
    alignment: 'Enemy',
    type: 'Close-Range / Void',
    ability:
      'Menelan dirinya sendiri dan penggunanya untuk berubah menjadi bola kehampaan tak terlihat yang melenyapkan segala sesuatu yang disentuhnya.',
    stats: { power: 'B', speed: 'B', range: 'D', stamina: 'C', precision: 'C', potential: 'D' },
  },
  {
    id: 'geb',
    name: 'Geb',
    japaneseName: 'ゲブ神',
    user: "N'Doul",
    part: 'Part 3',
    alignment: 'Enemy',
    type: 'Long-Distance / Water',
    ability:
      'Stand air jarak sangat jauh yang dikendalikan lewat pendengaran tajam penggunanya di padang pasir untuk memotong atau menenggelamkan target.',
    stats: { power: 'C', speed: 'B', range: 'A', stamina: 'B', precision: 'D', potential: 'D' },
  },
  {
    id: 'hanged-man',
    name: 'Hanged Man',
    japaneseName: 'ハングドマン',
    user: 'J. Geil',
    part: 'Part 3',
    alignment: 'Enemy',
    type: 'Long-Distance / Light',
    ability:
      'Hanya ada di dalam pantulan cermin, air, atau mata manusia, lalu menyerang target melalui bayangan dengan kecepatan cahaya saat berpindah pantulan.',
    stats: { power: 'C', speed: 'A', range: 'A', stamina: 'B', precision: 'D', potential: 'D' },
  },
  {
    id: 'osiris',
    name: 'Osiris',
    japaneseName: 'オシリス神',
    user: "Daniel J. D'Arby",
    part: 'Part 3',
    alignment: 'Enemy',
    type: 'Psychological / Soul',
    ability:
      'Mencuri jiwa lawan dan mengubahnya menjadi koin judi apabila lawan mengakui kekalahan secara mental dalam permainan taruhan.',
    stats: { power: 'E', speed: 'D', range: 'D', stamina: 'C', precision: 'D', potential: 'D' },
  },

  // ================= PART 4: DIAMOND IS UNBREAKABLE =================
  {
    id: 'crazy-diamond',
    name: 'Crazy Diamond',
    japaneseName: 'クレイジー・ダイヤモンド',
    user: 'Josuke Higashikata',
    part: 'Part 4',
    alignment: 'Ally',
    type: 'Close-Range Power',
    battleCry: 'DORA RARA RA!',
    ability:
      'Mampu memulihkan benda yang rusak atau menyembuhkan luka makhluk hidup kembali ke bentuk semula secara instan (kecuali penggunanya sendiri).',
    stats: { power: 'A', speed: 'A', range: 'D', stamina: 'B', precision: 'B', potential: 'C' },
  },
  {
    id: 'the-hand',
    name: 'The Hand',
    japaneseName: 'ザ・ハンド',
    user: 'Okuyasu Nijimura',
    part: 'Part 4',
    alignment: 'Ally',
    type: 'Close-Range / Space',
    ability:
      'Tebasan tangan kanannya menghapus ruang dan materi apa pun yang disentuh, menarik objek atau musuh mendekat secara instan.',
    stats: { power: 'B', speed: 'B', range: 'D', stamina: 'C', precision: 'C', potential: 'C' },
  },
  {
    id: 'echoes',
    name: 'Echoes (Act 1–3)',
    japaneseName: 'エコーズ',
    user: 'Koichi Hirose',
    part: 'Part 4',
    alignment: 'Ally',
    type: 'Evolving Stand',
    ability:
      'Berevolusi dalam 3 wujud: menempelkan suara/efek kata pada objek (Act 1 & 2) hingga melipatgandakan gravitasi target dengan 3 Freeze (Act 3).',
    stats: { power: 'B', speed: 'B', range: 'C', stamina: 'B', precision: 'C', potential: 'A' },
  },
  {
    id: 'heavens-door',
    name: "Heaven's Door",
    japaneseName: 'ヘブンズ・ドアー',
    user: 'Rohan Kishibe',
    part: 'Part 4',
    alignment: 'Ally',
    type: 'Psychological / Utility',
    ability:
      'Mengubah tubuh target menjadi halaman buku untuk membaca ingatan dan menuliskan perintah mutlak yang wajib dipatuhi target.',
    stats: { power: 'D', speed: 'B', range: 'B', stamina: 'B', precision: 'C', potential: 'A' },
  },
  {
    id: 'harvest',
    name: 'Harvest',
    japaneseName: 'ハーヴェスト',
    user: 'Shigekiyo Yangu',
    part: 'Part 4',
    alignment: 'Ally',
    type: 'Colony Stand',
    ability:
      'Terdiri dari ratusan unit kecil yang dapat mencari barang hilang di seluruh kota serta menyuntikkan cairan ke tubuh lawan.',
    stats: { power: 'E', speed: 'B', range: 'A', stamina: 'A', precision: 'E', potential: 'C' },
  },
  {
    id: 'killer-queen',
    name: 'Killer Queen',
    japaneseName: 'キラークイーン',
    user: 'Yoshikage Kira',
    part: 'Part 4',
    alignment: 'Enemy',
    type: 'Close-Range / Bomb',
    ability:
      'Mengubah benda apa pun yang disentuhnya menjadi bom. Dilengkapi bom otomatis Sheer Heart Attack dan pemutar waktu Bites the Dust.',
    stats: { power: 'A', speed: 'B', range: 'D', stamina: 'B', precision: 'B', potential: 'A' },
  },
  {
    id: 'red-hot-chili-pepper',
    name: 'Red Hot Chili Pepper',
    japaneseName: 'レッド・ホット・チリ・ペッパー',
    user: 'Akira Otoishi',
    part: 'Part 4',
    alignment: 'Enemy',
    type: 'Long-Distance / Electric',
    ability:
      'Menyerap energi listrik di seluruh kota untuk meningkatkan kecepatan dan kekuatannya, serta berpindah tempat melalui kabel listrik.',
    stats: { power: 'A', speed: 'A', range: 'A', stamina: 'A', precision: 'C', potential: 'A' },
  },
  {
    id: 'bad-company',
    name: 'Bad Company',
    japaneseName: 'バッド・カンパニー',
    user: 'Keicho Nijimura',
    part: 'Part 4',
    alignment: 'Enemy',
    type: 'Colony / Military',
    ability:
      'Pasukan tentara mini lengkap dengan infanteri, tank, dan helikopter Apache yang menembakkan peluru dan misil mematikan.',
    stats: { power: 'B', speed: 'B', range: 'C', stamina: 'B', precision: 'C', potential: 'C' },
  },
  {
    id: 'highway-star',
    name: 'Highway Star',
    japaneseName: 'ハイウェイ・スター',
    user: 'Yuya Fungami',
    part: 'Part 4',
    alignment: 'Enemy',
    type: 'Automatic Pursuit',
    ability:
      'Mengejar target tanpa henti dengan kecepatan 60 km/jam berdasarkan aroma tubuhnya, lalu menyerap nutrisi korban.',
    stats: { power: 'C', speed: 'B', range: 'A', stamina: 'A', precision: 'E', potential: 'C' },
  },

  // ================= PART 5: GOLDEN WIND =================
  {
    id: 'gold-experience',
    name: 'Gold Experience',
    japaneseName: 'ゴールド・エクスペリエンス',
    user: 'Giorno Giovanna',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Close-Range Power',
    battleCry: 'MUDA MUDA MUDA!',
    ability:
      'Memberikan energi kehidupan pada benda mati untuk mengubahnya menjadi makhluk hidup atau organ tubuh manusia. Berevolusi menjadi Requiem.',
    stats: { power: 'C', speed: 'A', range: 'E', stamina: 'D', precision: 'C', potential: 'A' },
  },
  {
    id: 'sticky-fingers',
    name: 'Sticky Fingers',
    japaneseName: 'スティッキィ・フィンガーズ',
    user: 'Bruno Bucciarati',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Close-Range Power',
    battleCry: 'ARI ARI ARI! Arrivederci!',
    ability:
      'Menciptakan ritsleting pada permukaan benda atau tubuh manusia untuk membelah, menyimpan objek di dimensi saku, maupun menyambung kembali.',
    stats: { power: 'A', speed: 'A', range: 'E', stamina: 'D', precision: 'C', potential: 'D' },
  },
  {
    id: 'sex-pistols',
    name: 'Sex Pistols',
    japaneseName: 'セックス・ピストルズ',
    user: 'Guido Mista',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Colony / Ballistic',
    ability:
      'Enam makhluk mini bernomor 1, 2, 3, 5, 6, 7 yang menunggangi dan membelokkan arah peluru revolver Mista di udara.',
    stats: { power: 'E', speed: 'C', range: 'B', stamina: 'A', precision: 'A', potential: 'B' },
  },
  {
    id: 'aerosmith',
    name: 'Aerosmith',
    japaneseName: 'エアロスミス',
    user: 'Narancia Ghirga',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Long-Distance / Recon',
    battleCry: 'VOLA VOLA VOLA! Volare Via!',
    ability:
      'Pesawat tempur mini bersenjata senapan mesin dan bom, dilengkapi radar pendeteksi karbon dioksida dari napas makhluk hidup.',
    stats: { power: 'B', speed: 'B', range: 'B', stamina: 'C', precision: 'E', potential: 'C' },
  },
  {
    id: 'moody-blues',
    name: 'Moody Blues',
    japaneseName: 'ムーディー・ブルース',
    user: 'Leone Abbacchio',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Investigation / Replay',
    ability:
      'Memutar ulang peristiwa masa lalu di suatu lokasi dengan meniru wujud dan gerakan orang yang berada di sana sebelumnya.',
    stats: { power: 'C', speed: 'C', range: 'A', stamina: 'A', precision: 'C', potential: 'C' },
  },
  {
    id: 'purple-haze',
    name: 'Purple Haze',
    japaneseName: 'パープル・ヘイズ',
    user: 'Pannacotta Fugo',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Close-Range / Virus',
    battleCry: 'UBASHAAA!',
    ability:
      'Kapsul di buku jarinya melepaskan virus mematikan yang menghancurkan organisme hidup dalam 30 detik, namun rentan terhadap cahaya matahari.',
    stats: { power: 'A', speed: 'B', range: 'C', stamina: 'E', precision: 'E', potential: 'B' },
  },
  {
    id: 'spice-girl',
    name: 'Spice Girl',
    japaneseName: 'スパイス・ガール',
    user: 'Trish Una',
    part: 'Part 5',
    alignment: 'Ally',
    type: 'Close-Range / Elastic',
    battleCry: 'WANNABEEE!',
    ability:
      'Melunakkan benda padat menjadi elastis seperti karet sehingga tahan benturan dan dapat memantulkan serangan musuh.',
    stats: { power: 'A', speed: 'A', range: 'C', stamina: 'B', precision: 'D', potential: 'C' },
  },
  {
    id: 'king-crimson',
    name: 'King Crimson',
    japaneseName: 'キング・クリムゾン',
    user: 'Diavolo',
    part: 'Part 5',
    alignment: 'Enemy',
    type: 'Time Manipulation',
    ability:
      'Memprediksi masa depan 10 detik lewat Epitaph lalu menghapus rentang waktu tersebut sehingga hanya Diavolo yang bebas bergerak.',
    stats: { power: 'A', speed: 'A', range: 'E', stamina: 'E', precision: '?', potential: '?' },
  },
  {
    id: 'metallica',
    name: 'Metallica',
    japaneseName: 'メタリカ',
    user: 'Risotto Nero',
    part: 'Part 5',
    alignment: 'Enemy',
    type: 'Colony / Magnetism',
    ability:
      'Memanipulasi zat besi di dalam darah target untuk menciptakan pisau, jarum, atau gunting langsung dari dalam tubuh lawan.',
    stats: { power: 'C', speed: 'C', range: 'C', stamina: 'A', precision: 'C', potential: 'C' },
  },
  {
    id: 'white-album',
    name: 'White Album',
    japaneseName: 'ホワイト・アルバム',
    user: 'Ghiaccio',
    part: 'Part 5',
    alignment: 'Enemy',
    type: 'Wearable / Cryokinesis',
    ability:
      'Membentuk zirah es bersuhu minus ekstrem di sekujur tubuh yang membekukan udara dan memantulkan peluru dengan Gently Weeps.',
    stats: { power: 'A', speed: 'C', range: 'C', stamina: 'A', precision: 'E', potential: 'E' },
  },
  {
    id: 'green-day',
    name: 'Green Day',
    japaneseName: 'グリーン・デイ',
    user: 'Cioccolata',
    part: 'Part 5',
    alignment: 'Enemy',
    type: 'Area / Mold',
    ability:
      'Menyebarkan jamur pemakan daging yang langsung menyebar ke seluruh tubuh korban setiap kali posisi tubuh korban turun lebih rendah.',
    stats: { power: 'A', speed: 'C', range: 'A', stamina: 'A', precision: 'E', potential: 'A' },
  },

  // ================= PART 6: STONE OCEAN =================
  {
    id: 'stone-free',
    name: 'Stone Free',
    japaneseName: 'ストーン・フリー',
    user: 'Jolyne Cujoh',
    part: 'Part 6',
    alignment: 'Ally',
    type: 'Close-Range / String',
    battleCry: 'ORA ORA ORA!',
    ability:
      'Mengurai tubuh Jolyne menjadi benang kuat yang bisa dipakai untuk menyadap suara, menjahit luka, membentuk jaring, atau menyerang jarak dekat.',
    stats: { power: 'A', speed: 'B', range: 'C', stamina: 'A', precision: 'C', potential: 'A' },
  },
  {
    id: 'kiss',
    name: 'Kiss',
    japaneseName: 'キッス',
    user: 'Ermes Costello',
    part: 'Part 6',
    alignment: 'Ally',
    type: 'Close-Range / Duplicate',
    ability:
      'Menempelkan stiker yang menggandakan benda menjadi dua; saat stiker dilepas, kedua benda bergabung kembali dengan daya hancur dahsyat.',
    stats: { power: 'A', speed: 'A', range: 'A', stamina: 'A', precision: 'C', potential: 'A' },
  },
  {
    id: 'foo-fighters',
    name: 'Foo Fighters',
    japaneseName: 'フー・ファイターズ',
    user: 'F.F.',
    part: 'Part 6',
    alignment: 'Ally',
    type: 'Colony / Plankton',
    ability:
      'Koloni plankton cerdas yang dapat menembakkan proyektil dari jari, menyembuhkan luka rekan, dan meregenerasi tubuh selama ada air.',
    stats: { power: 'B', speed: 'A', range: 'C', stamina: 'A', precision: 'C', potential: 'B' },
  },
  {
    id: 'weather-report',
    name: 'Weather Report',
    japaneseName: 'ウェザー・リポート',
    user: 'Weather Report',
    part: 'Part 6',
    alignment: 'Ally',
    type: 'Atmosphere Control',
    ability:
      'Mengendalikan cuaca secara bebas mulai dari angin, petir, oksigen murni, hingga fenomena ekstrem Heavy Weather.',
    stats: { power: 'A', speed: 'B', range: 'C', stamina: 'A', precision: 'E', potential: 'A' },
  },
  {
    id: 'diver-down',
    name: 'Diver Down',
    japaneseName: 'ダイバー・ダウン',
    user: 'Narciso Anasui',
    part: 'Part 6',
    alignment: 'Ally',
    type: 'Close-Range / Phase',
    ability:
      'Menyelam ke dalam benda padat atau tubuh makhluk hidup untuk menyimpan energi pukulan maupun merombak struktur bagian dalamnya.',
    stats: { power: 'A', speed: 'A', range: 'E', stamina: 'C', precision: 'B', potential: 'B' },
  },
  {
    id: 'whitesnake',
    name: 'Whitesnake',
    japaneseName: 'ホワイトスネイク',
    user: 'Enrico Pucci',
    part: 'Part 6',
    alignment: 'Enemy',
    type: 'Long-Distance / Disc',
    ability:
      'Mengekstrak ingatan dan kemampuan Stand seseorang menjadi dua keping DISC yang bisa dicuri atau dimasukkan ke orang lain.',
    stats: { power: '?', speed: 'D', range: '?', stamina: 'A', precision: '?', potential: '?' },
  },
  {
    id: 'c-moon',
    name: 'C-Moon',
    japaneseName: 'シー・ムーン',
    user: 'Enrico Pucci',
    part: 'Part 6',
    alignment: 'Enemy',
    type: 'Gravity Manipulation',
    ability:
      'Membalikkan arah gravitasi di sekitar Pucci secara horizontal dan membalikkan bagian dalam benda yang terkena pukulannya.',
    stats: { power: '?', speed: 'B', range: 'B', stamina: '?', precision: '?', potential: '?' },
  },
  {
    id: 'made-in-heaven',
    name: 'Made in Heaven',
    japaneseName: 'メイド・イン・ヘブン',
    user: 'Enrico Pucci',
    part: 'Part 6',
    alignment: 'Enemy',
    type: 'Time Acceleration',
    ability:
      'Mempercepat aliran waktu seluruh alam semesta secara eksponensial hingga mencapai titik reset semesta baru.',
    stats: { power: 'B', speed: '∞', range: 'C', stamina: 'A', precision: 'C', potential: 'A' },
  },

  // ================= PART 7: STEEL BALL RUN =================
  {
    id: 'tusk',
    name: 'Tusk (Act 1–4)',
    japaneseName: 'タスク',
    user: 'Johnny Joestar',
    part: 'Part 7',
    alignment: 'Ally',
    type: 'Evolving / Spin',
    battleCry: 'CHUMIMIII~N! / ORA ORA ORA!',
    ability:
      'Memanfaatkan energi rotasi Spin pada kuku Johnny sebagai peluru hingga mencapai Act 4 yang mampu menembus dimensi dengan Infinite Rotation.',
    stats: { power: 'A', speed: 'B', range: 'A', stamina: 'A', precision: 'B', potential: 'A' },
  },
  {
    id: 'ball-breaker',
    name: 'Ball Breaker',
    japaneseName: 'ボール・ブレイカー',
    user: 'Gyro Zeppeli',
    part: 'Part 7',
    alignment: 'Ally',
    type: 'Golden Spin',
    ability:
      'Manifestasi teknik Super Spin keluarga Zeppeli yang menyalurkan energi rotasi tak terbatas melalui Steel Ball dan menembus penghalang antar-dimensi.',
    stats: { power: 'A', speed: 'A', range: 'D', stamina: 'B', precision: 'C', potential: 'B' },
  },
  {
    id: 'cream-starter',
    name: 'Cream Starter',
    japaneseName: 'クリーム・スターター',
    user: 'Hot Pants',
    part: 'Part 7',
    alignment: 'Ally',
    type: 'Materialized / Spray',
    ability:
      'Botol semprot yang mengubah daging menjadi busa krim untuk menyembuhkan luka, menyamar, atau menyumbat organ pernapasan lawan.',
    stats: { power: 'D', speed: 'C', range: 'C', stamina: 'B', precision: 'E', potential: 'B' },
  },
  {
    id: 'd4c',
    name: 'Dirty Deeds Done Dirt Cheap (D4C)',
    japaneseName: 'いともたやすく行われるえげつない行為',
    user: 'Funny Valentine',
    part: 'Part 7',
    alignment: 'Enemy',
    type: 'Dimensional Travel',
    ability:
      'Memungkinkan Valentine berpindah antar-dimensi paralel dan memanggil versi dirinya dari dunia lain. Dengan Love Train, ia memantulkan segala kemalangan.',
    stats: { power: 'A', speed: 'A', range: 'C', stamina: 'A', precision: 'A', potential: 'A' },
  },
  {
    id: 'scary-monsters',
    name: 'Scary Monsters',
    japaneseName: 'スケアリー・モンスターズ',
    user: 'Diego Brando',
    part: 'Part 7',
    alignment: 'Enemy',
    type: 'Transformation / Dino',
    ability:
      'Mengubah Diego maupun makhluk hidup lain di sekitarnya menjadi dinosaurus dengan kecepatan, indra tajam, dan cakar mematikan.',
    stats: { power: 'B', speed: 'B', range: 'D', stamina: 'A', precision: 'C', potential: 'B' },
  },
  {
    id: 'mandom',
    name: 'Mandom',
    japaneseName: 'マンダム',
    user: 'Ringo Roadagain',
    part: 'Part 7',
    alignment: 'Enemy',
    type: 'Time Rewind',
    ability:
      'Memutar balik waktu seluruh dunia tepat 6 detik ke belakang saat Ringo memutar jam tangannya, sementara ingatan semua orang tetap utuh.',
    stats: { power: '?', speed: 'A', range: '?', stamina: '?', precision: '?', potential: '?' },
  },
  {
    id: 'catch-the-rainbow',
    name: 'Catch the Rainbow',
    japaneseName: 'キャッチ・ザ・レインボー',
    user: 'Blackmore',
    part: 'Part 7',
    alignment: 'Enemy',
    type: 'Wearable / Weather',
    ability:
      'Berbentuk topeng yang memungkinkan Blackmore membekukan tetesan air hujan di udara menjadi pijakan maupun bilah tajam mematikan.',
    stats: { power: 'C', speed: 'C', range: 'B', stamina: 'B', precision: 'D', potential: 'D' },
  },
];
