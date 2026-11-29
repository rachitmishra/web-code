import type { Sentence } from "../../schema";

/**
 * Progressive Spoken Tamil sentence-building items from T. V. Adikesavalu's
 * "Common Spoken Tamil Made Easy" (Lessons 1–50).
 */
export const TA_SENTENCES: Sentence[] = [
  // Level 4: Basics & Implied 'to be'
  { id: "ta.s1", tokens: ["இது", "என்ன"], roman: "idhu enna?", meaning: "What is this?", note: "Verb 'to be' is implied.", level: 4 },
  { id: "ta.s2", tokens: ["அது", "பெரிய", "மேசை"], roman: "adhu periya mēse", meaning: "That is a big table", level: 4 },
  { id: "ta.s3", tokens: ["இது", "சின்ன", "நாற்காலி"], roman: "idhu chinna nākkāli", meaning: "This is a small chair", level: 4 },
  { id: "ta.s4", tokens: ["நீங்க", "யார்"], roman: "nīnga yār?", meaning: "Who are you?", level: 4 },
  { id: "ta.s5", tokens: ["அவர்", "வாத்தியார்"], roman: "avar vādhyār", meaning: "He (polite) is a teacher", level: 4 },
  { id: "ta.s6", tokens: ["ஜன்னல்", "எங்கே"], roman: "jannal enge?", meaning: "Where is the window?", level: 4 },
  { id: "ta.s7", tokens: ["இந்தப்", "புஸ்தகம்", "நல்லது"], roman: "indha pusthaham nalladhu", meaning: "This book is good", level: 4 },
  { id: "ta.s8", tokens: ["இது", "பேனா", "இல்லை"], roman: "idhu pēnā ille", meaning: "This is not a pen", level: 4 },

  // Level 5: Numbers, Existence & Family
  { id: "ta.s9", tokens: ["இங்கே", "நாலு", "நாற்காலி", "இருக்குது"], roman: "inge nālu nākkāli irukkuthu", meaning: "There are four chairs here", level: 5 },
  { id: "ta.s10", tokens: ["இப்போ", "எட்டு", "மணி"], roman: "ippo ettu maṇi", meaning: "Now it is eight o'clock", level: 5 },
  { id: "ta.s11", tokens: ["அவன்", "என்", "தம்பி"], roman: "avan en thambi", meaning: "He is my younger brother", level: 5 },
  { id: "ta.s12", tokens: ["அவள்", "என்", "அக்கா"], roman: "ava en akkā", meaning: "She is my elder sister", level: 5 },
  { id: "ta.s13", tokens: ["உள்ளே", "என்ன", "இருக்குது"], roman: "uḷḷe enna irukkudhu?", meaning: "What is inside?", level: 5 },

  // Level 6: Imperatives & Requests
  { id: "ta.s14", tokens: ["நல்ல", "தமிழ்", "பேசுங்க"], roman: "nalla thamiṛ pēsunga", meaning: "Speak good Tamil", note: "Root + -nga forms the polite imperative.", level: 6 },
  { id: "ta.s15", tokens: ["இந்தப்", "புஸ்தகம்", "படிங்க"], roman: "indha pusthaham padinga", meaning: "Read this book", level: 6 },
  { id: "ta.s16", tokens: ["தண்ணி", "ரொம்ப", "குடிங்க"], roman: "thaṇṇi romba kudinga", meaning: "Drink plenty of water", level: 6 },
  { id: "ta.s17", tokens: ["கதவை", "திறக்காதீங்க"], roman: "kadhave thirakkādhinga", meaning: "Do not open the door", note: "Strong verb negative imperative: root + -kkādhinga.", level: 6 },
  { id: "ta.s18", tokens: ["வேகமா", "நடக்காதீங்க"], roman: "vēhamā nadakkādhinga", meaning: "Do not walk fast", level: 6 },
  { id: "ta.s19", tokens: ["நாளைக்கு", "கொஞ்சம்", "முந்தி", "வாங்க"], roman: "nāḷakki konjam mundhi vānga", meaning: "Come a little early tomorrow", level: 6 },

  // Level 7: Dative & Defective Verbs
  { id: "ta.s20", tokens: ["எனக்கு", "இன்னும்", "கொஞ்சம்", "டீ", "வேணும்"], roman: "enakku innum konjam tī vēṇum", meaning: "I want a little more tea", note: "Subject takes dative case (enakku) with vēṇum.", level: 7 },
  { id: "ta.s21", tokens: ["உங்களுக்கு", "என்ன", "வேணும்"], roman: "ungaḷukku enna vēṇum?", meaning: "What do you want?", level: 7 },
  { id: "ta.s22", tokens: ["எனக்கு", "இது", "போதும்"], roman: "enakku idhu pōdhum", meaning: "This is enough for me", level: 7 },
  { id: "ta.s23", tokens: ["அவருக்கு", "தமிழ்", "நல்லா", "புரியுது"], roman: "avarukku thamiṛ nallā puriyudhu", meaning: "He understands Tamil well", level: 7 },
  { id: "ta.s24", tokens: ["எனக்கு", "இதை", "ரொம்ப", "பிடிக்கும்"], roman: "enakku idhe romba pidikkum", meaning: "I like this very much", level: 7 },

  // Level 8: Present Tense & Locative
  { id: "ta.s25", tokens: ["நான்", "என்", "வீட்டுக்குப்", "போறேன்"], roman: "nān en vīttukku pōrēn", meaning: "I am going to my house", level: 8 },
  { id: "ta.s26", tokens: ["அவர்", "ஆஸ்பத்திரியிலே", "வேலை", "செய்றார்"], roman: "avar āspathrile vēle seirār", meaning: "He works at the hospital", note: "Locative -le means 'in' or 'at'.", level: 8 },
  { id: "ta.s27", tokens: ["பையங்க", "பள்ளிக்கூடத்திலே", "படிக்கிறாங்க"], roman: "paiyanga paḷḷikūdathle padikrānga", meaning: "The boys are studying at school", level: 8 },
  { id: "ta.s28", tokens: ["இப்போ", "மழை", "பெய்யுது"], roman: "ippo maṛe peidhu", meaning: "It is raining now", level: 8 },
  { id: "ta.s29", tokens: ["கோவில்", "எங்க", "வீட்டுக்குக்", "கிட்ட", "இருக்குது"], roman: "kōvil enga vīttukku kitta irukkudhu", meaning: "The temple is near our house", level: 8 },

  // Level 9: Food, Shopping & Future Tense
  { id: "ta.s30", tokens: ["சாப்பாடு", "தயார்", "சாப்பிட", "வாங்க"], roman: "sāppādu thayār, sāppida vānga", meaning: "The meal is ready, come to eat", level: 9 },
  { id: "ta.s31", tokens: ["நான்", "நாளைக்கு", "சென்னைக்குப்", "போவேன்"], roman: "nān nāḷakki chennaikku pōvēn", meaning: "I will go to Chennai tomorrow", note: "Weak future: root + v + ending.", level: 9 },
  { id: "ta.s32", tokens: ["எனக்கு", "ஒரு", "டஜன்", "வாழைப்பழம்", "வேணும்"], roman: "enakku oru dazan vāṛapaṛam vēṇum", meaning: "I want one dozen bananas", level: 9 },
  { id: "ta.s33", tokens: ["நாம்", "வெளியே", "விளையாடப்", "போகலாமா"], roman: "nām veḷiye viḷayāda pōhalāmā?", meaning: "May we go outside to play?", note: "Infinitive + -lām expresses 'may / shall we'.", level: 9 },

  // Level 10: Travel, Modals & Can/Must
  { id: "ta.s34", tokens: ["இடது", "பக்கம்", "போங்க"], roman: "idadhu pakkam pōnga", meaning: "Go to the left", level: 10 },
  { id: "ta.s35", tokens: ["நீங்க", "இப்போ", "தமிழ்", "நல்லா", "பேசமுடியும்"], roman: "nīnga ippo thamiṛ nallā pēsamudiyum", meaning: "Now you can speak Tamil well", note: "Infinitive + mudiyum means 'can / able to'.", level: 10 },
  { id: "ta.s36", tokens: ["நாம்", "தினந்தோறும்", "தமிழ்", "படிக்கணும்"], roman: "nām dhinandhōrum thamiṛ padikkaṇum", meaning: "We should study Tamil daily", note: "Infinitive + -ṇum expresses 'should'.", level: 10 },

  // Level 11–12: Past Tense, Conditionals & Clauses
  { id: "ta.s37", tokens: ["நேத்து", "காலைல", "நான்", "நாலு", "மணிக்கு", "எழுந்தேன்"], roman: "nēthu kālele nān nālu maṇikku eṛundhēn", meaning: "Yesterday morning I woke up at four o'clock", level: 11 },
  { id: "ta.s38", tokens: ["மழை", "பெய்தா", "வெளியே", "போகக்கூடாது"], roman: "maṛe peidhā veḷiye pōhakūdādhu", meaning: "If it rains, you should not go out", note: "Past stem + -ā forms the conditional 'if'.", level: 11 },
  { id: "ta.s39", tokens: ["நீங்க", "மெதுவா", "பேசினா", "எனக்குப்", "புரியும்"], roman: "nīnga medhuvā pēsinā enakku puriyum", meaning: "If you speak slowly, I will understand", level: 12 },
  { id: "ta.s40", tokens: ["அவன்", "சாப்பிட்டு", "வெளியே", "போனான்"], roman: "avan sāppittu veḷiye pōnān", meaning: "He ate and went outside", note: "Past participle sāppittu links sequential actions.", level: 12 },

  // Cross-validated enrichments from Jeyapandian Kottalam's "Learning Tamil by Yourself"
  { id: "ta.s41", tokens: ["நாய்", "பூனையை", "விரட்டியது"], roman: "nāi pūnaiye virattiyadhu", meaning: "The dog chased the cat", note: "Object takes the -ஐ differentiator (Kottalam 3.2).", level: 5 },
  { id: "ta.s42", tokens: ["பூனை", "பாலைக்", "குடித்தது"], roman: "pūnai pālai kudiththadhu", meaning: "The cat drank the milk", note: "Hard consonant க் doubles after -ஐ (Kottalam 3.3).", level: 5 },
  { id: "ta.s43", tokens: ["அவன்", "கத்தியால்", "வெட்டினான்"], roman: "avan kaththiyāl vettinān", meaning: "He cut with a knife", note: "-ஆல் indicates the tool or instrument (Kottalam 3.4).", level: 6 },
  { id: "ta.s44", tokens: ["இந்த", "வீடு", "என்னுடையது"], roman: "indha vīdu ennudaiyadhu", meaning: "This house is mine", note: "Possessive pronoun ennudaiyadhu = mine (Kottalam 3.9.3).", level: 6 },
  { id: "ta.s45", tokens: ["உங்களுக்கு", "எந்த", "ஊர்"], roman: "ungaḷukku endha ūr?", meaning: "Which town are you from?", note: "Idiomatic dative construction (Kottalam 3.9.2).", level: 6 },
  { id: "ta.s46", tokens: ["இந்தியாவின்", "தலைநகரம்", "தில்லி"], roman: "indhiyāvin thalainaharam dilli", meaning: "India's capital is Delhi", level: 7 },
  { id: "ta.s47", tokens: ["நான்", "கடைக்குப்", "போய்ப்", "பால்", "வாங்கினேன்"], roman: "nān kadaikku pōi pāl vānginēn", meaning: "I went to the store and bought milk", note: "Partial verb போய் links sequential actions (Kottalam 4.10).", level: 8 },
  { id: "ta.s48", tokens: ["மரம்", "உயரமாக", "வளர்ந்தது"], roman: "maram uyaramāha vaḷarndhadhu", meaning: "The tree grew tall", note: "-ஆக converts a noun into an adverb (Kottalam 4.14).", level: 9 },
  { id: "ta.s49", tokens: ["உயரமான", "பையன்", "வேகமாக", "நடந்தான்"], roman: "uyaramāna paiyan vēhamāha nadandhān", meaning: "The tall boy walked fast", note: "-ஆன forms adjectives, -ஆக forms adverbs (Kottalam 4.14).", level: 9 },
  { id: "ta.s50", tokens: ["நான்", "வந்ததும்", "பஸ்", "வந்தது"], roman: "nān vandhadhum bas vandhadhu", meaning: "The bus came as soon as I arrived", note: "-தும் means 'as soon as' (Kottalam 4.8).", level: 10 },
  { id: "ta.s51", tokens: ["மழை", "நின்றால்", "விளையாட்டு", "தொடரும்"], roman: "maṛe nindrāl viḷayāttu thodarum", meaning: "If the rain stops, the game will continue", note: "-ஆல் on past stem means 'if' (Kottalam 4.11).", level: 11 },
  { id: "ta.s52", tokens: ["பொய்", "சொல்லல்", "தவறு"], roman: "poi sollal thavaru", meaning: "Telling a lie is wrong", note: "Verbal noun suffix -அல் (Kottalam 4.6).", level: 12 },

  // Cross-validated spoken grammar sentences from R. E. Asher & E. Annamalai's "Colloquial Tamil"
  { id: "ta.s53", tokens: ["நான்தான்", "முருகன்"], roman: "nāndhān murugan", meaning: "I am Murugan (emphatic)", note: "Emphatic -தான் (-dhān) highlights the subject (Colloquial Tamil Ch. 1).", level: 4 },
  { id: "ta.s54", tokens: ["ஹலோ", "நான்", "முருகன்", "பேசுறேன்"], roman: "halō, nān murugan pēsurēn", meaning: "Hello, this is Murugan speaking", note: "Phone convention uses நான் + name + பேசுறேன் (Ch. 4).", level: 5 },
  { id: "ta.s55", tokens: ["என்", "பேனாவைக்", "காணோம்"], roman: "en pēnāve kāṇōm", meaning: "My pen is missing / I can't find my pen", note: "காணோம் takes an accusative object (-எ) with no subject (Ch. 5).", level: 6 },
  { id: "ta.s56", tokens: ["நான்", "நாளைக்கு", "வர", "மாட்டேன்"], roman: "nān nāḷekki vara māttēn", meaning: "I will not come tomorrow", note: "Infinitive + மாட்ட்- + personal ending forms human future negative (Ch. 5).", level: 7 },
  { id: "ta.s57", tokens: ["நான்", "வெளியே", "போறதில்லை"], roman: "nān veḷiye pōradhille", meaning: "I don't usually go out", note: "Present verbal noun + இல்லை expresses habitual negation (Ch. 5).", level: 7 },
  { id: "ta.s58", tokens: ["நான்", "தமிழ்", "படிச்சுக்கிட்டிருக்கேன்"], roman: "nān thamiṛ padichchukkittirukkēn", meaning: "I am studying Tamil (right now)", note: "Past participle + கிட்டிரு marks continuous/progressive action (Ch. 8).", level: 8 },
  { id: "ta.s59", tokens: ["அவன்", "வீட்டுக்குப்", "போயிட்டான்"], roman: "avan vīttukku pōyittān", meaning: "He has already gone home", note: "Past participle + -ட்ட்- (from விடு) marks a completed action (Ch. 8).", level: 8 },
  { id: "ta.s60", tokens: ["அவன்", "சொல்லாம", "வீட்டுக்குப்", "போனான்"], roman: "avan sollāma vīttukku pōnān", meaning: "He went home without telling anyone", note: "Verb stem + -ஆம means 'without doing' (Ch. 7).", level: 9 },
  { id: "ta.s61", tokens: ["அதை", "விட", "இது", "நல்லது"], roman: "adhe vida idhu nalladhu", meaning: "This is better than that", note: "Accusative + விட ('than') precedes the item being compared (Ch. 12).", level: 9 },
  { id: "ta.s62", tokens: ["நீங்க", "போட்டிருக்கிற", "சட்டை", "நல்லா", "இருக்கு"], roman: "nīnga pōttirukkira satte nallā irukku", meaning: "The shirt you are wearing is nice", note: "Relative participle போட்டிருக்கிற precedes the noun it modifies (Ch. 9).", level: 10 },
  { id: "ta.s63", tokens: ["நாளைக்கு", "மழை", "பெய்யுமாம்"], roman: "nāḷekki maṛe peyyumām", meaning: "They say it will rain tomorrow", note: "Suffix -ஆம் reports secondhand information ('they say') (Ch. 9).", level: 10 },
  { id: "ta.s64", tokens: ["மழை", "நின்ன", "உடனே", "வெளியே", "போனோம்"], roman: "maṛe ninna odane veḷiye pōnōm", meaning: "As soon as the rain stopped, we went outside", note: "Past relative participle + உடனே means 'as soon as' (Ch. 15).", level: 11 },
  { id: "ta.s65", tokens: ["நான்", "வர்ற", "வரைக்கும்", "இங்கேயே", "இரு"], roman: "nān varra varekkum ingeyē iru", meaning: "Stay right here until I come", note: "Present relative participle + வரைக்கும் means 'until' (Ch. 15).", level: 11 },
  { id: "ta.s66", tokens: ["அவன்", "நாளைக்கு", "வர்றேன்னு", "சொன்னான்"], roman: "avan nāḷekki varrēnnu sonnān", meaning: "He said that he would come tomorrow", note: "Quotative -ன்னு links reported speech without shifting tense (Ch. 15).", level: 12 },
];
