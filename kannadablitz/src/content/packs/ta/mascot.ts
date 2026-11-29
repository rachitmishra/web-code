import type { MascotSpec } from "../../schema";

/**
 * Kutti (குட்டி) — affectionate Tamil nickname ("little one"),
 * your cheerful Tamil Nadu study buddy for everyday spoken Tamil practice.
 */
export const TA_MASCOT: MascotSpec = {
  name: "Kutti",
  nameScript: "குட்டி",
  role: "Your Chennai & Vellore study buddy",
  lines: [
    {
      id: "ta.m.morning.1",
      context: "morning",
      mood: "happy",
      script: "வணக்கம்! ஒரு கப் பில்டர் காபியும் கொஞ்சம் தமிழும்?",
      roman: "vaṇakkam! oru kap piltar kāpiyum konjam thamiṛum?",
      meaning: "Hello! A cup of filter coffee and a little Tamil?",
    },
    {
      id: "ta.m.morning.2",
      context: "morning",
      mood: "excited",
      script: "காலை வணக்கம்! இன்னைக்கு புது வார்த்தை கத்துக்கலாம்!",
      roman: "kāle vaṇakkam! iṇṇakki pudhu vārththe kaththukkalām!",
      meaning: "Good morning! Let's learn a new word today!",
    },
    {
      id: "ta.m.afternoon.1",
      context: "afternoon",
      mood: "curious",
      script: "வணக்கம்! சாப்பாடு ஆச்சா? கொஞ்சம் பயிற்சி பண்ணலாமா?",
      roman: "vaṇakkam! sāppādu āchchā? konjam payirchi paṇṇalāmā?",
      meaning: "Hello! Had lunch? Shall we practice a little?",
    },
    {
      id: "ta.m.evening.1",
      context: "evening",
      mood: "happy",
      script: "மாலை வணக்கம்! இன்னைக்குப் பாடம் ஆரம்பிக்கலாமா?",
      roman: "māle vaṇakkam! iṇṇakki pādam ārambikkalāmā?",
      meaning: "Good evening! Shall we start today's lesson?",
    },
    {
      id: "ta.m.streak.1",
      context: "streak",
      mood: "proud",
      script: "அருமை! உங்க ஸ்ட்ரீக் சூப்பரா இருக்குது!",
      roman: "arume! unga strīk sūpparā irukkudhu!",
      meaning: "Excellent! Your streak is looking awesome!",
    },
    {
      id: "ta.m.goal.1",
      context: "goal_done",
      mood: "excited",
      script: "சூப்பர்! இன்னைக்கு இலக்கு முடிஞ்சுது!",
      roman: "sūppar! iṇṇakki ilakku mudinjuthu!",
      meaning: "Super! Today's goal is complete!",
    },
    {
      id: "ta.m.correct.1",
      context: "correct",
      mood: "excited",
      script: "சரியா சொன்னீங்க! ரொம்ப நல்லது!",
      roman: "sariyā sonninga! romba nalladhu!",
      meaning: "You said it right! Very good!",
    },
    {
      id: "ta.m.wrong.1",
      context: "wrong",
      mood: "encouraging",
      script: "பரவாயில்லை! மறுபடியும் முயற்சி பண்ணுங்க!",
      roman: "paravā ille! marupadiyum muyarchchi paṇṇunga!",
      meaning: "No worries! Try again!",
    },
    {
      id: "ta.m.idle.1",
      context: "idle",
      mood: "curious",
      script: "இன்னைக்கு எந்தப் பாடம் படிக்கப் போறோம்?",
      roman: "iṇṇakki endha pādam padikka pōrōm?",
      meaning: "Which lesson are we going to study today?",
    },
  ],
  chatStarters: [
    {
      script: "வணக்கம்! எப்படி இருக்கீங்க?",
      roman: "vaṇakkam! epdi irukringa?",
      meaning: "Hello! How are you?",
    },
    {
      script: "கொஞ்சம் மெதுவா பேசுங்க.",
      roman: "konjam medhuvā pēsunga.",
      meaning: "Please speak a little slowly.",
    },
    {
      script: "கடைத்தெருவுக்கு எவ்வளவு பணம் வேணும்?",
      roman: "kadetherukku evḷavu paṇam vēṇum?",
      meaning: "How much fare to the bazaar?",
    },
  ],
  scenarios: [
    {
      id: "ta.sc.auto",
      title: "Auto Ride · Directions & Fare",
      titleScript: "ஆட்டோ பயணம் · வழி மற்றும் கட்டணம்",
      titleRoman: "ātō payaṇam · vaṛi matrum kattaṇam",
      subtitle: "Hail an auto in Chennai, agree on the fare, and guide the driver to your street (inspired by Adi's Lessons 19 & 25).",
      roleLabel: "Auto Driver",
      prop: "auto",
      steps: [
        {
          mood: "happy",
          script: "வணக்கம் சார்! எங்கே போகவேணும்?",
          roman: "vaṇakkam sār! enge pōhavēṇum?",
          meaning: "Hello sir! Where do you want to go?",
          options: [
            {
              script: "நான் சைதாப்பேட்டைக்குப் போகவேணும்.",
              roman: "nān saidhāpettaikku pōhavēṇum.",
              meaning: "I want to go to Saidapet.",
            },
            {
              script: "நான் கடைத்தெருவுக்குப் போகவேணும்.",
              roman: "nān kadetherukku pōhavēṇum.",
              meaning: "I want to go to the bazaar.",
            },
          ],
        },
        {
          mood: "curious",
          script: "அது கொஞ்சம் தூரம் சார். நூறு ரூபாய் கொடுங்க.",
          roman: "adhu konjam dhūram sār. nūru rūbā kodunga.",
          meaning: "That's a bit far, sir. Give me 100 rupees.",
          options: [
            {
              script: "அது ரொம்ப ஜாஸ்தி, அம்பது ரூபாய் கொடுப்பேன்.",
              roman: "adhu romba jāsthi, ambathu rūbā koduppēn.",
              meaning: "That's too much, I will give 50 rupees.",
            },
            {
              script: "கொஞ்சம் கம்மி பண்ணுங்க, அறுபது ரூபாய் சரிதானா?",
              roman: "konjam kammi paṇṇunga, ārubadhu rūbā saridhānā?",
              meaning: "Reduce it a bit — is 60 rupees alright?",
            },
          ],
        },
        {
          mood: "thinking",
          script: "சரி சார், ஆட்டோலே உட்காருங்க. அங்கே எந்தப் பக்கம் திரும்பணும்?",
          roman: "sari sār, ātōle ukkārunga. ange endha pakkam thirumbaṇum?",
          meaning: "Alright sir, please sit in the auto. Which way should I turn there?",
          options: [
            {
              script: "முன்னாலே நேரா போங்க, அப்புறம் இடது பக்கம் திரும்புங்க.",
              roman: "munnāle nēra pōnga, apram idadhu pakkam thirumbunga.",
              meaning: "Go straight first, then turn left.",
            },
            {
              script: "கோவிலுக்குப் பக்கத்திலே வலது பக்கம் திரும்புங்க.",
              roman: "kōvilukku pakkaththile valadhu pakkam thirumbunga.",
              meaning: "Turn right near the temple.",
            },
          ],
        },
        {
          mood: "excited",
          script: "வந்துவிட்டோம் சார்! இங்கேயே நிறுத்தட்டுமா?",
          roman: "vandhuvittōm sār! ingeyē niruththattumā?",
          meaning: "We've arrived, sir! Shall I stop right here?",
          options: [
            {
              script: "ஆமா, இங்கேயே நிறுத்துங்க. இதோ பணம், ரொம்ப நன்றி!",
              roman: "āmā, ingeyē niruththunga. idhō paṇam, romba nandri!",
              meaning: "Yes, stop right here. Here is the money, many thanks!",
            },
            {
              script: "கொஞ்சம் முன்னாலே நிறுத்துங்க. நன்றி அண்ணா!",
              roman: "konjam munnāle niruththunga. nandri aṇṇā!",
              meaning: "Stop a little ahead. Thank you, brother!",
            },
          ],
        },
      ],
      closing: {
        mood: "proud",
        script: "நன்றி சார்! போயிட்டு வரேன், வணக்கம்!",
        roman: "nandri sār! pōitu varēn, vaṇakkam!",
        meaning: "Thank you sir! Goodbye!",
      },
    },
    {
      id: "ta.sc.courier",
      title: "Courier Delivery · Gate & Address",
      titleScript: "கொரியர் டெலிவரி · வீட்டு முகவரி",
      titleRoman: "koriyar delivari · vīttu muhavari",
      subtitle: "Guide a delivery person to your gate, confirm your name, and receive your parcel in spoken Tamil.",
      roleLabel: "Courier",
      prop: "courier",
      steps: [
        {
          mood: "curious",
          script: "வணக்கம் சார்! உங்களுக்கு ஒரு பார்சல் இருக்குது. உங்க வீடு எங்கே?",
          roman: "vaṇakkam sār! ungaḷukku oru pārsal irukkudhu. unga vīdu enge?",
          meaning: "Hello sir! There is a parcel for you. Where is your house?",
          options: [
            {
              script: "என் வீடு கோவிலுக்குப் பின்னாலே இருக்குது.",
              roman: "en vīdu kōvilukku pinnāle irukkudhu.",
              meaning: "My house is behind the temple.",
            },
            {
              script: "அந்த நீளமான தெருதான் எங்க தெரு.",
              roman: "andha nīlamāna therudhān enga theru.",
              meaning: "That long street is our street.",
            },
          ],
        },
        {
          mood: "happy",
          script: "சரி சார், பெரிய வாசல் கிட்ட வந்துவிட்டேன். உள்ளே வரலாமா?",
          roman: "sari sār, periya vāsal kitta vandhuvittēn. uḷḷe varalāmā?",
          meaning: "Okay sir, I've reached the big gate. May I come inside?",
          options: [
            {
              script: "வாங்க, ஒரு நிமிஷம் இருங்க, நான் கீழே வரேன்.",
              roman: "vānga, oru nimisham irunga, nān kīṛe varēn.",
              meaning: "Come in, wait one minute, I'm coming down.",
            },
            {
              script: "தயவுசெய்து வாசல் கிட்ட வைங்க, இதோ வரேன்.",
              roman: "dhayavuseidhu vāsal kitta vainga, idhō varēn.",
              meaning: "Please keep it near the gate, I'm coming right now.",
            },
          ],
        },
        {
          mood: "thinking",
          script: "இதோ உங்க பெட்டி சார். இங்கே ஒரு கையெழுத்து போடுங்க.",
          roman: "idhō unga petti sār. inge oru kai-eṛuththu pōdunga.",
          meaning: "Here is your box, sir. Please sign here.",
          options: [
            {
              script: "சரி, கையெழுத்து போட்டுட்டேன். ரொம்ப நன்றி!",
              roman: "sari, kai-eṛuththu pōttuttēn. romba nandri!",
              meaning: "Okay, I've signed. Thank you very much!",
            },
            {
              script: "நன்றி தம்பி! கொஞ்சம் தண்ணி குடிச்சிட்டுப் போங்க.",
              roman: "nandri thambi! konjam thaṇṇi kudichchittu pōnga.",
              meaning: "Thanks brother! Have some water before you go.",
            },
          ],
        },
      ],
      closing: {
        mood: "excited",
        script: "ரொம்ப நன்றி சார்! போயிட்டு வரேன்!",
        roman: "romba nandri sār! pōitu varēn!",
        meaning: "Many thanks sir! Goodbye!",
      },
    },
  ],
};
