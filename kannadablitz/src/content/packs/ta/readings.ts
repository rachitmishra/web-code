import type { Reading } from "../../schema";

/**
 * 9 Reading Comprehension passages:
 * - ta.r1–ta.r6: adapted from the 6 Short Stories in T. V. Adikesavalu's
 *   "Common Spoken Tamil Made Easy" (pp. 218–224).
 * - ta.r7–ta.r9: adapted from Jeyapandian Kottalam's "Learning Tamil by Yourself"
 *   (Ch. 5 Contemporary Story, Ch. 6 Thirukkural, Ch. 8 Bharathiyar).
 */
export const TA_READINGS: Reading[] = [
  {
    id: "ta.r1",
    title: "The Goose and the Golden Eggs",
    titleScript: "வாத்தும் பொன் முட்டையும்",
    script:
      "ஒரு ஊரில் ஒரு ஏழை குடியானவன் இருந்தான். அவன் ஒரு வாத்து வாங்கினான். அந்த வாத்து தினந்தோறும் ஒரு பொன் முட்டை இட்டது. அவன் பேராசையாலே அதன் வயிற்றைக் கிழித்துப் பார்த்தான். உள்ளே ஒரே ஒரு முட்டைதான் இருந்தது. வாத்தும் போய்விட்டது. பேராசை பெரு நஷ்டம் தரும்.",
    meaning:
      "In a village lived a poor farmer. He bought a goose that laid one golden egg every day. Out of greed he cut open its stomach, found only a single egg inside, and lost the goose too. Greed brings great loss.",
    question: {
      prompt: "What is the moral of the story (பேராசை பெரு நஷ்டம் தரும்)?",
      options: [
        "Greed brings great loss",
        "Unity is strength",
        "Practice makes perfect",
        "Always travel early",
      ],
      answer: 0,
      explanation: "பேராசை (pērāse) means greed, and பெரு நஷ்டம் தரும் means 'brings great loss'.",
    },
  },
  {
    id: "ta.r2",
    title: "The Rich Man and the Faithful Dog",
    titleScript: "பணக்காரனும் நம்பிக்கை உள்ள நாயும்",
    script:
      "ஒரு பணக்காரன் தன் நாயுடன் பயணம் செய்தான். குளக்கரையில் ஒரு ஆலமரத்தின் கீழே இளைப்பாறினான். அங்கே தன் பணப்பையை மறந்துவிட்டுப் புறப்பட்டான். நாய் ஓயாமல் குலைத்தது. கோபத்தில் அவன் நாயை விரட்டினான். திரும்பி வந்தபோது, நாய் பணப்பையைக் காவல் காத்துக்கொண்டிருந்தது. ஆத்திரக்காரனுக்கு புத்தி மட்டு.",
    meaning:
      "A rich man travelled with his dog and rested under a banyan tree by a tank. He forgot his purse there and set out. His dog barked nonstop, and in anger he drove it away. Returning later, he found the faithful dog guarding his purse. A hasty-tempered person has little wisdom.",
    question: {
      prompt: "Why was the faithful dog barking nonstop?",
      options: [
        "It was hungry",
        "The rich man had left his purse under the banyan tree",
        "It saw a tiger in the forest",
        "It wanted to swim in the lake",
      ],
      answer: 1,
      explanation: "பணப்பை (paṇappai) is purse — the dog was trying to alert him to the purse left under the tree.",
    },
  },
  {
    id: "ta.r3",
    title: "The Cap Merchant and the Monkeys",
    titleScript: "தொப்பி வியாபாரியும் குரங்குகளும்",
    script:
      "ஒரு தொப்பி வியாபாரி மரத்தின் நிழலில் தூங்கிவிட்டான். மரத்திலிருந்த குரங்குகள் கீழே வந்து எல்லாத் தொப்பிகளையும் எடுத்துத் தலையில் போட்டுக்கொண்டன. விழித்த வியாபாரி யோசித்து, தன் தலையிலிருந்த தொப்பியைக் கீழே போட்டான். அதைப் பார்த்த குரங்குகளும் தொப்பிகளைக் கீழே போட்டன. வியாபாரி சந்தோஷமாக எல்லாவற்றையும் சேர்த்துக்கொண்டு ஓடிவிட்டான்.",
    meaning:
      "A cap merchant fell asleep in the shade of a tree. Monkeys came down, took all his caps, and put them on their heads. Waking up, the merchant thought a moment and threw his own cap down. Seeing this, the monkeys threw theirs down too, and he happily gathered them all and hurried off.",
    question: {
      prompt: "How did the merchant get his caps back from the monkeys?",
      options: [
        "He offered them bananas",
        "He climbed the tree",
        "He threw his own cap down so they would imitate him",
        "He called the villagers for help",
      ],
      answer: 2,
      explanation: "தன் தலையிலிருந்த தொப்பியைக் கீழே போட்டான் — he threw the cap from his own head onto the ground.",
    },
  },
  {
    id: "ta.r4",
    title: "Unity is Strength",
    titleScript: "ஒற்றுமைதான் பலம்",
    script:
      "காட்டுக்குப் பக்கத்தில் நாலு மாடுகள் ரொம்ப சிநேகமாக இருந்தன. அவை எப்பவும் ஒண்ணா புல் மேயும், ஒண்ணா தண்ணி குடிக்கும். ஒரு சிங்கம் அவற்றை அடிக்க முயற்சி செய்தது, ஆனால் நாலு மாடுகளும் ஒற்றுமையாக இருந்ததால் சிங்கத்தால் ஒண்ணும் செய்யமுடியவில்லை. பிற்பாடு அவற்றுக்குள் விரோதம் ஏற்பட்டு தனித்தனியாகப் போனபோது சிங்கம் அவற்றை வென்றது. ஒற்றுமைதான் பலம்.",
    meaning:
      "Near a forest lived four friendly oxen that always grazed and drank together. A lion tried to attack them, but because they stood united it could do nothing. Later they quarrelled and went separate ways, and the lion defeated them one by one. Unity is strength.",
    question: {
      prompt: "Why couldn't the lion defeat the oxen at first?",
      options: [
        "The oxen stayed united together",
        "The lion was too small",
        "A farmer was watching them",
        "It was raining heavily",
      ],
      answer: 0,
      explanation: "ஒற்றுமையாக இருந்ததால் (oththumeyā irundhapadiyāle) — because they remained united.",
    },
  },
  {
    id: "ta.r5",
    title: "The Tailor and the Elephant",
    titleScript: "தையல்காரனும் யானையும்",
    script:
      "ஒரு பட்டணத்தில் ஒரு யானை தினந்தோறும் குளிக்க ஆற்றுக்குப் போகும். வழியிலிருந்த தையல்காரன் ஒரு நாள் வேடிக்கையாகத் தேங்காய்க்கு உள்ளே ஒரு ஊசியை வைத்து யானைக்குக் கொடுத்தான். குளித்துவிட்டுத் திரும்பிய யானை, சாக்கடைத் தண்ணியைத் தன் தும்பிக்கையில் உறிஞ்சி தையல்காரன் முகத்தில் அடித்தது. கெடுவான் கேடு நினைப்பான்.",
    meaning:
      "In a town an elephant walked daily to the river to bathe. One day a tailor jokingly hid a needle inside a coconut and gave it to the elephant. Returning after its bath, the elephant sucked up muddy gutter water in its trunk and sprayed it over the tailor's face. He who plots harm invites harm.",
    question: {
      prompt: "What did the elephant do on its way back from the river?",
      options: [
        "It brought the tailor a mango",
        "It sprayed muddy gutter water on the tailor's face",
        "It ran into the forest",
        "It sat down outside the shop",
      ],
      answer: 1,
      explanation: "சாக்கடைத் தண்ணியைத் தன் தும்பிக்கையில் உறிஞ்சி முகத்தில் அடித்தது — sprayed gutter water with its trunk.",
    },
  },
  {
    id: "ta.r6",
    title: "Avvaiyar and the Jamun Tree",
    titleScript: "ஔவையார் என்னும் புலவர்",
    script:
      "தமிழ்நாட்டில் ஔவையார் என்ற பெரிய பெண் புலவர் இருந்தார். ஒரு நாள் வெயிலில் நடந்து களைப்பாக ஒரு நாவல் மரத்தின் கீழே நின்றார். மரத்திலிருந்த பையன், 'பாட்டி, உங்களுக்கு சுட்ட பழம் வேணுமா, சுடாத பழம் வேணுமா?' என்று கேட்டான். அவன் கிளையை ஆட்ட, பழங்கள் மணலில் விழுந்தன. ஔவையார் மணலை 'பூ-பூ' என்று ஊதியதும் பையன் சிரித்து, 'பழம் சூடா இருக்குதா பாட்டி?' என்றான்.",
    meaning:
      "In Tamil Nadu lived the great poetess Avvaiyar. Walking tired in the hot sun one day, she paused under a jamun tree. A boy in the tree asked, 'Grandmother, do you want hot (shaken-down) fruit or cool fruit?' He shook the branch and the plums fell in the sand. When Avvaiyar blew 'phū-phū' to clear the sand, the boy laughed and asked, 'Is the fruit too hot, grandma?'",
    question: {
      prompt: "Why did Avvaiyar blow on the jamun plums?",
      options: [
        "They had just been cooked on a fire",
        "To blow off the sand that stuck to them when they fell",
        "Because they were too sour",
        "To cool down her coffee",
      ],
      answer: 1,
      explanation: "மணல் ஒட்டிக்கொண்டதால் — sand stuck to the fallen plums, creating the playful pun on சுட்ட (hot / shaken).",
    },
  },
  {
    id: "ta.r7",
    title: "Thirukkural — Wisdom of Kind Speech",
    titleScript: "திருக்குறள் — இனிய சொல்",
    script:
      "இனிய உளவாக இன்னாத கூறல் கனி இருப்பக் காய் கவர்ந்தற்று. இனிமையான சொற்கள் இருக்கும்போது கடுமையான சொற்களைப் பேசுவது, பழுத்த பழம் கையில் இருக்கும்போது பச்சைக் காயைப் பறித்துத் தின்பதைப் போன்றது என்று திருவள்ளுவர் கூறுகிறார். கற்க கசடற கற்பவை கற்றபின் நிற்க அதற்குத் தக என்றும் அவர் அறிவுறுத்துகிறார்.",
    meaning:
      "Speaking harsh words when sweet words are available is like picking an unripe fruit when ripe fruit is right at hand, says Thiruvalluvar. He also advises: learn thoroughly what is worth learning, and then live in accordance with what you have learned.",
    question: {
      prompt: "What does Thiruvalluvar compare speaking harsh words to?",
      options: [
        "Walking in the rain without an umbrella",
        "Choosing an unripe fruit when ripe fruit is available",
        "Sailing a boat without oars",
        "Forgetting a friend's name",
      ],
      answer: 1,
      explanation: "கனி இருப்பக் காய் கவர்ந்தற்று — choosing an unripe fruit (காய்) when a ripe fruit (கனி) is right there.",
    },
  },
  {
    id: "ta.r8",
    title: "Bharathiyar — Chinnanchiru Kiliye",
    titleScript: "பாரதியார் — சின்னஞ்சிறு கிளியே",
    script:
      "சின்னஞ்சிறு கிளியே, கண்ணம்மா! செல்வக் களஞ்சியமே! என்னைக் கலி தீர்த்தே உலகில் ஏற்றம் புரிய வந்தாய்! பிள்ளைக் கனியமுதே, கண்ணம்மா! பேசும் பொற்சித்திரமே! அள்ளி அணைத்திடவே என் முன்னே ஆடி வரும் தேனே! என்று மகாகவி பாரதியார் குழந்தை மீதான அன்பை இனிமையாகப் பாடுகிறார்.",
    meaning:
      "'Little parrot, Kannamma! Treasure house of wealth! You came to remove my sorrow and lift me up in this world! Sweet nectar of a child, speaking golden portrait, honey dancing before me to be gathered in an embrace!' — thus Mahakavi Bharathiyar sings tenderly of love for a child.",
    question: {
      prompt: "What does 'சின்னஞ்சிறு கிளியே' (chinnanjiru kiḷiyē) affectionately mean?",
      options: [
        "Bright morning sun",
        "Tiny little parrot",
        "Fast river wave",
        "Tall banyan tree",
      ],
      answer: 1,
      explanation: "சின்னஞ்சிறு means tiny/little and கிளி (kiḷi) means parrot — an affectionate term for a child.",
    },
  },
  {
    id: "ta.r9",
    title: "The Piano Concert",
    titleScript: "பியானோ கச்சேரி",
    script:
      "அரங்கத்தில் எல்லா இருக்கைகளும் நிறைந்திருந்தன. மேடையில் விளக்குகள் ஒளிர்ந்தன. பியானோ கலைஞர் அமைதியாக வந்து உட்கார்ந்தார். முதல் தாளம் ஒலித்ததும் அரங்கம் முழுவதும் மௌனமாகியது. இசையின் அழகில் மக்கள் அனைவரும் மகிழ்ச்சி அடைந்தனர். கச்சேரி முடிந்ததும் எல்லாரும் எழுந்து நின்று கைதட்டிப் பாராட்டினார்கள்.",
    meaning:
      "Every seat in the auditorium was full, and the stage lights glowed. The pianist walked out calmly and sat down. As soon as the first beat sounded, the entire hall fell silent. Everyone was delighted by the beauty of the music, and when the concert ended they stood up and applauded warmly.",
    question: {
      prompt: "What happened when the concert ended (கச்சேரி முடிந்ததும்)?",
      options: [
        "The lights went out suddenly",
        "Everyone stood up and applauded warmly",
        "It started raining outside",
        "The hall was empty",
      ],
      answer: 1,
      explanation: "எல்லாரும் எழுந்து நின்று கைதட்டிப் பாராட்டினார்கள் — everyone stood up, clapped, and praised the artist.",
    },
  },
  {
    id: "ta.r10",
    title: "An Outing to Mahabalipuram",
    titleScript: "மகாபலிபுரம் பயணம்",
    script:
      "ஞாயிற்றுக்கிழமை அனி, மெல்லி, சாரா மூணு பேரும் மகாபலிபுரம் போகத் திட்டம் போட்டாங்க. அங்கே அழகான கடற்கரையும் கடல் ஓரமா பல்லவர் காலச் சிற்பங்களும் இருக்கு. எல்லாரும் வீட்டிலிருந்து சாப்பாடு கொண்டுவந்தாங்க. அனி புளியோதரையும் தயிர்ச்சோறும் ஊறுகாயும் கொண்டுவந்தா. மெல்லி பூரி கிழங்கும் மெது வடையும் கொண்டுவந்தா. காலைல சரியா பத்து மணிக்குக் கிளம்பினாங்க.",
    meaning:
      "On Sunday, Ani, Melli, and Sarah planned an outing to Mahabalipuram. There is a beautiful beach there and Pallava-era rock sculptures along the shore. Each brought food from home: Ani brought tamarind rice, curd rice, and pickle, and Melli brought puri with potato curry and medu vada. They set off at ten in the morning sharp.",
    question: {
      prompt: "What historical sight did the friends go to see at Mahabalipuram?",
      options: [
        "Chola bronze museums",
        "Pallava-era rock sculptures by the sea",
        "A mountain tea estate",
        "A railway workshop",
      ],
      answer: 1,
      explanation: "பல்லவர் காலச் சிற்பங்கள் (pallavar kāla sirpangaḷ) — Pallava-era rock sculptures along the seashore.",
    },
  },
  {
    id: "ta.r11",
    title: "The Elephant Contest at Mudumalai",
    titleScript: "முதுமலை யானைப் பந்தயம்",
    script:
      "முதுமலை சரணாலயத்துக்குள்ளே பஸ் நுழைஞ்சப்போ டமார்னு ஒரு சத்தம் கேட்டுது. பஸ் நின்ன உடனே எல்லாரும் மடமடன்னு இறங்கி ஓடினாங்க. அங்கே பழகுன யானைகளுக்கு ஒரு பந்தயம் நடத்திக்கிட்டிருந்தாங்க. ஓட்டப்பந்தயத்துல ஒரு குட்டி யானை குடுகுடுன்னு ஓடி முதல்ல வந்தது. கயிறு இழுக்கிற விளையாட்டுல ஒரு யானை எதிர்ப்பக்கம் இருந்த நூறு பேரை பட்னு ஒரு நிமிஷத்துல இழுத்துருச்சு. எல்லா நிகழ்ச்சியும் ரொம்ப கலகலப்பா இருந்தது.",
    meaning:
      "When the bus entered Mudumalai Sanctuary, a loud bang sounded. As soon as the bus stopped, everyone hopped off briskly and ran over. A contest for trained elephants was underway! In the race, a baby elephant scampered fast and came first. In tug-of-war, one elephant yanked a hundred people on the other side over the line in a flash. Every event was lively and fun.",
    question: {
      prompt: "What did the elephant do in the tug-of-war game (கயிறு இழுக்கிற விளையாட்டு)?",
      options: [
        "It fell asleep under a tree",
        "It pulled a hundred people across in a minute",
        "It drank sugarcane juice",
        "It swam across a river",
      ],
      answer: 1,
      explanation: "நூறு பேரை ஒரு நிமிஷத்துல இழுத்துருச்சு — it pulled a hundred people across in a single minute.",
    },
  },
];
