import type { HeritageEntry, NewsFeedSpec } from "../../schema";

export const TA_NEWS_FEEDS: NewsFeedSpec[] = [
  {
    id: "bbc-tamil",
    name: "BBC News தமிழ்",
    url: "https://feeds.bbci.co.uk/tamil/rss.xml",
    tagline: "World & Tamil Nadu headlines in clear modern Tamil",
  },
  {
    id: "oneindia-tamil",
    name: "Oneindia தமிழ்",
    url: "https://tamil.oneindia.com/rss/feeds/tamil-news-fb.xml",
    tagline: "Daily Chennai & Tamil Nadu news updates",
  },
];

export const TA_HERITAGE: HeritageEntry[] = [
  // Stories
  {
    id: "ta.h.avvaiyar",
    category: "stories",
    region: "Tamil Nadu",
    title: "Avvaiyar & the Jamun Tree",
    titleScript: "ஔவையாரும் நாவல் பழமும்",
    titleRoman: "owaiyārum nāval paṛamum",
    summary: "How a young shepherd boy humbled Tamil's most celebrated poetess with a clever pun.",
    story: "Featured as the final story in Adi's Spoken Tamil book, this beloved tale celebrates wit, humility, and the playful double meanings of Tamil.",
    keyTerm: { script: "நாவல் பழம்", roman: "nāval paṛam", meaning: "jamun plum" },
    paragraphs: [
      {
        script: "பல வருஷங்களுக்கு முன்னாலே தமிழ்நாட்டில் ஔவையார் என்ற பெரிய பெண் புலவர் இருந்தார். அரசரும் மக்களும் அவரை ரொம்ப மரியாதையோடு நடத்தினாங்க.",
        roman: "pala varushangaḷukku munnāle thamiṛnāttle owaiyār endra periya peṇ pulavar irundhār. arasarum makkaḷum avare romba mariyādheyōdu nadaththinānga.",
        meaning: "Many years ago, a great poetess named Avvaiyar lived in Tamil Nadu. Kings and common people alike treated her with deep respect.",
      },
      {
        script: "ஒரு நாள் வெயிலில் நடந்து களைப்பாக இருந்தபோது, வழியிலிருந்த நாவல் மரத்தின் கீழே நின்றார். மரத்திலிருந்த பையனிடம் சில பழம் போடச் சொன்னார்.",
        roman: "oru nāḷ veyyilil nadandhu kaḷeppā irundhapōdhu, vaṛiyilirundha nāval maraththin kīṛe nindrār. maraththilirundha paiyanidam sila paṛam pōda sonnār.",
        meaning: "One day, walking tired in the hot sun, she paused under a jamun tree and asked a boy sitting in the branches to drop a few plums.",
      },
      {
        script: "பையன் சிரித்துக்கொண்டு, 'பாட்டி, உங்களுக்கு சுட்ட பழம் வேணுமா, சுடாத பழம் வேணுமா?' என்று கேட்டான். கிளையை ஆட்ட, பழங்கள் மணலில் விழுந்தன.",
        roman: "paiyan siriththukondu, 'pātti, ungaḷukku sutta paṛam vēṇumā, sudādha paṛam vēṇumā?' innu kēttān. kiḷeye ātta, paṛangaḷ maṇalil viṛundhana.",
        meaning: "Smiling, the boy asked, 'Grandmother, do you want hot fruit or cool fruit?' He shook the branch and the plums fell into the sand.",
      },
      {
        script: "ஔவையார் மணலை 'பூ-பூ' என்று ஊதியதும், பையன் 'பழம் சூடா இருக்குதா பாட்டி?' என்றான். அன்றுதான் ஔவையாருக்கு கற்றுக்கொள்ள இன்னும் நிறைய இருக்குது என்று புரிந்தது.",
        roman: "owaiyār maṇale 'phū-phū' innu ūdhiyadhum, paiyan 'paṛam sūdā irukkudhā pātti?' indrān. andrudhān owaiyārukku kaththukoḷḷa innum niraya irukkudhu innu purindhadhu.",
        meaning: "When Avvaiyar blew 'phū-phū' to clear the sand, the boy teased, 'Is the fruit too hot, grandma?' That day she realized there is always more to learn.",
      },
    ],
    glossary: [
      { script: "புலவர்", roman: "pulavar", meaning: "poet / scholar" },
      { script: "மரியாதை", roman: "mariyādhe", meaning: "respect" },
      { script: "மணல்", roman: "maṇal", meaning: "sand" },
      { script: "பாட்டி", roman: "pātti", meaning: "grandmother" },
    ],
    references: ["T. V. Adikesavalu, Common Spoken Tamil Made Easy, Story 6 (pp. 223–224)"],
  },
  {
    id: "ta.h.thirukkural",
    category: "stories",
    region: "Kanyakumari & Mylapore",
    title: "Thirukkural — 1,330 Couplets",
    titleScript: "திருக்குறள்",
    titleRoman: "thirukkuṛaḷ",
    summary: "Thiruvalluvar's timeless two-line verses on virtue, wealth, and love — quoted in daily Tamil speech.",
    story: "Composed over two millennia ago, the Thirukkural distills universal ethics into crisp seven-word couplets read across every school and home in Tamil Nadu.",
    keyTerm: { script: "அன்பு", roman: "anbu", meaning: "love / compassion" },
    paragraphs: [
      {
        script: "திருக்குறள் தமிழ் இலக்கியத்தின் மிகப் பெரிய பொக்கிஷம். இதை திருவள்ளுவர் எழுதினார்.",
        roman: "thirukkuṛaḷ thamiṛ ilakkiyaththin miha periya pokkisham. idhe thiruvaḷḷuvar eṛudhinār.",
        meaning: "The Thirukkural is the greatest treasure of Tamil literature, written by the sage-poet Thiruvalluvar.",
      },
      {
        script: "இதில் அறம், பொருள், இன்பம் என்ற மூன்று பிரிவுகளில் 1,330 குறள்கள் உள்ளன. ஒவ்வொரு குறளும் இரண்டு வரிகள்தான்.",
        roman: "idhil aram, poruḷ, inbam endra mūndru pirivugaḷil 1,330 kuṛaḷgaḷ uḷḷana. ovvoru kuṛaḷum iraṇdu varigaḷdhān.",
        meaning: "It contains 1,330 couplets across three books — virtue, wealth, and love — each just two concise lines.",
      },
      {
        script: "'அன்பிற்கும் உண்டோ அடைக்குந்தாழ்' என்று அன்பின் பெருமையையும், 'கற்க கசடற' என்று கல்வியின் முக்கியத்துவத்தையும் இது சொல்கிறது.",
        roman: "'anbirkum uṇdō adaikkundhāṛ' endru anbin perumeyeyum, 'karka kasadara' endru kalviyin mukkiyaththuvaththeyum idhu solgiradhu.",
        meaning: "It celebrates the boundless power of love and urges lifelong, thorough learning.",
      },
    ],
    glossary: [
      { script: "அறம்", roman: "aram", meaning: "virtue / ethics" },
      { script: "கல்வி", roman: "kalvi", meaning: "education / learning" },
      { script: "வரி", roman: "vari", meaning: "line of verse" },
    ],
    references: ["Thirukkural, Classical Tamil Sangam Tradition"],
  },

  // Folk Tales
  {
    id: "ta.h.unity",
    category: "folk_tales",
    region: "Northern Tamil Nadu",
    title: "Unity is Strength",
    titleScript: "ஒற்றுமைதான் பலம்",
    titleRoman: "oththumedhān balam",
    summary: "Four oxen stand together against a forest lion — Adi's classic fable on friendship and unity.",
    story: "A beloved Tamil fable taught to learners of all ages: as long as the four oxen stay together, even a lion cannot touch them.",
    keyTerm: { script: "ஒற்றுமை", roman: "oththume", meaning: "unity" },
    paragraphs: [
      {
        script: "ஒரு காட்டுக்குக் கிட்ட இருந்த ஊரில் நாலு மாடுகள் ரொம்ப சிநேகமா இருந்தன. அவை எப்பவும் ஒண்ணா புல் மேயும்.",
        roman: "oru kāttukku kitta irundha ūril nālu mādugaḷ romba snēhamā irundhana. avai eppovum oṇṇā pul mēyum.",
        meaning: "In a village near a forest lived four oxen who were close friends and always grazed together.",
      },
      {
        script: "அதே காட்டில் இருந்த ஒரு சிங்கம் அந்த மாடுகளை அடிக்கப் பார்த்தது. ஆனால் நாலு மாடுகளும் சேர்ந்து சிங்கத்தை நோக்கிப் பாய்ந்தன.",
        roman: "adhē kāttil irundha oru singam andha mādugaḷe adikka pārththadhu. ānā nālu mādugaḷum sērndhu singaththe nōkki pāindhana.",
        meaning: "A lion in the same forest tried to attack them, but all four oxen charged at the lion together.",
      },
      {
        script: "பிற்பாடு ஒரு காரணத்தாலே அவற்றுக்குள் விரோதம் ஏற்பட்டு, தனித்தனியாகப் போனபோது சிங்கம் அவற்றை வென்றது. ஒற்றுமைதான் பலம்!",
        roman: "pirpādu oru kāraṇaththāle avatrukkuḷ virōdham ērpattu, thanithaniyā pōnapōdhu singam avatre vendradhu. oththumedhān balam!",
        meaning: "Later, after a quarrel split them apart, the lion defeated them one by one. Truly, unity is strength!",
      },
    ],
    glossary: [
      { script: "பலம்", roman: "balam", meaning: "strength" },
      { script: "சிங்கம்", roman: "singam", meaning: "lion" },
      { script: "ஒண்ணா", roman: "oṇṇā", meaning: "together" },
    ],
    references: ["T. V. Adikesavalu, Common Spoken Tamil Made Easy, Story 4 (p. 221)"],
  },
  {
    id: "ta.h.caps",
    category: "folk_tales",
    region: "Tamil Nadu",
    title: "The Cap Merchant & the Monkeys",
    titleScript: "தொப்பி வியாபாரியும் குரங்குகளும்",
    titleRoman: "thoppi vyābāriyum kurangalum",
    summary: "Quick thinking outwits a troop of playful monkeys under a roadside shade tree.",
    story: "Retold in spoken Tamil in Adi's book, this lively story practices past-tense verbs and everyday travel vocabulary.",
    keyTerm: { script: "தொப்பி", roman: "thoppi", meaning: "cap / hat" },
    paragraphs: [
      {
        script: "ஒரு தொப்பி வியாபாரி ஊர் ஊராகப் போய் தொப்பி விற்பார். ஒரு நாள் வெயில் ஜாஸ்தியா இருந்ததாலே மர நிழலில் தூங்கிவிட்டார்.",
        roman: "oru thoppi vyābāri ūr ūrā pōi thoppi virpār. oru nāḷ veyyil jāsthiyā irundhadhāle mara niṛalil thūngivittār.",
        meaning: "A cap merchant travelled from town to town selling caps. One hot day he fell asleep under a tree's shade.",
      },
      {
        script: "மரத்திலிருந்த குரங்குகள் கீழே இறங்கி, மூட்டையிலிருந்த எல்லாத் தொப்பிகளையும் எடுத்துத் தலையில் போட்டுக்கொண்டன.",
        roman: "maraththilirundha kurangugaḷ kīṛe irangi, mūtteyilirundha ellā thoppigaḷeyum eduththu thaleyil pōttukoṇdana.",
        meaning: "Monkeys climbed down from the tree, opened his bundle, and put every cap on their own heads.",
      },
      {
        script: "வியாபாரி தன் தலையிலிருந்த தொப்பியைக் கீழே போட்டதும், குரங்குகளும் அப்படியே செய்தன. அவர் எல்லாத் தொப்பிகளையும் சேர்த்துக்கொண்டு கிளம்பினார்.",
        roman: "vyābāri than thaleyilirundha thoppiye kīṛe pōttadhum, kurangugaḷum apdiyē seidhana. avar ellā thoppigaḷeyum sērththukoṇdu kiḷambinār.",
        meaning: "As soon as the merchant threw his own cap down, the monkeys copied him — and he quickly gathered them all and left.",
      },
    ],
    glossary: [
      { script: "வியாபாரி", roman: "vyābāri", meaning: "merchant" },
      { script: "நிழல்", roman: "niṛal", meaning: "shade" },
      { script: "குரங்கு", roman: "kurangu", meaning: "monkey" },
    ],
    references: ["T. V. Adikesavalu, Common Spoken Tamil Made Easy, Story 3 (p. 220)"],
  },

  // Traditions
  {
    id: "ta.h.pongal",
    category: "traditions",
    region: "Across Tamil Nadu",
    title: "Thai Pongal — Harvest Festival",
    titleScript: "தைப் பொங்கல்",
    titleRoman: "thai pongal",
    summary: "Four days of gratitude to the sun, rain, and cattle — celebrated with overflowing sweet rice and kolam.",
    story: "Observed in mid-January as the sun begins its northward journey, Pongal is Tamil Nadu's signature harvest festival.",
    keyTerm: { script: "பொங்கலோ பொங்கல்", roman: "pongalō pongal", meaning: "May it overflow with abundance!" },
    paragraphs: [
      {
        script: "தை மாசம் முதல் நாளில் தமிழ்நாடு முழுவதும் பொங்கல் பண்டிகை கொண்டாடுவாங்க. வீட்டு வாசலில் அழகான கோலம் போடுவாங்க.",
        roman: "thai māsam mudhal nāḷil thamiṛnādu muṛuvadhum pongal paṇdige koṇdāduvānga. vīttu vāsalil aṛahāna kōlam pōduvānga.",
        meaning: "On the first day of the Tamil month of Thai, Pongal is celebrated across Tamil Nadu with beautiful kolam patterns at every doorstep.",
      },
      {
        script: "புது அரிசி, பால், வெல்லம் போட்டு மண் பானையில் பொங்கல் சமைப்பாங்க. பால் பொங்கி வரும்போது எல்லாரும் 'பொங்கலோ பொங்கல்!' என்று சந்தோஷமா சொல்லுவாங்க.",
        roman: "pudhu arisi, pāl, vellam pōttu maṇ pāneyil pongal sameppānga. pāl pongi varumbōdhu ellārum 'pongalō pongal!' innu sandhōshamā solluvānga.",
        meaning: "Fresh rice, milk, and jaggery are cooked in a clay pot. As the milk boils over, everyone cheers 'Pongalo Pongal!'",
      },
    ],
    glossary: [
      { script: "கோலம்", roman: "kōlam", meaning: "rice-flour threshold art" },
      { script: "வெல்லம்", roman: "vellam", meaning: "jaggery" },
      { script: "பண்டிகை", roman: "paṇdige", meaning: "festival" },
    ],
    references: ["Tamil Nadu Harvest Traditions"],
  },
  {
    id: "ta.h.kaapi",
    category: "traditions",
    region: "Chennai & Kumbakonam",
    title: "Filter Kaapi & Morning Tiffin",
    titleScript: "பில்டர் காபியும் காலை டிபனும்",
    titleRoman: "piltar kāpiyum kāle tifanum",
    summary: "From frothy brass davara-tumbler coffee to crispy dosa, idli, and sambar.",
    story: "As Adi's Lesson 50 jokes: 'Whether there is something to eat or not, there must be coffee!'",
    keyTerm: { script: "காபி", roman: "kāpi", meaning: "filter coffee" },
    paragraphs: [
      {
        script: "தமிழ்நாட்டில் காலைல சாதாரணமா தோசை, இட்லி, உப்புமா சாப்பிடுவாங்க. கூடவே சூடான பில்டர் காபி கட்டாயம் இருக்கும்.",
        roman: "thamiṛnāttle kālaile sādhāraṇamā dhōsai, idli, uppumā sāppiduvānga. kūdavē sūdāna piltar kāpi kattāyam irukkum.",
        meaning: "In Tamil Nadu, breakfast is usually dosa, idli, or upma — always accompanied by piping hot filter coffee.",
      },
      {
        script: "டவரா டம்ளரில் ஆற்றி நுரையோடு தரும் காபி வாசனையே தனி அழகு.",
        roman: "davarā tamḷaril ātri nureyōdu tharum kāpi vāsaneyē thani aṛahu.",
        meaning: "Poured back and forth in a davara-tumbler until frothy, its aroma is unmistakable.",
      },
    ],
    glossary: [
      { script: "தோசை", roman: "dhōsai", meaning: "dosa" },
      { script: "சூடான", roman: "sūdāna", meaning: "hot" },
      { script: "வாசனை", roman: "vāsane", meaning: "aroma / fragrance" },
    ],
    references: ["T. V. Adikesavalu, Common Spoken Tamil Made Easy, Lesson 50 (p. 189)"],
  },

  // Music
  {
    id: "ta.h.carnatic",
    category: "music",
    region: "Chennai & Thanjavur",
    title: "Margazhi Music Season",
    titleScript: "மார்கழி இசை விழா",
    titleRoman: "mārgaṛi isai viṛā",
    summary: "Every December, Chennai's sabhas come alive with Carnatic ragas, veena, and mridangam.",
    story: "Rooted in the Thanjavur court and ancient Tamil pann music, Chennai's December season is one of the world's largest classical music festivals.",
    keyTerm: { script: "இசை", roman: "isai", meaning: "music" },
    paragraphs: [
      {
        script: "ஒவ்வொரு வருஷமும் டிசம்பர் மாசத்தில் சென்னையில் மார்கழி இசை விழா நடக்கும். நூற்றுக்கணக்கான கச்சேரிகள் நடைபெறும்.",
        roman: "ovvoru varushamum disambar māsaththil chennaiyil mārgaṛi isai viṛā nadakkum. nūtrukkaṇakkāna kachērigal nadaiberum.",
        meaning: "Every December, Chennai hosts the Margazhi Music Season with hundreds of concerts.",
      },
      {
        script: "பாட்டு, வீணை, வயலின், மிருதங்கம் எல்லாம் சேர்ந்து கேட்க ரொம்ப அருமையா இருக்கும்.",
        roman: "pāttu, vīṇe, vayalin, mirudhangam ellām sērndhu kēkka romba arumeyā irukkum.",
        meaning: "Vocals, veena, violin, and mridangam together make for an unforgettable concert.",
      },
    ],
    glossary: [
      { script: "கச்சேரி", roman: "kachēri", meaning: "music concert / performance" },
      { script: "பாட்டு", roman: "pāttu", meaning: "song" },
      { script: "அருமை", roman: "arume", meaning: "excellence" },
    ],
    references: ["Chennai Margazhi Music Season & Tamil Pann Heritage"],
  },
  {
    id: "ta.h.nadaswaram",
    category: "music",
    region: "Thanjavur & Kumbakonam",
    title: "Nadaswaram & Thavil",
    titleScript: "நாதஸ்வரமும் தவிலும்",
    titleRoman: "nādhaswaramum thavilum",
    summary: "The auspicious double-reed horn and barrel drum that announce Tamil temple festivals and weddings.",
    story: "Crafted from aged aacha wood, the nadaswaram's resonant tone carries across temple courtyards at dawn.",
    keyTerm: { script: "விழா", roman: "viṛā", meaning: "celebration / festival" },
    paragraphs: [
      {
        script: "தமிழ்நாட்டில் கோவில் திருவிழாவிலும் கல்யாணத்திலும் நாதஸ்வரமும் தவிலும் கட்டாயம் வாசிப்பாங்க.",
        roman: "thamiṛnāttle kōvil thiruviṛāvilum kalyāṇaththilum nādhaswaramum thavilum kattāyam vāsippānga.",
        meaning: "At temple festivals and weddings across Tamil Nadu, the nadaswaram and thavil are always played.",
      },
      {
        script: "காலை நேரத்தில் இதன் மங்கள இசை கேட்கும்போது மனசுக்கு ரொம்ப சந்தோஷமா இருக்கும்.",
        roman: "kāle nēraththil idhan mangaḷa isai kēkkumbōdhu manasukku romba sandhōshamā irukkum.",
        meaning: "Hearing its auspicious melody in the morning fills the heart with joy.",
      },
    ],
    glossary: [
      { script: "கோவில்", roman: "kōvil", meaning: "temple" },
      { script: "கல்யாணம்", roman: "kalyāṇam", meaning: "wedding" },
    ],
    references: ["Thanjavur Temple Music Traditions"],
  },

  // Art
  {
    id: "ta.h.kanchipuram",
    category: "art",
    region: "Kanchipuram & Arni",
    title: "Kanchipuram & Arni Silk",
    titleScript: "காஞ்சிபுரம் பட்டு",
    titleRoman: "kānjipuram pattu",
    summary: "Handwoven mulberry silk and zari borders — celebrated right in Adi's Cloth Shop dialogue.",
    story: "Weavers in Kanchipuram and Arni interlock three separate shuttles by hand to create luminous borders that last generations.",
    keyTerm: { script: "பட்டுப் புடவை", roman: "pattu pudave", meaning: "silk saree" },
    paragraphs: [
      {
        script: "காஞ்சிபுரமும் ஆரணியும் பட்டுப் புடவைக்கு ரொம்ப பேர் போன ஊர்கள். அங்கே நெசவாளிகள் கையாலே அழகான பட்டு சேலை நெய்வாங்க.",
        roman: "kānjipuramum āraṇiyum pattu pudavekku romba pēr pōna ūrgaḷ. ange nesavāḷigaḷ kaiyāle aṛahāna pattu sēle neivānga.",
        meaning: "Kanchipuram and Arni are famous for silk sarees, where weavers hand-loom luminous silk garments.",
      },
      {
        script: "இந்தப் பட்டு சேலைகளின் நிறமும் ஜரிகையும் ரொம்ப காலத்துக்குப் புதுசா இருக்கும்.",
        roman: "indha pattu sēlegaḷin niramum jarigeyum romba kālaththukku pudhusā irukkum.",
        meaning: "The colors and gold zari of these silk sarees stay bright and fresh for decades.",
      },
    ],
    glossary: [
      { script: "நெசவாளி", roman: "nesavāḷi", meaning: "weaver" },
      { script: "நெய்", roman: "nei", meaning: "to weave" },
      { script: "பேர் போனது", roman: "pēr pōnadhu", meaning: "famous" },
    ],
    references: ["T. V. Adikesavalu, Common Spoken Tamil Made Easy, Lessons 32 & 57"],
  },
  {
    id: "ta.h.bharatanatyam",
    category: "art",
    region: "Thanjavur & Chennai",
    title: "Bharatanatyam",
    titleScript: "பரதநாட்டியம்",
    titleRoman: "bharadhanāttiyam",
    summary: "Tamil Nadu's classical dance of rhythm, expressive storytelling (abhinaya), and sculpted posture.",
    story: "Codified in Thanjavur and rooted in ancient Tamil temple arts, Bharatanatyam brings poetry to life through hand mudras and footwork.",
    keyTerm: { script: "நடனம்", roman: "nadanam", meaning: "dance" },
    paragraphs: [
      {
        script: "பரதநாட்டியம் தமிழ்நாட்டின் பழமையான செவ்வியல் நடனம். கை முத்திரைகளும் முக பாவனைகளும் கதை சொல்லும்.",
        roman: "bharadhanāttiyam thamiṛnāttin paṛameyāna sevviyal nadanam. kai muththiregaḷum muha bāvanegaḷum kadhe sollum.",
        meaning: "Bharatanatyam is Tamil Nadu's ancient classical dance, where hand gestures and facial expressions tell stories.",
      },
      {
        script: "காலில் சலங்கை கட்டி, தாளத்துக்கு ஏற்றபடி ஆடுவது பார்க்க ரொம்ப அழகா இருக்கும்.",
        roman: "kālil salange katti, thāḷaththukku ētrapadi āduvadhu pārkka romba aṛahā irukkum.",
        meaning: "With ankle bells tied and dancing in crisp rhythm, it is breathtaking to watch.",
      },
    ],
    glossary: [
      { script: "கதை", roman: "kadhe", meaning: "story" },
      { script: "தாளம்", roman: "thāḷam", meaning: "rhythm / beat" },
    ],
    references: ["Tamil Classical Performing Arts"],
  },

  // Enriched entries from Jeyapandian Kottalam's "Learning Tamil by Yourself" (Ch. 6–10)
  {
    id: "ta.h.bharathiyar",
    category: "music",
    region: "Ettayapuram & Puducherry",
    title: "Bharathiyar — Chinnanchiru Kiliye",
    titleScript: "பாரதியார் — சின்னஞ்சிறு கிளியே",
    titleRoman: "bhāradhiyār — chinnanjiru kiḷiyē",
    summary: "Subramania Bharathi's modern Tamil poetry blends freedom, tenderness, and effortless musical rhythm.",
    story: "Featured in Kottalam Chapter 8, Bharathiyar's beloved lullaby 'Chinnanchiru Kiliye' bridges classical elegance and everyday spoken warmth.",
    keyTerm: { script: "கிளி", roman: "kiḷi", meaning: "parrot / beloved little one" },
    paragraphs: [
      {
        script: "மகாகவி சுப்பிரமணிய பாரதியார் நவீன தமிழ் கவிதையின் முன்னோடி. எளிய தமிழ் வார்த்தைகளில் ஆழமான உணர்வுகளைப் பாடினார்.",
        roman: "mahākavi subramaṇiya bhāradhiyār navīna thamiṛ kavidhaiyin munnōdi. eḷiya thamiṛ vārththaigaḷil āṛamāna uṇarvugaḷe pādinār.",
        meaning: "Mahakavi Subramania Bharathiyar pioneered modern Tamil poetry, expressing deep emotion in simple, musical words.",
      },
      {
        script: "'சின்னஞ்சிறு கிளியே கண்ணம்மா, செல்வக் களஞ்சியமே' என்ற பாடல் குழந்தை மீதான பாசத்தையும் இசையின் இனிமையையும் அழகாகச் சொல்கிறது.",
        roman: "'chinnanjiru kiḷiyē kaṇṇammā, selva kaḷanjiyamē' endra pādal kuṛandhai mīdhāna pāsaththeyum isaiyin inimeyeyum aṛahāha solgiradhu.",
        meaning: "His poem 'Chinnanchiru Kiliye Kannamma' captures tender affection for a child in lilting, singable Tamil.",
      },
    ],
    glossary: [
      { script: "கவிதை", roman: "kavidhai", meaning: "poem" },
      { script: "கண்ணம்மா", roman: "kaṇṇammā", meaning: "darling / apple of my eye" },
      { script: "பாசம்", roman: "pāsam", meaning: "affection" },
    ],
    references: ["Jeyapandian Kottalam, Learning Tamil by Yourself, Ch. 8.4 (Subramania Bharathiyar)"],
  },
  {
    id: "ta.h.kambar",
    category: "stories",
    region: "Therazhundur & Thanjavur",
    title: "Kambaramayanam — Poet of Rhythm",
    titleScript: "கம்பராமாயணம்",
    titleRoman: "kambarāmāyaṇam",
    summary: "Twelfth-century epic poetry celebrated for vivid nature imagery and intricate sound patterns.",
    story: "Kottalam Chapter 8 introduces learners to Kambar's spring verses, where even the buzzing of bees and swaying of lotus blooms mirror human emotion.",
    keyTerm: { script: "இலக்கியம்", roman: "ilakkiyam", meaning: "literature" },
    paragraphs: [
      {
        script: "கம்பர் எழுதிய கம்பராமாயணம் தமிழ் காப்பியங்களில் மிகச் சிறந்தது. இதில் பத்தாயிரத்துக்கும் மேற்பட்ட பாடல்கள் உள்ளன.",
        roman: "kambar eṛudhiya kambarāmāyaṇam thamiṛ kāppiyangaḷil miha sirandhadhu. idhil paththāyiraththukkum mērpatta pādalgaḷ uḷḷana.",
        meaning: "Written by Kambar, the Kambaramayanam is one of Tamil's greatest epics, comprising over ten thousand verses.",
      },
      {
        script: "இயற்கை அழகு, நீரோடைகள், தாமரை மலர்கள், வண்டுகளின் ரீங்காரம் ஆகியவற்றை கம்பர் இசையோடு வர்ணிப்பார்.",
        roman: "iyarkai aṛahu, nīrōdaigaḷ, thāmarai malargaḷ, vaṇdugaḷin rīngāram āgiyavatre kambar isaiyōdu varṇippār.",
        meaning: "Kambar paints nature — streams, lotus blossoms, and humming bees — with unforgettable musical cadence.",
      },
    ],
    glossary: [
      { script: "தாமரை", roman: "thāmarai", meaning: "lotus" },
      { script: "வண்டு", roman: "vaṇdu", meaning: "bee / beetle" },
      { script: "இயற்கை", roman: "iyarkai", meaning: "nature" },
    ],
    references: ["Jeyapandian Kottalam, Learning Tamil by Yourself, Ch. 8.1 (Kambaramayanam)"],
  },
  {
    id: "ta.h.thiruppugazh",
    category: "music",
    region: "Tiruvannamalai & Palani",
    title: "Thiruppugazh — Sacred Rhythm",
    titleScript: "திருப்புகழ்",
    titleRoman: "thiruppugaṛ",
    summary: "Arunagirinathar's 15th-century devotional hymns famous for dazzling percussive meter (chhandam).",
    story: "Studied in Kottalam Chapter 8.3, Thiruppugazh poems are built around repeating rhythmic syllables that feel like a mridangam solo in words.",
    keyTerm: { script: "சந்தம்", roman: "sandham", meaning: "rhythmic meter" },
    paragraphs: [
      {
        script: "அருணகிரிநாதர் இயற்றிய திருப்புகழ் பாடல்கள் தாள அமைப்புக்கும் சந்தத்துக்கும் மிகவும் புகழ் பெற்றவை.",
        roman: "aruṇagirinādhar iyatriya thiruppugaṛ pādalgaḷ thāḷa amaippukkum sandhaththukkum mihavum pugaṛ petravai.",
        meaning: "Arunagirinathar's Thiruppugazh hymns are renowned for their intricate rhythm and melodic meter.",
      },
      {
        script: "இன்று கர்நாடக இசைக் கச்சேரிகளின் முடிவில் திருப்புகழ் பாடுவது அழகான மரபாக உள்ளது.",
        roman: "indru karnādaka isai kachērigaḷin mudivil thiruppugaṛ pāduvadhu aṛahāna marabāha uḷḷadhu.",
        meaning: "Even today, closing a Carnatic concert with a crisp Thiruppugazh hymn is a cherished tradition.",
      },
    ],
    glossary: [
      { script: "மரபு", roman: "marabu", meaning: "tradition" },
      { script: "புகழ்", roman: "pugaṛ", meaning: "fame / praise" },
    ],
    references: ["Jeyapandian Kottalam, Learning Tamil by Yourself, Ch. 8.3 (Thiruppugazh)"],
  },
  {
    id: "ta.h.cinema",
    category: "art",
    region: "Chennai (Kodambakkam)",
    title: "Literary vs Colloquial Tamil & Cinema",
    titleScript: "எழுத்துத் தமிழும் பேச்சுத் தமிழும்",
    titleRoman: "eṛuththu thamiṛum pēchchu thamiṛum",
    summary: "Why Tamil has two vibrant registers — crisp written prose and warm spoken dialogue heard in films.",
    story: "Kottalam Chapter 10 uses dialogues from 'Kannathil Muthamittal' to show how spoken Tamil glides smoothly from formal book endings.",
    keyTerm: { script: "திரைப்படம்", roman: "thiraippadam", meaning: "cinema / film" },
    paragraphs: [
      {
        script: "தமிழில் செய்தித்தாள், புத்தகங்களில் வரும் 'எழுத்துத் தமிழ்' கொஞ்சம் வேற மாதிரி இருக்கும்; வீட்டிலும் சினிமாவிலும் பேசும் 'பேச்சுத் தமிழ்' எளிமையாக இருக்கும்.",
        roman: "thamiṛil seidhithāḷ, puththagangaḷil varum 'eṛuththu thamiṛ' konjam vēra mādhiri irukkum; vīttilum sinimāvilum pēsum 'pēchchu thamiṛ' eḷimeyā irukkum.",
        meaning: "In Tamil, written language in newspapers and books differs gently from the lively colloquial Tamil spoken at home and in cinema.",
      },
      {
        script: "உதாரணமாக, 'வருகிறேன்' என்பது பேச்சில் 'வர்றேன்' என்றும், 'என்ன செய்கிறாய்?' என்பது 'என்ன பண்றே?' என்றும் மாறும்.",
        roman: "udhāraṇamāha, 'varuhirēn' enbadhu pēchchil 'varrēn' endrum, 'enna seihirāi?' enbadhu 'enna paṇrē?' endrum mārum.",
        meaning: "For instance, literary 'varugirēn' (I am coming) softens to 'varrēn', and 'enna seigirāi?' becomes 'enna paṇrē?' in daily speech.",
      },
    ],
    glossary: [
      { script: "எழுத்து", roman: "eṛuththu", meaning: "writing / script" },
      { script: "பேச்சு", roman: "pēchchu", meaning: "speech / spoken form" },
      { script: "உதாரணம்", roman: "udhāraṇam", meaning: "example" },
    ],
    references: ["Jeyapandian Kottalam, Learning Tamil by Yourself, Ch. 9–10 (Colloquial Tamil & Cinema)"],
  },

  // Enriched entries from R. E. Asher & E. Annamalai's "Colloquial Tamil"
  {
    id: "ta.h.calendar",
    category: "traditions",
    region: "Across Tamil Nadu",
    title: "Tamil Months & Wedding Invitations",
    titleScript: "தமிழ் மாதங்களும் திருமண அழைப்பும்",
    titleRoman: "thamiṛ mādhangaḷum thirumaṇa aṛaippum",
    summary: "Twelve solar months from Chithirai (mid-April) to Panguni (mid-March), and the warm tradition of in-person spoken wedding invitations.",
    story: "Featured in Colloquial Tamil Lesson 16, Tamil dates follow a solar calendar while personal hospitality shines in how families invite loved ones.",
    keyTerm: { script: "முகூர்த்தம்", roman: "mugūrththam", meaning: "auspicious wedding hour" },
    paragraphs: [
      {
        script: "தமிழ் நாட்காட்டியில் சித்திரை முதல் பங்குனி வரை பன்னிரண்டு மாதங்கள் உள்ளன. சித்திரை முதல் நாள் ஏப்ரல் பதினைந்தாம் தேதி வாக்கில் தொடங்கும்.",
        roman: "thamiṛ nātkāttiyil chiththirai mudhal panguni vare pannireṇdu mādhangaḷ uḷḷana. chiththirai mudhal nāḷ ēpral padhinaindhām thēdhi vākkil thodangum.",
        meaning: "The Tamil calendar has twelve solar months from Chithirai to Panguni, with Chithirai beginning around April 15.",
      },
      {
        script: "தமிழ்நாட்டில் திருமண அழைப்பிதழை உறவினர்களுக்கும் நண்பர்களுக்கும் நேரில் சென்று கொடுப்பது வழக்கம். 'நீங்க குடும்பத்தோட வரணும்' என்று வாயால் அன்பாக அழைப்பாங்க.",
        roman: "thamiṛnāttil thirumaṇa aṛaippidhaṛe uravinargaḷukkum naṇbargaḷukkum nēril sendru koduppadhu vaṛakkam. 'nīnga kudumbaththōda varaṇum' endru vāyāl anbāha aṛaippānga.",
        meaning: "In Tamil Nadu, wedding invitations are traditionally delivered in person, accompanied by a warm spoken invite: 'You must come with your family.'",
      },
    ],
    glossary: [
      { script: "மாதம்", roman: "mādham", meaning: "month" },
      { script: "திருமணம்", roman: "thirumaṇam", meaning: "wedding" },
      { script: "குடும்பம்", roman: "kudumbam", meaning: "family" },
    ],
    references: ["R. E. Asher & E. Annamalai, Colloquial Tamil, Lesson 16 (pp. 221–223)"],
  },
  {
    id: "ta.h.politeness",
    category: "traditions",
    region: "Tamil Nadu, Sri Lanka, Singapore & Malaysia",
    title: "Tamil Dialects & Everyday Politeness",
    titleScript: "பேச்சுத் தமிழும் பண்பாடும்",
    titleRoman: "pēchchu thamiṛum paṇpādum",
    summary: "How Tamil varies gracefully from Chennai to Jaffna, and why everyday Tamil conveys courtesy through verb endings (-ங்க, -ணும், வரட்டுமா?) rather than literal 'please' or 'thank you'.",
    story: "Asher & Annamalai show that Tamil's warmth lives in respectful suffixes and auspicious leave-taking rather than borrowed phrases.",
    keyTerm: { script: "வரட்டுமா", roman: "varattumā", meaning: "may I come back? (polite goodbye)" },
    paragraphs: [
      {
        script: "தமிழ்நாட்டில் பேசும் தமிழும் இலங்கையின் யாழ்ப்பாணத்தில் பேசும் தமிழும் எழுத்தில் ஒண்ணா இருந்தாலும் பேச்சில் கொஞ்சம் வித்தியாசமா இருக்கும். யாழ்ப்பாணத் தமிழ் எழுத்துத் தமிழுக்கு நெருக்கமா இருக்கும்.",
        roman: "thamiṛnāttil pēsum thamiṛum ilangeyin yāṛppāṇaththil pēsum thamiṛum eṛuththil oṇṇā irundhālum pēchchil konjam viththiyāsamā irukkum. yāṛppāṇa thamiṛ eṛuththu thamiṛukku nerukkamā irukkum.",
        meaning: "Though written Tamil is shared between Tamil Nadu and Jaffna in Sri Lanka, spoken dialects differ gently, with Jaffna Tamil staying closer to literary forms.",
      },
      {
        script: "ஆங்கிலத்தில் 'ப்ளீஸ்', 'தாங்க்ஸ்' என்று அடிக்கடி சொல்வது போல தமிழில் சொல்லாமல், 'வாங்க', 'கொடுங்க', 'வரட்டுமா?' போன்ற மரியாதைச் சொற்களாலும் குரல் தொனியாலும் அன்பையும் பண்பையும் காட்டுவாங்க.",
        roman: "āngilaththil 'plīs', 'thānks' endru adikkadi solvadhu pōla thamiṛil sollāmal, 'vānga', 'kodunga', 'varattumā?' pōndra mariyādhei sorkaḷālum kural thoniyālum anbeyum paṇbeyum kāttuvānga.",
        meaning: "Rather than repeating literal 'please' or 'thank you', everyday Tamil expresses warmth through respectful verb endings (-ங்க), tone of voice, and parting phrases like varattumā?.",
      },
    ],
    glossary: [
      { script: "பண்பாடு", roman: "paṇpādu", meaning: "culture / courtesy" },
      { script: "வித்தியாசம்", roman: "viththiyāsam", meaning: "difference" },
    ],
    references: ["R. E. Asher & E. Annamalai, Colloquial Tamil, Lessons 5 & 12"],
  },
];
