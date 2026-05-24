import { useState, useEffect, useRef } from "react";

// ============================================================
// COMPLETE STORY DATA — 44 Stories
// ============================================================
const stories = [
{week:1,sem:1,dates:"July 21–24, 2025",datesID:"21–24 Juli 2025",title:"The Story and The Song",titleID:"Kisah dan Nyanyian",ref:"Psalm 19; Hebrews 1",
verseEN:'"The heavens declare the glory of God; the skies proclaim the work of his hands." — Psalm 19:1 (NIV)',
verseID:'"Langit menceritakan kemuliaan Allah, dan cakrawala memberitakan pekerjaan tangan-Nya." — Mazmur 19:1 (TB)',
storyEN:`Do you know that God has a beautiful story? It is the most wonderful story ever told!\nLook up at the sky. See the bright sun? See the twinkling stars at night? They are all telling us something. They are saying, "Look how great God is! Look what He has made!"\nGod made everything — the tall mountains, the deep blue sea, the tiny ladybugs, and the big elephants. He made the flowers that smell so sweet and the birds that sing so beautifully.\nAnd do you know why God made all these wonderful things? Because God loves us! Everything God made is like a love letter to us. The warm sunshine says, "God loves you!" The pretty rainbow says, "God loves you!" Even the soft rain says, "God loves you!"\nGod also gave us a special book called the Bible. The Bible tells us God's big story — a story of how much He loves us and how He came to rescue us. Every story in the Bible is part of one big, beautiful story. And that story is all about someone very special.\nCan you guess who? It's Jesus! Every story whispers His name.`,
storyID:`Tahukah kalian bahwa Tuhan punya sebuah kisah yang indah? Ini adalah kisah paling menakjubkan yang pernah diceritakan!\nCoba lihat ke langit. Lihat matahari yang terang? Lihat bintang-bintang yang berkelip di malam hari? Mereka semua sedang memberitahu kita sesuatu. Mereka berkata, "Lihatlah betapa hebatnya Tuhan! Lihatlah apa yang Dia buat!"\nTuhan menciptakan segalanya — gunung-gunung yang tinggi, laut biru yang dalam, kumbang kecil, dan gajah yang besar. Dia membuat bunga-bunga yang harum dan burung-burung yang bernyanyi dengan indah.\nDan tahukah kalian mengapa Tuhan membuat semua hal yang menakjubkan ini? Karena Tuhan mengasihi kita! Semua yang Tuhan ciptakan seperti surat cinta untuk kita.\nTuhan juga memberi kita sebuah buku istimewa yang disebut Alkitab. Alkitab menceritakan kisah besar Tuhan — kisah tentang betapa Dia mengasihi kita dan bagaimana Dia datang untuk menyelamatkan kita. Setiap cerita di Alkitab adalah bagian dari satu kisah besar yang indah. Dan kisah itu tentang seseorang yang sangat istimewa.\nBisakah kalian menebak siapa? Itu adalah Yesus! Setiap cerita membisikkan nama-Nya.`,
songEN:"God is So Good",songID:"Tuhan Sungguh Baik",
prayerEN:"Dear God, thank You for Your beautiful world. Thank You for the Bible that tells us about Your love. Help us to listen to Your story. Amen.",
prayerID:"Tuhan, terima kasih untuk dunia-Mu yang indah. Terima kasih untuk Alkitab yang menceritakan tentang kasih-Mu. Tolong kami untuk mendengarkan kisah-Mu. Amin.",
actMon_EN:'Read the story. Discuss: What are the beautiful things God made? What is the Bible about?',actMon_ID:'Baca cerita. Diskusi: Apa saja hal-hal indah yang Tuhan ciptakan? Tentang apa Alkitab itu?',
actTue_EN:"Memory Verse: Learn Psalm 19:1 with hand motions.",actTue_ID:"Ayat Hafalan: Hafal Mazmur 19:1 dengan gerakan tangan.",
actWed_EN:"Song & Discussion: Sing the song. Ask: What beautiful things has God made?",actWed_ID:"Lagu & Diskusi: Nyanyikan lagu. Tanya: Apa hal-hal indah ciptaan Tuhan?",
actThu_EN:"Activity: Draw something beautiful that God made. Close with prayer.",actThu_ID:"Aktivitas: Gambar sesuatu yang indah ciptaan Tuhan. Tutup dengan doa.",
imgLinks:[{label:"Creation (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/creation/"},{label:"God creates our world",url:"https://freebibleimages.org/illustrations/eg-creation/"}]},

{week:2,sem:1,dates:"July 28–31, 2025",datesID:"28–31 Juli 2025",title:"The Beginning: A Perfect Home",titleID:"Permulaan: Rumah yang Sempurna",ref:"Genesis 1–2",
verseEN:'"God saw all that he had made, and it was very good." — Genesis 1:31 (NIV)',verseID:'"Maka Allah melihat segala yang dijadikan-Nya itu, sungguh amat baik." — Kejadian 1:31 (TB)',
storyEN:`In the very beginning, before anything existed, there was nothing. No trees, no animals, no people. Nothing! But God was there. And God had a wonderful plan.\nGod said, "Let there be light!" And — WHOOSH — bright, beautiful light appeared! God called the light "Day" and the darkness "Night." And it was good!\nThen God made the big blue sky and the sparkling seas. He made the land with tall mountains and green valleys. He made plants and flowers and trees with yummy fruit. And it was good!\nThen God made the sun to shine during the day, and the moon and stars to twinkle at night. He filled the sea with splashing fish and the sky with flying birds. He made animals of every kind — fluffy bunnies, tall giraffes, wiggly worms, and roaring lions!\nBut God wasn't finished yet. He had the best idea of all. God made people! He made the first man, Adam, and the first woman, Eve. God loved them so much! He put them in a beautiful garden called Eden.\nEverything was perfect. Adam and Eve were happy. The animals were happy. And God looked at everything He had made and said, "It is VERY good!"`,
storyID:`Pada mulanya, sebelum segala sesuatu ada, tidak ada apa-apa. Tidak ada pohon, tidak ada binatang, tidak ada manusia. Tapi Tuhan ada di sana. Dan Tuhan punya rencana yang luar biasa.\nTuhan berkata, "Jadilah terang!" Dan — WUUUSH — terang yang indah muncul! Tuhan menyebut terang itu "Siang" dan gelap itu "Malam." Dan itu baik!\nLalu Tuhan membuat langit biru yang luas dan laut yang berkilauan. Dia membuat daratan dengan gunung-gunung tinggi dan lembah-lembah hijau.\nLalu Tuhan membuat matahari untuk bersinar di siang hari, dan bulan serta bintang-bintang. Dia mengisi laut dengan ikan-ikan dan langit dengan burung-burung. Dia membuat binatang dari segala jenis!\nTapi Tuhan belum selesai. Dia punya ide yang paling hebat. Tuhan menciptakan manusia! Dia membuat laki-laki pertama, Adam, dan perempuan pertama, Hawa.\nSemuanya sempurna. Dan Tuhan melihat segala sesuatu yang telah Dia buat dan berkata, "Ini sungguh AMAT BAIK!"`,
songEN:"He's Got the Whole World in His Hands",songID:"Dia Pegang Seluruh Dunia di Tangan-Nya",
prayerEN:"Dear God, thank You for making the beautiful world. You made everything good. Amen.",prayerID:"Tuhan, terima kasih sudah menciptakan dunia yang indah. Engkau membuat semuanya baik. Amin.",
actMon_EN:'Read the story. Discuss: What did God create? What did God say about everything He made?',actMon_ID:'Baca cerita. Diskusi: Apa yang Tuhan ciptakan? Apa kata Tuhan?',
actTue_EN:"Memory Verse: Learn Genesis 1:31 with pictures of creation.",actTue_ID:"Ayat Hafalan: Hafal Kejadian 1:31 dengan gambar penciptaan.",
actWed_EN:"Song & Discussion: Sing the song. Discuss: What is your favorite thing God created?",actWed_ID:"Lagu & Diskusi: Nyanyikan lagu. Diskusi: Apa favoritmu yang diciptakan Tuhan?",
actThu_EN:"Activity: Make a 'Creation Collage.' Close with prayer.",actThu_ID:"Aktivitas: Buat 'Kolase Penciptaan.' Tutup dengan doa.",
imgLinks:[{label:"Creation (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/creation/"},{label:"Creation Days (Lambsongs)",url:"https://freebibleimages.org/illustrations/ls-creation-days/"}]},

{week:3,sem:1,dates:"Aug 4–7, 2025",datesID:"4–7 Agustus 2025",title:"The Terrible Lie",titleID:"Kebohongan yang Mengerikan",ref:"Genesis 3",verseEN:'"The Lord God made garments of skin for Adam and his wife and clothed them." — Genesis 3:21 (NIV)',verseID:'"TUHAN Allah membuat pakaian dari kulit binatang untuk manusia dan istrinya." — Kejadian 3:21 (TB)',storyEN:`Adam and Eve lived in the beautiful Garden of Eden. They were so happy! They could eat fruit from any tree. And best of all, they could talk with God every day.\nBut there was one rule. God said, "You may eat from any tree, but not from that one tree in the middle."\nNow, God had an enemy — a sneaky snake. The snake came to Eve and whispered a terrible lie. "Did God really say you can't eat from that tree? Go ahead, eat it!"\nEve looked at the fruit. It looked so tasty. She took a bite. Then she gave some to Adam, and he ate it too.\nOh no! Everything changed. Adam and Eve felt afraid. They felt ashamed. They tried to hide from God.\nGod was very sad. But even though Adam and Eve disobeyed, God still loved them. He made clothes for them. And He made a wonderful promise — one day, He would send someone to fix everything.`,storyID:`Adam dan Hawa tinggal di Taman Eden yang indah. Mereka sangat bahagia!\nTapi ada satu aturan. Tuhan berkata, "Jangan makan buah dari pohon yang di tengah itu."\nSeekor ular yang licik datang dan membisikkan kebohongan. "Benarkah Tuhan bilang kamu tidak boleh? Makanlah!"\nHawa melihat buah itu. Dia mengambil dan memakannya. Adam juga memakannya.\nSemuanya berubah. Mereka merasa takut dan malu. Mereka mencoba bersembunyi.\nTapi Tuhan tetap mengasihi mereka. Dia membuat pakaian untuk mereka. Dan Dia membuat janji — suatu hari, Dia akan mengirim seseorang untuk memperbaiki segalanya.`,songEN:"Jesus Loves Me",songID:"Yesus Sayang Padaku",prayerEN:"Dear God, we are sorry when we do wrong. Thank You that You still love us. Amen.",prayerID:"Tuhan, kami minta maaf saat kami berbuat salah. Terima kasih Engkau tetap mengasihi kami. Amin.",actMon_EN:'Read the story. Discuss: What happened when Adam and Eve listened to the snake?',actMon_ID:'Baca cerita. Diskusi: Apa yang terjadi?',actTue_EN:"Memory Verse: Learn Genesis 3:21.",actTue_ID:"Ayat Hafalan: Hafal Kejadian 3:21.",actWed_EN:"Song & Discussion: Sing the song. Does God stop loving us when we make mistakes?",actWed_ID:"Lagu & Diskusi: Apakah Tuhan berhenti mengasihi kita saat kita salah?",actThu_EN:"Activity: Role-play saying 'sorry' and 'I forgive you.' Close with prayer.",actThu_ID:"Aktivitas: Bermain peran 'maaf' dan 'aku maafkan.' Tutup dengan doa.",imgLinks:[{label:"Adam and Eve (Sweet Publishing)",url:"https://freebibleimages.org/illustrations/adam-eve-fall/"},{label:"Adam and Eve (Preschool)",url:"https://freebibleimages.org/illustrations/preschool-fall/"}]},

{week:4,sem:1,dates:"Aug 11–14, 2025",datesID:"11–14 Agustus 2025",title:"A New Beginning",titleID:"Awal yang Baru",ref:"Genesis 6–9",verseEN:'"I have set my rainbow in the clouds." — Genesis 9:13 (NIV)',verseID:'"Busur-Ku Kutaruh di awan." — Kejadian 9:13 (TB)',storyEN:`People forgot about God and were mean to each other. But Noah still loved God.\nGod told Noah to build a big boat — an ark! Noah obeyed. Then God sent animals — two of every kind! Then rain came for forty days and forty nights. But inside the ark, everyone was safe.\nFinally the rain stopped. Noah sent a dove, and it came back with a green leaf! The land was dry!\nGod put a beautiful rainbow in the sky. "This is my promise. I will never flood the whole earth again."\nEvery time you see a rainbow, remember — God always keeps His promises!`,storyID:`Manusia melupakan Tuhan. Tapi Nuh masih mengasihi Tuhan.\nTuhan menyuruh Nuh membangun bahtera besar. Nuh taat. Binatang-binatang datang. Hujan turun 40 hari 40 malam. Tapi di dalam bahtera, semua aman.\nAkhirnya hujan berhenti. Tuhan menaruh pelangi di langit. "Ini janji-Ku."\nSetiap kali kamu melihat pelangi, ingat — Tuhan selalu menepati janji-Nya!`,songEN:"Rise and Shine (Arky Arky)",songID:"Bangun dan Bersinar",prayerEN:"Dear God, thank You for keeping Your promises. Help us to trust You. Amen.",prayerID:"Tuhan, terima kasih karena Engkau menepati janji. Tolong kami percaya kepada-Mu. Amin.",actMon_EN:'Read the story. Discuss: What was God\'s promise?',actMon_ID:'Baca cerita. Diskusi: Apa janji Tuhan?',actTue_EN:"Memory Verse: Learn Genesis 9:13.",actTue_ID:"Ayat Hafalan: Hafal Kejadian 9:13.",actWed_EN:"Song & Discussion: Sing the song.",actWed_ID:"Lagu & Diskusi: Nyanyikan lagu.",actThu_EN:"Activity: Color a rainbow. Close with prayer.",actThu_ID:"Aktivitas: Warnai pelangi. Tutup dengan doa.",imgLinks:[{label:"Noah and the Ark (Sweet Publishing)",url:"https://freebibleimages.org/illustrations/noah-ark/"},{label:"Noah (Lambsongs)",url:"https://www.freebibleimages.org/illustrations/ls-noah-ark/"}]},

{week:5,sem:1,dates:"Aug 18–21, 2025",datesID:"18–21 Agustus 2025",title:"A Giant Staircase to Heaven",titleID:"Tangga Raksasa ke Surga",ref:"Genesis 11",verseEN:'"Trust in the Lord with all your heart." — Proverbs 3:5 (NIV)',verseID:'"Percayalah kepada TUHAN dengan segenap hatimu." — Amsal 3:5 (TB)',storyEN:`People built a really tall tower to show off. But God knew they needed HIM, not a tower. So God mixed up their languages. No one could understand each other! The tower was called "Babel." We can't reach God by ourselves — but God would come down to US!`,storyID:`Orang-orang membangun menara sangat tinggi untuk pamer. Tapi Tuhan tahu mereka butuh DIA. Maka Tuhan mengacaukan bahasa mereka. Tempat itu disebut "Babel." Kita tidak bisa mencapai Tuhan sendiri — tapi Tuhan akan turun kepada KITA!`,songEN:"My God is So Big",songID:"Allahku Sungguh Besar",prayerEN:"Dear God, help us remember You are bigger than anything. Amen.",prayerID:"Tuhan, tolong kami ingat Engkau lebih besar dari apapun. Amin.",actMon_EN:'Read the story. Discuss: Why did God mix up the languages?',actMon_ID:'Baca cerita. Diskusi: Mengapa Tuhan mengacaukan bahasa?',actTue_EN:"Memory Verse: Learn Proverbs 3:5.",actTue_ID:"Ayat Hafalan: Hafal Amsal 3:5.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Build with blocks. Close with prayer.",actThu_ID:"Aktivitas: Bangun dengan balok. Tutup dengan doa.",imgLinks:[{label:"Tower of Babel (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/tower-babel/"}]},

{week:6,sem:1,dates:"Aug 25–28, 2025",datesID:"25–28 Agustus 2025",title:"Son of Laughter",titleID:"Anak Tawa",ref:"Genesis 12–21",verseEN:'"Is anything too hard for the Lord?" — Genesis 18:14 (NIV)',verseID:'"Apakah ada sesuatu yang mustahil bagi TUHAN?" — Kejadian 18:14 (TB)',storyEN:`God chose Abraham for a special job. God promised him as many children as stars in the sky! But Abraham and Sarah were very old with no children. Sarah laughed! But God kept His promise — baby Isaac was born! His name means "laughter." Nothing is too hard for God!`,storyID:`Tuhan memilih Abraham. Tuhan menjanjikan anak sebanyak bintang! Tapi mereka sudah sangat tua. Sara tertawa! Tapi Tuhan menepati janji-Nya — bayi Ishak lahir! Namanya berarti "tertawa." Tidak ada yang mustahil bagi Tuhan!`,songEN:"Father Abraham",songID:"Bapa Abraham",prayerEN:"Dear God, nothing is too hard for You! Amen.",prayerID:"Tuhan, tidak ada yang mustahil bagi-Mu! Amin.",actMon_EN:'Read the story. Discuss: What did God promise?',actMon_ID:'Baca cerita. Diskusi: Apa janji Tuhan?',actTue_EN:"Memory Verse: Learn Genesis 18:14.",actTue_ID:"Ayat Hafalan: Hafal Kejadian 18:14.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make star stickers on dark paper. Close with prayer.",actThu_ID:"Aktivitas: Tempel stiker bintang. Tutup dengan doa.",imgLinks:[{label:"Abraham and Sarah (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/abraham/"}]},

{week:7,sem:1,dates:"Sep 1–4, 2025",datesID:"1–4 September 2025",title:"The Present",titleID:"Hadiah",ref:"Genesis 22",verseEN:'"God himself will provide the lamb." — Genesis 22:8 (NIV)',verseID:'"Allah yang akan menyediakan anak domba." — Kejadian 22:8 (TB)',storyEN:`God asked Abraham to give back Isaac. Abraham trusted God. On the mountain, just as Abraham was about to obey — "STOP!" an angel called. God provided a ram instead! God was showing a picture of the future — one day, God would give His own Son as a gift for the whole world.`,storyID:`Tuhan meminta Abraham menyerahkan Ishak. Abraham percaya. Di gunung itu — "BERHENTI!" malaikat berseru. Tuhan menyediakan domba jantan! Tuhan menunjukkan gambaran masa depan — suatu hari, Tuhan akan memberikan Anak-Nya sendiri.`,songEN:"God is So Good",songID:"Tuhan Sungguh Baik",prayerEN:"Dear God, thank You that You always provide. Amen.",prayerID:"Tuhan, terima kasih Engkau selalu menyediakan. Amin.",actMon_EN:'Read the story. Discuss: What did God provide?',actMon_ID:'Baca cerita. Diskusi: Apa yang Tuhan sediakan?',actTue_EN:"Memory Verse: Learn Genesis 22:8.",actTue_ID:"Ayat Hafalan: Hafal Kejadian 22:8.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a gift box craft. Close with prayer.",actThu_ID:"Aktivitas: Buat kerajinan kotak hadiah. Tutup dengan doa.",imgLinks:[{label:"Abraham and Isaac (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/abraham-isaac/"}]},

{week:8,sem:1,dates:"Sep 8–11, 2025",datesID:"8–11 September 2025",title:"The Girl No One Wanted",titleID:"Gadis yang Tidak Diinginkan",ref:"Genesis 29–30",verseEN:'"The Lord looks at the heart." — 1 Samuel 16:7 (NIV)',verseID:'"TUHAN melihat hati." — 1 Samuel 16:7 (TB)',storyEN:`Jacob married Leah, but he loved Rachel more. Leah felt unwanted and sad. But God saw Leah. God loved her. From Leah's family would come Jesus! God chose the girl no one wanted for His most beautiful plan. God sees you too.`,storyID:`Yakub menikahi Lea, tapi lebih mencintai Rahel. Lea merasa tidak diinginkan. Tapi Tuhan melihat Lea. Dari keluarga Lea akan lahir Yesus! Tuhan juga melihatmu.`,songEN:"Jesus Loves the Little Children",songID:"Yesus Sayang Semua Anak",prayerEN:"Dear God, thank You that You see everyone and love everyone. Amen.",prayerID:"Tuhan, terima kasih Engkau melihat dan mengasihi semua orang. Amin.",actMon_EN:'Read the story. Discuss: Did God love Leah?',actMon_ID:'Baca cerita. Diskusi: Apakah Tuhan mengasihi Lea?',actTue_EN:"Memory Verse: Learn 1 Samuel 16:7.",actTue_ID:"Ayat Hafalan: Hafal 1 Samuel 16:7.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make friendship cards. Close with prayer.",actThu_ID:"Aktivitas: Buat kartu persahabatan. Tutup dengan doa.",imgLinks:[{label:"Jacob's family (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/jacob-family/"}]},

{week:9,sem:1,dates:"Sep 15–18, 2025",datesID:"15–18 September 2025",title:"The Forgiving Prince",titleID:"Pangeran yang Mengampuni",ref:"Genesis 37–46",verseEN:'"Be kind...forgiving each other, just as in Christ God forgave you." — Ephesians 4:32 (NIV)',verseID:'"Saling mengampuni, sebagaimana Allah dalam Kristus telah mengampuni kamu." — Efesus 4:32 (TB)',storyEN:`Joseph's brothers were jealous and sold him to strangers. In Egypt, Joseph suffered but God was with him. He became powerful. When his brothers came for food, Joseph forgave them! "You meant to hurt me, but God used it for good!"`,storyID:`Saudara-saudara Yusuf iri dan menjualnya. Di Mesir, Yusuf menderita tapi Tuhan menyertainya. Dia menjadi berkuasa. Saat saudaranya datang, Yusuf mengampuni mereka!`,songEN:"This Little Light of Mine",songID:"Terangku Kecil",prayerEN:"Dear God, help us to forgive others like Joseph did. Amen.",prayerID:"Tuhan, tolong kami mengampuni seperti Yusuf. Amin.",actMon_EN:'Read the story. Discuss: How did Joseph respond?',actMon_ID:'Baca cerita. Diskusi: Bagaimana respons Yusuf?',actTue_EN:"Memory Verse: Learn Ephesians 4:32.",actTue_ID:"Ayat Hafalan: Hafal Efesus 4:32.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Act out forgiveness with puppets. Close with prayer.",actThu_ID:"Aktivitas: Peragakan pengampunan. Tutup dengan doa.",imgLinks:[{label:"Joseph (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/joseph-sold/"},{label:"Joseph forgives",url:"https://www.freebibleimages.org/illustrations/joseph-forgives/"}]},

{week:10,sem:1,dates:"Sep 22–25, 2025",datesID:"22–25 September 2025",title:"God to the Rescue!",titleID:"Tuhan Menyelamatkan!",ref:"Exodus 3–13",verseEN:'"The Lord is my strength and my defense." — Exodus 15:2 (NIV)',verseID:'"TUHAN itu kekuatanku." — Keluaran 15:2 (TB)',storyEN:`God's people were slaves in Egypt. God chose Moses. A burning bush! "Let my people go!" The king said NO. God sent plagues. Finally the king let the people go! God rescued His people!`,storyID:`Umat Tuhan menjadi budak di Mesir. Tuhan memilih Musa. Semak menyala! "Biarkanlah umat-Ku pergi!" Raja berkata TIDAK. Tuhan mengirim tulah. Akhirnya raja membiarkan mereka pergi!`,songEN:"Praise Him, Praise Him",songID:"Puji Dia, Puji Dia",prayerEN:"Dear God, thank You for being our rescuer. Amen.",prayerID:"Tuhan, terima kasih Engkau penyelamat kami. Amin.",actMon_EN:'Read the story. Discuss: How did God rescue His people?',actMon_ID:'Baca cerita. Diskusi: Bagaimana Tuhan menyelamatkan umat-Nya?',actTue_EN:"Memory Verse: Learn Exodus 15:2.",actTue_ID:"Ayat Hafalan: Hafal Keluaran 15:2.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Draw the burning bush. Close with prayer.",actThu_ID:"Aktivitas: Gambar semak menyala. Tutup dengan doa.",imgLinks:[{label:"Moses and burning bush",url:"https://www.freebibleimages.org/illustrations/moses-bush/"},{label:"Moses and plagues",url:"https://www.freebibleimages.org/illustrations/moses-plagues/"}]},

{week:11,sem:1,dates:"Oct 6–9, 2025",datesID:"6–9 Oktober 2025",title:"God Makes a Way",titleID:"Tuhan Membuat Jalan",ref:"Exodus 14–15",verseEN:'"Do not be afraid. Stand firm." — Exodus 14:13 (NIV)',verseID:'"Jangan takut, berdirilah tetap." — Keluaran 14:13 (TB)',storyEN:`God's people were trapped — the Red Sea ahead, the army behind! But Moses said, "Don't be afraid!" God pushed the sea apart! They walked through on dry ground! When there was no way out, God made a way!`,storyID:`Umat Tuhan terjebak — Laut Merah di depan, pasukan di belakang! Musa berkata, "Jangan takut!" Tuhan membelah laut! Mereka berjalan di tanah kering! Tuhan membuat jalan!`,songEN:"My God is So Big",songID:"Allahku Sungguh Besar",prayerEN:"Dear God, when we are scared, You always make a way. Amen.",prayerID:"Tuhan, saat kami takut, Engkau selalu membuat jalan. Amin.",actMon_EN:'Read the story. Discuss: What happened at the Red Sea?',actMon_ID:'Baca cerita. Diskusi: Apa yang terjadi di Laut Merah?',actTue_EN:"Memory Verse: Learn Exodus 14:13.",actTue_ID:"Ayat Hafalan: Hafal Keluaran 14:13.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Paint the Red Sea parting. Close with prayer.",actThu_ID:"Aktivitas: Lukis Laut Merah terbelah. Tutup dengan doa.",imgLinks:[{label:"Red Sea (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/moses-red-sea/"}]},

{week:12,sem:1,dates:"Oct 13–16, 2025",datesID:"13–16 Oktober 2025",title:"Ten Ways to Be Perfect",titleID:"Sepuluh Cara untuk Sempurna",ref:"Exodus 16–17, 19–40",verseEN:'"Love the Lord your God with all your heart." — Deuteronomy 6:5 (NIV)',verseID:'"Kasihilah TUHAN, Allahmu, dengan segenap hatimu." — Ulangan 6:5 (TB)',storyEN:`God gave Moses ten special rules on Mount Sinai. But nobody could follow all ten perfectly! God wanted them to see they needed a rescuer — Jesus would follow all the rules perfectly for us!`,storyID:`Tuhan memberikan Musa sepuluh aturan di Gunung Sinai. Tapi tidak ada yang bisa mengikuti semua dengan sempurna! Tuhan ingin mereka tahu mereka butuh penyelamat — Yesus!`,songEN:"Oh, How I Love Jesus",songID:"Oh, Betapa Ku Cinta Yesus",prayerEN:"Dear God, we can't be perfect. Thank You for sending Jesus. Amen.",prayerID:"Tuhan, kami tidak bisa sempurna. Terima kasih sudah mengutus Yesus. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Deuteronomy 6:5.",actTue_ID:"Ayat Hafalan: Hafal Ulangan 6:5.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make stone tablets from paper. Close with prayer.",actThu_ID:"Aktivitas: Buat loh batu dari kertas. Tutup dengan doa.",imgLinks:[{label:"Ten Commandments",url:"https://www.freebibleimages.org/illustrations/ten-commandments/"}]},

{week:13,sem:1,dates:"Oct 20–23, 2025",datesID:"20–23 Oktober 2025",title:"The Warrior Leader",titleID:"Pemimpin Pejuang",ref:"Joshua 3, 6",verseEN:'"Be strong and courageous." — Joshua 1:9 (NIV)',verseID:'"Kuatkan dan teguhkanlah hatimu!" — Yosua 1:9 (TB)',storyEN:`Joshua led God's people to Jericho. Huge walls! God's plan: march around 7 days, then shout! The walls came TUMBLING DOWN! God fought for them!`,storyID:`Yosua memimpin umat Tuhan ke Yerikho. Tembok besar! Rencana Tuhan: jalan keliling 7 hari, lalu bersorak! Tembok RUNTUH! Tuhan berperang untuk mereka!`,songEN:"Be Bold, Be Strong",songID:"Berani dan Kuat",prayerEN:"Dear God, help us be brave because You are with us. Amen.",prayerID:"Tuhan, tolong kami berani karena Engkau bersama kami. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Joshua 1:9.",actTue_ID:"Ayat Hafalan: Hafal Yosua 1:9.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Build and knock down block walls. Close with prayer.",actThu_ID:"Aktivitas: Bangun dan robohkan tembok balok. Tutup dengan doa.",imgLinks:[{label:"Joshua and Jericho",url:"https://www.freebibleimages.org/illustrations/joshua-jericho/"}]},

{week:14,sem:1,dates:"Nov 3–6, 2025",datesID:"3–6 November 2025",title:"The Teeny, Weenie…True King",titleID:"Raja Sejati yang Kecil Mungil",ref:"1 Samuel 16",verseEN:'"The Lord looks at the heart." — 1 Samuel 16:7 (NIV)',verseID:'"TUHAN melihat hati." — 1 Samuel 16:7 (TB)',storyEN:`God told Samuel to find a new king among Jesse's sons. Not the tallest, not the strongest — God chose the smallest: David! God looks at the heart!`,storyID:`Tuhan menyuruh Samuel mencari raja baru. Bukan yang tertinggi atau terkuat — Tuhan memilih yang terkecil: Daud! Tuhan melihat hati!`,songEN:"Jesus Loves Me",songID:"Yesus Sayang Padaku",prayerEN:"Dear God, thank You that You look at our hearts. Amen.",prayerID:"Tuhan, terima kasih Engkau melihat hati kami. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a heart craft. Close with prayer.",actThu_ID:"Aktivitas: Buat kerajinan hati. Tutup dengan doa.",imgLinks:[{label:"David anointed",url:"https://www.freebibleimages.org/illustrations/david-chosen/"}]},

{week:15,sem:1,dates:"Nov 10–13, 2025",datesID:"10–13 November 2025",title:"The Young Hero and the Horrible Giant",titleID:"Pahlawan Muda dan Raksasa",ref:"1 Samuel 17",verseEN:'"The battle is the Lord\'s!" — 1 Samuel 17:47 (NIV)',verseID:'"Peperangan adalah milik TUHAN!" — 1 Samuel 17:47 (TB)',storyEN:`Giant Goliath challenged God's army. Everyone was afraid. But young David said, "I come in the name of the Lord!" One stone — Goliath fell! God's strength, not David's!`,storyID:`Raksasa Goliat menantang tentara Tuhan. Semua takut. Tapi Daud berkata, "Aku datang dalam nama TUHAN!" Satu batu — Goliat jatuh! Kekuatan Tuhan!`,songEN:"Only a Boy Named David",songID:"Hanya Seorang Anak Bernama Daud",prayerEN:"Dear God, You are bigger than any problem. Amen.",prayerID:"Tuhan, Engkau lebih besar dari masalah apapun. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Collect 5 stones like David. Close with prayer.",actThu_ID:"Aktivitas: Kumpulkan 5 batu. Tutup dengan doa.",imgLinks:[{label:"David and Goliath",url:"https://www.freebibleimages.org/illustrations/david-goliath/"}]},

{week:16,sem:1,dates:"Nov 17–20, 2025",datesID:"17–20 November 2025",title:"The Good Shepherd",titleID:"Gembala yang Baik",ref:"Psalm 51; 2 Samuel 7",verseEN:'"The Lord is my shepherd, I lack nothing." — Psalm 23:1 (NIV)',verseID:'"TUHAN adalah gembalaku, takkan kekurangan aku." — Mazmur 23:1 (TB)',storyEN:`David became king but made mistakes. He ran to God and asked forgiveness. David wrote: "The Lord is my shepherd." God promised from David's family would come a King forever — Jesus, the Good Shepherd!`,storyID:`Daud menjadi raja tapi membuat kesalahan. Dia berlari kepada Tuhan dan minta pengampunan. Daud menulis: "TUHAN adalah gembalaku." Tuhan berjanji dari keluarga Daud akan datang Raja selamanya — Yesus!`,songEN:"The Lord is My Shepherd",songID:"Tuhan Gembalaku",prayerEN:"Dear God, You are our Good Shepherd. Amen.",prayerID:"Tuhan, Engkau Gembala kami yang baik. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Psalm 23:1.",actTue_ID:"Ayat Hafalan: Hafal Mazmur 23:1.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a cotton ball sheep. Close with prayer.",actThu_ID:"Aktivitas: Buat domba dari kapas. Tutup dengan doa.",imgLinks:[{label:"Psalm 23",url:"https://www.freebibleimages.org/illustrations/ls-psalm-23/"}]},

{week:17,sem:1,dates:"Nov 24–27, 2025",datesID:"24–27 November 2025",title:"A Little Servant Girl and the Proud General",titleID:"Gadis Pelayan Kecil dan Jenderal Sombong",ref:"2 Kings 5",verseEN:'"A little child shall lead them." — Isaiah 11:6 (NIV)',verseID:'"Seorang anak kecil akan menggembalakan." — Yesaya 11:6 (TB)',storyEN:`General Naaman was sick. A little servant girl said, "God's prophet can heal him!" Naaman washed in the Jordan River seven times — healed! A little girl changed everything!`,storyID:`Jenderal Naaman sakit. Gadis pelayan kecil berkata, "Nabi Tuhan bisa menyembuhkan!" Naaman mandi di Sungai Yordan tujuh kali — sembuh! Gadis kecil mengubah segalanya!`,songEN:"This Little Light of Mine",songID:"Terangku Kecil",prayerEN:"Dear God, even children can share Your love. Amen.",prayerID:"Tuhan, bahkan anak-anak bisa membagikan kasih-Mu. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Draw ways we can help others. Close with prayer.",actThu_ID:"Aktivitas: Gambar cara menolong orang lain. Tutup dengan doa.",imgLinks:[{label:"Naaman (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/naaman/"}]},

{week:18,sem:1,dates:"Dec 1–4, 2025",datesID:"1–4 Desember 2025",title:'Operation "No More Tears!"',titleID:'Operasi "Tidak Ada Air Mata Lagi!"',ref:"Isaiah 6, 9, 11, 40, 50, 53, 55, 60",verseEN:'"He will wipe every tear from their eyes." — Revelation 21:4 (NIV)',verseID:'"Ia akan menghapus segala air mata dari mata mereka." — Wahyu 21:4 (TB)',storyEN:`God showed Isaiah the future: a special baby called Wonderful, Prince of Peace. He would suffer for US. But one day — no more tears, no more pain. Everything made new! God's rescue plan was coming!`,storyID:`Tuhan menunjukkan kepada Yesaya masa depan: bayi istimewa disebut Penasihat Ajaib, Raja Damai. Dia akan menderita untuk KITA. Tapi suatu hari — tidak ada lagi air mata. Segalanya dijadikan baru!`,songEN:"God is So Good",songID:"Tuhan Sungguh Baik",prayerEN:"Dear God, thank You for Your promise that one day there will be no more tears. Amen.",prayerID:"Tuhan, terima kasih untuk janji-Mu bahwa suatu hari tidak ada lagi air mata. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Revelation 21:4.",actTue_ID:"Ayat Hafalan: Hafal Wahyu 21:4.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Draw happy faces. Close with prayer.",actThu_ID:"Aktivitas: Gambar wajah gembira. Tutup dengan doa.",imgLinks:[{label:"Isaiah (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/isaiah/"}]},

{week:19,sem:1,dates:"Dec 8–11, 2025",datesID:"8–11 Desember 2025",title:"Daniel and the Scary Sleepover",titleID:"Daniel dan Menginap yang Menakutkan",ref:"Daniel 6",verseEN:'"My God sent his angel, and he shut the mouths of the lions." — Daniel 6:22 (NIV)',verseID:'"Allahku telah mengutus malaikat-Nya dan menutup mulut singa-singa itu." — Daniel 6:22 (TB)',storyEN:`Daniel prayed to God every day. Jealous men made a law: pray only to the king! Daniel kept praying. He was thrown into the lions' den! But God sent an angel to shut the lions' mouths. Not even a scratch!`,storyID:`Daniel berdoa setiap hari. Orang-orang iri membuat aturan: hanya boleh berdoa kepada raja! Daniel tetap berdoa. Dia dilempar ke gua singa! Tapi Tuhan mengirim malaikat menutup mulut singa. Tidak ada luka!`,songEN:"Dare to Be a Daniel",songID:"Berani Seperti Daniel",prayerEN:"Dear God, help us be brave like Daniel. Amen.",prayerID:"Tuhan, tolong kami berani seperti Daniel. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Daniel 6:22.",actTue_ID:"Ayat Hafalan: Hafal Daniel 6:22.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make lion masks. Close with prayer.",actThu_ID:"Aktivitas: Buat topeng singa. Tutup dengan doa.",imgLinks:[{label:"Daniel and the lions",url:"https://www.freebibleimages.org/illustrations/daniel-lions/"}]},

{week:20,sem:2,dates:"Jan 7–8, 2026",datesID:"7–8 Januari 2026",title:"God's Messenger",titleID:"Utusan Tuhan",ref:"Jonah 1–4",verseEN:'"The Lord is gracious and compassionate." — Jonah 4:2 (NIV)',verseID:'"TUHAN adalah Allah yang pengasih dan penyayang." — Yunus 4:2 (TB)',storyEN:`God told Jonah to go to Nineveh. Jonah ran away! A storm came. A big fish swallowed Jonah! Inside the fish, Jonah prayed. The fish spit him out. This time Jonah obeyed. God's love is for everyone!`,storyID:`Tuhan menyuruh Yunus pergi ke Niniwe. Yunus kabur! Badai datang. Ikan besar menelan Yunus! Di dalam ikan, Yunus berdoa. Ikan memuntahkannya. Kali ini Yunus taat. Kasih Tuhan untuk semua!`,songEN:"Who Did Swallow Jonah?",songID:"Siapa yang Menelan Yunus?",prayerEN:"Dear God, help us to obey You. Amen.",prayerID:"Tuhan, tolong kami taat. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a whale craft. Close with prayer.",actThu_ID:"Aktivitas: Buat kerajinan ikan paus. Tutup dengan doa.",imgLinks:[{label:"Jonah (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/jonah-nineveh/"},{label:"Jonah (Lambsongs)",url:"https://www.freebibleimages.org/illustrations/ls-jonah/"}]},

{week:21,sem:2,dates:"Jan 12–15, 2026",datesID:"12–15 Januari 2026",title:"Get Ready!",titleID:"Bersiaplah!",ref:"Nehemiah 8–10; Malachi 1, 3",verseEN:'"I will send my messenger." — Malachi 3:1 (NIV)',verseID:'"Aku menyuruh utusan-Ku." — Maleakhi 3:1 (TB)',storyEN:`God's people rebuilt Jerusalem. Prophet Malachi said: "Get ready! God is sending His messenger, and then the One you've been waiting for will come!" For hundreds of years they waited. God always keeps His promises!`,storyID:`Umat Tuhan membangun kembali Yerusalem. Nabi Maleakhi berkata: "Bersiaplah! Tuhan mengirim utusan-Nya!" Ratusan tahun mereka menunggu. Tuhan selalu menepati janji!`,songEN:"Prepare the Way",songID:"Siapkan Jalan",prayerEN:"Dear God, help us get our hearts ready for You. Amen.",prayerID:"Tuhan, tolong kami mempersiapkan hati. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Write ways to be kind this week. Close with prayer.",actThu_ID:"Aktivitas: Tulis cara berbuat baik. Tutup dengan doa.",imgLinks:[{label:"Nehemiah",url:"https://www.freebibleimages.org/illustrations/nehemiah/"}]},

{week:22,sem:2,dates:"Jan 19–22, 2026",datesID:"19–22 Januari 2026",title:"He's Here!",titleID:"Dia Sudah Tiba!",ref:"Luke 1–2",verseEN:'"A Savior has been born to you." — Luke 2:11 (NIV)',verseID:'"Telah lahir bagimu Juruselamat." — Lukas 2:11 (TB)',storyEN:`Angel Gabriel told Mary she would have a special baby — Jesus, the Son of God! In Bethlehem, with no room anywhere, baby Jesus was born and laid in a manger. The King of everything came to a stable. God had come to be with us!`,storyID:`Malaikat Gabriel memberitahu Maria dia akan punya bayi istimewa — Yesus, Anak Allah! Di Betlehem, bayi Yesus lahir dan dibaringkan di palungan. Raja atas segalanya datang ke kandang. Tuhan datang bersama kita!`,songEN:"Away in a Manger",songID:"Dalam Palungan",prayerEN:"Dear God, thank You for sending Jesus. Amen.",prayerID:"Tuhan, terima kasih sudah mengirim Yesus. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Luke 2:11.",actTue_ID:"Ayat Hafalan: Hafal Lukas 2:11.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a manger craft. Close with prayer.",actThu_ID:"Aktivitas: Buat kerajinan palungan. Tutup dengan doa.",imgLinks:[{label:"Birth of Jesus",url:"https://www.freebibleimages.org/illustrations/birth-jesus/"},{label:"Christmas (Lambsongs)",url:"https://www.freebibleimages.org/illustrations/ls-christmas/"}]},

{week:23,sem:2,dates:"Jan 26–29, 2026",datesID:"26–29 Januari 2026",title:"The Light of the Whole World",titleID:"Terang Seluruh Dunia",ref:"Luke 2",verseEN:'"I am the light of the world." — John 8:12 (NIV)',verseID:'"Akulah terang dunia." — Yohanes 8:12 (TB)',storyEN:`Shepherds saw angels filling the sky! "A Savior has been born!" They found baby Jesus in the manger. Jesus is the Light of the world — shining for you too!`,storyID:`Gembala-gembala melihat malaikat memenuhi langit! "Juruselamat telah lahir!" Mereka menemukan bayi Yesus di palungan. Yesus adalah Terang dunia!`,songEN:"This Little Light of Mine",songID:"Terangku Kecil",prayerEN:"Dear God, Jesus is the Light of the world! Amen.",prayerID:"Tuhan, Yesus adalah Terang dunia! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn John 8:12.",actTue_ID:"Ayat Hafalan: Hafal Yohanes 8:12.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a star lantern. Close with prayer.",actThu_ID:"Aktivitas: Buat lentera bintang. Tutup dengan doa.",imgLinks:[{label:"Shepherds (Sweet Publishing)",url:"https://www.freebibleimages.org/illustrations/christmas-shepherds/"}]},

{week:24,sem:2,dates:"Feb 2–5, 2026",datesID:"2–5 Februari 2026",title:"The King of All Kings",titleID:"Raja atas Segala Raja",ref:"Matthew 2",verseEN:'"We saw his star and have come to worship him." — Matthew 2:2 (NIV)',verseID:'"Kami telah melihat bintang-Nya." — Matius 2:2 (TB)',storyEN:`Wise Men followed a star to find baby Jesus. They brought gifts: gold, frankincense, and myrrh. What can we give Jesus? Our hearts!`,storyID:`Orang-orang Majus mengikuti bintang untuk menemukan bayi Yesus. Mereka membawa hadiah. Apa yang bisa kita berikan untuk Yesus? Hati kita!`,songEN:"We Three Kings",songID:"Kami Tiga Raja",prayerEN:"Dear God, we want to worship Jesus. Amen.",prayerID:"Tuhan, kami ingin menyembah Yesus. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a crown and gift box. Close with prayer.",actThu_ID:"Aktivitas: Buat mahkota dan kotak hadiah. Tutup dengan doa.",imgLinks:[{label:"Wise Men",url:"https://www.freebibleimages.org/illustrations/wise-men/"}]},

{week:25,sem:2,dates:"Feb 9–12, 2026",datesID:"9–12 Februari 2026",title:"Heaven Breaks Through",titleID:"Surga Terbuka",ref:"Matthew 3; Luke 1, 3; John 1",verseEN:'"This is my Son, whom I love." — Matthew 3:17 (NIV)',verseID:'"Inilah Anak-Ku yang Kukasihi." — Matius 3:17 (TB)',storyEN:`John baptized Jesus. Heaven opened! God's Spirit came like a dove. God said, "This is my Son, whom I love!" Because of Jesus, God says the same about you!`,storyID:`Yohanes membaptis Yesus. Surga terbuka! Roh Tuhan turun seperti merpati. Tuhan berkata, "Inilah Anak-Ku yang Kukasihi!"`,songEN:"God is So Good",songID:"Tuhan Sungguh Baik",prayerEN:"Dear God, we are Your children too! Amen.",prayerID:"Tuhan, kami juga anak-anak-Mu! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Draw a dove. Close with prayer.",actThu_ID:"Aktivitas: Gambar merpati. Tutup dengan doa.",imgLinks:[{label:"Jesus baptised",url:"https://www.freebibleimages.org/illustrations/jesus-baptised/"}]},

{week:26,sem:2,dates:"Feb 19–20, 2026",datesID:"19–20 Februari 2026",title:"Let's Go!",titleID:"Ayo Pergi!",ref:"Matthew 4; Mark 1; Luke 5–6",verseEN:'"Come, follow me." — Matthew 4:19 (NIV)',verseID:'"Mari, ikutlah Aku." — Matius 4:19 (TB)',storyEN:`Jesus chose 12 ordinary helpers — fishermen, a tax collector. "Follow me!" They dropped everything and followed. Jesus doesn't want perfect people — just willing people!`,storyID:`Yesus memilih 12 penolong biasa — nelayan, pemungut cukai. "Ikutlah Aku!" Mereka meninggalkan segalanya. Yesus tidak menginginkan orang sempurna — hanya orang yang mau!`,songEN:"I Will Make You Fishers of Men",songID:"Kujadikan Kamu Penjala Manusia",prayerEN:"Dear God, help us follow Jesus every day. Amen.",prayerID:"Tuhan, tolong kami mengikuti Yesus. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Fishing game. Close with prayer.",actThu_ID:"Aktivitas: Permainan memancing. Tutup dengan doa.",imgLinks:[{label:"Jesus calls disciples",url:"https://www.freebibleimages.org/illustrations/jesus-disciples/"}]},

{week:27,sem:2,dates:"Feb 23–26, 2026",datesID:"23–26 Februari 2026",title:"A Little Girl and a Poor Frail Lady",titleID:"Gadis Kecil dan Wanita Lemah",ref:"Luke 8",verseEN:'"Don\'t be afraid; just believe." — Mark 5:36 (NIV)',verseID:'"Jangan takut, percaya saja." — Markus 5:36 (TB)',storyEN:`A sick woman touched Jesus' robe — healed! Jairus' daughter died, but Jesus said, "Don't be afraid. Just believe." He took her hand — "Little girl, get up!" She was alive! Nothing is impossible for Jesus.`,storyID:`Wanita sakit menyentuh jubah Yesus — sembuh! Anak Yairus mati, tapi Yesus berkata, "Jangan takut. Percaya saja." Dia memegang tangannya — "Nak, bangunlah!" Dia hidup!`,songEN:"Jesus Loves Me",songID:"Yesus Sayang Padaku",prayerEN:"Dear God, You can do anything! Amen.",prayerID:"Tuhan, Engkau bisa melakukan apa saja! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make bookmarks. Close with prayer.",actThu_ID:"Aktivitas: Buat pembatas buku. Tutup dengan doa.",imgLinks:[{label:"Jairus' daughter",url:"https://www.freebibleimages.org/illustrations/jairus-daughter/"}]},

{week:28,sem:2,dates:"Mar 2–5, 2026",datesID:"2–5 Maret 2026",title:"How to Pray",titleID:"Cara Berdoa",ref:"Matthew 6",verseEN:'"Our Father in heaven, hallowed be your name." — Matthew 6:9 (NIV)',verseID:'"Bapa kami yang di surga, dikuduskanlah nama-Mu." — Matius 6:9 (TB)',storyEN:`Jesus taught a beautiful prayer: "Our Father in heaven..." You can talk to God anytime, anywhere. He loves to hear from you!`,storyID:`Yesus mengajarkan doa yang indah: "Bapa kami yang di surga..." Kamu bisa berbicara dengan Tuhan kapan saja, di mana saja!`,songEN:"Whisper a Prayer",songID:"Bisikkan Doa",prayerEN:"Dear God, thank You we can talk to You anytime. Amen.",prayerID:"Tuhan, terima kasih kami bisa bicara dengan-Mu kapan saja. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Prayer hands craft. Close with prayer.",actThu_ID:"Aktivitas: Kerajinan tangan doa. Tutup dengan doa.",imgLinks:[{label:"Jesus teaches to pray",url:"https://www.freebibleimages.org/illustrations/jesus-pray/"}]},

{week:29,sem:2,dates:"Mar 9–12, 2026",datesID:"9–12 Maret 2026",title:"The Singer",titleID:"Sang Penyanyi",ref:"Matthew 6, 9; Luke 12",verseEN:'"Look at the birds of the air; your heavenly Father feeds them." — Matthew 6:26 (NIV)',verseID:'"Pandanglah burung-burung di langit, diberi makan oleh Bapamu yang di sorga." — Matius 6:26 (TB)',storyEN:`"Don't worry!" Jesus said. "God feeds the birds. God dresses the flowers. If God takes care of them, He will take care of YOU!"`,storyID:`"Jangan kuatir!" kata Yesus. "Tuhan memberi makan burung-burung. Tuhan mendandani bunga-bunga. Kalau Tuhan menjaga mereka, Dia akan menjagamu!"`,songEN:"His Eye is on the Sparrow",songID:"Mata-Nya Memandang Burung Pipit",prayerEN:"Dear God, help us not to worry. You take care of us! Amen.",prayerID:"Tuhan, tolong kami tidak kuatir. Engkau menjaga kami! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Bird craft. Close with prayer.",actThu_ID:"Aktivitas: Kerajinan burung. Tutup dengan doa.",imgLinks:[{label:"Sermon on the Mount",url:"https://www.freebibleimages.org/illustrations/sermon-mount/"}]},

{week:30,sem:2,dates:"Mar 30 – Apr 2, 2026",datesID:"30 Mar – 2 Apr 2026",title:"The Captain of the Storm",titleID:"Kapten atas Badai",ref:"Mark 4; Matthew 8",verseEN:'"Quiet! Be still!" — Mark 4:39 (NIV)',verseID:'"Diam! Tenanglah!" — Markus 4:39 (TB)',storyEN:`A terrible storm! The disciples were terrified! But Jesus said, "Quiet! Be still!" The wind stopped. The waves calmed. "Who IS this?" Even the wind and waves obey Him!`,storyID:`Badai mengerikan! Murid-murid ketakutan! Tapi Yesus berkata, "Diam! Tenanglah!" Angin berhenti. Ombak tenang. "Siapakah Dia ini?" Bahkan angin dan ombak taat kepada-Nya!`,songEN:"With Christ in the Vessel",songID:"Bersama Kristus di Kapal",prayerEN:"Dear God, You are stronger than any storm. Amen.",prayerID:"Tuhan, Engkau lebih kuat dari badai apapun. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make a paper boat. Close with prayer.",actThu_ID:"Aktivitas: Buat perahu kertas. Tutup dengan doa.",imgLinks:[{label:"Jesus calms the storm",url:"https://www.freebibleimages.org/illustrations/jesus-storm/"}]},

{week:31,sem:2,dates:"Apr 6–9, 2026",datesID:"6–9 April 2026",title:"Filled Full!",titleID:"Penuh Melimpah!",ref:"Matthew 14; Mark 6; Luke 9",verseEN:'"Jesus took the loaves, gave thanks, and distributed." — John 6:11 (NIV)',verseID:'"Yesus mengambil roti itu, mengucap syukur." — Yohanes 6:11 (TB)',storyEN:`5,000+ people were hungry. A boy had 5 loaves and 2 fish. Jesus gave thanks and — the food kept coming! Everyone was full, with 12 baskets left over! Jesus takes small things and makes them amazing.`,storyID:`5.000+ orang lapar. Seorang anak punya 5 roti dan 2 ikan. Yesus mengucap syukur — makanan terus datang! Semua kenyang, 12 keranjang tersisa! Yesus mengambil yang kecil dan menjadikannya luar biasa.`,songEN:"God is So Good",songID:"Tuhan Sungguh Baik",prayerEN:"Dear God, You can take a little and make it a lot! Amen.",prayerID:"Tuhan, Engkau bisa mengambil sedikit dan menjadikannya banyak! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Sharing snack time. Close with prayer.",actThu_ID:"Aktivitas: Waktu berbagi makanan ringan. Tutup dengan doa.",imgLinks:[{label:"Jesus feeds 5000",url:"https://www.freebibleimages.org/illustrations/jesus-feeds-5000/"}]},

{week:32,sem:2,dates:"Apr 13–16, 2026",datesID:"13–16 April 2026",title:"Treasure Hunt!",titleID:"Berburu Harta!",ref:"Matthew 13",verseEN:'"The kingdom of heaven is like treasure hidden in a field." — Matthew 13:44 (NIV)',verseID:'"Hal Kerajaan Sorga itu seumpama harta yang terpendam." — Matius 13:44 (TB)',storyEN:`Jesus said God's kingdom is like a hidden treasure — so valuable a man sold everything to get it! And YOU are God's treasure too!`,storyID:`Yesus berkata Kerajaan Tuhan seperti harta tersembunyi — sangat berharga! Dan KAMU juga harta Tuhan!`,songEN:"Seek Ye First",songID:"Carilah Dahulu",prayerEN:"Dear God, You are the greatest treasure! Amen.",prayerID:"Tuhan, Engkau harta terbesar! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Treasure hunt game. Close with prayer.",actThu_ID:"Aktivitas: Permainan berburu harta. Tutup dengan doa.",imgLinks:[{label:"Jesus parables",url:"https://www.freebibleimages.org/illustrations/jesus-parables/"}]},

{week:33,sem:2,dates:"Apr 20–23, 2026",datesID:"20–23 April 2026",title:"The Friend of Little Children",titleID:"Sahabat Anak-Anak Kecil",ref:"Matthew 18–19; Mark 10; Luke 18",verseEN:'"Let the little children come to me." — Mark 10:14 (NIV)',verseID:'"Biarkanlah anak-anak itu datang kepada-Ku." — Markus 10:14 (TB)',storyEN:`Disciples tried to send children away. Jesus said, "Let them come to me!" He held them, hugged them, and blessed every one. You are special to Jesus!`,storyID:`Murid-murid mencoba mengusir anak-anak. Yesus berkata, "Biarkanlah mereka datang!" Dia memeluk dan memberkati setiap anak. Kamu istimewa bagi Yesus!`,songEN:"Jesus Loves the Little Children",songID:"Yesus Sayang Semua Anak",prayerEN:"Dear God, thank You that Jesus welcomes children! Amen.",prayerID:"Tuhan, terima kasih Yesus menyambut anak-anak! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Group hug and draw 'Jesus and Me.' Close with prayer.",actThu_ID:"Aktivitas: Pelukan bersama dan gambar 'Yesus dan Aku.' Tutup dengan doa.",imgLinks:[{label:"Jesus blesses children",url:"https://www.freebibleimages.org/illustrations/jesus-children/"}]},

{week:34,sem:2,dates:"Apr 27–30, 2026",datesID:"27–30 April 2026",title:"The Man Who Didn't Have Any Friends",titleID:"Pria Tanpa Teman",ref:"Luke 19",verseEN:'"The Son of Man came to seek and to save the lost." — Luke 19:10 (NIV)',verseID:'"Anak Manusia datang untuk mencari dan menyelamatkan yang hilang." — Lukas 19:10 (TB)',storyEN:`Short Zacchaeus climbed a tree to see Jesus. "Come down! I'm coming to your house!" Zacchaeus was changed completely! Jesus finds people who need Him.`,storyID:`Zakheus yang pendek memanjat pohon untuk melihat Yesus. "Turunlah! Aku mau ke rumahmu!" Zakheus berubah total! Yesus menemukan orang yang membutuhkan-Nya.`,songEN:"Zacchaeus Was a Wee Little Man",songID:"Zakheus Orang Kecil",prayerEN:"Dear God, thank You that Jesus is a friend of everyone. Amen.",prayerID:"Tuhan, terima kasih Yesus teman bagi semua. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Zacchaeus-in-a-tree craft. Close with prayer.",actThu_ID:"Aktivitas: Kerajinan Zakheus di pohon. Tutup dengan doa.",imgLinks:[{label:"Zacchaeus",url:"https://www.freebibleimages.org/illustrations/zacchaeus/"}]},

{week:35,sem:2,dates:"May 4–7, 2026",datesID:"4–7 Mei 2026",title:"Running Away",titleID:"Lari dari Rumah",ref:"Luke 15",verseEN:'"There is rejoicing...over one sinner who repents." — Luke 15:10 (NIV)',verseID:'"Ada sukacita...karena satu orang berdosa yang bertobat." — Lukas 15:10 (TB)',storyEN:`A son took his money and ran away. He wasted everything. But when he came home, his father RAN to him, hugged him, and threw a party! God is always waiting with open arms.`,storyID:`Seorang anak mengambil uangnya dan pergi. Dia membuang semuanya. Tapi saat dia pulang, ayahnya BERLARI dan memeluknya! Tuhan selalu menunggu dengan tangan terbuka.`,songEN:"Amazing Grace",songID:"Kasih Karunia",prayerEN:"Dear God, Your love never gives up! Amen.",prayerID:"Tuhan, kasih-Mu tidak pernah menyerah! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Make 'welcome home' cards. Close with prayer.",actThu_ID:"Aktivitas: Buat kartu selamat datang. Tutup dengan doa.",imgLinks:[{label:"Prodigal Son",url:"https://www.freebibleimages.org/illustrations/prodigal-son/"}]},

{week:36,sem:2,dates:"May 11–14, 2026",datesID:"11–14 Mei 2026",title:"Washed with Tears",titleID:"Dibasuh Air Mata",ref:"Mark 14; Luke 7; John 12",verseEN:'"Her many sins have been forgiven — as her great love has shown." — Luke 7:47 (NIV)',verseID:'"Dosanya yang banyak itu telah diampuni, sebab ia banyak berbuat kasih." — Lukas 7:47 (TB)',storyEN:`A woman washed Jesus' feet with her tears and poured expensive perfume. Jesus forgave her. When we understand how much God forgives us, our hearts overflow with love!`,storyID:`Seorang wanita membasuh kaki Yesus dengan air matanya dan menuangkan minyak wangi mahal. Yesus mengampuninya. Semakin kita mengerti pengampunan Tuhan, semakin hati kita penuh kasih!`,songEN:"Amazing Grace",songID:"Kasih Karunia",prayerEN:"Dear God, thank You for forgiving us. Amen.",prayerID:"Tuhan, terima kasih telah mengampuni kami. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Draw a big heart with 'Forgiven.' Close with prayer.",actThu_ID:"Aktivitas: Gambar hati besar bertulisan 'Diampuni.' Tutup dengan doa.",imgLinks:[{label:"Jesus anointed",url:"https://www.freebibleimages.org/illustrations/jesus-anointed/"}]},

{week:37,sem:2,dates:"May 18–21, 2026",datesID:"18–21 Mei 2026",title:"The Servant King",titleID:"Raja yang Melayani",ref:"Mark 14; John 13–14",verseEN:'"I have washed your feet, you also should wash one another\'s feet." — John 13:14 (NIV)',verseID:'"Jikalau Aku membasuh kakimu, kamupun wajib saling membasuh kaki." — Yohanes 13:14 (TB)',storyEN:`Jesus — the King! — knelt down and washed His disciples' dirty feet. "The greatest person is the one who serves others." Then He broke bread: "This is my body, given for you."`,storyID:`Yesus — sang Raja! — berlutut dan membasuh kaki murid-murid-Nya. "Orang paling besar adalah yang melayani." Lalu Dia memecahkan roti: "Inilah tubuh-Ku, yang diserahkan bagimu."`,songEN:"Make Me a Servant",songID:"Jadikan Aku Pelayan",prayerEN:"Dear God, help us serve others like Jesus. Amen.",prayerID:"Tuhan, tolong kami melayani seperti Yesus. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Practice helping each other. Close with prayer.",actThu_ID:"Aktivitas: Berlatih membantu satu sama lain. Tutup dengan doa.",imgLinks:[{label:"Jesus washes feet",url:"https://www.freebibleimages.org/illustrations/jesus-washes-feet/"}]},

{week:38,sem:2,dates:"May 25–28, 2026",datesID:"25–28 Mei 2026",title:"A Dark Night in the Garden",titleID:"Malam Gelap di Taman",ref:"Luke 22; Mark 14; John 18",verseEN:'"Not my will, but yours be done." — Luke 22:42 (NIV)',verseID:'"Bukanlah kehendak-Ku, melainkan kehendak-Mulah yang terjadi." — Lukas 22:42 (TB)',storyEN:`In the garden, Jesus prayed, "Not my will, but Yours." Judas betrayed Jesus with a kiss. Soldiers took Jesus away. Peter denied knowing Him three times. Even on the darkest night, Jesus was doing it all for us.`,storyID:`Di taman, Yesus berdoa, "Bukan kehendak-Ku, tapi kehendak-Mu." Yudas mengkhianati Yesus. Prajurit menangkap Yesus. Petrus menyangkal-Nya tiga kali. Di malam tergelap, Yesus melakukan ini semua untuk kita.`,songEN:"What a Friend We Have in Jesus",songID:"Yesus Sahabat yang Setia",prayerEN:"Dear God, thank You that Jesus obeyed even when it was hard. Amen.",prayerID:"Tuhan, terima kasih Yesus taat meskipun berat. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Pray together. Close with prayer.",actThu_ID:"Aktivitas: Berdoa bersama. Tutup dengan doa.",imgLinks:[{label:"Jesus in Gethsemane",url:"https://www.freebibleimages.org/illustrations/jesus-gethsemane/"}]},

{week:39,sem:2,dates:"Jun 1–4, 2026",datesID:"1–4 Juni 2026",title:"The Sun Stops Shining",titleID:"Matahari Berhenti Bersinar",ref:"Matthew 27; Mark 15; Luke 23; John 19",verseEN:'"For God so loved the world that he gave his one and only Son." — John 3:16 (NIV)',verseID:'"Karena begitu besar kasih Allah akan dunia ini, sehingga Ia telah mengaruniakan Anak-Nya yang tunggal." — Yohanes 3:16 (TB)',storyEN:`They nailed Jesus to the cross. The sky went dark. "It is finished!" Jesus died. The temple curtain ripped in two. The way to God was now open! It was the saddest day — but also the greatest love. But the story isn't over yet!`,storyID:`Mereka memakukan Yesus di salib. Langit menjadi gelap. "Sudah selesai!" Yesus mati. Tirai bait suci robek. Jalan kepada Tuhan terbuka! Hari paling sedih — tapi juga kasih terbesar. Tapi ceritanya belum selesai!`,songEN:"Jesus Loves Me",songID:"Yesus Sayang Padaku",prayerEN:"Dear God, thank You for loving us so much. Amen.",prayerID:"Tuhan, terima kasih telah mengasihi kami begitu besar. Amin.",actMon_EN:'Read the story gently.',actMon_ID:'Baca cerita dengan lembut.',actTue_EN:"Memory Verse: Learn John 3:16.",actTue_ID:"Ayat Hafalan: Hafal Yohanes 3:16.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Cross craft with hearts. Remind: the story isn't over! Close with prayer.",actThu_ID:"Aktivitas: Kerajinan salib dengan hati. Ingatkan: ceritanya belum selesai! Tutup dengan doa.",imgLinks:[{label:"Jesus crucified",url:"https://www.freebibleimages.org/illustrations/jesus-crucified/"}]},

{week:40,sem:2,dates:"Jun 8–11, 2026",datesID:"8–11 Juni 2026",title:"God's Wonderful Surprise",titleID:"Kejutan Tuhan yang Luar Biasa",ref:"Matthew 28; Mark 16; Luke 24; John 20",verseEN:'"He is not here; he has risen!" — Luke 24:6 (NIV)',verseID:'"Ia tidak ada di sini, Ia telah bangkit." — Lukas 24:6 (TB)',storyEN:`On the third day — the tomb was EMPTY! An angel said, "He has RISEN!" Jesus was ALIVE! Death could not hold Him! The saddest day became the happiest day! Because Jesus lives, we can live with God forever!`,storyID:`Pada hari ketiga — kubur itu KOSONG! Malaikat berkata, "Dia telah BANGKIT!" Yesus HIDUP! Kematian tidak bisa menahan-Nya! Hari paling sedih menjadi hari paling bahagia! Karena Yesus hidup, kita bisa hidup bersama Tuhan selamanya!`,songEN:"Christ the Lord is Risen Today",songID:"Kristus Tuhan Telah Bangkit",prayerEN:"Dear God, Jesus is alive! Amen.",prayerID:"Tuhan, Yesus hidup! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Luke 24:6.",actTue_ID:"Ayat Hafalan: Hafal Lukas 24:6.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Empty tomb craft. Close with prayer.",actThu_ID:"Aktivitas: Kerajinan kubur kosong. Tutup dengan doa.",imgLinks:[{label:"Jesus resurrection",url:"https://www.freebibleimages.org/illustrations/jesus-resurrection/"}]},

{week:41,sem:2,dates:"Jun 15–18, 2026",datesID:"15–18 Juni 2026",title:"Going Home",titleID:"Pulang ke Rumah",ref:"Matthew 28; Mark 16; Luke 24; John 14",verseEN:'"I am going to prepare a place for you." — John 14:2 (NIV)',verseID:'"Aku pergi untuk menyediakan tempat bagimu." — Yohanes 14:2 (TB)',storyEN:`Jesus told His friends, "Go tell everyone the good news! I'm going to prepare a place for you — and I will come back!" Then Jesus went up to heaven. Angels said, "He WILL come back!"`,storyID:`Yesus berkata, "Pergilah beritakan kabar baik! Aku pergi menyediakan tempat bagimu — dan Aku akan kembali!" Yesus naik ke surga. Malaikat berkata, "Dia AKAN kembali!"`,songEN:"I've Got a Home in Glory Land",songID:"Ku Punya Rumah di Surga",prayerEN:"Dear God, thank You that Jesus is preparing a place for us. Amen.",prayerID:"Tuhan, terima kasih Yesus menyediakan tempat bagi kami. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Cloud craft. Close with prayer.",actThu_ID:"Aktivitas: Kerajinan awan. Tutup dengan doa.",imgLinks:[{label:"Jesus ascension",url:"https://www.freebibleimages.org/illustrations/jesus-ascension/"}]},

{week:42,sem:2,dates:"Jun 22–25, 2026",datesID:"22–25 Juni 2026",title:"God Sends Help",titleID:"Tuhan Mengirim Pertolongan",ref:"Acts 1–5; John 15",verseEN:'"You will receive power when the Holy Spirit comes on you." — Acts 1:8 (NIV)',verseID:'"Kamu akan menerima kuasa, kalau Roh Kudus turun ke atas kamu." — Kisah Para Rasul 1:8 (TB)',storyEN:`On Pentecost — WHOOSH! Wind and fire! The Holy Spirit came! Peter preached bravely. 3,000 people believed! The Holy Spirit gives us power to be brave and share Jesus' love.`,storyID:`Pada Pentakosta — WUUUSH! Angin dan api! Roh Kudus datang! Petrus berkhotbah dengan berani. 3.000 orang percaya! Roh Kudus memberi kuasa untuk berani dan membagikan kasih Yesus.`,songEN:"Every Move I Make",songID:"Setiap Langkahku",prayerEN:"Dear God, thank You for the Holy Spirit. Amen.",prayerID:"Tuhan, terima kasih untuk Roh Kudus. Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Wind/fire crafts. Close with prayer.",actThu_ID:"Aktivitas: Kerajinan angin/api. Tutup dengan doa.",imgLinks:[{label:"Pentecost",url:"https://www.freebibleimages.org/illustrations/pentecost/"}]},

{week:43,sem:2,dates:"Jun 29 – Jul 2, 2026",datesID:"29 Jun – 2 Jul 2026",title:"A New Way to See",titleID:"Cara Baru untuk Melihat",ref:"Acts 6–9, 12–28",verseEN:'"I can do all this through him who gives me strength." — Philippians 4:13 (NIV)',verseID:'"Segala perkara dapat kutanggung di dalam Dia yang memberi kekuatan kepadaku." — Filipi 4:13 (TB)',storyEN:`Saul hated Christians. A bright light from heaven — "Why are you hurting me?" Saul was blind for three days. Then healed! Saul became Paul and spent his life telling everyone about Jesus. God can change anyone!`,storyID:`Saulus membenci orang Kristen. Terang terang dari surga — "Mengapa kamu menyakiti Aku?" Saulus buta tiga hari. Lalu sembuh! Saulus menjadi Paulus dan menghabiskan hidupnya memberitakan Yesus. Tuhan bisa mengubah siapa pun!`,songEN:"This Little Light of Mine",songID:"Terangku Kecil",prayerEN:"Dear God, You can change anyone's heart! Amen.",prayerID:"Tuhan, Engkau bisa mengubah hati siapa pun! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse.",actTue_ID:"Ayat Hafalan.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Before/after drawings. Close with prayer.",actThu_ID:"Aktivitas: Gambar sebelum/sesudah. Tutup dengan doa.",imgLinks:[{label:"Saul's conversion",url:"https://www.freebibleimages.org/illustrations/saul-conversion/"}]},

{week:44,sem:2,dates:"Jul 6–9, 2026",datesID:"6–9 Juli 2026",title:"A Dream of Heaven",titleID:"Mimpi tentang Surga",ref:"Revelation 1, 5, 21, 22",verseEN:'"He will wipe every tear from their eyes. There will be no more death." — Revelation 21:4 (NIV)',verseID:'"Ia akan menghapus segala air mata dari mata mereka, dan maut tidak akan ada lagi." — Wahyu 21:4 (TB)',storyEN:`God showed John a beautiful vision: a new heaven and new earth! Streets of gold! No more tears, no more pain! Jesus said, "I am coming soon!" And we say, "Come, Lord Jesus!" The End… which is really just the Beginning!`,storyID:`Tuhan menunjukkan kepada Yohanes penglihatan indah: langit baru dan bumi baru! Jalanan emas! Tidak ada air mata, tidak ada kesakitan! Yesus berkata, "Aku segera datang!" Dan kita berkata, "Datanglah, Tuhan Yesus!" Tamat… yang sebenarnya baru Permulaan!`,songEN:"What a Day That Will Be",songID:"Alangkah Indahnya Hari Itu",prayerEN:"Dear God, we can't wait to see You! Come, Lord Jesus! Amen.",prayerID:"Tuhan, kami tidak sabar melihat-Mu! Datanglah, Tuhan Yesus! Amin.",actMon_EN:'Read the story.',actMon_ID:'Baca cerita.',actTue_EN:"Memory Verse: Learn Revelation 21:4.",actTue_ID:"Ayat Hafalan: Hafal Wahyu 21:4.",actWed_EN:"Song & Discussion.",actWed_ID:"Lagu & Diskusi.",actThu_EN:"Activity: Draw heaven. Celebrate finishing all 44 stories! Close with prayer.",actThu_ID:"Aktivitas: Gambar surga. Rayakan selesainya 44 cerita! Tutup dengan doa.",imgLinks:[{label:"Revelation",url:"https://www.freebibleimages.org/illustrations/revelation/"}]},
];

