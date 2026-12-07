const CHAPTER_INDEX = [
  "கடவுள் வாழ்த்து", "வான் சிறப்பு", "நீத்தார் பெருமை", "அறன் வலியுறுத்தல்", "இல் வாழ்க்கை", "வாழ்க்கைத் துணைநலம்", "மக்கள் பேறு", "அன்பு உடைமை", "விருந்து ஓம்பல்", "இனியவை கூறல்", "செய்ந்நன்றி அறிதல்", "நடுவு நிலைமை", "அடக்கம் உடைமை", "ஒழுக்கம் உடைமை", "பிறன் இல் விழையாமை", "பொறை உடைமை", "அழுக்காறாமை", "வெஃகாமை", "புறம் கூறாமை", "பயன் இல சொல்லாமை", "தீவினை அச்சம்", "ஒப்புரவு அறிதல்", "ஈகை", "புகழ்", "அருள் உடைமை", "புலால் மறுத்தல்", "தவம்", "கூடா ஒழுக்கம்", "கள்ளாமை", "வாய்மை", "வெகுளாமை", "இன்னா செய்யாமை", "கொல்லாமை", "நிலையாமை", "துறவு", "மெய் உணர்தல்", "அவா அறுத்தல்", "ஊழ்", "இறை மாட்சி", "கல்வி", "கல்லாமை", "கேள்வி", "அறிவு உடைமை", "குற்றம் கடிதல்", "பெரியோரைத் துணைக்கோடல்", "சிற்றினம் சேராமை", "தெரிந்து செயல் வகை", "வலி அறிதல்", "காலம் அறிதல்", "இடன் அறிதல்", "தெரிந்து தெளிதல்", "தெரிந்து வினையாடல்", "சுற்றம் தழால்", "பொச்சாவாமை", "செங்கோன்மை", "கொடுங்கோன்மை", "வெருவந்த செய்யாமை", "கண்ணோட்டம்", "ஒற்றாடல்", "ஊக்கம் உடைமை", "மடி இன்மை", "ஆள்வினை உடைமை", "இடுக்கண் அழியாமை", "அமைச்சு", "சொல்வன்மை", "வினைத் தூய்மை", "வினைத் திட்பம்", "வினை செயல் வகை", "தூது", "மன்னரைச் சேர்ந்து ஒழுகல்", "குறிப்பு அறிதல்", "அவை அறிதல்", "அவை அஞ்சாமை", "நாடு", "அரண்", "பொருள் செயல் வகை", "படை மாட்சி", "படைச் செருக்கு", "நட்பு", "நட்பு ஆராய்தல்", "பழைமை", "தீ நட்பு", "கூடா நட்பு", "பேதைமை", "புல்லறிவாண்மை", "இகல்", "பகை மாட்சி", "பகைத் திறம் தெளிதல்", "உட்பகை", "பெரியோரைப் பிழையாமை", "பெண்வழிச் சேறல்", "வரைவின் மகளிர்", "கள் உண்ணாமை", "சூது", "மருந்து", "குடிமை", "மானம்", "பெருமை", "சான்றாண்மை", "பண்பு உடைமை", "நன்றி இல் செல்வம்", "நாண் உடைமை", "குடி செயல் வகை", "உழவு", "நல்குரவு", "இரவு", "இரவு அச்சம்", "கயமை", "தகையணங்கு உறுத்தல்", "குறிப்பு அறிதல்", "புணர்ச்சி மகிழ்தல்", "நலம் புனைந்து உரைத்தல்", "காதல் சிறப்பு உரைத்தல்", "நாணுத் துறவு உரைத்தல்", "அலர் அறிவுறுத்தல்", "பிரிவு ஆற்றாமை", "படர் மெலிந்து இரங்கல்", "கண் விதுப்பு அழிதல்", "பசப்புறு பருவரல்", "தனிப்படர் மிகுதி", "நினைந்தவர் புலம்பல்", "கனவு நிலை உரைத்தல்", "பொழுது கண்டு இரங்கல்", "உறுப்பு நலன் அழிதல்", "நெஞ்சொடு கிளத்தல்", "நிறை அழிதல்", "அவர் வயின் விதும்பல்", "குறிப்பு அறிவுறுத்தல்", "புணர்ச்சி விதும்பல்", "நெஞ்சொடு புலத்தல்", "புலவி", "புலவி நுணுக்கம்", "ஊடல் உவகை"
];

const TRIVIA_KNOWLEDGE = {
    "இயல்": "**திருக்குறள் இயல்கள் விவரம்:**\n\nதிருக்குறளில் மொத்தம் **9 இயல்கள்** உள்ளன:\n• **அறத்துப்பால் (4 இயல்கள்):** பாயிரவியல், இல்லறவியல், துறவறவியல், ஊழியல்\n• **பொருட்பால் (3 இயல்கள்):** அரசியல், அங்கவியல், ஒழிபியல்\n• **காமத்துப்பால் (2 இயல்கள்):** களவியல், கற்பியல்",
    "பால்": "**திருக்குறள் பால்கள் விவரம்:**\n\nதிருக்குறளில் மொத்தம் **3 பால்கள்** உள்ளன:\n1. **அறத்துப்பால்:** 38 அதிகாரங்கள் (குறள் 1 - 380)\n2. **பொருட்பால்:** 70 அதிகாரங்கள் (குறள் 381 - 1080)\n3. **காமத்துப்பால்:** 25 அதிகாரங்கள் (குறள் 1081 - 1330)",
    "எழுத்து": "**திருக்குறள் எழுத்துக்கள் புள்ளிவிவரம்:**\n\n• **மொத்த எழுத்துக்கள்:** **42,194**\n• **பயன்படுத்தப்பட்ட தமிழ் எழுத்துக்கள்:** **37**\n• **அதிகம் பயன்படுத்தப்பட்ட எழுத்து:** **'னி'** (1,705 முறை)\n• **பயன்படுத்தப்படாத ஒரே உயிர் எழுத்து:** **'ஔ'**\n• **முதல் எழுத்து:** **'அ'** (குறள் 1)\n• **கடைசி எழுத்து:** **'ன்'** (குறள் 1330)",
    "சொல்": "**திருக்குறள் சொல் மற்றும் சீர் புள்ளிவிவரங்கள்:**\n\n• **மொத்த சீர்கள் (Metrical Words / Seers):** **9,310 சீர்கள்** (1,330 குறள்கள் × 7 சீர்கள்)\n• **மொத்த சொற்கள் (Lexical / Grammatical Words):** **சுமார் 14,000 சொற்கள்** (சொல் புணர்ச்சிகளைப் பிரித்து இலக்கணப்படி கணக்கிடும்போது)\n• **ஒரு குறளுக்கு:** முதல் அடியில் 4 சீர்கள், இரண்டாம் அடியில் 3 சீர்கள் என மொத்தம் 7 சீர்கள்.",
    "அதிகாரம்": "**திருக்குறள் அதிகாரங்கள்:**\n\nதிருக்குறளில் மொத்தம் **133 அதிகாரங்கள்** உள்ளன. ஒவ்வொரு அதிகாரத்திற்கும் 10 குறள்கள் வீதம் மொத்தம் **1,330 குறட்பாக்கள்** உள்ளன.",
    "குறள்": "**திருக்குறள் பாடல்கள் அமைப்பு:**\n\nதிருக்குறளில் மொத்தம் **1,330 ஈரடி வெண்பாக்கள்** உள்ளன. முதல் அடியில் 4 சீர்களும், இரண்டாம் அடியில் 3 சீர்களும் என மொத்தம் 7 சீர்கள் கொண்டு அமைக்கப்பட்டவை.",
    "பெற்றோர்": "திருவள்ளுவரின் பெற்றோர் ஆதி மற்றும் பகவன் என்று நம்பப்படுகிறது.",
    "மனைவி": "திருவள்ளுவரின் மனைவி வாசுகி அம்மையார்.",
    "ஆண்டு": "திருக்குறள் முதன்முதலில் 1812-ம் ஆண்டு தஞ்சையில் அச்சிடப்பட்டது. திருவள்ளுவர் கி.மு. 31-ம் ஆண்டு பிறந்தவராகக் தமிழ்நாடு அரசால் ஏற்கப்பட்டுள்ளது.",
    "மொழிபெயர்ப்பு": "திருக்குறள் உலகளவில் 107-க்கும் மேற்பட்ட மொழிகளில் மொழிபெயர்க்கப்பட்டுள்ளது. ஆங்கிலத்தில் ஜி.யு. போப் முதன்முதலில் முழுமையாக மொழிபெயர்த்தார்.",
    "மலர்": "திருக்குறளில் இடம்பெற்றுள்ள மலர்கள்: அனிச்சம் மற்றும் குவளை.",
    "மரம்": "திருக்குறளில் இடம்பெற்றுள்ள மரங்கள்: பனை மற்றும் மூங்கில்.",
    "விதை": "திருக்குறளில் இடம்பெற்றுள்ள விதை: குன்றிமணி.",
    "பழம்": "திருக்குறளில் இடம்பெற்றுள்ள பழம்: நெருஞ்சிப்பழம்.",
    "தமிழ்": "'தமிழ்' என்ற சொல் திருக்குறளின் 1,330 பாடல்களுக்குள் எங்கும் பயன்படுத்தப்படவில்லை.",
    "கடவுள்": "'கடவுள்' என்ற சொல் திருக்குறள் பாடல்களுக்குள் இல்லை; அதிகாரத் தலைப்பில் மட்டுமே உள்ளது.",
    "தினம்": "திருவள்ளுவர் தினம் ஒவ்வோர் ஆண்டும் தை மாதம் 2-ம் நாள் (ஜனவரி 15 அல்லது 16) கொண்டாடப்படுகிறது.",
    "முதல்": "திருக்குறளின் முதல் குறள் 'அ' என்ற எழுத்தில் தொடங்குகிறது ('அகர முதல எழுத்தெல்லாம்...').",
    "கடைசி": "திருக்குறளின் கடைசி குறள் (1330) 'ன்' என்ற மெய்யெழுத்தில் முடிகிறது ('ஊடுதல் காமத்திற்கு இன்பம்...')."
};

import { findAthigaram, ALL_ATHIGARAMS } from './utils/athigaramsData.js';

// Unicode-aware Tamil stemmer and normalizer
export function normalizeTamil(text) {
  return (text || "").normalize('NFC').toLowerCase().replace(/[.,!?;:"\-_…·'`"“”‘’\s]+/g, ' ').trim();
}

export function getTamilStem(word) {
  let w = normalizeTamil(word);
  // Strip common Tamil nominal/verbal inflection suffixes & case markers (including sandhi glides ய்/வ்)
  w = w.replace(/(?:ங்களை|ங்கள்|த்தின்|த்தில்|த்தோடு|த்த|யின்|யால்|யில்|யை|யோடு|யுடன்|வின்|வால்|வில்|வின்றி|ுக்கு|ிற்கு|ற்கு|க்கு|ோடு|ுடன்|ின்|ில்|ால்|ம்|ன்|ு|்)$/, '');
  return w;
}

export const TRANSLITERATION_MAP = {
  'anbu': 'அன்பு',
  'anbil': 'அன்பு',
  'anbodu': 'அன்பு',
  'anbudaimai': 'அன்புடைமை',
  'aram': 'அறம்',
  'aran': 'அறம்',
  'porul': 'பொருள்',
  'inbam': 'இன்பம்',
  'kaamam': 'காமம்',
  'natpu': 'நட்பு',
  'kalvi': 'கல்வி',
  'arivu': 'அறிவு',
  'thuppu': 'துப்பு',
  'eegai': 'ஈகை',
  'pugazh': 'புகழ்',
  'arul': 'அருள்',
  'thavam': 'தவம்',
  'vaaimai': 'வாய்மை',
  'ozhukkam': 'ஒழுக்கம்',
  'porai': 'பொறை',
  'manam': 'மனம்',
  'kan': 'கண்',
  'marunthu': 'மருந்து',
  'ookkam': 'ஊக்கம்',
  'madi': 'மடி',
  'kaalam': 'காலம்',
  'irai': 'இறை',
  'pagai': 'பகை',
  'saandraanmai': 'சான்றாண்மை',
  'kayamai': 'கயமை',
  'panbu': 'பண்பு',
  'selvam': 'செல்வம்',
  'uzhavu': 'உழவு',
  'iravu': 'இரவு',
  'naan': 'நாண்',
  'thuravu': 'துறவு',
  'mei': 'மெய்',
  'avaa': 'அவா',
  'oozh': 'ஊழ்',
  'sol': 'சொல்',
  'soll': 'சொல்',
  'vinai': 'வினை',
  'vali': 'வலி',
  'sutram': 'சுற்றம்',
  'naadu': 'நாடு',
  'aran': 'அரண்',
  'padai': 'படை',
  'kadavul': 'கடவுள்',
  'mazhai': 'மழை',
  'thaai': 'தாய்',
  'thandhai': 'தந்தை',
  'illaram': 'இல்லறம்',
  'makkal': 'மக்கள்',
  'virundhu': 'விருந்து',
  'insoL': 'இன்சொல்',
  'nandri': 'நன்றி',
  'naduvu': 'நடுவு',
  'kindness': 'அருளுடைமை',
  'கிண்டன்ஸ்': 'அருளுடைமை',
  'கைண்ட்னஸ்': 'அருளுடைமை',
  'கிடன்ஸ்': 'அருளுடைமை',
  'guidance': 'வழிகாட்டல்',
  'speech': 'பேச்சு',
  'ஸ்பீச்': 'பேச்சு',
  'ஸ்பிச்': 'பேச்சு',
  'love': 'அன்பு',
  'education': 'கல்வி',
  'friendship': 'நட்பு',
  'truth': 'வாய்மை',
  'effort': 'முயற்சி',
  'discipline': 'ஒழுக்கம்',
  'compassion': 'அருளுடைமை',
  'charity': 'ஈகை',
  'gratitude': 'செய்ந்நன்றி',
  'patience': 'பொறையுடைமை',
  'mother': 'தாய்',
  'father': 'தந்தை',
  'teacher': 'ஆசிரியர்',
  'peace': 'அமைதி'
};

