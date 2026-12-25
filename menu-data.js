/* ============================================================
   DAFTAR MENU SHANKARA
   Ubah menu dan harga di berkas ini saja, tidak perlu menyentuh index.html.

   CARA MENGUBAH
   - Satu baris = satu menu:   Nama menu | harga | keterangan (keterangan boleh dikosongkan)
   - Harga ditulis dalam ribuan. Contoh: 28 artinya Rp28.000 (di web tampil 28k).
   - Untuk menu baru, salin satu baris lalu ganti isinya. Untuk menghapus, hapus barisnya.
   - Tabel kopi: Nama | harga reguler | harga upsize
   - Jangan hapus tanda petik (") atau tanda backtick (`) di awal dan akhir tiap bagian.
   - Jangan pakai tanda backtick (`) di dalam teks menu.
   - Baris yang diawali // adalah catatan dan tidak tampil di web.
   - Jam buka juga diatur di bagian JAM BUKA di bawah.
   Setelah disimpan, unggah ulang berkas ini ke hosting lalu muat ulang web.
   ============================================================ */
window.MENU = {

// ---------- JAM BUKA ----------
// Tulis jam dalam angka 0 sampai 24. Contoh: buka 8 dan tutup 24 artinya 08.00 sampai 24.00 (tengah malam).
// Status "Buka sekarang" di web mengikuti angka ini (waktu WITA).
  "jam.buka": 8,
  "jam.tutup": 24,

// ---------- PASTRY ----------
  "pastry.judul": "Pastry Club",
  "pastry.tagline": "Dipanggang untuk menemani kopimu.",
  "pastry.daftar": `
    Pain Au Chocolatte | 28
    Butter Croissant | 25
    Sourdough W/ Mushroom Sauce | 28
    Croissant with Ice Cream | 30
  `,
  "pastry.subjudul": "Puding, cheesecake, dan donat",
  "pastry.daftar2": `
    Puding Caramel | 20
    Burnt Cheesecake | 30
    Double Choco Cheesecake | 32
    Donat Gula | 9
    Donat Tiramisu | 12
    Donat Oreo | 12
    Donat Redvelvet | 12
  `,

// ---------- SIGNATURE (NASI DAN BACEM) ----------
  "signature.judul": "Shankara Signature",
  "signature.tagline": "Telur kribo yang renyah dan bacem khas Jawa.",
  "signature.daftar": `
    Nasi Putih Telur Kribo | 18 | Perpaduan nasi hangat dengan telur dadar yang digoreng garing hingga keriting (kribo) yang dicampur dengan bawang putih dan daun bawang, menciptakan tekstur renyah di luar namun tetap lembut di dalam dan rasa yang gurih.
    Nasi Daun Jeruk Telur Kribo | 20 | Nasi gurih beraroma harum segar dari irisan daun jeruk purut pilihan, ditumis dengan margarin dan bawang putih. Perpaduan sempurna antara rasa gurih, wangi segar, dan tekstur pulen.
    Nasi Garlic Butter Telur Kribo | 20 | Nasi goreng mentega dengan aroma bawang putih yang sedap dan gurih.
  `,
  "signature.subjudul": "Baceman",
  "signature.keterangan": "Bacem (ayam, kulit, usus, hati ampela, tahu, tempe) khas tradisional Jawa yang diungkep dengan gula merah, kecap manis, dan rempah aromatik, lalu digoreng hingga kecokelatan. Rasanya manis gurih meresap sampai ke dalam, dengan tekstur renyah di luar namun lembut di dalam.",
  "signature.daftar2": `
    Ayam Bacem | 10
    Kulit Ayam Bacem | 6
    Hati Ampela Bacem | 6
    Usus Bacem | 5
    Tahu Bacem | 3
    Tempe Bacem | 3
  `,
  "signature.subjudul2": "Pelengkap",
  "signature.daftar3": `
    Sambal Korek | 6 | Sensasi pedas dari cabai rawit segar yang diulek kasar (tidak halus), menghasilkan tekstur renyah dengan aroma bawang putih yang wangi. Disiram minyak panas, sambal ini menghadirkan rasa gurih asli nusantara.
  `,

// ---------- MAINCOURSE ----------
  "main.judul": "Maincourse",
  "main.tagline": "Iga bakar, soto, dan nasi goreng.",
  "main.daftar": `
    Soto Betawi Daging Iga | 60 | Hidangan sup tradisional khas Jakarta yang kaya rempah, dengan iga sapi empuk dalam kuah santan yang gurih dan kental. Disajikan dengan potongan tomat, wortel, kentang, taburan bawang goreng, daun bawang serta pelengkap emping, jeruk nipis dan sambal bawang.
    Sup Iga | 60 | Iga sapi empuk, kuah kaldu sapi asli yang gurih, rempah wangi, wortel, kentang, tomat, bawang goreng, daun sop dan taburan daun bawang. Disajikan dengan sambal bawang, emping dan jeruk nipis.
    Nasi Goreng Rempah Iga Bakar | 60 | Nasi goreng yang dimasak dengan racikan bumbu rempah, menghasilkan aroma harum dan cita rasa gurih. Disajikan dengan potongan iga sapi yang dibakar, dibalut bumbu karamel manis, dilengkapi dengan acar, emping dan sambal bawang.
    Nasi Goreng Shankara | 28 | Nasi goreng bumbu merah dengan rasa yang gurih yang dilengkapi dengan sosis, telur, daun bawang yang tercampur di dalam nasinya, disajikan dengan telur ceplok, kerupuk, dan sambal bawang.
  `,

// ---------- RICEBOWL ----------
  "bowl.judul": "Ricebowl",
  "bowl.tagline": "Chicken katsu dengan tiga pilihan saus.",
  "bowl.daftar": `
    Chicken Katsu Creamy Garlic | 28 | Perpaduan rasa yang mempertemukan kerenyahan chicken katsu ala Jepang dengan saus creamy garlic yang gurih dan creamy. Disajikan dengan kentang mustofa dan salad sayur mayo.
    Chicken Salted Egg | 28 | Perpaduan rasa yang mempertemukan kerenyahan chicken katsu ala Jepang dengan saus kuning telur asin (salted egg) yang gurih dan creamy. Disajikan dengan kentang mustofa dan salad sayur mayo.
    Chicken Katsu Rendang | 30 | Perpaduan rasa yang mempertemukan kerenyahan chicken katsu ala Jepang dengan saus rendang. Disajikan dengan kentang mustofa dan salad sayur mayo.
  `,

// ---------- SNACK DAN ICE CREAM ----------
  "snack.judul": "Snack and Share",
  "snack.tagline": "Teman ngobrol yang enak dibagi.",
  "snack.daftar": `
    Tahu Bakso | 27 | Tahu goreng yang dibalut adonan berbumbu gurih dan isian daging sapi dan ayam pilihan. Kenyal, gurih, padat isiannya! Disajikan dengan sambal rujak, taburan daun bawang dan cabe rawit.
    Sampler | 30 | Pilihan cemilan yang gurih, 4 kombinasi renyah dari lumpia mini (isi ayam cincang dengan bumbu yang gurih), sosis sapi, bola tahu ayam, dan kentang goreng. Dilengkapi 3 saus cocolan.
    Tempe Mendoan | 25 | Tempe tipis khas yang dibalut adonan tepung berbumbu gurih dan daun bawang, digoreng setengah matang (mendo). Menghasilkan tekstur lembut di dalam namun gurih di luar. Disajikan hangat dengan sambal rujak, taburan daun bawang dan cabe rawit.
    French Fries | 25 | Kentang goreng berbentuk panjang khas renyah dan gurih. Dilengkapi dengan 2 saus cocolan.
  `,
  "snack.judul2": "Ice Cream",
  "snack.tagline2": "Dingin dan manis, pas untuk penutup.",
  "snack.daftar2": `
    Affogato | 18
    Ice Cream Topping Chocolatte | 15
    Ice Cream Topping Salted Caramel | 15
    Ice Cream Topping Butterscotch | 15
  `,

// ---------- MOCKTAIL ----------
  "mocktail.judul": "Mocktail Club",
  "mocktail.tagline": "Kopi dan buah, berani dicoba.",
  "mocktail.daftar": `
    Raichicano | 28 | Kombinasi espresso premium dan manis lembut sirup leci yang menghasilkan cita rasa ringan, harum, dan menyegarkan. Pilihan sempurna bagi pecinta kopi yang ingin mencoba sesuatu yang berbeda.
    Indicano | 28 | Perpaduan espresso yang bold dengan manis segar sirup mangga. Menghadirkan sensasi tropical yang unik, dengan aroma kopi yang tetap dominan dan sentuhan fruity yang menyegarkan di setiap tegukan.
    Summer Splash | 25 | Minuman menyegarkan berbahan dasar konsentrat mangga pilihan yang dipadukan dengan soda berkarbonasi. Menghasilkan rasa manis, segar, dan tropical yang cocok menemani hari-hari panas.
    Lady Mirror | 25 | Coba tanya aja sama baristanya.
    Scarecrow | 25 | Mixberry yang segar berpadu dengan susu creamy, whip cream lembut, dan aroma manis bubblegum yang fun. Dilengkapi tuile renyah untuk sensasi minum yang lebih playful.
  `,

// ---------- CLOUDY ----------
  "cloudy.judul": "Cloudy Series",
  "cloudy.tagline": "Espresso dan matcha dengan foam yang lembut.",
  "cloudy.daftar": `
    Tiger Bomb | 32 | Perpaduan espresso yang kuat dengan sensasi creamy dan manis yang seimbang, menciptakan ledakan rasa yang berani dan energik. Karakter kopi yang intens berpadu dengan tekstur lembut untuk pengalaman minum yang tak terlupakan.
    Sakura Matcha | 30 | Harmoni matcha premium yang earthy dengan sentuhan manis floral dari sakura, disempurnakan lapisan creamy foam yang lembut. Perpaduan rasa yang ringan, elegan, dan menyegarkan dalam setiap tegukan.
    Butterscotch Sea Salt | 30 | Perpaduan espresso pilihan dengan manisnya butterscotch yang lembut, dipadukan foam sea salt yang creamy dan gurih. Menghasilkan rasa yang kaya, seimbang, dan meninggalkan sensasi velvety di setiap tegukan.
    Tiramisu Sea Salt | 30 | Inspirasi dessert klasik dalam segelas minuman. Perpaduan espresso, aroma khas tiramisu yang lembut, dan creamy sea salt foam menciptakan cita rasa manis, creamy, dengan sentuhan gurih yang memanjakan.
  `,

// ---------- COFFEE DAN NON COFFEE ----------
  "coffee.judul": "Coffee",
  "coffee.tagline": "Dari espresso sampai susu rasa.",
  "coffee.tabel": `
    Espresso | 20
    Americano | 25
    Caffe Latte | 28
    Vietnam Drip | 23
  `,
  "coffee.subjudul": "Coffee Milk Flavour",
  "coffee.tabel2": `
    # Reguler | Upsize
    Butterscotch Latte | 26 | 32
    Salted Caramel Latte | 26 | 32
    Hazelnut Latte | 26 | 32
    Pandan Latte | 25 | 31
  `,
  "coffee.subjudul2": "Shankara Signature",
  "coffee.tabel3": `
    # Reguler | Upsize
    Kopi Susu Klasik | 20 | 26
    Shankara Signature | 20 | 26
  `,
  "coffee.judul2": "Non Coffee",
  "coffee.tagline2": "Cokelat, matcha, teh, dan lainnya.",
  "coffee.tabel4": `
    # Reguler | Upsize
    Chocolatte | 24 | 31
    Salted Caramel Choco | 27 | 33
    Butterscotch Choco | 27 | 33
    Hazelnut Choco | 27 | 32
    Tiramisu Choco | 27 | 32
    Pandan Choco | 26 | 32
    Red Velvet | 26 | 31
    Matcha | 24 | 33
    Matcha Salted Caramel | 27 | 30
    Lychee Tea | 23 | 29
    Lemon Tea | 23 | 29
    Mineral Water | 6 | 
  `,

// ---------- PS BOX ----------
  "psbox.judul": "PS Box",
  "psbox.tagline": "by Ranen Gaming, main bareng sambil ngopi.",
  "psbox.daftar": `
    1 jam | 15
    2 jam | 26
    3 jam | 35
  `,
};