// ============================================================
// ICONS (inline SVG)
// ============================================================
const BookIcon = ({size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
const ImageIcon = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>;
const CalIcon = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const MusicIcon = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
const HeartIcon = ({size=16}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const ChevronIcon = ({dir, size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{dir==='left'?<polyline points="15 18 9 12 15 6"/>:<polyline points="9 18 15 12 9 6"/>}</svg>;
const HomeIcon = ({size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;

// ============================================================
// RESPONSIVE HOOK
// ============================================================
function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 480);
  useEffect(() => {
    const handle = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handle);
    return () => window.removeEventListener('resize', handle);
  }, []);
  return width;
}

// ============================================================
// RESPONSIVE CSS (injected once)
// ============================================================
const responsiveCSS = `
  .story-grid {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 16px;
  }
  .story-card-wrap {
    transition: transform 0.15s, box-shadow 0.15s;
  }
  .story-card-wrap:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.1) !important;
  }
  .day-grid {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  @media (min-width: 640px) {
    .story-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      padding: 0 24px;
    }
    .day-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }
  }
  @media (min-width: 1024px) {
    .story-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      padding: 0 32px;
    }
  }
  @media (min-width: 1280px) {
    .story-grid {
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
    }
  }
`;

function InjectStyles() {
  useEffect(() => {
    if (document.getElementById('devotion-responsive')) return;
    const style = document.createElement('style');
    style.id = 'devotion-responsive';
    style.textContent = responsiveCSS;
    document.head.appendChild(style);
  }, []);
  return null;
}

// ============================================================
// COLORS & EMOJI
// ============================================================
const storyEmojis = ["📖","🌍","🐍","🌈","🏗️","😂","🎁","👧","👑","🔥","🌊","📜","🏰","👦","⚔️","🐑","💧","😢","🦁","🐋","📯","⭐","🌟","👑","🕊️","🎣","🙏","🙏","🌸","⛵","🍞","💎","🧒","🌳","🏃","💐","🦶","🌙","✝️","🌅","☁️","🔥","👁️","🏛️"];

// ============================================================
// APP COMPONENT
// ============================================================
export default function App() {
  const [view, setView] = useState("home");
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("story");
  const scrollRef = useRef(null);
  const w = useWindowWidth();

  const isEN = lang === "en";
  const sem1 = stories.filter(s => s.sem === 1);
  const sem2 = stories.filter(s => s.sem === 2);

  const isMobile = w < 640;
  const isTablet = w >= 640 && w < 1024;
  const isDesktop = w >= 1024;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [view, selectedWeek, tab]);

  const openStory = (wk) => { setSelectedWeek(wk); setTab("story"); setView("detail"); };
  const goHome = () => { setView("home"); setSelectedWeek(null); };

  const s = selectedWeek !== null ? stories.find(x => x.week === selectedWeek) : null;
  const prevWeek = selectedWeek > 1 ? selectedWeek - 1 : null;
  const nextWeek = selectedWeek < 44 ? selectedWeek + 1 : null;

  const contentMax = isDesktop ? 800 : "100%";
  const contentPad = isMobile ? "0 20px" : isTablet ? "0 32px" : "0 40px";

  // ============================================================
  // STYLES
  // ============================================================
  const css = {
    app: { fontFamily: "'Nunito', 'Segoe UI', sans-serif", background: "linear-gradient(135deg, #f0f4ff 0%, #fdf6ee 50%, #f0f4ff 100%)", minHeight: "100vh", color: "#2d3748", position: "relative" },
    header: { background: "linear-gradient(135deg, #1a365d 0%, #2b6cb0 100%)", color: "white", padding: isMobile ? "16px 20px" : "18px 32px", display: "flex", alignItems: "center", gap: isMobile ? 12 : 16, position: "sticky", top: 0, zIndex: 10, boxShadow: "0 2px 12px rgba(26,54,93,0.3)" },
    headerTitle: { fontSize: isMobile ? 15 : 18, fontWeight: 800, letterSpacing: 0.5, lineHeight: 1.2 },
    headerSub: { fontSize: isMobile ? 11 : 13, opacity: 0.8, fontWeight: 400 },
    langToggle: { marginLeft: "auto", background: "rgba(255,255,255,0.2)", border: "none", color: "white", padding: isMobile ? "6px 12px" : "8px 16px", borderRadius: 20, fontSize: isMobile ? 12 : 13, fontWeight: 700, cursor: "pointer", backdropFilter: "blur(4px)", transition: "background 0.2s" },
    body: { padding: "0 0 80px 0", overflowY: "auto" },
    // HOME
    hero: { background: "linear-gradient(180deg, #2b6cb0 0%, #3182ce 50%, #4299e1 100%)", color: "white", textAlign: "center", padding: isMobile ? "28px 20px 32px" : isTablet ? "40px 32px 44px" : "56px 40px 60px", position: "relative", overflow: "hidden" },
    heroTitle: { fontSize: isMobile ? 22 : isTablet ? 30 : 38, fontWeight: 900, marginBottom: isMobile ? 4 : 8, textShadow: "0 2px 8px rgba(0,0,0,0.2)" },
    heroSub: { fontSize: isMobile ? 13 : isTablet ? 15 : 17, opacity: 0.9, fontWeight: 500 },
    heroEmoji: { fontSize: isMobile ? 40 : isTablet ? 56 : 64, margin: isMobile ? "12px 0 8px" : "16px 0 12px", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" },
    semHeader: { padding: isMobile ? "20px 16px 10px" : "28px 24px 14px", fontSize: isMobile ? 13 : 15, fontWeight: 800, color: "#2b6cb0", textTransform: "uppercase", letterSpacing: 1.5, display: "flex", alignItems: "center", gap: 8, maxWidth: 1400, margin: "0 auto" },
    semLine: { flex: 1, height: 2, background: "linear-gradient(90deg, #bee3f8, transparent)", borderRadius: 1 },
    storyCard: { padding: isMobile ? "12px 14px" : "14px 16px", background: "white", borderRadius: 12, display: "flex", alignItems: "center", gap: 12, cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e2e8f0" },
    cardEmoji: { fontSize: isMobile ? 24 : 28, width: isMobile ? 40 : 48, height: isMobile ? 40 : 48, borderRadius: 10, background: "#ebf4ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
    cardWeek: { fontSize: isMobile ? 10 : 11, fontWeight: 700, color: "#718096", textTransform: "uppercase", letterSpacing: 0.5 },
    cardTitle: { fontSize: isMobile ? 13 : 14, fontWeight: 700, color: "#2d3748", lineHeight: 1.3 },
    cardRef: { fontSize: isMobile ? 11 : 12, color: "#a0aec0", marginTop: 1 },
    // DETAIL
    detailHero: { padding: isMobile ? "20px 20px 24px" : isTablet ? "32px 32px 36px" : "44px 40px 48px", background: "linear-gradient(135deg, #1a365d 0%, #2b6cb0 100%)", color: "white", textAlign: "center" },
    detailEmoji: { fontSize: isMobile ? 48 : 64, marginBottom: isMobile ? 8 : 12 },
    detailWeek: { fontSize: isMobile ? 11 : 13, fontWeight: 700, opacity: 0.8, textTransform: "uppercase", letterSpacing: 1.5 },
    detailTitle: { fontSize: isMobile ? 20 : isTablet ? 26 : 32, fontWeight: 900, margin: "4px 0", textShadow: "0 2px 8px rgba(0,0,0,0.2)" },
    detailDates: { fontSize: isMobile ? 12 : 14, opacity: 0.8 },
    detailRef: { marginTop: 8, fontSize: isMobile ? 12 : 14, background: "rgba(255,255,255,0.15)", display: "inline-block", padding: isMobile ? "4px 14px" : "6px 20px", borderRadius: 20, fontWeight: 600 },
    tabs: { display: "flex", background: "white", borderBottom: "1px solid #e2e8f0", position: "sticky", top: isMobile ? 52 : 58, zIndex: 9, maxWidth: contentMax, margin: "0 auto" },
    tab: (active) => ({ flex: 1, padding: isMobile ? "10px 0" : "14px 0", textAlign: "center", fontSize: isMobile ? 11 : 13, fontWeight: 700, cursor: "pointer", color: active ? "#2b6cb0" : "#a0aec0", borderBottom: active ? "3px solid #2b6cb0" : "3px solid transparent", transition: "all 0.2s", textTransform: "uppercase", letterSpacing: 0.5 }),
    section: { padding: contentPad, maxWidth: contentMax, margin: "0 auto", paddingTop: isMobile ? 16 : 24, paddingBottom: isMobile ? 16 : 24 },
    verseBox: { background: "linear-gradient(135deg, #ebf4ff, #f0f4ff)", padding: isMobile ? "14px 16px" : "18px 24px", borderRadius: 12, borderLeft: "4px solid #3182ce", margin: "0 0 20px", fontSize: isMobile ? 13 : 16, lineHeight: 1.7, color: "#2d3748", fontStyle: "italic" },
    storyText: { fontSize: isMobile ? 14 : 16, lineHeight: 1.9, color: "#4a5568", whiteSpace: "pre-line" },
    infoRow: { display: "flex", alignItems: "flex-start", gap: isMobile ? 10 : 14, padding: isMobile ? "10px 0" : "14px 0", borderBottom: "1px solid #f0f4ff" },
    infoIcon: { color: "#3182ce", marginTop: 2, flexShrink: 0 },
    infoLabel: { fontSize: isMobile ? 10 : 12, fontWeight: 700, color: "#a0aec0", textTransform: "uppercase", letterSpacing: 0.5 },
    infoValue: { fontSize: isMobile ? 13 : 15, color: "#2d3748", fontWeight: 500, lineHeight: 1.5 },
    dayCard: { background: "#f7fafc", borderRadius: 12, padding: isMobile ? "12px 14px" : "16px 20px", border: "1px solid #e2e8f0" },
    dayLabel: { fontSize: isMobile ? 11 : 13, fontWeight: 800, color: "#2b6cb0", marginBottom: 4, textTransform: "uppercase" },
    dayText: { fontSize: isMobile ? 12.5 : 14, color: "#4a5568", lineHeight: 1.6 },
    imgLink: { display: "flex", alignItems: "center", gap: 8, padding: isMobile ? "10px 14px" : "12px 18px", margin: "6px 0", background: "#fffaf0", borderRadius: 10, border: "1px solid #fbd38d", textDecoration: "none", color: "#c05621", fontSize: isMobile ? 13 : 14, fontWeight: 600, transition: "background 0.2s" },
    nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: isMobile ? "12px 20px" : "16px 32px", borderTop: "1px solid #e2e8f0", background: "white", maxWidth: contentMax, margin: "0 auto" },
    navBtn: (disabled) => ({ display: "flex", alignItems: "center", gap: 4, padding: isMobile ? "8px 14px" : "10px 20px", borderRadius: 8, border: "1px solid #e2e8f0", background: disabled ? "#f7fafc" : "white", color: disabled ? "#cbd5e0" : "#2b6cb0", cursor: disabled ? "default" : "pointer", fontSize: isMobile ? 12 : 14, fontWeight: 700, transition: "background 0.2s" }),
    homeBtn: { position: "fixed", bottom: 24, right: isMobile ? 20 : 32, background: "linear-gradient(135deg, #2b6cb0, #3182ce)", color: "white", border: "none", borderRadius: 50, width: isMobile ? 50 : 56, height: isMobile ? 50 : 56, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 16px rgba(43,108,176,0.4)", zIndex: 20, transition: "transform 0.2s" },
    footer: { textAlign: "center", padding: isMobile ? "24px 20px 32px" : "32px 32px 40px", fontSize: isMobile ? 11 : 13, color: "#a0aec0", lineHeight: 1.8 },
    resourceBox: { background: "#f7fafc", borderRadius: 12, padding: isMobile ? "14px 16px" : "20px 24px", margin: isMobile ? "12px 16px" : "20px auto", border: "1px solid #e2e8f0", maxWidth: 1400 },
    resourceTitle: { fontSize: isMobile ? 12 : 14, fontWeight: 800, color: "#2b6cb0", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 },
    resourceItem: { fontSize: isMobile ? 12 : 14, color: "#4a5568", lineHeight: 1.7, marginBottom: 4 },
  };

  // ============================================================
  // HOME VIEW
  // ============================================================
  const renderStoryCard = (st) => (
    <div key={st.week} className="story-card-wrap" style={css.storyCard} onClick={() => openStory(st.week)}>
      <div style={css.cardEmoji}>{storyEmojis[st.week-1]}</div>
      <div style={{flex:1, minWidth:0}}>
        <div style={css.cardWeek}>{isEN ? `Week ${st.week}` : `Minggu ${st.week}`} · {isEN ? st.dates : st.datesID}</div>
        <div style={css.cardTitle}>{isEN ? st.title : st.titleID}</div>
        <div style={css.cardRef}>{st.ref}</div>
      </div>
      <ChevronIcon dir="right"/>
    </div>
  );

  if (view === "home") {
    return (
      <div style={css.app}>
        <InjectStyles/>
        <div style={css.header}>
          <BookIcon size={isMobile ? 20 : 24} />
          <div>
            <div style={css.headerTitle}>Morning Devotion</div>
            <div style={css.headerSub}>Sekolah Erenos KB-TK</div>
          </div>
          <button style={css.langToggle} onClick={() => setLang(l => l==="en"?"id":"en")}>
            {isEN ? "🇮🇩 ID" : "🇬🇧 EN"}
          </button>
        </div>

        <div style={css.hero}>
          <div style={css.heroEmoji}>✝️📖</div>
          <div style={css.heroTitle}>{isEN ? "Morning Devotion" : "Devosi Pagi"}</div>
          <div style={css.heroSub}>{isEN ? "44 Bible Stories • Academic Year 2025–2026" : "44 Kisah Alkitab • Tahun Ajaran 2025–2026"}</div>
          <div style={{...css.heroSub, marginTop: 8, fontSize: isMobile ? 11 : 14, opacity: 0.7}}>
            {isEN ? "From Genesis to Revelation" : "Dari Kejadian sampai Wahyu"}
          </div>
        </div>

        <div style={css.body} ref={scrollRef}>
          {/* Semester 1 */}
          <div style={css.semHeader}>
            <span>{isEN ? "Semester 1" : "Semester 1"}</span>
            <span style={{fontSize: isMobile ? 10 : 12, fontWeight: 500, color: "#a0aec0"}}>
              {isEN ? "Jul–Dec 2025 • Weeks 1–19" : "Jul–Des 2025 • Minggu 1–19"}
            </span>
            <div style={css.semLine}/>
          </div>
          <div className="story-grid" style={{maxWidth: 1400, margin: "0 auto"}}>
            {sem1.map(renderStoryCard)}
          </div>

          {/* Semester 2 */}
          <div style={{...css.semHeader, marginTop: isMobile ? 16 : 28}}>
            <span>{isEN ? "Semester 2" : "Semester 2"}</span>
            <span style={{fontSize: isMobile ? 10 : 12, fontWeight: 500, color: "#a0aec0"}}>
              {isEN ? "Jan–Jul 2026 • Weeks 20–44" : "Jan–Jul 2026 • Minggu 20–44"}
            </span>
            <div style={css.semLine}/>
          </div>
          <div className="story-grid" style={{maxWidth: 1400, margin: "0 auto"}}>
            {sem2.map(renderStoryCard)}
          </div>

          {/* Resources */}
          <div style={{...css.resourceBox, maxWidth: isDesktop ? 1400 : undefined, marginLeft: isMobile ? 16 : "auto", marginRight: isMobile ? 16 : "auto", marginTop: isMobile ? 12 : 28}}>
            <div style={css.resourceTitle}>{isEN ? "Resources & References" : "Sumber & Referensi"}</div>
            <div style={css.resourceItem}>📖 <strong>{isEN ? "Primary Source" : "Sumber Utama"}:</strong> {isEN ? "The Holy Bible (NIV & TB)" : "Alkitab (NIV & TB)"}</div>
            <div style={css.resourceItem}>📚 <strong>{isEN ? "Story Framework" : "Kerangka Cerita"}:</strong> The Jesus Storybook Bible — Sally Lloyd-Jones (Zondervan, 2007)</div>
            <div style={css.resourceItem}>🎨 <strong>{isEN ? "Illustrations" : "Ilustrasi"}:</strong> <a href="https://www.freebibleimages.org" target="_blank" rel="noopener" style={{color:"#2b6cb0"}}>FreeBibleImages.org</a></div>
          </div>

          <div style={css.footer}>
            <div style={{fontSize: isMobile ? 13 : 15, fontWeight: 700, color: "#2b6cb0", marginBottom: 4}}>
              KB-TK Erenos
            </div>
            <div>{isEN ? "Academic Year 2025–2026" : "Tahun Ajaran 2025–2026"}</div>
            <div style={{marginTop: 8, fontSize: isMobile ? 10 : 12, color: "#cbd5e0"}}>
              {isEN
                ? "All story content is original, written based on Bible passages."
                : "Semua konten cerita adalah asli, ditulis berdasarkan perikop Alkitab."}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // DETAIL VIEW
  // ============================================================
  if (view === "detail" && s) {
    const days = [
      { en: "Monday", id: "Senin", actEN: s.actMon_EN, actID: s.actMon_ID },
      { en: "Tuesday", id: "Selasa", actEN: s.actTue_EN, actID: s.actTue_ID },
      { en: "Wednesday", id: "Rabu", actEN: s.actWed_EN, actID: s.actWed_ID },
      { en: "Thursday", id: "Kamis", actEN: s.actThu_EN, actID: s.actThu_ID },
    ];
    return (
      <div style={css.app}>
        <InjectStyles/>
        <div style={css.header}>
          <div style={{cursor:"pointer",display:"flex"}} onClick={goHome}><HomeIcon size={isMobile ? 20 : 24}/></div>
          <div>
            <div style={css.headerTitle}>{isEN ? `Week ${s.week}` : `Minggu ${s.week}`}</div>
            <div style={css.headerSub}>{isEN ? s.title : s.titleID}</div>
          </div>
          <button style={css.langToggle} onClick={() => setLang(l => l==="en"?"id":"en")}>
            {isEN ? "🇮🇩 ID" : "🇬🇧 EN"}
          </button>
        </div>

        <div style={css.detailHero}>
          <div style={css.detailEmoji}>{storyEmojis[s.week-1]}</div>
          <div style={css.detailWeek}>{isEN ? `Week ${s.week}` : `Minggu ${s.week}`} · {isEN ? s.dates : s.datesID}</div>
          <div style={css.detailTitle}>{isEN ? s.title : s.titleID}</div>
          <div style={css.detailRef}>{s.ref}</div>
        </div>

        <div style={css.tabs}>
          {[
            {key:"story", en:"Story", id:"Cerita"},
            {key:"plan", en:"Daily Plan", id:"Rencana"},
            {key:"images", en:"Images", id:"Gambar"},
          ].map(t => (
            <div key={t.key} style={css.tab(tab===t.key)} onClick={() => setTab(t.key)}>
              {isEN ? t.en : t.id}
            </div>
          ))}
        </div>

        <div style={css.body} ref={scrollRef}>
          {tab === "story" && (
            <div style={css.section}>
              <div style={css.verseBox}>{isEN ? s.verseEN : s.verseID}</div>
              <div style={css.storyText}>{isEN ? s.storyEN : s.storyID}</div>
              <div style={{marginTop: isMobile ? 20 : 28}}>
                <div style={css.infoRow}>
                  <div style={css.infoIcon}><MusicIcon size={isMobile ? 16 : 20}/></div>
                  <div><div style={css.infoLabel}>{isEN ? "Suggested Song" : "Lagu"}</div><div style={css.infoValue}>{isEN ? s.songEN : s.songID}</div></div>
                </div>
                <div style={css.infoRow}>
                  <div style={css.infoIcon}><HeartIcon size={isMobile ? 16 : 20}/></div>
                  <div><div style={css.infoLabel}>{isEN ? "Prayer" : "Doa"}</div><div style={css.infoValue}>{isEN ? s.prayerEN : s.prayerID}</div></div>
                </div>
              </div>
            </div>
          )}

          {tab === "plan" && (
            <div style={css.section}>
              <div className="day-grid">
                {days.map((d, i) => (
                  <div key={i} style={css.dayCard}>
                    <div style={css.dayLabel}>{isEN ? d.en : d.id}</div>
                    <div style={css.dayText}>{isEN ? d.actEN : d.actID}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "images" && (
            <div style={css.section}>
              <div style={{fontSize: isMobile ? 13 : 15, color: "#718096", marginBottom: 12, lineHeight: 1.6}}>
                {isEN
                  ? "Free illustrations from FreeBibleImages.org. Click to download for classroom use."
                  : "Ilustrasi gratis dari FreeBibleImages.org. Klik untuk unduh untuk kelas."}
              </div>
              {s.imgLinks && s.imgLinks.map((link, i) => (
                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" style={css.imgLink}>
                  <ImageIcon size={isMobile ? 16 : 18}/> {link.label}
                </a>
              ))}
              <a href="https://www.freebibleimages.org/explore/" target="_blank" rel="noopener noreferrer"
                style={{...css.imgLink, background: "#f0f4ff", borderColor: "#bee3f8", color: "#2b6cb0", fontSize: isMobile ? 12 : 14, marginTop: 12}}>
                🔍 {isEN ? "Browse more at FreeBibleImages.org" : "Jelajahi lebih banyak di FreeBibleImages.org"}
              </a>
            </div>
          )}

          {/* Navigation */}
          <div style={css.nav}>
            <div style={css.navBtn(!prevWeek)} onClick={() => prevWeek && openStory(prevWeek)}>
              <ChevronIcon dir="left"/> {isEN ? "Previous" : "Sebelumnya"}
            </div>
            <div style={{fontSize: isMobile ? 12 : 14, color: "#a0aec0", fontWeight: 700}}>{s.week} / 44</div>
            <div style={css.navBtn(!nextWeek)} onClick={() => nextWeek && openStory(nextWeek)}>
              {isEN ? "Next" : "Berikutnya"} <ChevronIcon dir="right"/>
            </div>
          </div>
        </div>

        <button style={css.homeBtn} onClick={goHome}><HomeIcon size={isMobile ? 20 : 24}/></button>
      </div>
    );
  }

  return null;
}