export const CONTEXTUAL_CORE_DATABASE = {
  // அன்பு (Love / Compassion / Affection)
  71: { word: 'அன்பு', meaning: 'உள்ளத்தில் அடைத்து வைக்க முடியாத, பிறர் துன்பம் கண்டு கண்ணீராகப் பொங்கி வழியும் தூய பாச உணர்வு.' },
  72: { word: 'அன்பு', meaning: 'தம் உடம்பையும் பொருளையும் பிறர்க்கு அர்ப்பணிக்கும் தன்னலமற்ற தியாகப் பண்பு (Selfless Devotion).' },
  73: { word: 'அன்பு', meaning: 'உயிரும் உடலும் கூடி வாழும் மானுடப் பிறவியின் தலையாய குறிக்கோளும் பயனாகும் வாழ்வியல் நெறி.' },
  74: { word: 'அன்பு', meaning: 'அனைவரிடமும் எல்லையற்ற உலகளாவிய நட்பையும் பாசத்தையும் உருவாக்கும் மூல வித்து.' },
  75: { word: 'அன்பு', meaning: 'இம்மை மறுமை இன்பங்களையும் பெருமைகளையும் வாரி வழங்கும் நல்வாழ்வின் அடித்தளம்.' },
  76: { word: 'அன்பு', meaning: 'அறவழியை மட்டுமல்லாமல், வீரத்தையும் தீமையை அழிக்கும் மறத்தையும் இயக்கும் உள்ளார்ந்த ஆற்றல்.' },
  77: { word: 'அன்பு', meaning: 'உயிரைக் காக்கும் எலும்பைப் போன்ற, வாழ்வின் அத்தியாவசிய ஆன்மப் பாதுகாப்பு (அன்பில்லாதவரை அறம் சுட்டு வருத்தும்).' },
  78: { word: 'அன்பு', meaning: 'மனதை வாழ வைக்கும் ஜீவ நதி — அன்பில்லாத அக வாழ்க்கை பாலைவனப் பட்டமரத்திற்கு ஒப்பானது.' },
  79: { word: 'அன்பு', meaning: 'புற உறுப்புகளுக்கு உண்மையான அழகையும் உயிரோட்டத்தையும் தரும் உள்ளத்து மெய்யுணர்வு.' },
  80: { word: 'அன்பு', meaning: 'உயிருள்ள மனித உடலை வெறும் எலும்புக் கூட்டிலிருந்து வேறுபடுத்தும் ஜீவ நாடி.' },

  // துப்பு (Rain / Sustenance / Water)
  12: { word: 'துப்பு', meaning: '1. உண்பவருக்கு உணவுப் பொருள்களை விளைவித்துத் தருதல், 2. பருகுவார்க்குத் தானே உணவாகி உதவுதல்.' },

  // அறம் (Virtue / Righteousness)
  31: { word: 'அறம்', meaning: 'மனிதனுக்குச் சிறப்பையும் உலகச் செல்வத்தையும் ஒருங்கே தரும் ஒப்பற்ற வாழ்வியல் நெறி.' },
  32: { word: 'அறம்', meaning: 'ஒருவனது ஆக்கத்திற்கு அறத்தை விடச் சிறந்ததும் இல்லை; அதை மறப்பதை விடக் கேடானதும் இல்லை.' },
  33: { word: 'அறம்', meaning: 'மனம், வாக்கு, காயம் என்னும் மூன்றாலும் இயன்றவரை இடைவிடாது செய்யப்படும் நற்செயல்கள்.' },
  34: { word: 'அறம்', meaning: 'மனதில் எவ்விதக் குற்றமும் அழுக்கும் இல்லாமல் தூய எண்ணத்தோடு வாழ்வதே தலையாய அறம்.' },
  35: { word: 'அறம்', meaning: 'அழுக்காறு (பொறாமை), அவா (பேராசை), வெகுளி (கோபம்), இன்னாச்சொல் (கடுஞ்சொல்) ஆகிய நான்கையும் நீக்கி வாழ்வது.' },

  // கல்வி (Education / True Learning)
  391: { word: 'கல்வி', meaning: 'குற்றமறக் கற்று, கற்ற கல்விக்குத் தக்கவாறு நன்னெறியில் நின்று வாழும் தூய அறிவு.' },
  392: { word: 'கல்வி', meaning: 'எண்ணும் எழுத்தும் ஆகிய இரு கண்களைப் போன்ற மனித வாழ்வின் பார்வைத்திறன்.' },
  393: { word: 'கல்வி', meaning: 'உண்மையான கண் போன்றது (கற்காதவரின் கண்கள் முகத்தில் உள்ள இரு புண்கள்).' },
  400: { word: 'கல்வி', meaning: 'ஒருவனுக்கு அழியாத ஒப்பற்ற சிறந்த செல்வம்.' },

  // நட்பு (Friendship)
  781: { word: 'நட்பு', meaning: 'அடைவதற்கு அரிய பாதுகாப்பு அரணாகவும், வினையை முடிக்கும் சிறந்த துணையாகவும் விளங்கும் உன்னத உறவு.' },
  782: { word: 'நட்பு', meaning: 'வளர்பிறை போல நாளுக்கு நாள் மேன்மேலும் வளரும் நற்பண்புடையோரின் உறவு.' },
  784: { word: 'நட்பு', meaning: 'முகம் மட்டும் மலர்வது நட்பன்று; உள்ளம் மலர்ந்து நெஞ்சார நேசிப்பதே உண்மையான நட்பு.' },
  788: { word: 'நட்பு', meaning: 'உடுக்கை இழந்தவன் கை போல, துன்பம் வந்த காலத்தில் விரைந்து சென்று உதவும் உடனடிப் பாதுகாப்பு.' },

  // ஒழுக்கம் (Discipline / Conduct)
  131: { word: 'ஒழுக்கம்', meaning: 'உயிரை விட மேலானதாகப் போற்றிக் காக்கப்பட வேண்டிய மனித மாண்பு.' },

  // வாய்மை (Truthfulness)
  291: { word: 'வாய்மை', meaning: 'மற்றவர்க்கு எள்முனையளவும் தீமை தராத நன்மையான சொற்களைப் பேசுவது.' },

  // மருந்து (Medicine / Health)
  941: { word: 'மருந்து', meaning: 'முன் உண்ட உணவு செரித்ததை அறிந்து அளவோடு உண்பதே உடலுக்கு மருந்தாகும்.' },

  // ஊக்கம் (Enthusiasm / Drive)
  591: { word: 'ஊக்கம்', meaning: 'ஒருவனுக்கு உண்மையான உடைமை உள்ளத்து ஊக்கமே; மற்ற செல்வங்கள் நிலைக்காது.' }
};

export function getContextualWordMeaning(kural, targetWord) {
  if (!kural) return null;

  let queryWord = (targetWord || "").trim();
  if (!queryWord) return null;

  // Check Transliteration
  const lowerQuery = queryWord.toLowerCase();
  if (TRANSLITERATION_MAP[lowerQuery]) {
    queryWord = TRANSLITERATION_MAP[lowerQuery];
  }

  // 1. Direct match in curated high-value database
  if (CONTEXTUAL_CORE_DATABASE[kural.Number]) {
    const entry = CONTEXTUAL_CORE_DATABASE[kural.Number];
    const entryStem = getTamilStem(entry.word);
    const queryStem = getTamilStem(queryWord);
    if (entry.word.includes(queryWord) || queryWord.includes(entry.word) || (entryStem && entryStem === queryStem)) {
      return {
        word: entry.word,
        meaning: entry.meaning,
        source: 'curated'
      };
    }
  }

  // 2. Dynamic Semantic NLP Extraction from Scholar Commentaries (mv, sp, mk)
  const normTarget = normalizeTamil(queryWord);
  const stem = getTamilStem(queryWord);

  const commentaries = [
    { author: 'mv', text: kural.mv },
    { author: 'sp', text: kural.sp },
    { author: 'mk', text: kural.mk }
  ].filter(c => c.text && typeof c.text === 'string');

  if (commentaries.length === 0 && kural.explanation) {
    return {
      word: queryWord,
      meaning: kural.explanation,
      source: 'explanation'
    };
  }

  // Find sentences/clauses containing the target word or stem
  for (const { text } of commentaries) {
    const rawClauses = text.split(/[.;!?]/).map(s => s.trim()).filter(s => s.length > 5);
    
    // Look for definition-style patterns
    for (const clause of rawClauses) {
      const normClause = normalizeTamil(clause);
      if (normClause.includes(normTarget) || (stem.length >= 2 && normClause.includes(stem))) {
        // Clean and refine the clause
        let refined = clause
          .replace(/^\((.*?)\)\s*/, '')
          .replace(/^(ஆகையால்|ஆதலால்|எனவே|ஆனால்|மேலும்|அதாவது)\s*,?\s*/i, '')
          .trim();

        if (refined.length > 15) {
          return {
            word: queryWord,
            meaning: refined,
            source: 'commentary'
          };
        }
      }
    }
  }

  // Fallback: If no single clause isolated, use the concise commentary directly
  const fallback = kural.mv || kural.sp || kural.mk || kural.Translation;
  return {
    word: queryWord,
    meaning: fallback,
    source: 'full-commentary'
  };
}

// 1. Specific Athigaram Lookup (Exact, sandhi, English/Tamil by name or number)
export function getAthigaramDetails(query, dataset) {
    if (!query || !dataset) return null;
    const athigaram = findAthigaram(query);
    if (!athigaram) return null;

    const start = (athigaram.n - 1) * 10 + 1;
    const end = athigaram.n * 10;
    const kurals = dataset.filter(k => k.Number >= start && k.Number <= end);

    return {
        chapterNumber: athigaram.n,
        chapterName: athigaram.name,
        chapterEnglish: athigaram.en,
        transliteration: athigaram.trans,
        paal: athigaram.paal,
        paalEn: athigaram.paalEn,
        iyal: athigaram.iyal,
        iyalEn: athigaram.iyalEn,
        startKural: start,
        endKural: end,
        kurals: kurals
    };
}

