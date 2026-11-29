import type { Letter } from "../../schema";

type Row = [script: string, roman: string, kind: Letter["kind"], group: string, hint: string];

const ROWS: Row[] = [
  // 12 Uyir (Vowels) — உயிரெழுத்துக்கள்
  ["அ", "a", "vowel", "a-series", "short 'a' as in 'but' (அம்மா — ammā, mother)"],
  ["ஆ", "ā", "vowel", "a-series", "long 'aa' as in 'palm' (ஆடு — ādu, goat)"],
  ["இ", "i", "vowel", "i-series", "short 'i' as in 'pit' (இது — idhu, this)"],
  ["ஈ", "ī", "vowel", "i-series", "long 'ee' as in 'meet' (ஈ — ī, fly)"],
  ["உ", "u", "vowel", "u-series", "short 'u' as in 'good' (உப்பு — uppu, salt)"],
  ["ஊ", "ū", "vowel", "u-series", "long 'oo' as in 'moon' (ஊர் — ūr, town/village)"],
  ["எ", "e", "vowel", "e-series", "short 'e' as in 'pen' (என்ன — enna, what)"],
  ["ஏ", "ē", "vowel", "e-series", "long 'ay' as in 'made' (ஏழு — ēṛu, seven)"],
  ["ஐ", "ai", "vowel", "e-series", "diphthong 'ai' as in 'aisle' (ஐயா — aiyā, sir)"],
  ["ஒ", "o", "vowel", "o-series", "short 'o' as in 'pot' (ஒண்ணு — oṇṇu, one)"],
  ["ஓ", "ō", "vowel", "o-series", "long 'oh' as in 'code' (ஓடு — ōdu, run)"],
  ["ஔ", "ow", "vowel", "o-series", "diphthong 'ow' as in 'cow' (ஔவையார் — Owaiyār)"],

  // Ayutha Ezhuthu (ஆயுத எழுத்து)
  ["ஃ", "ak", "yogavaha", "ayutham", "ayutham — rare breathy fricative, three dots"],

  // 18 Mei (Consonants, shown in uyirmei 'a' base form) — மெய்யெழுத்துக்கள்
  ["க", "ka", "consonant", "vallinam", "'k' at start, 'g/h' between vowels (கதவு — kadhavu, door)"],
  ["ங", "nga", "consonant", "mellinam", "velar nasal 'ng' as in 'sing' (வாங்க — vānga, come)"],
  ["ச", "cha", "consonant", "vallinam", "'ch' or soft 's' (சரி — sari, okay)"],
  ["ஞ", "nja", "consonant", "mellinam", "palatal nasal 'ny' (ஞாயிறு — nāyiru, Sunday)"],
  ["ட", "ta", "consonant", "vallinam", "retroflex 't/d', tongue curled back (வீடு — vīdu, house)"],
  ["ண", "ṇa", "consonant", "mellinam", "retroflex 'n' (பணம் — paṇam, money)"],
  ["த", "tha", "consonant", "vallinam", "soft dental 'th/dh' (தண்ணி — thaṇṇi, water)"],
  ["ந", "na", "consonant", "mellinam", "dental 'n' at word start (நல்ல — nalla, good)"],
  ["ப", "pa", "consonant", "vallinam", "'p' at start, 'b' after nasal (பால் — pāl, milk)"],
  ["ம", "ma", "consonant", "mellinam", "labial 'm' (மரம் — maram, tree)"],
  ["ய", "ya", "consonant", "idayinam", "'y' as in 'yes' (யார் — yār, who)"],
  ["ர", "ra", "consonant", "idayinam", "soft tapped 'r' (ரொட்டி — rotti, bread)"],
  ["ல", "la", "consonant", "idayinam", "front dental 'l' (இலை — ile, leaf)"],
  ["வ", "va", "consonant", "idayinam", "soft 'v/w' (வணக்கம் — vaṇakkam, hello)"],
  ["ழ", "ṛa", "consonant", "idayinam", "signature Tamil retroflex 'zh' (தமிழ் — thamiṛ, பழம் — paṛam)"],
  ["ள", "ḷa", "consonant", "idayinam", "retroflex 'l' (உள்ளே — uḷḷe, inside)"],
  ["ற", "rra", "consonant", "vallinam", "hard trilled 'r' (நன்றி — nandri, thanks)"],
  ["ன", "nna", "consonant", "mellinam", "alveolar 'n' inside/end of words (நான் — nān, I)"],

  // Common Grantha letters used in everyday spoken & written Tamil
  ["ஜ", "ja", "consonant", "grantha", "Grantha 'j' (ஜன்னல் — jannal, window)"],
  ["ஷ", "sha", "consonant", "grantha", "Grantha 'sh' (சந்தோஷம் — sandhōsham, happiness)"],
  ["ஸ", "sa", "consonant", "grantha", "Grantha 's' (நமஸ்காரம் — namaskāram)"],
  ["ஹ", "ha", "consonant", "grantha", "Grantha 'h' (புஸ்தகம் / ஹோட்டல்)"],
  ["க்ஷ", "ksha", "consonant", "grantha", "Grantha 'ksha' as in 'action' (லட்சியம் / க்ஷ)"],
  ["ஸ்ரீ", "shrī", "conjunct", "grantha", "Special honorific ligature 'Shri' (often written திரு)"],

  // Uyirmei (Consonant + Vowel combinations) for Syllable Tracing — உயிர்மெய்
  ["கா", "kā", "combo", "uyirmei-ka", "க + ஆ = கா (காபி — kāpi, coffee)"],
  ["கி", "ki", "combo", "uyirmei-ka", "க + இ = கி (கிணறு — kiṇaru, well)"],
  ["கீ", "kī", "combo", "uyirmei-ka", "க + ஈ = கீ (கீழே — kīṛe, below)"],
  ["கு", "ku", "combo", "uyirmei-ka", "க + உ = கு (குடை — kude, umbrella)"],
  ["கூ", "kū", "combo", "uyirmei-ka", "க + ஊ = கூ (கூடை — kūde, basket)"],
  ["கெ", "ke", "combo", "uyirmei-ka", "க + எ = கெ (கெட்ட — ketta, bad)"],
  ["கே", "kē", "combo", "uyirmei-ka", "க + ஏ = கே (கேள்வி — kēḷvi, question)"],
  ["கை", "kai", "combo", "uyirmei-ka", "க + ஐ = கை (கை — kai, hand)"],
  ["கொ", "ko", "combo", "uyirmei-ka", "க + ஒ = கொ (கொஞ்சம் — konjam, a little)"],
  ["கோ", "kō", "combo", "uyirmei-ka", "க + ஓ = கோ (கோவில் — kōvil, temple)"],
  ["கௌ", "kow", "combo", "uyirmei-ka", "க + ஔ = கௌ (கௌரவம் — kowravam)"],
  ["மா", "mā", "combo", "uyirmei-ma", "ம + ஆ = மா (மாடு — mādu, bullock)"],
  ["மி", "mi", "combo", "uyirmei-ma", "ம + இ = மி (மிட்டாய் — mittāi, sweets)"],
  ["மீ", "mī", "combo", "uyirmei-ma", "ம + ஈ = மீ (மீன் — mīn, fish)"],
  ["மு", "mu", "combo", "uyirmei-ma", "ம + உ = மு (முட்டை — mutte, egg)"],
  ["மூ", "mū", "combo", "uyirmei-ma", "ம + ஊ = மூ (மூணு — mūnu, three)"],
  ["வா", "vā", "combo", "uyirmei-va", "வ + ஆ = வா (வாங்க — vānga, come)"],
  ["வி", "vi", "combo", "uyirmei-va", "வ + இ = வி (விலை — vile, price)"],
  ["வீ", "vī", "combo", "uyirmei-va", "வ + ஈ = வீ (வீடு — vīdu, house)"],
  ["தா", "thā", "combo", "uyirmei-tha", "த + ஆ = தா (தான் — dhān, indeed)"],
  ["தி", "thi", "combo", "uyirmei-tha", "த + இ = தி (தினம் — dhinam, day)"],
  ["து", "thu", "combo", "uyirmei-tha", "த + உ = து (துண்டு — thundu, towel)"],
  ["தூ", "thū", "combo", "uyirmei-tha", "த + ஊ = தூ (தூரம் — dhūram, distance)"],
  ["பா", "pā", "combo", "uyirmei-pa", "ப + ஆ = பா (பால் — pāl, milk)"],
  ["பு", "pu", "combo", "uyirmei-pa", "ப + உ = பு (புது — pudhu, new)"],
  ["பூ", "pū", "combo", "uyirmei-pa", "ப + ஊ = பூ (பூ — pū, flower)"],
  ["நா", "nā", "combo", "uyirmei-na", "ந + ஆ = நா (நான் — nān, I)"],
  ["நீ", "nī", "combo", "uyirmei-na", "ந + ஈ = நீ (நீங்க — nīnga, you)"],
  ["நூ", "nū", "combo", "uyirmei-na", "ந + ஊ = நூ (நூறு — nūru, hundred)"],
  ["ழு", "ṛu", "combo", "uyirmei-zha", "ழ + உ = ழு (எழுது — eṛudhu, write)"],
];

export const TA_LETTERS: Letter[] = ROWS.map(([script, roman, kind, group, hint], i) => ({
  id: `ta.l.${i + 1}`,
  script,
  roman,
  kind,
  group,
  hint,
}));