// 2. Exact Word Count in a Specific Kural (e.g. குறள் 12ல் 'துப்பு' எத்தனை முறை வந்துள்ளது?)
export function getKuralWordOccurrences(query, dataset) {
  if (!query || !dataset) return null;
  const clean = normalizeTamil(query);

  const kuralMatch = clean.match(/(?:குறள்|kural|verse)\s*[:\-\s]*(\d+)/i) || clean.match(/(\d+)\s*(?:வது|ஆம்)?\s*(?:குறள்|kural)/i);
  if (!kuralMatch) return null;

  const isCountQuery = ['எத்தனை', 'முறை', 'count', 'times', 'occur', 'appear'].some(w => clean.includes(w));
  if (!isCountQuery) return null;

  const kuralNum = parseInt(kuralMatch[1], 10);
  if (kuralNum < 1 || kuralNum > 1330) return null;

  const kural = dataset.find(k => k.Number === kuralNum);
  if (!kural) return null;

  let targetWord = '';
  const quotedMatch = query.match(/['"“‘](.*?)['"”’]/);
  if (quotedMatch && quotedMatch[1].trim()) {
    targetWord = quotedMatch[1].trim();
  } else {
    // Extract word token before 'என்ற சொல்' or 'எத்தனை'
    const wordPattern = clean.match(/([^\s]+)\s*(?:என்ற\s*சொல்|சொல்|வார்த்தை|எத்தனை)/);
    if (wordPattern && wordPattern[1] && !wordPattern[1].includes('குறள்') && !wordPattern[1].match(/^\d+$/)) {
      targetWord = wordPattern[1];
    }
  }

  if (!targetWord || targetWord.length < 2) return null;

  const normTarget = normalizeTamil(targetWord);
  const stem = getTamilStem(targetWord);
  const seers = `${kural.Line1} ${kural.Line2}`.trim().split(/\s+/);
  
  const matches = [];
  seers.forEach((seer, idx) => {
    const normSeer = normalizeTamil(seer);
    if (normSeer.includes(normTarget) || (stem.length >= 2 && normSeer.includes(stem))) {
      matches.push({ seerNum: idx + 1, word: seer });
    }
  });

  return {
    kural,
    targetWord,
    count: matches.length,
    matches,
    explanation: kural.mv || kural.sp || kural.mk
  };
}

// 3. Exact Word Frequency in Entire Thirukkural Corpus (e.g. 'அறம்' என்ற சொல் திருக்குறளில் மொத்தம் எத்தனை முறை வருகிறது?)
export function getCorpusWordFrequency(query, dataset) {
  if (!query || !dataset) return null;
  const clean = normalizeTamil(query);

  const isCorpusQuery = ['திருக்குறளில்', 'மொத்தம்', 'முழுவதும்', 'எல்லா', 'முழுக்க', 'entire', 'whole', 'total', 'all'].some(w => clean.includes(w));
  const isCountQuery = ['எத்தனை முறை', 'எத்தனை', 'முறை', 'times', 'occur', 'appear', 'count', 'frequency', 'எத்தனை குறள்'].some(w => clean.includes(w));

  if (!isCountQuery && !isCorpusQuery) return null;

  let targetWord = '';
  const quotedMatch = query.match(/['"“‘](.*?)['"”’]/);
  if (quotedMatch && quotedMatch[1].trim()) {
    targetWord = quotedMatch[1].trim();
  } else {
    const match = clean.match(/(?:சொல்|வார்த்தை|word)?\s*['"“‘]?([^\s]+)['"”’]?\s*(?:என்ற\s*சொல்|என்ற\s*வார்த்தை|சொல்|எத்தனை\s*முறை|எத்தனை)/);
    if (match && match[1] && !['திருக்குறளில்', 'குறள்', 'மொத்தம்', 'எத்தனை', 'முழுவதும்'].includes(match[1])) {
      targetWord = match[1];
    }
  }

  if (!targetWord || targetWord.length < 2) return null;

  const normTarget = normalizeTamil(targetWord);
  const stem = getTamilStem(targetWord);

  let exactWordCount = 0;
  let rootOccurrences = 0;
  const matchingKurals = [];
  let aramCount = 0, porulCount = 0, inbamCount = 0;

  for (const k of dataset) {
    const seers = `${k.Line1} ${k.Line2}`.trim().split(/\s+/);
    let countInKural = 0;
    const kuralMatches = [];

    for (const s of seers) {
      const ns = normalizeTamil(s);
      if (ns === normTarget || ns.startsWith(normTarget)) {
        exactWordCount++;
      }
      if (ns.includes(normTarget) || (stem.length >= 2 && ns.includes(stem))) {
        countInKural++;
        rootOccurrences++;
        kuralMatches.push(s);
      }
    }

    if (countInKural > 0) {
      if (k.Number <= 380) aramCount++;
      else if (k.Number <= 1080) porulCount++;
      else inbamCount++;
      matchingKurals.push({ ...k, matchCount: countInKural, matchedWords: kuralMatches });
    }
  }

  if (rootOccurrences === 0 && !isCorpusQuery) return null;

  return {
    targetWord,
    stem,
    exactWordCount,
    rootOccurrences,
    totalKurals: matchingKurals.length,
    aramCount,
    porulCount,
    inbamCount,
    firstKural: matchingKurals[0],
    lastKural: matchingKurals[matchingKurals.length - 1],
    matchingKurals: matchingKurals.slice(0, 10)
  };
}

// 4. Same Word in Different Meanings (சொல் பின்வரு நிலையணி / சிலேடை)
export function getPolysemyKurals(query, dataset) {
  if (!query) return null;
  const clean = normalizeTamil(query);

  const polysemyKeywords = [
    'ஒரே சொல்', 'ஒரே வார்த்தை', 'வெவ்வேறு பொருள்', 'வெவ்வேறு பொருளில்',
    'பல பொருள்', 'பின்வரு நிலையணி', 'சொல் பின்வரு நிலையணி', 'பொருள்பின்வரு',
    'same word', 'different meaning', 'different meanings', 'multiple meanings',
    'homonym', 'polysemy'
  ];

  const isPolysemy = polysemyKeywords.some(kw => clean.includes(kw));
  if (!isPolysemy) return null;

  const POLYSEMY_MASTER = [
    {
      kuralNumber: 12,
      word: "துப்பு (5 முறை)",
      figureOfSpeech: "சொல் பின்வரு நிலையணி",
      meaningBreakdown: [
        "1. துப்பார்க்குத் = உண்பவருக்கு (உணவு உண்பவர்)",
        "2. துப்பாய = நல்ல / நன்மையான சுவைமிக்க உணவு",
        "3. துப்பாக்கித் = உணவுப் பொருள்களை உற்பத்தி செய்து உண்டாக்கி",
        "4. துப்பார்க்குத் = உண்பவர்களுக்கு",
        "5. துப்பாய = தானும் ஓர் உணவாகிப் பயன்படுவது மழை"
      ]
    },
    {
      kuralNumber: 350,
      word: "பற்று (6 முறை)",
      figureOfSpeech: "சொல் பின்வரு நிலையணி",
      meaningBreakdown: [
        "1. பற்றுக = பற்றிக்கொள்க (இறுகப் பிடி)",
        "2. பற்றற்றான் = எதிலும் பற்று (ஆசை) இல்லாத இறைவன்",
        "3. பற்றினை = அவனது திருவருள் பற்றை",
        "4. அப்பற்றைப் பற்றுக = அந்தப் பற்றை உறுதியாகப் பிடித்துக்கொள்க",
        "5. பற்று விடற்கு = உலகப் பற்றுக்களையும் ஆசைகளையும் விடுவதற்காக"
      ]
    },
    {
      kuralNumber: 642,
      word: "ஆக்கம், கேடு, சொல்",
      figureOfSpeech: "சொற்பொருள் பின்வரு நிலையணி",
      meaningBreakdown: [
        "ஒருவரது சொல்லால் ஆக்கமும் (நன்மையும்), சொல்லாலேயே கேடும் (தீமையும்) உண்டாகும் என்பதால், பேசும் சொல்லில் சோர்வு ஏற்படாமல் காக்க வேண்டும்."
      ]
    },
    {
      kuralNumber: 1007,
      word: "செல்வம்",
      figureOfSpeech: "சொற்பொருள் பின்வரு நிலையணி",
      meaningBreakdown: [
        "வறியவருக்கு கொடுத்து உதவாதவனுடைய செல்வம், பேரழகி ஒருத்தி எவரையும் மணக்காமல் தனியே வாழ்ந்து முதுமையடைவது போன்றது."
      ]
    }
  ];

  const matched = POLYSEMY_MASTER.map(item => {
    const k = dataset.find(dk => dk.Number === item.kuralNumber);
    return { ...k, ...item };
  }).filter(Boolean);

  return matched;
}

const OFF_TOPIC_RESPONSE = `**வணக்கம்!**\n\nநான் **திருக்குறள் மற்றும் திருவள்ளுவர் வாழ்வியல் நெறிகளுக்கு** மட்டுமே பதிலளிக்கும் பிரத்யேக AI ஆய்வாளர் (Thirukkural AI Scholar) ஆவேன்.\n\nகணினி நிரலாக்கம் (Coding), மென்பொருள் உருவாக்கம் அல்லது திருக்குறள் சாராத பொதுவான தலைப்புகளுக்கு என்னால் பதிலளிக்க இயலாது.\n\n**என்னிடம் நீங்கள் கேட்கக்கூடியவை:**\n• திருக்குறள் மற்றும் அதிகாரங்களின் தேடல் / விளக்கம்\n• குறிப்பிட்ட சொற்களின் பொருள், தோற்றங்கள் மற்றும் பயன்பாடு\n• பரிமேலழகர், மு.வ, சாலமன் பாப்பையா, கலைஞர் உரைகள்\n• அன்பு, நட்பு, கல்வி, அறம் போன்ற வாழ்வியல் வழிகாட்டல்கள்`;

function isOffTopicQuery(query) {
    if (!query) return false;
    const q = query.toLowerCase();

    // If it is a speech request or philosophical/moral life query, it is 100% IN-DOMAIN
    if (isSpeechRequest(query) || isSpeechRequest(q)) {
        return false;
    }

    // Specific Thirukkural contextual keywords (if present, do not block unless it asks for code)
    const kuralIndicators = [
        'குறள்', 'திருக்குறள்', 'வள்ளுவர்', 'திருவள்ளுவர்', 'அதிகாரம்', 'பால்', 'இயல்', 'உரை', 
        'மு.வ', 'சாலமன்', 'கலைஞர்', 'பரிமேலழகர்', 'பொருள் விளக்கம்', 'வாழ்வியல் நெறி',
        'kural', 'thirukkural', 'valluvar', 'athigaram', 'kindness', 'கிண்டன்ஸ்', 'கைண்ட்னஸ்',
        'love', 'அன்பு', 'கல்வி', 'அறம்', 'நட்பு', 'ஒழுக்கம்', 'வாய்மை'
    ];
    const isKuralRelated = kuralIndicators.some(kw => q.includes(kw));

    // Explicit Coding / Programming / Software / General Off-Topic keywords
    const codingKeywords = [
        'code', 'coding', 'script', 'program', 'programming', 'software', 'developer', 'development',
        'website', 'webpage', 'app', 'application', 'function', 'algorithm', 'backend', 'frontend',
        'database', 'sql', 'api', 'json', 'html', 'css', 'javascript', 'js', 'python', 'java', 'c++', 'c#',
        'php', 'flask', 'django', 'react', 'angular', 'vue', 'node', 'nodejs', 'express', 'tailwind', 'bootstrap',
        'மலைப்பாம்பு', 'நிரல்', 'நிரலாக்கம்', 'குறியீடு', 'புரோகிராமிங்', 'இணையதள'
    ];

    const hasCodingKeyword = codingKeywords.some(kw => q.includes(kw));

    if (hasCodingKeyword) {
        return true;
    }

    if (!isKuralRelated) {
        const generalOffTopic = [
            'recipe', 'cook', 'biryani', 'movie', 'film', 'review', 'weather', 'cricket', 'football', 'match', 'score',
            'சமையல்', 'திரைப்படம்', 'வானிலை', 'விளையாட்டு'
        ];
        if (generalOffTopic.some(kw => q.includes(kw))) {
            return true;
        }
    }

    return false;
}

function stripForeignScripts(text) {
    if (!text || typeof text !== 'string') return text;
    // Strip stray non-Tamil Indic (Devanagari/Hindi, Bengali, Gujarati, Gurmukhi, Oriya, Telugu, Kannada, Malayalam),
    // Thai, Arabic, and CJK tokens while keeping Tamil (U+0B80-U+0BFF), ASCII, and newlines intact.
    return text
        .replace(/[\u0600-\u06FF\u0900-\u0B7F\u0C00-\u0E7F\u4E00-\u9FFF]+/g, '')
        .replace(/[^\S\r\n]{2,}/g, ' ')
        .trim();
}

function sanitizeResponse(rawAnswer) {
    if (!rawAnswer) return rawAnswer;
    
    // If response contains markdown code blocks or programming syntax, reject immediately
    const codeBlockRegex = /```[\s\S]*?```/i;
    const programmingSyntaxRegex = /(?:def\s+[a-zA-Z_]|import\s+[a-zA-Z_]|from\s+[a-zA-Z_]|app\.route|public\s+class|<html|<script|console\.log|function\s*\(|var\s+[a-zA-Z_]|const\s+[a-zA-Z_]|let\s+[a-zA-Z_]|SELECT\s+.*\s+FROM)/i;

    if (codeBlockRegex.test(rawAnswer) || programmingSyntaxRegex.test(rawAnswer)) {
        return OFF_TOPIC_RESPONSE;
    }

    return stripForeignScripts(rawAnswer);
}

export function parseUraiRequestFields(text) {
    if (!text || typeof text !== 'string') return {};
    const extractField = (labelRegex) => {
        const re = new RegExp(`(?:\\*\\*)?${labelRegex}(?:\\*\\*)?\\s*[:：-]\\s*(?:\\*\\*)?\\s*([^\\n]+)`, 'i');
        const m = text.match(re);
        return m && m[1] ? m[1].replace(/\*\*/g, '').replace(/^\[|\]$/g, '').trim() : '';
    };

    const topic = extractField('தலைப்பு');
    const context = extractField('உரையாற்றும்\\s*சூழல்');
    const purpose = extractField('பேச்சின்\\s*நோக்கம்');
    const audience = extractField('பார்வையாளர்கள்');
    let duration = extractField('உரையின்\\s*கால\\s*அளவு');

    if (!duration) {
        const durMatch = text.match(/(\b(?:3|5|10)\b)\s*(?:நிமிட(?:ங்கள்|ம்)?|min(?:ute)?s?)/i);
        if (durMatch) {
            duration = `${durMatch[1]} நிமிடங்கள்`;
        }
    }

    const durationMins = parseInt((duration || '').match(/\d+/)?.[0] || '5', 10);
    return {
        topic,
        context,
        purpose,
        audience,
        duration: duration || `${durationMins} நிமிடங்கள்`,
        durationMins: [3, 5, 10].includes(durationMins) ? durationMins : (durationMins <= 3 ? 3 : durationMins >= 8 ? 10 : 5)
    };
}

export function detectCreativeMode(query) {
    if (!query || typeof query !== 'string') return null;
    const q = query.toLowerCase();

    // 0. Structured Urai request takes top priority (avoid false speech match on 'பேச்சின் நோக்கம்' / 'மேடைப் பேச்சு நடையில்')
    if (
        q.includes('உரை உருவாக்குவதற்கான கோரிக்கை') ||
        (q.includes('உரையாற்றும் சூழல்') && q.includes('பேச்சின் நோக்கம்'))
    ) {
        return 'urai';
    }

    // 1. Kavithai (Poetry) — includes common trailing-vowel typos like 'கவித'
    const kavithaiMatch = [
        'கவிதை', 'மரபுக்கவிதை', 'புதுக்கவிதை', 'ஹைக்கூ'
    ].some(kw => q.includes(kw))
        || /(?:^|[\s,'"])(?:கவித|கவி)(?:$|[\s,.'"?])/i.test(q)
        || /\b(?:kavithai|kavidhai|kavitha|poem|poetry)\b/i.test(q);
    if (kavithaiMatch) return 'kavithai';

    // 2. Katturai (Essay) — includes 'கட்டுர'
    const katturaiMatch = [
        'கட்டுரை'
    ].some(kw => q.includes(kw))
        || /(?:^|[\s,'"])கட்டுர(?:$|[\s,.'"?])/i.test(q)
        || /\b(?:katturai|katurai|essay|article)\b/i.test(q);
    if (katturaiMatch) return 'katturai';

    // 3. Stage Speech — includes 'மேடைப் பேச்ச' / 'பேச்ச' typos
    const speechKeywords = [
        'மேடைப் பேச்சு', 'மேடை பேச்சு', 'மேடைப்பேச்சு', 'மேடைப் பேச்ச', 'மேடை பேச்ச', 'மேடைப்பேச்ச',
        'பேச்சுப் போட்டி', 'பேச்சுப்போட்டி', 'சொற்பொழிவு', 'சொற்ப்பொழிவு', 'உரையாற்ற', 'பேச வேண்டும்',
        'பேச்சு தயார்', 'பேசுங்கள்', 'பேசுக', 'உரையாற்றுக',
        'பேச்சு', 'ஸ்பீச்', 'ஸ்பிச்', 'ஸ்பீச்ச்', 'ஸ்பீச்ச', 'எ ஸ்பீச்', 'ஒரு ஸ்பீச்',
        'speech', 'speach', 'oratory', 'stage speech', 'speech on', 'talk on', 'elocution', 'speech about', 'speech for', 'write a speech',
        'give me a speech', 'give a speech', 'give me speech', 'prepare a speech', 'speech guidance',
        'குறள் சேர்த்து', 'குறள்களை இணைத்து', 'குறள் சேர்க்க', 'add kural', 'insert kural', 'enhance speech'
    ];
    if (
        speechKeywords.some(kw => q.includes(kw))
        || /(?:^|[\s,'"])பேச்ச(?:ு|ை|ில்|ுக்கு|ுக்|ா)?(?:$|[\s,.'"?])/i.test(q)
    ) {
        return 'speech';
    }

    // 4. Urai (Spoken Tamil Stage Discourse / Urai)
    const uraiMatch = [
        'மேடை உரை', 'மேடை உர', 'இலக்கிய உரை', 'விளக்க உரை', 'பொழிப்புரை', 'பொருளுரை', 'கருத்துரை', 'சிறப்புரை', 'உரை தயார்'
    ].some(kw => q.includes(kw))
        || /(?:^|[\s,'"])உரைய?(?:கள்|ும்|ை|பற்றி|தயார்|எழுது|தாருங்கள்|வேண்டும்)?(?:$|[\s,.'"?])/i.test(q)
        || /\b(?:urai|discourse)\b/i.test(q);
    if (uraiMatch) return 'urai';

    return null;
}

export function isSpeechRequest(query) {
    return detectCreativeMode(query) !== null;
}

export function isEnhanceSpeechRequest(query) {
    if (!query) return false;
    const q = query.toLowerCase();
    const enhanceKeywords = [
        'குறள் சேர்த்து', 'குறள்களை இணைத்து', 'குறள் சேர்க்க', 'add kural', 'insert kural', 
        'enhance speech', 'இந்த உரையில்', 'இவ்வுரையில்', 'என் பேச்சில்', 'vibe'
    ];
    return enhanceKeywords.some(kw => q.includes(kw)) || (query.length > 120 && (q.includes('குறள்') || q.includes('kural')));
}

export function detectCreativeContentType(text) {
    if (!text || typeof text !== 'string') return null;
    if (text.includes('செந்தமிழ் கவிதை:') || text.includes('திருக்குறள் கவிதை:')) return 'kavithai';
    if (text.includes('செந்தமிழ் கட்டுரை:') || text.includes('திருக்குறள் கட்டுரை:')) return 'katturai';
    if (text.includes('மேடை உரை:') || text.includes('இலக்கிய உரை:') || text.includes('திருக்குறள் உரை:')) return 'urai';
    if (
        text.includes('செந்தமிழ் மேடைப் பேச்சு') ||
        text.includes('மேடைப் பேச்சு') ||
        text.includes('மேடை பேச்சு') ||
        text.includes('மேடைப்பேச்சு') ||
        text.includes('திருக்குறள் மேற்கோள்களுடன் கூடிய உரை') ||
        text.includes('அவையடக்கம் & தொடக்க வணக்கம்') ||
        text.includes('நிறைவுரை: நன்றி, வணக்கம்') ||
        text.includes('எழுச்சியூட்டும் நிறைவுரை')
    ) {
        return 'speech';
    }
    return null;
}

export function isSpeechContent(text) {
    return detectCreativeContentType(text) !== null;
}

const CREATIVE_STOP_WORDS = new Set([
    'திருக்குறள்', 'thirukkural', 'kural', 'குறள்', 'பற்றி', 'பற்றிய', 'குறித்து', 'குறித்த',
    'அடிப்படையில்', 'ஒரு', 'என்னும்', 'என்ற', 'என', 'என்று', 'தலைப்பில்', 'தலைப்பு',
    'எனக்கு', 'தருக', 'தாருங்கள்', 'எழுதுக', 'எழுதுங்கள்', 'எழுது', 'வேண்டும்', 'கொடுங்கள்',
    'உள்ள', 'கொண்ட', 'மேடை', 'மேடைப்', 'பேச்சு', 'இலக்கிய', 'விளக்க', 'உரை',
    'கவிதை', 'மரபுக்கவிதை', 'புதுக்கவிதை', 'கட்டுரை', 'தயார்', 'செய்து',
    'give', 'me', 'a', 'an', 'the', 'on', 'about', 'for', 'of', 'with', 'in', 'to', 'and',
    'from', 'based', 'write', 'create', 'make', 'generate', 'prepare', 'topic', 'titled', 'title',
    'speech', 'urai', 'kavithai', 'kavidhai', 'kavitha', 'poem', 'poetry', 'katturai', 'essay', 'article', 'discourse'
]);

const CREATIVE_CONCEPT_CHAPTERS = [
    { keys: ['imagination', 'கற்பனை', 'creativity', 'creative', 'படைப்பாற்றல்', 'dream', 'dreams', 'கனவு', 'vision', 'தொலைநோக்கு', 'thought', 'thoughts', 'எண்ணம்', 'சிந்தனை', 'mind', 'உள்ளம்', 'மனம்', 'idea', 'ideas'], chapters: [60, 67, 43, 46], preferredKurals: [596, 666, 34, 421] },
    { keys: ['success', 'வெற்றி', 'achievement', 'சாதனை', 'goal', 'இலக்கு', 'ambition', 'effort', 'முயற்சி', 'hard work', 'உழைப்பு', 'perseverance'], chapters: [62, 60, 67, 49], preferredKurals: [611, 596, 666, 484] },
    { keys: ['confidence', 'தன்னம்பிக்கை', 'courage', 'தைரியம்', 'வீரம்', 'bravery', 'strength', 'வலிமை', 'resilience'], chapters: [60, 63, 48, 78], preferredKurals: [591, 621, 471, 596] },
    { keys: ['leadership', 'leader', 'தலைமை', 'governance', 'ஆட்சி', 'politics', 'அரசியல்', 'king', 'மன்னன்'], chapters: [39, 55, 64, 65] },
    { keys: ['time', 'நேரம்', 'காலம்', 'punctuality'], chapters: [49, 50, 61] },
    { keys: ['nature', 'இயற்கை', 'environment', 'சுற்றுச்சூழல்', 'rain', 'மழை', 'water', 'தண்ணீர்', 'farming', 'agriculture', 'விவசாயம்'], chapters: [2, 104] },
    { keys: ['happiness', 'மகிழ்ச்சி', 'joy', 'peace', 'அமைதி', 'stress', 'மனஅமைதி', 'calm'], chapters: [31, 35, 37, 16] },
    { keys: ['youth', 'இளைஞர்', 'student', 'students', 'மாணவர்', 'மாணவர்கள்', 'technology', 'தொழில்நுட்பம்', 'science', 'அறிவியல்', 'future', 'எதிர்காலம்'], chapters: [40, 42, 43, 60, 62] },
    { keys: ['women', 'woman', 'பெண்', 'family', 'குடும்பம்', 'mother', 'தாய்', 'father', 'தந்தை', 'parents', 'பெற்றோர்'], chapters: [5, 6, 7] },
    { keys: ['wealth', 'money', 'செல்வம்', 'பணம்', 'business', 'தொழில்', 'commerce', 'வணிகம்'], chapters: [76, 101, 23] },
    { keys: ['character', 'ஒழுக்கம்', 'honesty', 'நேர்மை', 'humility', 'அடக்கம்', 'kindness', 'இரக்கம்', 'compassion'], chapters: [14, 30, 13, 25] }
];

function formatCreativeResponse(rawText, mode, topic, kurals = []) {
    if (!rawText) return rawText;

    // 1. Remove any stray non-Tamil foreign script tokens (Hindi/Devanagari, Bengali, Arabic, Thai, etc.)
    let text = stripForeignScripts(rawText);

    // 2. Ensure bold format title at the top if Gemini omitted it
    const TITLE_PREFIX = {
        speech: 'செந்தமிழ் மேடைப் பேச்சு',
        urai: 'மேடை உரை',
        kavithai: 'செந்தமிழ் கவிதை',
        katturai: 'செந்தமிழ் கட்டுரை'
    };
    const expectedPrefix = TITLE_PREFIX[mode] || TITLE_PREFIX.speech;
    const firstLine = (text.split(/\r?\n/).find(l => l.trim()) || '').replace(/\*\*/g, '').trim();
    const hasFormatTitle = /^(?:செந்தமிழ்\s*மேடைப்?\s*பேச்சு|மேடைப்?\s*பேச்சு|மேடை\s*உரை|இலக்கிய\s*உரை|செந்தமிழ்\s*கவிதை|திருக்குறள்\s*கவிதை|செந்தமிழ்\s*கட்டுரை|திருக்குறள்\s*கட்டுரை)\s*[:：]/i.test(firstLine);

    if (!hasFormatTitle) {
        const cleanTitle = cleanCreativeTopic(topic);
        text = `**${expectedPrefix}: ${cleanTitle}**\n\n${text}`;
    } else if (!text.split(/\r?\n/)[0].trim().startsWith('**')) {
        const lines = text.split(/\r?\n/);
        lines[0] = `**${lines[0].replace(/^#+\s*/, '').replace(/\*\*/g, '').trim()}**`;
        text = lines.join('\n');
    }

    // 3. Ensure lines containing exact Kural verses from context are formatted as bold blockquotes (>)
    const norm = (s) => normalizeTamil(s).replace(/\s+/g, ' ').trim();
    const kuralLineSet = new Set();
    for (const k of kurals) {
        const l1 = norm(k.Line1);
        const l2 = norm(k.Line2);
        if (l1.length >= 6) kuralLineSet.add(l1);
        if (l2.length >= 6) kuralLineSet.add(l2);
    }

    const formattedLines = text.split(/\r?\n/).map(line => {
        const trimmed = line.trim();
        if (!trimmed || /^>\s*/.test(trimmed)) return line;
        const strippedForMatch = norm(trimmed.replace(/\(?(?:குறள்|kural).*$/i, ''));
        for (const kl of kuralLineSet) {
            if (strippedForMatch.includes(kl)) {
                const cleanQuote = trimmed.replace(/\*\*/g, '');
                return `> **${cleanQuote}**`;
            }
        }
        return line;
    });

    return formattedLines.join('\n');
}

function cleanCreativeTopic(topic) {
    return (topic || '')
        .replace(/(?:திருக்குறள்|thirukkural|பற்றிய|பற்றி|குறித்த|குறித்து|அடிப்படையில்|ஒரு|என்னும்|என்ற|என|தலைப்பில்|தலைப்பு|எனக்கு|தாருங்கள்|தருக|எழுதுங்கள்|எழுதுக|எழுது|வேண்டும்|கொடுங்கள்|மேடைப்|மேடை|பேச்சு|பேச்ச|இலக்கிய|விளக்க|பொழிப்புரை|பொருளுரை|கருத்துரை|சிறப்புரை|உரை|மரபுக்கவிதை|புதுக்கவிதை|கவிதை|கவித|கட்டுரை|கட்டுர|தயார்|செய்து|speech|speach|urai|kavithai|kavidhai|kavitha|poem|poetry|katturai|katurai|essay|article|discourse|give|me|write|titled|title|topic|on|about|for|the)+/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim() || 'வாழ்வியல் நெறிகள்';
}

export function buildDeterministicTamilSpeech(topic, kurals) {
    const title = cleanCreativeTopic(topic);
    
    let speech = `**செந்தமிழ் மேடைப் பேச்சு: ${title}**\n\n` +
                 `**அவையடக்கம் & தொடக்க வணக்கம்:**\n` +
                 `அவைக்கு முதற்கண் என் பணிவான செந்தமிழ் வணக்கங்கள்!\n` +
                 `மேடையில் வீற்றிருக்கும் அறிஞர் பெருமக்களே, நடுவர் பெருந்தகைகளே, என் நெஞ்சில் குடியிருக்கும் தமிழன்பர்களே!\n\n` +
                 `இன்றைய நன்னாளில், **"${title}"** என்ற உன்னதமான தலைப்பில் சில சிந்தனைகளை உங்கள் முன் வைப்பதில் மட்டற்ற மகிழ்ச்சியும் பெருமிதமும் அடைகிறேன்.\n\n` +
                 `**முன்னுரை:**\n` +
                 `மனிதன் விலங்கினத்தினின்று வேறுபட்டு, பண்பட்ட சமூகமாக வாழ்வதற்கு வழிகாட்டும் கலங்கரை விளக்கம் தான் நன்னெறி. அத்தகைய வாழ்வியல் நெறியை இரண்டாயிரத்து நூறு ஆண்டுகளுக்கு முன்பே உலகுக்குத் தந்தவர் தெய்வப்புலவர் திருவள்ளுவர். உலகப் பொதுமறையாம் திருக்குறளின் வெளிச்சத்தில் நாம் ${title} பற்றிச் சிந்திப்பது காலத்தின் கட்டாயமாகும்.\n\n` +
                 `**மையக் கருத்து & குறள் மணிமாலை:**\n\n`;

    kurals.slice(0, 3).forEach((k, idx) => {
        speech += `**சிந்தனை ${idx + 1}:**\n` +
                  `வள்ளுவப் பேராசான் இக்கருத்தை மிகத் தெளிவாக எடுத்துரைக்கிறார்:\n\n` +
                  `> *"**${k.Line1}**\n` +
                  `> **${k.Line2}**"*\n\n` +
                  `**விளக்கம்:** ${k.mv || k.sp || k.mk}\n\n` +
                  `இக்குறள் சுட்டிக்காட்டுவது போல, நாம் வெறும் வார்த்தைகளால் வாழாமல், வள்ளுவர் காட்டிய நெறிமுறைகளை நமது அன்றட வாழ்வில் நடைமுறைப்படுத்த வேண்டும்.\n\n`;
    });

    speech += `**நடைமுறை வாழ்வியல் & சிந்தனை எழுச்சி:**\n` +
              `இன்றைய அறிவியல் யுகத்தில், தொழில்நுட்ப வளர்ச்சி வானளவிற்கு உயர்ந்திருந்தாலும், மனித மனங்களில் அறமும் ஒழுக்கமும் நிலவ வேண்டியது மிக இன்றியமையாதது. நம் முன்னோர்கள் கற்றுத்தந்த பெருமைமிகு விழுமியங்களை நாம் பற்றிக்கொண்டு முன்னேற வேண்டும்.\n\n` +
              `**நிறைவுரை:**\n` +
              `குறள் வழி நிற்போம்! குறைவிலா வாழ்வு காண்போம்! தமிழால் இணைவோம்! தரணியை வெல்வோம்!\n\n` +
              `இத்தகைய அருமையான வாய்ப்பை எனக்கு நல்கிய அவையோர் அனைவருக்கும் என் நெஞ்சார்ந்த நன்றியைக் கூறி விடைபெறுகிறேன்.\n\n` +
              `**நன்றி! வணக்கம்! வாழ்க தமிழ்! வெல்க பாரதம்!**`;

    return speech;
}

export function buildDeterministicTamilUrai(topic, kurals, uraiFields = {}) {
    const title = (uraiFields.topic && uraiFields.topic.trim()) || cleanCreativeTopic(topic);
    const context = uraiFields.context || 'இலக்கிய மேடை';
    const audience = uraiFields.audience || 'தமிழன்பர்கள் & பொதுமக்கள்';
    const purpose = uraiFields.purpose || `${title} குறித்த வாழ்வியல் விழுமியங்களை உணர்த்துதல்`;
    const duration = uraiFields.duration || '5 நிமிடங்கள்';

    let urai = `**மேடை உரை: ${title}**\n` +
               `*(சூழல்: ${context} | பார்வையாளர்கள்: ${audience} | கால அளவு: ${duration})*\n\n` +
               `அவையில் வீற்றிருக்கும் சான்றோர் பெருமக்களே, ${audience} அனைவருக்கும் என் பணிவான செந்தமிழ் வணக்கம்!\n\n` +
               `இந்த இனிய **${context}** நிகழ்வில், **"${title}"** என்ற தலைப்பில் உங்கள் முன் பேசுவதைப் பெரும் பேறாகக் கருதுகிறேன். ${purpose} என்பதே இன்றைய என் உரையின் மையச் சிந்தனையாகும்.\n\n` +
               `நாம் அன்றாட வாழ்வில் சற்று நின்று சிந்தித்துப் பார்ப்போமா? நம் முன்னோடியாம் தெய்வப்புலவர் திருவள்ளுவர் இரண்டாயிரம் ஆண்டுகளுக்கு முன்பே இதற்குத் தெளிவான விடையைத் தந்துள்ளார்!\n\n`;

    kurals.slice(0, 3).forEach((k) => {
        urai += `**குறள் எண் ${k.Number}:**\n` +
                `"${k.Line1}\n` +
                `${k.Line2}"\n\n` +
                `**பொருள்:** ${k.mv || k.sp || k.mk}\n\n` +
                `பாருங்கள்! இந்த ${context} மேடையில் நாம் கூடியிருக்கும் தருணத்தில் இக்குறள் எவ்வளவு பொருத்தமாக உள்ளது என்பதை எண்ணிப் பாருங்கள். நம் அன்றாட வாழ்க்கையிலும், சமூக உறவுகளிலும் இக்குறளின் நெறியைக் கடைப்பிடித்தால் மாற்றம் தானாக மலரும் அல்லவா?\n\n`;
    });

    urai += `அன்பர்களே! வெறும் சொற்களோடு நின்றுவிடாமல், வள்ளுவர் காட்டிய இந்தப் பாதையில் நாம் ஒவ்வொருவரும் உறுதியோடு நடைபோடுவோம். சிந்தனையில் தெளிவும் செயலில் நேர்மையும் கொண்டு சிறந்த சமுதாயத்தைக் கட்டமைப்போம் என்று கூறி விடைபெறுகிறேன். நன்றி, வணக்கம்!`;
    return urai;
}

export function buildDeterministicTamilKavithai(topic, kurals) {
    const title = cleanCreativeTopic(topic);
    const first = kurals[0];
    const second = kurals[1] || kurals[0];
    let poem = `**செந்தமிழ் கவிதை: ${title}**\n\n` +
               `காலம் கடந்து நிற்கும் வள்ளுவன் வாக்கு\n` +
               `கருத்தில் ஒளியேற்றும் தமிழின் போக்கு!\n` +
               `${title} என்றே தேடும் நெஞ்சில்\n` +
               `திருவள்ளுவன் தந்த மெய்ஞானத் தேன்துளி!\n\n`;

    if (first) {
        poem += `> *"**${first.Line1}**\n` +
                `> **${first.Line2}**"* (குறள் ${first.Number})\n\n` +
                `${first.mv || first.sp || ''}\n\n`;
    }
    if (second && second.Number !== first?.Number) {
        poem += `அறத்தின் வழியில் நடைபயில\n` +
                `அறிவின் சுடரை ஏற்றிடுவோம் — வள்ளுவர் மொழிந்தபடி:\n\n` +
                `> *"**${second.Line1}**\n` +
                `> **${second.Line2}**"* (குறள் ${second.Number})\n\n`;
    }

    poem += `குறள் நெறி காப்போம், குவலயம் போற்ற\n` +
            `நலமிகு வாழ்வை நாளும் வளர்ப்போம்!`;
    return poem;
}

export function buildDeterministicTamilKatturai(topic, kurals) {
    const title = cleanCreativeTopic(topic);
    let essay = `**செந்தமிழ் கட்டுரை: ${title}**\n\n` +
                `**முன்னுரை:**\n` +
                `மனித சமுதாயத்தின் அறநெறி வழிகாட்டியாகத் திகழும் உலகப் பொதுமறை திருக்குறள். எக்காலத்திற்கும் பொருந்தும் வாழ்வியல் உண்மைகளை ஈரடி வெண்பாவில் தந்த தெய்வப்புலவர் திருவள்ளுவர், **"${title}"** குறித்து அருளிய கருத்துகள் இன்றைய உலகிற்குப் பெரிதும் வழிகாட்டுகின்றன.\n\n` +
                `**பொருளுரை — திருக்குறள் சான்றுகள்:**\n\n`;

    kurals.slice(0, 3).forEach((k, idx) => {
        essay += `**${idx + 1}. குறள் ${k.Number} உணர்த்தும் நெறி:**\n` +
                 `> *"**${k.Line1}**\n` +
                 `> **${k.Line2}**"*\n\n` +
                 `${k.mv || k.sp || k.mk}\n\n`;
    });

    essay += `**இன்றைய வாழ்வியல் பொருத்தம்:**\n` +
             `வேகமாக மாறிவரும் இன்றைய சூழலிலும், வள்ளுவர் காட்டிய இத்தகு நெறிமுறைகள் தனிமனித ஒழுக்கத்தையும் சமுதாய நல்லிணக்கத்தையும் கட்டமைக்கப் பேருதவி புரிகின்றன.\n\n` +
             `**முடிவுரை:**\n` +
             `திருக்குறள் கூறும் ${title} சார்ந்த விழுமியங்களை வெறும் ஏட்டளவில் நிறுத்தாமல், நம் அன்றாட வாழ்க்கையில் கடைப்பிடித்து உயர்வடைவோமாக.`;
    return essay;
}

export function buildDeterministicEnhancedSpeech(originalText, kurals) {
    const cleanUserText = originalText
        .replace(/(?:இந்த\s+உரையில்\s+பொருத்தமான\s+குறள்களைச்?\s*சேர்க்கவும்|குறள்களை\s+இணைத்துத்\s*தாருங்கள்|add\s+kural\s+to\s+this\s+speech|insert\s+kural)/gi, '')
        .trim();

    const paragraphs = cleanUserText.split(/\n+/).filter(p => p.trim().length > 0);
    
    let enhanced = `**திருக்குறள் மேற்கோள்களுடன் செப்பனிடப்பட்ட செந்தமிழ் மேடை உரை:**\n\n`;
    
    if (paragraphs.length <= 1) {
        enhanced += `${cleanUserText}\n\n`;
        kurals.slice(0, 2).forEach((k) => {
            enhanced += `இக்கருத்தை மெய்ப்பிக்கும் வண்ணம் தெய்வப்புலவர் திருவள்ளுவர் அழகுற இயம்புகிறார்:\n\n` +
                        `> *"**${k.Line1}**\n` +
                        `> **${k.Line2}**"*\n\n` +
                        `**பொருள் விளக்கம்:** ${k.mv || k.sp || k.mk}\n\n`;
        });
        enhanced += `ஆகவே, குறள் காட்டும் வழியில் நின்று பெருவாழ்வு வாழ்வோம்!\n\n**நன்றி! வணக்கம்! வாழ்க தமிழ்!**`;
        return enhanced;
    }

    paragraphs.forEach((p, idx) => {
        enhanced += `${p}\n\n`;
        if (idx < kurals.length && idx < 3) {
            const k = kurals[idx];
            enhanced += `இதனைத் தான் பொய்யாமொழிப் புலவர் திருவள்ளுவர் அழகுறக் குறிப்பிடுகிறார்:\n\n` +
                        `> *"**${k.Line1}**\n` +
                        `> **${k.Line2}**"*\n\n` +
                        `**உரை விளக்கம்:** ${k.mv || k.sp || k.mk}\n\n`;
        }
    });

    enhanced += `\n**நன்றி! வணக்கம்! வாழ்க செந்தமிழ்!**`;
    return enhanced;
}

export class KuralAI {
    constructor(dataset) {
        this.dataset = dataset;
        this.aiHistory = [];
        this.lastGeminiError = null;
    }

    async init() {
        // Server-side proxy (/api/gemini) handles authentication securely
    }

    async callGemini(prompt, systemInstruction = '', options = {}) {
        this.lastGeminiError = null;
        try {
            const endpoint = '/.netlify/functions/gemini';
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt,
                    systemInstruction,
                    imageBase64: options.imageBase64 || null,
                    temperature: options.temperature ?? 0.1,
                    maxOutputTokens: options.maxOutputTokens
                })
            });

            if (!res.ok) {
                this.lastGeminiError = `HTTP ${res.status}`;
                console.warn('Gemini proxy call failed with status:', res.status);
                return null;
            }

            const data = await res.json();
            return data.text?.trim() || null;
        } catch (e) {
            this.lastGeminiError = e?.message || 'Network error';
            console.error('Gemini API Error:', e);
        }
        return null;
    }

    async handleSpeechRequest(question, queryForSearch) {
        return this.handleCreativeRequest(question, queryForSearch, 'speech');
    }

    async selectCreativeChaptersWithAI(topic, contextText = '') {
        if (!topic || topic.length < 2) return [];
        try {
            const chapterList = ALL_ATHIGARAMS.map(a => `${a.n}:${a.name}(${a.en})`).join(', ');
            const prompt = `Topic: "${topic}"${contextText ? `\nContext: ${contextText}` : ''}\n\nChapters:\n${chapterList}\n\nReturn ONLY 3 most conceptually relevant chapter numbers as comma-separated integers (e.g. 60, 67, 43). No words.`;
            const raw = await this.callGemini(
                prompt,
                'You map any modern or classical topic to the 3 most relevant Thirukkural chapter numbers (1-133). Output ONLY comma-separated numbers.',
                { temperature: 0, maxOutputTokens: 40 }
            );
            if (!raw) return [];
            const nums = (raw.match(/\b\d{1,3}\b/g) || [])
                .map(n => parseInt(n, 10))
                .filter(n => n >= 1 && n <= 133);
            return [...new Set(nums)].slice(0, 4);
        } catch {
            return [];
        }
    }

    pickKuralsFromChapters(chapterNumbers, limit = 4, preferredNumbers = []) {
        const picked = [];
        const seen = new Set();

        for (const pNum of preferredNumbers) {
            if (picked.length >= limit) break;
            const found = this.dataset.find(k => k.Number === pNum);
            if (found && !seen.has(found.Number)) {
                seen.add(found.Number);
                picked.push(found);
            }
        }

        for (const chNum of chapterNumbers) {
            if (picked.length >= limit) break;
            const start = (chNum - 1) * 10 + 1;
            const chKurals = this.dataset.filter(k => k.Number >= start && k.Number < start + 10);
            for (const k of chKurals.slice(0, 2)) {
                if (picked.length >= limit) break;
                if (!seen.has(k.Number)) {
                    seen.add(k.Number);
                    picked.push(k);
                }
            }
        }
        return picked;
    }

    async resolveCreativeKurals(cleanForSearch, queryForSearch, mode, uraiFields, kuralLimit) {
        const rawWords = (cleanForSearch || '').split(/\s+/).filter(w => w.length >= 2);
        const meaningfulWords = rawWords.filter(w => !CREATIVE_STOP_WORDS.has(w.toLowerCase()));
        const effectiveQuery = meaningfulWords.join(' ').trim() || cleanForSearch;

        // 1. Direct Athigaram match on topic or meaningful stemmed words (e.g., "கல்வியின் வலிமை" -> "கல்வி")
        for (const tw of [effectiveQuery, ...meaningfulWords, ...meaningfulWords.map(w => getTamilStem(w))]) {
            if (!tw || tw.length < 2 || CREATIVE_STOP_WORDS.has(tw.toLowerCase())) continue;
            const ath = getAthigaramDetails(tw, this.dataset);
            if (ath && ath.kurals?.length > 0) {
                return {
                    kurals: ath.kurals.slice(0, kuralLimit),
                    searchTerms: [ath.chapterName],
                    targetWord: ath.chapterName
                };
            }
        }

        // 2. Semantic Concept Map for abstract Tamil/English topics (e.g., "imagination", "கற்பனை", "success", "creativity")
        const combinedLower = `${effectiveQuery} ${uraiFields.purpose || ''}`.toLowerCase();
        for (const entry of CREATIVE_CONCEPT_CHAPTERS) {
            if (entry.keys.some(k => combinedLower.includes(k))) {
                const kurals = this.pickKuralsFromChapters(entry.chapters, kuralLimit, entry.preferredKurals || []);
                if (kurals.length > 0) {
                    const primaryCh = ALL_ATHIGARAMS.find(a => a.n === entry.chapters[0]);
                    return {
                        kurals,
                        searchTerms: primaryCh ? [primaryCh.name] : [],
                        targetWord: primaryCh ? primaryCh.name : effectiveQuery
                    };
                }
            }
        }

        // 3. Exact verse search via existing search() ONLY on non-stop-words
        if (effectiveQuery && !CREATIVE_STOP_WORDS.has(effectiveQuery.toLowerCase())) {
            const directSearch = await this.search(effectiveQuery);
            if (directSearch.results && directSearch.results.length > 0) {
                return {
                    kurals: directSearch.results.slice(0, kuralLimit),
                    searchTerms: directSearch.searchTerms || [],
                    targetWord: directSearch.targetWord || effectiveQuery
                };
            }
        }

        for (const word of meaningfulWords) {
            const wordRes = await this.search(word);
            if (wordRes.results && wordRes.results.length > 0) {
                return {
                    kurals: wordRes.results.slice(0, kuralLimit),
                    searchTerms: wordRes.searchTerms || [],
                    targetWord: wordRes.targetWord || word
                };
            }
        }

        if (mode === 'urai' && uraiFields.purpose) {
            const purposeWords = normalizeTamil(uraiFields.purpose)
                .split(/\s+/)
                .filter(w => w.length >= 2 && !CREATIVE_STOP_WORDS.has(w.toLowerCase()));
            for (const pw of purposeWords) {
                const pwAth = getAthigaramDetails(getTamilStem(pw), this.dataset) || getAthigaramDetails(pw, this.dataset);
                if (pwAth && pwAth.kurals?.length > 0) {
                    return {
                        kurals: pwAth.kurals.slice(0, kuralLimit),
                        searchTerms: [pwAth.chapterName],
                        targetWord: pwAth.chapterName
                    };
                }
                const pwRes = await this.search(pw);
                if (pwRes.results && pwRes.results.length > 0) {
                    return {
                        kurals: pwRes.results.slice(0, kuralLimit),
                        searchTerms: pwRes.searchTerms || [],
                        targetWord: pwRes.targetWord || pw
                    };
                }
            }
        }

        // 4. Commentary & English Translation scan (scoped ONLY to creative requests, never touching normal search())
        if (meaningfulWords.length > 0) {
            const scored = this.dataset.map(k => {
                const hay = `${k.mv || ''} ${k.sp || ''} ${k.mk || ''} ${k.simple_explanation || ''} ${k.Translation || ''} ${k.explanation || ''}`.toLowerCase();
                let score = 0;
                for (const w of meaningfulWords) {
                    const lw = w.toLowerCase();
                    const stem = getTamilStem(w);
                    if (hay.includes(lw)) score += 10;
                    else if (stem.length >= 3 && hay.includes(stem)) score += 5;
                }
                return { k, score };
            }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

            if (scored.length > 0) {
                const topKurals = scored.slice(0, kuralLimit).map(x => x.k);
                const firstCh = ALL_ATHIGARAMS.find(a => a.n === Math.ceil(topKurals[0].Number / 10));
                return {
                    kurals: topKurals,
                    searchTerms: firstCh ? [firstCh.name] : [],
                    targetWord: firstCh ? firstCh.name : effectiveQuery
                };
            }
        }

        // 5. Smart AI Chapter Selector: ask Gemini to pick relevant Athigaram numbers from all 133 chapters, then fetch real Kurals
        const aiChapters = await this.selectCreativeChaptersWithAI(effectiveQuery || queryForSearch, uraiFields.purpose || '');
        if (aiChapters.length > 0) {
            const aiKurals = this.pickKuralsFromChapters(aiChapters, kuralLimit);
            if (aiKurals.length > 0) {
                const primaryCh = ALL_ATHIGARAMS.find(a => a.n === aiChapters[0]);
                return {
                    kurals: aiKurals,
                    searchTerms: primaryCh ? [primaryCh.name] : [],
                    targetWord: primaryCh ? primaryCh.name : ''
                };
            }
        }

        // 6. Last-resort offline fallback
        return {
            kurals: this.dataset.slice(0, Math.min(3, kuralLimit)),
            searchTerms: [],
            targetWord: ''
        };
    }

    async handleCreativeRequest(question, queryForSearch, mode = 'speech') {
        const isEnhance = mode === 'speech' && (isEnhanceSpeechRequest(question) || isEnhanceSpeechRequest(queryForSearch));
        const uraiFields = mode === 'urai' ? parseUraiRequestFields(question) : {};

        // Extract meaningful search terms for Kural matching
        const rawTopicSource = (mode === 'urai' && uraiFields.topic)
            ? `${uraiFields.topic} ${uraiFields.purpose || ''}`.trim()
            : queryForSearch;

        let cleanForSearch = cleanCreativeTopic(rawTopicSource
            .replace(/(?:give\s*me\s*a\s*speech|give\s*me\s*speech|give\s*me|write\s*a\s*speech|write\s*speech|write\s*an?\s*essay|write\s*a\s*poem|speech\s*on|speech\s*about|speech\s*for|speech\s*guidance|talk\s*on|talk\s*about|stage\s*speech|oratory|elocution|பேச்சுப்\s*போட்டி|பேச்சுப்போட்டி|தயார்\s*செய்து|தயார்\s*பண்ணு|ஸ்பீச்|ஸ்பிச்|குறள்\s*சேர்த்து|குறள்களை\s*இணைத்து|add\s*kural|insert\s*kural|enhance\s*speech)+/gi, ' '));

        const topicSearchSeed = (mode === 'urai' && uraiFields.topic) ? uraiFields.topic : cleanForSearch;
        const lowerClean = topicSearchSeed.toLowerCase();
        if (TRANSLITERATION_MAP[lowerClean]) {
            cleanForSearch = TRANSLITERATION_MAP[lowerClean];
        } else if (mode === 'urai' && uraiFields.topic) {
            cleanForSearch = uraiFields.topic;
        }

        // Ground strictly in our dataset: explicit Kural #, Athigaram, concept map, keyword, commentary, or AI chapter selection
        let matchingKurals = [];
        let searchTerms = [];
        let targetWord = cleanForSearch;
        const kuralLimit = mode === 'urai'
            ? (uraiFields.durationMins <= 3 ? 3 : uraiFields.durationMins >= 10 ? 5 : 4)
            : 4;

        const kuralNumMatch = question.match(/(?:குறள்|kural|thirukkural)\s*(?:எண்|no|number|#)?\s*[:\-\s]*(\b\d{1,4}\b)/i)
            || question.match(/(\b\d{1,4}\b)\s*(?:வது|ஆம்|th|st|nd|rd)?\s*(?:குறள்|kural)/i);

        if (kuralNumMatch) {
            const kn = parseInt(kuralNumMatch[1], 10);
            const exactKural = this.dataset.find(k => k.Number === kn);
            if (exactKural) {
                matchingKurals = [exactKural];
                searchTerms = [kn.toString()];
            }
        }

        if (matchingKurals.length === 0) {
            const resolved = await this.resolveCreativeKurals(cleanForSearch, queryForSearch, mode, uraiFields, kuralLimit);
            matchingKurals = resolved.kurals;
            searchTerms = resolved.searchTerms;
            targetWord = resolved.targetWord;
        }

        const enrichedKurals = matchingKurals.map(k => {
            const ctx = getContextualWordMeaning(k, targetWord);
            return ctx ? { ...k, contextMeaning: ctx.meaning, contextTargetWord: ctx.word } : k;
        });

        const kuralContext = enrichedKurals.map(k => {
            const chNum = Math.ceil(k.Number / 10);
            const chInfo = ALL_ATHIGARAMS.find(a => a.n === chNum);
            const metaLine = chInfo ? `பால்: ${chInfo.paal} | இயல்: ${chInfo.iyal} | அதிகாரம் ${chNum}: ${chInfo.name}` : `அதிகாரம் ${chNum}`;
            return `குறள் எண் ${k.Number} (${metaLine}):
"${k.Line1}
${k.Line2}"
மு.வ உரை: ${k.mv || ''}
பாப்பையா உரை: ${k.sp || ''}
கலைஞர் உரை: ${k.mk || ''}`;
        }).join('\n\n');

        const MODE_CONFIG = {
            speech: {
                role: 'legendary Tamil Orator (செந்தமிழ் மேடைப் பேச்சாளர்) and Master Thirukkural Scholar',
                task: isEnhance
                    ? 'Enhance the user\'s speech draft by weaving the provided authentic Thirukkurals seamlessly into their flow with classical rhetorical flair.'
                    : 'Compose an inspiring, structured, classical Tamil stage speech (மேடைப் பேச்சு) on the requested topic with the provided Thirukkurals woven in naturally.',
                structure: `   - **செந்தமிழ் மேடைப் பேச்சு: [தலைப்பு]**
   - **அவையடக்கம் & கம்பீரமான தொடக்க வணக்கம்:**
   - **பொருட்பெட்டக முன்னுரை:** (அடுக்குமொழி, எதுகை மோனைத் தமிழ்)
   - **மையக்கருத்து & குறள் மணிமாலை:** (குறள்களை > "**முதல் அடி**\n> **இரண்டாம் அடி**" (குறள் எண் X) என மேற்கோள் காட்டி உண்மை வாழ்வியல் விளக்கம்)
   - **நடைமுறை வாழ்வியல் பயன்பாடு & சிந்தனை எழுச்சி:**
   - **எழுச்சியூட்டும் நிறைவுரை:** (நன்றி, வணக்கம், வாழ்க தமிழ்)`,
                promptLine: 'வழங்கப்பட்டுள்ள உண்மைத் திருக்குறள்களை மட்டுமே அடிப்படையாகக் கொண்டு, 100% தூய செந்தமிழில் ஒரு கம்பீரமான மேடைப் பேச்சைத் தயார் செய்து தாருங்கள்.'
            },
            urai: {
                role: 'master Tamil Stage Orator and Thirukkural Scholar (தமிழ் மேடைப் பேச்சாளர் & திருக்குறள் அறிஞர்)',
                task: `Generate a natural, inspiring, directly speakable Tamil stage Urai (உரை) tailored to the exact occasion (${uraiFields.context || 'இலக்கிய மேடை'}), audience (${uraiFields.audience || 'பொதுமக்கள்'}), purpose (${uraiFields.purpose || cleanForSearch}), and duration (${uraiFields.duration || '5 நிமிடங்கள்'}).`,
                structure: `   - தலைப்பு: **மேடை உரை: ${uraiFields.topic || '[தலைப்பு]'}**
   - உரை அமைப்பு (7 சிறப்பு விதிகள்):
     1. உரை இயல்பான தமிழ் மேடைப் பேச்சு நடையில் நேரடியாக மேடையில் பேசுவதற்கு ஏற்றவாறு இருக்க வேண்டும் (கட்டுரை தலைப்புகளான 'முன்னுரை', 'பொருளுரை', 'முடிவுரை' போன்றவற்றைத் தவிர்க்கவும்).
     2. தலைப்பிற்கும் (${uraiFields.topic || cleanForSearch}) பேச்சின் நோக்கத்திற்கும் (${uraiFields.purpose || cleanForSearch}) பொருத்தமான வழங்கப்பட்ட திருக்குறள்கள் கட்டாயம் இடம்பெற வேண்டும்.
     3. ஒவ்வொரு குறளும் அதன் சரியான எண் (எ.கா: குறள் எண் ...), முழுமையான ஈரடி குறள், மற்றும் தெளிவான பொருளுடன் இடம்பெற வேண்டும்.
     4. குறள்களின் கருத்துகள் பேசும் சூழலுடனும் (${uraiFields.context || 'இலக்கிய மேடை'}) பார்வையாளர்களுடனும் (${uraiFields.audience || 'பொதுமக்கள்'}) நேரடியாகத் தொடர்புபடுத்தப்பட வேண்டும்.
     5. அவையடக்கம், கருத்து விளக்கம், பார்வையாளர்களை நோக்கிய கேள்விகள், நடைமுறை எடுத்துக்காட்டுகள் மற்றும் வலிமையான முடிவுரை இயல்பான பேச்சு ஓட்டத்துடன் இடம்பெற வேண்டும்.
     6. ${uraiFields.durationMins <= 3 ? 'சுமார் 3 நிமிடப் பேச்சுக்கு ஏற்ற சுருக்கமான, கூர்மையான அளவில் (~350-450 சொற்கள்)' : uraiFields.durationMins >= 10 ? 'சுமார் 10 நிமிடப் பேச்சுக்கு ஏற்ற விரிவான, ஆழமான அளவில் (~1100-1350 சொற்கள்)' : 'சுமார் 5 நிமிடப் பேச்சுக்கு ஏற்ற நிறைவான அளவில் (~600-800 சொற்கள்)'} அமைக்க வேண்டும்.
     7. தவறான அல்லது கற்பனையான திருக்குறள்களை ஒருபோதும் உருவாக்கக்கூடாது — கீழே உள்ள தரவுகளிலிருந்து மட்டுமே பயன்படுத்த வேண்டும்.`,
                promptLine: `உரை உருவாக்குவதற்கான விவரங்கள் — தலைப்பு: ${uraiFields.topic || cleanForSearch} | உரையாற்றும் சூழல்: ${uraiFields.context || 'இலக்கிய மேடை'} | பேச்சின் நோக்கம்: ${uraiFields.purpose || cleanForSearch} | பார்வையாளர்கள்: ${uraiFields.audience || 'பொதுமக்கள்'} | கால அளவு: ${uraiFields.duration || '5 நிமிடங்கள்'}. வழங்கப்பட்டுள்ள உண்மைத் திருக்குறள்களை மட்டுமே பயன்படுத்தி, மேடையில் நேரடியாகப் பேசக்கூடிய இயல்பான தமிழ் உரையை உருவாக்குங்கள்.`
            },
            kavithai: {
                role: 'celebrated Classical & Modern Tamil Poet (செந்தமிழ்ப் புலவர் / கவிஞர்)',
                task: 'Compose an evocative, rhythmic Tamil poem (கவிதை) with rich எதுகை (alliteration) and மோனை (rhyme), woven directly around the exact theme and exact verbatim verses of the provided Thirukkurals.',
                structure: `   - **செந்தமிழ் கவிதை: [தலைப்பு]** (ஒரே ஒரு தலையங்கம் மட்டும்)
   - முக்கிய விதி: கவிதையில் "அவையடக்கம்:", "முன்னுரை:", "பொருளுரை:", "வினைத்திட்பம்:", "முடிவுரை:" போன்ற கட்டுரை/பேச்சுத் தலைப்புகளை ஒருபோதும் இடக்கூடாது!
   - நேரடியாக 4 முதல் 6 சந்தம் மிகுந்த கவிதைச் சரணங்களாக (stanzas) எழுதுங்கள். ஒவ்வொரு சரணத்திற்கும் இடையே ஒரு காலி வரி (blank line) விடவும்.
   - கவிதையின் இடையே வழங்கப்பட்ட உண்மைத் திருக்குறள்களை எழுத்து மாறாமல் அப்படியே > "**முதல் அடி** / **இரண்டாம் அடி**" (குறள் எண் X) என மேற்கோள் காட்டுங்கள்.
   - கவிதையின் முக்கியமான கருத்தாழம் மிக்க வரிகளை **...** தடித்த எழுத்தில் (bold) சிறப்பிக்கவும்.`,
                promptLine: 'கீழே வழங்கப்பட்டுள்ள உண்மைத் திருக்குறள்களையும் அவற்றின் பொருளையும் மட்டுமே அடிப்படையாகக் கொண்டு, 100% தூய செந்தமிழில் கட்டுரை/பேச்சுத் தலைப்புகள் எதுவுமின்றி, தூய கவிதை வடிவில் (Kavithai) எதுகை மோனையுடன் எழுதுங்கள்.'
            },
            katturai: {
                role: 'eminent Tamil Essayist and Thirukkural Researcher (செந்தமிழ் கட்டுரையாளர்)',
                task: 'Write a well-structured, scholarly Tamil essay (கட்டுரை) grounded strictly in the provided Thirukkurals and commentaries.',
                structure: `   - தலைப்பு: **செந்தமிழ் கட்டுரை: [தலைப்பு]**
   - **முன்னுரை**
   - **பொருளுரை / மையக்கருத்துகள்** (தெளிவான உபதலைப்புகளுடன், வழங்கப்பட்ட குறள்களைச் சான்றாக மேற்கோள் காட்டி விளக்கம்)
   - **இன்றைய வாழ்வியல் பொருத்தம்**
   - **முடிவுரை**`,
                promptLine: 'கீழே வழங்கப்பட்டுள்ள உண்மைத் திருக்குறள்களையும் அவற்றின் உரைத் தரவுகளையும் மட்டுமே சான்றாகக் கொண்டு, 100% தூய செந்தமிழில் முறையான கட்டுரை (Katturai) எழுதுங்கள்.'
            }
        };

        const cfg = MODE_CONFIG[mode] || MODE_CONFIG.speech;

        const systemInstruction = `You are a ${cfg.role}.

YOUR SACRED DUTY:
${cfg.task}

CRITICAL RULES (ABSOLUTE TRUTH & ZERO HALLUCINATION):
1. 100% PURE TAMIL ONLY: The output MUST be entirely in eloquent, classical Tamil with flawless spelling and pure Tamil script only. NEVER mix English, Arabic, Thai, or corrupted characters.
2. ZERO FABRICATION: You MUST NEVER invent fake couplets, fake Kural numbers, distorted quotes, or false historical claims.
3. USE ONLY PROVIDED KURALS VERBATIM: Copy the exact Thirukkural couplets character-for-character from the context below. Do NOT cite or invent any other Kural numbers or lines outside the provided context.
4. REQUIRED STRUCTURE:
${cfg.structure}
5. FORMATTING & EMPHASIS:
   - Start with the bold title wrapped in **...** matching your assigned format.
   - Separate every stanza or paragraph cleanly with a blank line.
   - Bold key impactful lines/takeaways (and headings ONLY if your format explicitly uses them) with **...**.
   - Wrap BOTH lines of each verbatim Thirukkural couplet with `>` at the start of every quoted line:
     > "**முதல் அடி**
     > **இரண்டாம் அடி**" (குறள் எண் X)`;

        const userPrompt = `${cfg.promptLine} எந்தவொரு போலித் தகவலோ அல்லது ஆங்கிலச் சொல்லோ இருக்கக் கூடாது. தடித்த தலைப்பு (**...**), முக்கிய வரிகளுக்கு தடித்த எழுத்து (**...**), மற்றும் குறள் மேற்கோள்களுக்கு (> "...") ஆகியவற்றை முறையாகப் பயன்படுத்துங்கள்.

வழங்கப்பட்டுள்ள உண்மைத் திருக்குறள் தரவுகள் (Use ONLY these Kurals):
${kuralContext}

பயனர் கோரிக்கை:
${question}`;

        // 1. Try Gemini
        const geminiOutput = await this.callGemini(userPrompt, systemInstruction, { temperature: 0.1 });
        if (geminiOutput && geminiOutput.length > 60) {
            const topicLabel = (mode === 'urai' && uraiFields.topic) ? uraiFields.topic : cleanForSearch;
            const formattedAnswer = formatCreativeResponse(geminiOutput.trim(), mode, topicLabel, enrichedKurals);
            return {
                answer: formattedAnswer,
                sources: enrichedKurals,
                searchTerms,
                creativeType: mode,
                isSpeech: true
            };
        }

        // 2. Deterministic Offline Fallback (100% Authentic Dataset Grounded)
        let fallbackOutput;
        if (mode === 'urai') {
            fallbackOutput = buildDeterministicTamilUrai(cleanForSearch || question, enrichedKurals, uraiFields);
        } else if (mode === 'kavithai') {
            fallbackOutput = buildDeterministicTamilKavithai(cleanForSearch || question, enrichedKurals);
        } else if (mode === 'katturai') {
            fallbackOutput = buildDeterministicTamilKatturai(cleanForSearch || question, enrichedKurals);
        } else {
            fallbackOutput = isEnhance
                ? buildDeterministicEnhancedSpeech(question, enrichedKurals)
                : buildDeterministicTamilSpeech(cleanForSearch || question, enrichedKurals);
        }

        return {
            answer: fallbackOutput,
            sources: enrichedKurals,
            searchTerms,
            creativeType: mode,
            isSpeech: true
        };
    }

    async search(query, isImageSearch = false) {
        if (!query) return { results: [], searchTerms: [], targetWord: '' };
        
        // 1. If query is a pure number (e.g. "40", "1", "1330"), return ONLY that specific Kural
        const pureNum = parseInt(query.trim(), 10);
        if (/^\d{1,4}$/.test(query.trim()) && pureNum >= 1 && pureNum <= 1330) {
            const exactKural = this.dataset.find(k => k.Number === pureNum);
            if (exactKural) {
                return { results: [exactKural], searchTerms: [pureNum.toString()], targetWord: '' };
            }
        }

        // 2. Check if query is targeting a specific Athigaram (e.g. "அதிகாரம் 40", "chapter 40", "கல்வி")
        const athigaram = getAthigaramDetails(query, this.dataset);
        if (athigaram) {
            const enrichedChapterKurals = athigaram.kurals.map(k => {
                const ctx = getContextualWordMeaning(k, athigaram.chapterName);
                return ctx ? { ...k, contextMeaning: ctx.meaning, contextTargetWord: ctx.word } : k;
            });
            return { results: enrichedChapterKurals, searchTerms: [athigaram.chapterName], targetWord: athigaram.chapterName };
        }

        const cleanQuery = normalizeTamil(query);
        const allWords = cleanQuery.split(/\s+/);

        const tamilStartKeywords = ['தொடங்கும்', 'துடங்கும்', 'துவங்கும்', 'ஆரம்பிக்கும்', 'தொடக்கம்', 'துவக்கம்'];
        const engStartKeywords = ['starting', 'start', 'starts'];
        const tamilEndKeywords = ['முடியும்', 'முடிவு'];
        const engEndKeywords = ['ending', 'ends'];
        const startKeywords = [...tamilStartKeywords, ...engStartKeywords];
        const endKeywords = [...tamilEndKeywords, ...engEndKeywords];

        const isStartsWith = tamilStartKeywords.some(kw => cleanQuery.includes(kw)) || engStartKeywords.some(kw => allWords.includes(kw));
        const isEndsWith = tamilEndKeywords.some(kw => cleanQuery.includes(kw)) || engEndKeywords.some(kw => allWords.includes(kw));
        const ignoreWords = [
            ...startKeywords, ...endKeywords,
            'குறள்', 'திருக்குறள்', 'திருக்குறளில்', 'திருக்குறளின்', 'என்று', 'என', 'என்னா', 'என்னும்', 'என்ற', 'என்றால்',
            'சொல்', 'வார்த்தை', 'பொருள்', 'விளக்கம்', 'விளக்குக', 'என்ன', 'எது', 'எவை', 'யாவை', 'யார்', 'எப்போது', 'எங்கே', 'எந்த',
            'கூறு', 'கூறுங்கள்', 'சொல்லுங்கள்', 'தெரிவி', 'பற்றி', 'பற்றிய', 'குறித்து', 'குறித்த', 'ஒரு',
            'what', 'which', 'who', 'whom', 'where', 'when', 'why', 'how', 'is', 'are', 'was', 'were',
            'the', 'a', 'an', 'in', 'on', 'of', 'to', 'for', 'with', 'from', 'about', 'explain', 'tell',
            'me', 'give', 'meaning', 'mean', 'does', 'do', 'did', 'say', 'says', 'thirukkural', 'kural'
        ];
        const searchTerms = allWords.filter(t => !ignoreWords.includes(t) && t.length > 1);
        if (searchTerms.length === 0) {
            return { results: [], searchTerms: [], targetWord: '' };
        }

        let target = searchTerms[0];
        const targetPhrase = searchTerms.join(' ');

        // Check Athigaram across remaining search terms and their Tamil stems (e.g., "கல்வியின்" -> "கல்வி", "friendship" -> "நட்பு")
        for (const term of searchTerms) {
            const mapped = TRANSLITERATION_MAP[term.toLowerCase()] || term;
            const athTerm = getAthigaramDetails(mapped, this.dataset) || getAthigaramDetails(getTamilStem(mapped), this.dataset);
            if (athTerm && athTerm.kurals?.length > 0 && !isStartsWith && !isEndsWith) {
                const enrichedChapterKurals = athTerm.kurals.map(k => {
                    const ctx = getContextualWordMeaning(k, athTerm.chapterName);
                    return ctx ? { ...k, contextMeaning: ctx.meaning, contextTargetWord: ctx.word } : k;
                });
                return { results: enrichedChapterKurals, searchTerms: [athTerm.chapterName], targetWord: athTerm.chapterName };
            }
        }

        let resolvedTarget = target;
        for (const term of searchTerms) {
            const low = term.toLowerCase();
            if (TRANSLITERATION_MAP[low]) {
                target = term;
                resolvedTarget = TRANSLITERATION_MAP[low];
                break;
            }
        }

        const targetStem = resolvedTarget ? getTamilStem(resolvedTarget) : '';

        const scoredResults = this.dataset.map(k => {
            let score = 0;
            const l1 = normalizeTamil(k.Line1);
            const l2 = normalizeTamil(k.Line2);
            const v = `${l1} ${l2}`;
            const words = v.split(/\s+/);

            if (isStartsWith && target) {
                const targetRoot = target.endsWith('ம்') ? target.slice(0, -1) : target;
                if (targetPhrase && l1.startsWith(targetPhrase)) {
                    score += 3000000;
                } else if (l1.startsWith(target) || words[0].startsWith(target) || (resolvedTarget && l1.startsWith(resolvedTarget))) {
                    score += 2000000;
                } else if (l1.startsWith(targetRoot) || words[0].startsWith(targetRoot)) {
                    score += 1000000;
                } else if (target.length >= 4 && (l1.startsWith(target.slice(0, 4)) || words[0].startsWith(target.slice(0, 4)))) {
                    score += 800000;
                } else if (l1.includes(target) || (resolvedTarget && l1.includes(resolvedTarget))) {
                    score += 500000;
                } else if (v.includes(target) || (resolvedTarget && v.includes(resolvedTarget))) {
                    score += 200000;
                }
            } else if (isEndsWith && target) {
                if (l2.endsWith(target) || words[words.length-1].endsWith(target) || (resolvedTarget && l2.endsWith(resolvedTarget))) score += 2000000;
                else if (l2.includes(target) || (resolvedTarget && l2.includes(resolvedTarget))) score += 500000;
            } else {
                if (resolvedTarget) {
                    if (words.some(w => normalizeTamil(w) === normalizeTamil(resolvedTarget))) score += 8000;
                    else if (v.includes(resolvedTarget)) score += 5000;
                    else if (targetStem && targetStem.length >= 2 && v.includes(targetStem)) score += 3000;
                }
                searchTerms.forEach(t => {
                    if (words.includes(t)) score += 5000;
                    else if (v.includes(t)) score += 1000;
                });
            }

            const numMatch = query.match(/\d+/);
            if (numMatch && k.Number === parseInt(numMatch[0])) score += 2000000;
            
            return { ...k, score };
        }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);

        // Attach universal contextual word meaning
        const enrichedResults = scoredResults.map(k => {
            if (resolvedTarget) {
                const ctx = getContextualWordMeaning(k, resolvedTarget);
                if (ctx && ctx.meaning) {
                    return { ...k, contextMeaning: ctx.meaning, contextTargetWord: ctx.word || resolvedTarget };
                }
            }
            return k;
        });

        const finalSearchTerms = resolvedTarget ? [resolvedTarget, ...searchTerms.filter(t => t !== target && t !== resolvedTarget)] : searchTerms;

        // Unlimited results for search (single result for image searches)
        return { 
            results: isImageSearch ? enrichedResults.slice(0, 1) : enrichedResults, 
            searchTerms: finalSearchTerms,
            targetWord: resolvedTarget || target
        };
    }

    async ask(question, imageBase64 = null, isDirect = false) {
        let queryForSearch = normalizeTamil(question);

        // Step 0: Strict Domain Guardrail (Reject Off-topic & Coding Requests)
        if (isOffTopicQuery(question) || isOffTopicQuery(queryForSearch)) {
            return {
                answer: OFF_TOPIC_RESPONSE,
                sources: []
            };
        }
        
        // Step 1: If image only, perform quick OCR via Gemini proxy to get text for grounding
        if (imageBase64 && queryForSearch.length < 5) {
            try {
                const ocrText = await this.callGemini(
                    "Transcribe ONLY the Tamil text from this image. No other text.",
                    "",
                    { imageBase64, temperature: 0, maxOutputTokens: 150 }
                );
                if (ocrText) {
                    queryForSearch = normalizeTamil(ocrText);
                }
            } catch (e) { console.error("OCR Error:", e); }
        }

        // Step 1.5: Creative Tamil Generation (Speech / Urai / Kavithai / Katturai - Strictly Kural-Grounded)
        const creativeMode = detectCreativeMode(question) || detectCreativeMode(queryForSearch);
        if (creativeMode) {
            const creativeRes = await this.handleCreativeRequest(question, queryForSearch, creativeMode);
            return { ...creativeRes, creativeType: creativeMode, isSpeech: true };
        }

        // Step 2: Polysemy / Same Word Different Meanings Query Handler
        const polysemyList = getPolysemyKurals(question, this.dataset);
        if (polysemyList && polysemyList.length > 0) {
            let polysemyText = `**ஒரே சொல் வெவ்வேறு பொருள்களில் வரும் புகழ்பெற்ற குறள்கள் (சொல் பின்வரு நிலையணி):**\n\n`;
            polysemyList.forEach(item => {
                polysemyText += `**குறள் ${item.Number} (${item.figureOfSpeech}):**\n` +
                                `• **பயன்படுத்தப்பட்ட சொல்:** ${item.word}\n` +
                                `• **பொருள் விளக்கம்:**\n` +
                                item.meaningBreakdown.map(m => `  ${m}`).join('\n') + `\n\n`;
            });
            return {
                answer: polysemyText.trim(),
                sources: polysemyList
            };
        }

        // Step 3: Specific Kural Word Occurrence Handler (e.g. குறள் 12ல் 'துப்பு' எத்தனை முறை வந்துள்ளது?)
        const kuralWordOcc = getKuralWordOccurrences(question, this.dataset);
        if (kuralWordOcc) {
            const { kural, targetWord, count, matches } = kuralWordOcc;
            if (count > 0) {
                const ctx = getContextualWordMeaning(kural, targetWord);
                const enrichedKural = ctx ? { ...kural, contextMeaning: ctx.meaning, contextTargetWord: ctx.word } : kural;
                let text = `**குறள் எண் ${kural.Number}ல் "${targetWord}" என்ற சொல் ஆய்வு:**\n\n` +
                           `• **இக்குறளில் "${targetWord}" என்ற சொல் மொத்தம் ${count} முறை வந்துள்ளது.**\n\n` +
                           `**இடம்பெற்றுள்ள சீர்கள்:**\n` +
                           matches.map(m => `• சீர் ${m.seerNum}: **${m.word}**`).join('\n') + `\n\n` +
                           (ctx ? `**இக்குறளில் '${targetWord}' குறிப்பது:** ${ctx.meaning}\n\n` : '') +
                           `**உரை விளக்கம்:**\n${kural.mv || kural.sp || kural.mk}`;
                return {
                    answer: text,
                    sources: [enrichedKural],
                    searchTerms: [targetWord]
                };
            } else {
                return {
                    answer: `குறள் எண் ${kural.Number}ல் "${targetWord}" என்ற சொல் இடம்பெறவில்லை.`,
                    sources: [kural],
                    searchTerms: [targetWord]
                };
            }
        }

        // Step 4: Corpus-Wide Word Frequency Query Handler (e.g. 'அறம்' என்ற சொல் திருக்குறளில் எத்தனை முறை வருகிறது?)
        const corpusFreq = getCorpusWordFrequency(question, this.dataset);
        if (corpusFreq) {
            const { targetWord, rootOccurrences, totalKurals, aramCount, porulCount, inbamCount, firstKural, lastKural, matchingKurals } = corpusFreq;
            if (rootOccurrences > 0) {
                const enrichedMatching = matchingKurals.map(k => {
                    const ctx = getContextualWordMeaning(k, targetWord);
                    return ctx ? { ...k, contextMeaning: ctx.meaning, contextTargetWord: ctx.word } : k;
                });
                let text = `**திருக்குறள் சொல் பயன்பாட்டு ஆய்வு (Corpus Frequency Analysis):**\n\n` +
                           `• **ஆய்வு செய்யப்பட்ட சொல்:** "${targetWord}"\n` +
                           `• **திருக்குறளில் மொத்தம் வந்துள்ள எண்ணிக்கை:** **${rootOccurrences} முறை**\n` +
                           `• **இடம்பெற்றுள்ள மொத்த குறட்பாக்கள்:** **${totalKurals} குறள்கள்**\n\n` +
                           `**பால் வாரியான பகுப்பாய்வு:**\n` +
                           `• அறத்துப்பால்: **${aramCount} குறள்கள்**\n` +
                           `• பொருட்பால்: **${porulCount} குறள்கள்**\n` +
                           `• காமத்துப்பால்: **${inbamCount} குறள்கள்**\n\n` +
                           (firstKural ? `• **முதல் தோற்றம்:** குறள் ${firstKural.Number} ("${firstKural.Line1}...")\n` : '') +
                           (lastKural ? `• **இறுதித் தோற்றம்:** குறள் ${lastKural.Number} ("${lastKural.Line1}...")\n\n` : '\n') +
                           `இதோ இச்சொல் இடம்பெற்றுள்ள முதன்மை குறட்பாக்கள் மற்றும் அவற்றின் சூழல் பொருள்:`;
                return {
                    answer: text,
                    sources: enrichedMatching,
                    searchTerms: [targetWord]
                };
            } else {
                return {
                    answer: `திருக்குறளின் 1,330 பாடல்களில் **"${targetWord}"** என்ற சொல் எங்கும் நேரடியாகப் பயன்படுத்தப்படவில்லை.`,
                    sources: [],
                    searchTerms: [targetWord]
                };
            }
        }

        // Step 4.5: Specific Kural Number Query Handler (e.g. "40", "1", "குறள் 40", "kural 40", "40வது குறள்")
        const rawTrimmed = question.trim();
        let targetKuralNum = null;
        if (/^\d{1,4}$/.test(rawTrimmed)) {
            const n = parseInt(rawTrimmed, 10);
            if (n >= 1 && n <= 1330) targetKuralNum = n;
        } else {
            const kMatch = rawTrimmed.match(/(?:குறள்|kural|thirukkural)\s*(?:எண்|no|number|#)?\s*[:\-\s]*(\b\d{1,4}\b)/i)
                        || rawTrimmed.match(/(\b\d{1,4}\b)\s*(?:வது|ஆம்|th|st|nd|rd)?\s*(?:குறள்|kural)/i);
            if (kMatch) {
                const kn = parseInt(kMatch[1], 10);
                if (kn >= 1 && kn <= 1330) targetKuralNum = kn;
            }
        }

        if (targetKuralNum) {
            const kural = this.dataset.find(k => k.Number === targetKuralNum);
            if (kural) {
                const chNum = Math.ceil(targetKuralNum / 10);
                const chInfo = ALL_ATHIGARAMS.find(a => a.n === chNum);
                const chTitle = chInfo ? `${chInfo.name} (${chInfo.paal})` : `அதிகாரம் ${chNum}`;
                const text = `**திருக்குறள் ${kural.Number} - அதிகாரம் ${chNum}: ${chTitle}**\n\n` +
                             (kural.mv ? `• **மு. வரதராசனார் உரை:** ${kural.mv}\n` : '') +
                             (kural.sp ? `• **சாலமன் பாப்பையா உரை:** ${kural.sp}\n` : '') +
                             (kural.mk ? `• **மு. கருணாநிதி உரை:** ${kural.mk}\n` : '') +
                             (kural.Translation ? `\n• **English Translation:** ${kural.Translation}\n` : '');
                return {
                    answer: text.trim(),
                    sources: [kural],
                    searchTerms: []
                };
            }
        }

        // Step 5: Specific Athigaram Query Handler (by Name, Sandhi, English, or Explicit Chapter Number)
        const athigaram = getAthigaramDetails(question, this.dataset) || getAthigaramDetails(queryForSearch, this.dataset);
        if (athigaram) {
            const enrichedKurals = athigaram.kurals.map(k => {
                const ctx = getContextualWordMeaning(k, athigaram.chapterName);
                return ctx ? { ...k, contextMeaning: ctx.meaning, contextTargetWord: ctx.word } : k;
            });
            const answer = `**அதிகாரம் ${athigaram.chapterNumber}: ${athigaram.chapterName} (${athigaram.chapterEnglish})**\n\n` +
                           `• **பால்:** ${athigaram.paal} (${athigaram.paalEn})\n` +
                           `• **இயல்:** ${athigaram.iyal} (${athigaram.iyalEn})\n` +
                           `• **குறட்பாக்கள்:** குறள் ${athigaram.startKural} முதல் ${athigaram.endKural} வரை (மொத்தம் 10 குறள்கள்)\n\n` +
                           `இதோ **${athigaram.chapterName}** அதிகாரத்தின் 10 திருக்குறள்களும் அவற்றின் முழுமையான உரை விளக்கங்களும்:`;
            return {
                answer,
                sources: enrichedKurals,
                searchTerms: [athigaram.chapterName]
            };
        }

        // Step 6: Deterministic Trivia Shield
        const isCountQuery = ['எத்தனை', 'மொத்தம்', 'how many', 'total', 'count', 'number of', 'அமைப்பு', 'structure'].some(w => queryForSearch.includes(w));
        const isFactQuery = isCountQuery || ['யார்', 'பெயர்', 'எப்போது', 'ஆண்டு', 'who', 'when'].some(w => queryForSearch.includes(w));
        
        if (isFactQuery || queryForSearch.length < 30) {
            // Words / Seers count
            if ((queryForSearch.includes("சொல்") || queryForSearch.includes("சொற்கள்") || queryForSearch.includes("word") || queryForSearch.includes("words") || queryForSearch.includes("seer") || queryForSearch.includes("சீர்")) && (isCountQuery || queryForSearch.includes("all kural") || queryForSearch.includes("thirukkural") || queryForSearch.includes("total") || queryForSearch.includes("எத்தனை"))) {
                return { answer: TRIVIA_KNOWLEDGE["சொல்"], sources: [] };
            }
            // Chapters count
            if ((queryForSearch.includes("அதிகாரம்") || queryForSearch.includes("அதிகாரங்கள்") || queryForSearch.includes("chapter") || queryForSearch.includes("chapters")) && (isCountQuery || queryForSearch === "அதிகாரம்" || queryForSearch === "அதிகாரங்கள்" || queryForSearch === "chapters")) {
                return { answer: TRIVIA_KNOWLEDGE["அதிகாரம்"], sources: [] };
            }
            // Paals count
            if ((queryForSearch.includes("பால்") || queryForSearch.includes("பால்கள்") || queryForSearch.includes("paal") || queryForSearch.includes("paals") || queryForSearch.includes("section")) && (isCountQuery || queryForSearch === "பால்" || queryForSearch === "பால்கள்")) {
                return { answer: TRIVIA_KNOWLEDGE["பால்"], sources: [] };
            }
            // Iyals count
            if ((queryForSearch.includes("இயல்") || queryForSearch.includes("இயல்கள்") || queryForSearch.includes("iyal") || queryForSearch.includes("iyals")) && (isCountQuery || queryForSearch === "இயல்" || queryForSearch === "இயல்கள்")) {
                return { answer: TRIVIA_KNOWLEDGE["இயல்"], sources: [] };
            }
            // Letters count
            if ((queryForSearch.includes("எழுத்து") || queryForSearch.includes("எழுத்துக்கள்") || queryForSearch.includes("letter") || queryForSearch.includes("letters")) && (isCountQuery || queryForSearch.includes("முதல் எழுத்து") || queryForSearch === "எழுத்து" || queryForSearch.includes("total"))) {
                return { answer: TRIVIA_KNOWLEDGE["எழுத்து"], sources: [] };
            }
            // Kurals count (ONLY on explicit count/total/structure queries — never hijack "what is gratitude in thirukkural?")
            if ((queryForSearch.includes("குறள்") || queryForSearch.includes("குறள்கள்") || /\b(?:kural|kurals|couplet|verses|thirukkural)\b/.test(queryForSearch)) && isCountQuery) {
                return { answer: TRIVIA_KNOWLEDGE["குறள்"], sources: [] };
            }
            
            // First / Last Kural lookups (e.g., "முதல் குறள் எது?", "கடைசி குறள் என்ன?", "first kural")
            if (['முதல் குறள்', 'முதல் திருக்குறள்', 'first kural', 'first couplet'].some(m => queryForSearch.includes(m))) {
                const k1 = this.dataset.find(k => k.Number === 1);
                return {
                    answer: `${TRIVIA_KNOWLEDGE["முதல்"]}\n\n${k1?.mv ? `• **மு.வ உரை:** ${k1.mv}` : ''}`.trim(),
                    sources: k1 ? [k1] : [],
                    searchTerms: []
                };
            }
            if (['கடைசி குறள்', 'இறுதி குறள்', 'கடைசி திருக்குறள்', 'last kural', 'final kural'].some(m => queryForSearch.includes(m))) {
                const k1330 = this.dataset.find(k => k.Number === 1330);
                return {
                    answer: `${TRIVIA_KNOWLEDGE["கடைசி"]}\n\n${k1330?.mv ? `• **மு.வ உரை:** ${k1330.mv}` : ''}`.trim(),
                    sources: k1330 ? [k1330] : [],
                    searchTerms: []
                };
            }

            const mentionsValluvar = ['வள்ளுவர்', 'திருவள்ளுவர்', 'valluvar', 'thiruvalluvar'].some(v => queryForSearch.includes(v));
            const otherTriviaKeys = [
                { key: "பெற்றோர்", match: mentionsValluvar ? ["பெற்றோர்", "தந்தை", "தாய்", "parents", "father", "mother"] : ["பெற்றோர்", "parents"] },
                { key: "மனைவி", match: ["மனைவி", "வாசுகி", "wife"] },
                { key: "ஆண்டு", match: ["ஆண்டு", "பிறந்த", "அச்சிடப்பட்ட", "year", "born", "printed"] },
                { key: "மொழிபெயர்ப்பு", match: ["மொழிபெயர்ப்பு", "மொழிகளில்", "translation", "languages", "pope"] },
                { key: "மலர்", match: ["மலர்", "மலர்கள்", "பூ", "flower", "flowers"] },
                { key: "மரம்", match: ["மரம்", "மரங்கள்", "tree", "trees"] },
                { key: "விதை", match: ["விதை", "விதைகள்", "seed", "seeds"] },
                { key: "பழம்", match: ["பழம்", "பழங்கள்", "fruit", "fruits"] },
                { key: "தமிழ்", match: ["தமிழ் என்ற சொல்", "தமிழ் சொல்", "tamil word"] },
                { key: "கடவுள்", match: ["கடவுள் என்ற சொல்", "கடவுள் சொல்"] },
                { key: "தினம்", match: ["தினம்", "திருவள்ளுவர் தினம்", "day", "thiruvalluvar day"] }
            ];

            for (const { key, match } of otherTriviaKeys) {
                if (match.some(m => queryForSearch.includes(m))) {
                    return { answer: TRIVIA_KNOWLEDGE[key], sources: [] };
                }
            }
        }

        let finalSources = [];
        let finalSearchTerms = [];
        let finalTargetWord = '';
        const questionWords = ['என்ன', 'எது', 'எவை', 'யாவை', 'யார்', 'ஏன்', 'எப்படி', 'விளக்கம்', 'விளக்குக', 'explain', 'what', 'which', 'who', 'why', 'how', 'tell', 'meaning', 'describe', 'analyze', '?', 'சொல்', 'கூறு'];
        const isQuestion = questionWords.some(w => queryForSearch.includes(w));

        // Semantic Search
        if (!isDirect || imageBase64) {
            const searchRes = await this.search(queryForSearch, !!imageBase64);
            finalSources = searchRes.results;
            finalSearchTerms = searchRes.searchTerms;
            finalTargetWord = searchRes.targetWord;

            const startKeywords = ['தொடங்கும்', 'துடங்கும்', 'starting', 'start', 'தொடக்கம்'];
            const isStructural = startKeywords.some(kw => queryForSearch.includes(kw));

            if (!isDirect && (isStructural || (!isQuestion && finalSources.length > 0)) && !imageBase64) {
                const count = finalSources.length;
                const hasContextWord = finalTargetWord && finalTargetWord.length > 1;

                let customAnswer = '';
                if (hasContextWord) {
                    customAnswer = `**'${finalTargetWord}' என்ற சொல்லின் வாழ்வியல் சூழல் ஆய்வு (Contextual Word Analysis):**\n\n` +
                                   `திருக்குறளில் **'${finalTargetWord}'** என்ற சொல் சூழலுக்கு ஏற்ப தனித்துவமான ஆழமான பொருள்களைக் குறிக்கிறது (கண்டறியப்பட்ட மொத்தக் குறள்கள்: **${count}**).\n\n` +
                                   `இச்சொல் உணர்த்தும் சூழல் விளக்கங்களையும் குறட்பாக்களையும் கீழே உள்ள அட்டைகளில் விரிவாகக் காணலாம்:`;
                } else {
                    customAnswer = count > 1 
                        ? `**தேடல் முடிவுகள்:** மொத்தம் **${count} குறள்கள்** கண்டறியப்பட்டன. முழுமையான குறட்பாக்களையும் உரை விளக்கங்களையும் கீழே உள்ள அட்டைகளில் காணலாம்:` 
                        : `இதோ நீங்கள் கேட்ட குறளுக்கான உரை விளக்கம்:`;
                }

                return { 
                    answer: customAnswer, 
                    sources: finalSources,
                    searchTerms: finalSearchTerms,
                    targetWord: finalTargetWord
                };
            }
        }

        // If exact search found 0 Kurals (or Direct AI mode), ground with relevant real Kurals via concept/commentary/AI-chapter lookup
        if (finalSources.length === 0 && !imageBase64) {
            const cleanedTopic = cleanCreativeTopic(queryForSearch);
            if (cleanedTopic && cleanedTopic !== 'வாழ்வியல் நெறிகள்') {
                const resolved = await this.resolveCreativeKurals(cleanedTopic, question, 'qa', {}, 4);
                if (resolved.kurals && resolved.kurals.length > 0 && resolved.searchTerms.length > 0) {
                    finalSources = resolved.kurals;
                    finalSearchTerms = resolved.searchTerms;
                    finalTargetWord = resolved.targetWord;
                }
            }
        }

        // LLM Generative reasoning (Gemini)
        const buildSearchFallback = () => {
            if (finalSources.length > 0) {
                const count = finalSources.length;
                const hasContextWord = finalTargetWord && finalTargetWord.length > 1;

                let customAnswer = '';
                if (hasContextWord) {
                    customAnswer = `**'${finalTargetWord}' என்ற சொல்லின் வாழ்வியல் சூழல் ஆய்வு (Contextual Word Analysis):**\n\n` +
                                   `திருக்குறளில் **'${finalTargetWord}'** என்ற சொல் சூழலுக்கு ஏற்ப தனித்துவமான ஆழமான பொருள்களைக் குறிக்கிறது (கண்டறியப்பட்ட மொத்தக் குறள்கள்: **${count}**).\n\n` +
                                   `இச்சொல் உணர்த்தும் சூழல் விளக்கங்களையும் குறட்பாக்களையும் கீழே உள்ள அட்டைகளில் விரிவாகக் காணலாம்:`;
                } else {
                    customAnswer = count > 1 
                        ? `**தேடல் முடிவுகள்:** மொத்தம் **${count} குறள்கள்** கண்டறியப்பட்டன. முழுமையான குறட்பாக்களையும் உரை விளக்கங்களையும் கீழே உள்ள அட்டைகளில் காணலாம்:` 
                        : `இதோ நீங்கள் கேட்ட குறளுக்கான உரை விளக்கம்:`;
                }

                return { 
                    answer: customAnswer, 
                    sources: finalSources,
                    searchTerms: finalSearchTerms,
                    targetWord: finalTargetWord
                };
            }
            if (this.lastGeminiError) {
                return {
                    answer: `மன்னிக்கவும், AI சேவையுடன் இணைப்பதில் சிக்கல் ஏற்பட்டது (${this.lastGeminiError}). Netlify-இல் 'GEMINI_API_KEY' அமைத்து மீண்டும் Deploy செய்யவும்.`,
                    sources: [],
                    searchTerms: []
                };
            }
            return { answer: "மன்னிக்கவும், இது குறித்த குறள்கள் கிடைக்கவில்லை.", sources: [], searchTerms: [] };
        };

        // LLM Generative reasoning via server-side /api/gemini proxy

        try {
            const contextSources = imageBase64 ? finalSources.slice(0, 1) : finalSources.slice(0, 6);
            const context = contextSources.map(k => {
                const chNum = Math.ceil(k.Number / 10);
                const chInfo = ALL_ATHIGARAMS.find(a => a.n === chNum);
                const meta = chInfo ? `${chInfo.paal} | ${chInfo.iyal} | அதிகாரம் ${chNum}: ${chInfo.name}` : `அதிகாரம் ${chNum}`;
                return `Kural #${k.Number} (${meta}): ${k.Line1} / ${k.Line2}\nMu.Va: ${k.mv || ''}\nPappaiah: ${k.sp || ''}\nKalaignar: ${k.mk || ''}\nEnglish: ${k.Translation || ''}`;
            }).join('\n\n');
            
            const systemInstruction = `You are an expert Thirukkural Scholar and Classical Tamil Linguistic Analyst.
                    
                    ### STRICT DOMAIN GUARDRAILS (ABSOLUTE BOUNDARY):
                    - You are EXCLUSIVELY an AI Scholar for Thirukkural, Thiruvalluvar, and classical Tamil wisdom.
                    - Abstract, philosophical, ethical, emotional, educational, or creative themes (such as கற்பனை, வாழ்க்கை, வெற்றி, மன அமைதி, தலைமைப் பண்பு, etc.) ARE ON-TOPIC: connect them directly to relevant Thirukkural wisdom!
                    - You MUST NEVER provide general computer programming code (such as Python, Flask, Django, HTML, JavaScript, C++, Java, React, SQL, etc.), website development tutorials, or answers to completely unrelated technical/coding requests.
                    - ONLY if the user explicitly asks for coding, website creation, or a completely unrelated technical request, decline with the exact Tamil refusal sentence (and NEVER mention "domain guardrails" or quote this refusal inside normal Tamil/life discussions):
                      "மன்னிக்கவும்! நான் திருக்குறள் மற்றும் திருவள்ளுவர் வாழ்வியல் ஆய்வுகளுக்கு மட்டுமே பதிலளிக்கும் பிரத்யேக AI ஆய்வாளர். கணினி நிரலாக்கம் (Coding) அல்லது பிற பொதுத் தலைப்புகளுக்கு என்னால் பதிலளிக்க இயலாது. திருக்குறள், அதிகாரங்கள், உரை விளக்கங்கள் அல்லது வாழ்வியல் நெறிகள் பற்றி ஏதேனும் கேட்க விரும்பினால் மகிழ்ச்சியுடன் உதவுகிறேன்."
                    
                    ### MASTER CORPUS KNOWLEDGE (VERIFIED FACTS — NEVER CONTRADICT):
                    - Total 1,330 Kurals, 133 Chapters, 9 Iyals, 3 Paals (Aram: 38 chapters / Kurals 1-380; Porul: 70 chapters / Kurals 381-1080; Inbam: 25 chapters / Kurals 1081-1330).
                    - Porul Iyals (3): அரசியல், அங்கவியல், ஒழிபியல்.
                    - Total Letters: 42,194. 37 Tamil letters used. Most used letter: 'னி' (1,705). Unused vowel: 'ஔ'.
                    - Total Seers: 9,310 (7 per Kural). Words: ~14,000 grammatical words.
                    - First letter of Thirukkural is 'அ' (Kural 1), final letter is 'ன்' (Kural 1330).
                    - Words 'தமிழ்' and 'கடவுள்' NEVER appear in the 1330 couplets directly.
                    - Born: 31 BC (Mylapore). First printed: 1812. Translations: 107 languages.
                    
                    ### VERIFICATION & STRICT SCRIPT RULES:
                    1. Answer strictly using ONLY the verified Kurals, commentaries, and facts provided in Context / Master Corpus Knowledge. NEVER invent or guess Kural numbers or couplets from memory.
                    2. STRICT TAMIL SCRIPT ONLY: Output ONLY valid Tamil Unicode characters (தமிழ் எழுத்துகள்), standard punctuation, and numbers (only use English words if the user asked in English or requested English translation). NEVER output Hindi, Devanagari, Bengali (such as উপযুক্ত), Malayalam, Telugu, Thai, or Arabic script characters!
                    3. Keep explanations clear, concise, direct, and factually accurate.`;

            const userPrompt = isDirect && !context
                ? question
                : `Verified Dataset Context:\n${context || '(No specific couplets matched; answer strictly using verified Thirukkural facts without inventing Kural numbers.)'}\n\nUser Question: ${question}`;

            const rawOutput = await this.callGemini(userPrompt, systemInstruction, {
                imageBase64,
                temperature: 0
            });
            if (!rawOutput) {
                return buildSearchFallback();
            }

            const sanitized = sanitizeResponse(rawOutput);
            return { 
                answer: sanitized, 
                sources: sanitized === OFF_TOPIC_RESPONSE ? [] : finalSources,
                searchTerms: finalSearchTerms,
                targetWord: finalTargetWord
            };
        } catch (err) {
            console.error("AI Error:", err);
            if (finalSources.length > 0) {
                return buildSearchFallback();
            }
            return { answer: "மன்னிக்கவும், பதிலளிப்பதில் சிக்கல் ஏற்பட்டது.", sources: finalSources, searchTerms: finalSearchTerms };
        }
    }
}

