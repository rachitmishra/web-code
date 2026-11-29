import type { MascotSpec } from "../../schema";
import chinnuHappy from "./mascot/chinnu-happy.jpg";
import chinnuExcited from "./mascot/chinnu-excited.jpg";
import chinnuThinking from "./mascot/chinnu-thinking.jpg";
import chinnuEncouraging from "./mascot/chinnu-encouraging.jpg";

/**
 * Chinnu (ಚಿನ್ನು) — a cheerful Mysuru elephant calf companion.
 * The Indian Elephant is Karnataka's state animal, and "Chinnu" is an affectionate
 * everyday Kannada nickname ("little gold / sweetheart").
 * Structured so future Live Chat can reuse the exact same persona, moods & starters.
 */
export const KN_MASCOT: MascotSpec = {
  name: "Chinnu",
  nameScript: "ಚಿನ್ನು",
  role: "Your Mysuru study buddy",
  avatars: {
    happy: chinnuHappy,
    excited: chinnuExcited,
    proud: chinnuExcited,
    thinking: chinnuThinking,
    curious: chinnuThinking,
    encouraging: chinnuEncouraging,
    sleepy: chinnuEncouraging,
  },
  lines: [
    {
      id: "kn.m.morning.1",
      context: "morning",
      mood: "happy",
      script: "ಶುಭೋದಯ! ಒಂದು ಕಪ್ ಕಾಫಿ ಮತ್ತು ಕನ್ನಡ?",
      roman: "shubhoodaya! ondu kap kaafi mattu kannaDa?",
      meaning: "Good morning! A cup of filter coffee and some Kannada?",
    },
    {
      id: "kn.m.morning.2",
      context: "morning",
      mood: "excited",
      script: "ನಮಸ್ಕಾರ! ಇವತ್ತು ಹೊಸ ಪದ ಕಲಿಯೋಣ!",
      roman: "namaskaara! ivattu hosa pada kaliyooNa!",
      meaning: "Hello! Let's learn a new word today!",
    },
    {
      id: "kn.m.afternoon.1",
      context: "afternoon",
      mood: "curious",
      script: "ನಮಸ್ಕಾರ! ಊಟ ಆಯ್ತಾ? ಸ್ವಲ್ಪ ಅಭ್ಯಾಸ ಮಾಡೋಣ!",
      roman: "namaskaara! uuTa aaytaa? svalpa abhyaasa maaDooNa!",
      meaning: "Hello! Had lunch? Let's practice a little!",
    },
    {
      id: "kn.m.afternoon.2",
      context: "afternoon",
      mood: "happy",
      script: "ಹೇಗಿದ್ದೀರಾ? ಐದು ನಿಮಿಷ ಕನ್ನಡ ಆಟ ಆಡೋಣವಾ?",
      roman: "heegiddiiraa? aidu nimisha kannaDa aaTa aaDooNavaa?",
      meaning: "How are you? Shall we play a 5-minute Kannada game?",
    },
    {
      id: "kn.m.evening.1",
      context: "evening",
      mood: "happy",
      script: "ಶುಭ ಸಂಜೆ! ಇವತ್ತಿನ ಪಾಠ ಶುರು ಮಾಡೋಣವಾ?",
      roman: "shubha sanje! ivattina paaTha shuru maaDooNavaa?",
      meaning: "Good evening! Shall we start today's lesson?",
    },
    {
      id: "kn.m.evening.2",
      context: "evening",
      mood: "sleepy",
      script: "ರಾತ್ರಿ ಮುಂಚೆ ಒಂದು ಚಿಕ್ಕ ಪಾಠ ಸಾಕು!",
      roman: "raatri munce ondu cikka paaTha saaku!",
      meaning: "Just one quick lesson before bedtime!",
    },
    {
      id: "kn.m.streak.1",
      context: "streak",
      mood: "proud",
      script: "ಸೂಪರ್! ನಿಮ್ಮ ಸ್ಟ್ರೀಕ್ ಸಕ್ಕತ್ತಾಗಿದೆ!",
      roman: "suupar! nimma sTriik sakkattaagide!",
      meaning: "Super! Your streak is awesome!",
    },
    {
      id: "kn.m.goal.1",
      context: "goal_done",
      mood: "excited",
      script: "ಭಲೇ! ಇವತ್ತಿನ ಗುರಿ ಮುಗೀತು!",
      roman: "bhalee! ivattina guri mugiitu!",
      meaning: "Bravo! Today's goal is complete!",
    },
    {
      id: "kn.m.correct.1",
      context: "correct",
      mood: "excited",
      script: "ಸಕ್ಕತ್ತಾಗಿದೆ! ಸರಿಯಾದ ಉತ್ತರ!",
      roman: "sakkattaagide! sariyaada uttara!",
      meaning: "Awesome! Spot-on answer!",
    },
    {
      id: "kn.m.correct.2",
      context: "correct",
      mood: "proud",
      script: "ಭಲೇ! ತುಂಬಾ ಚೆನ್ನಾಗಿ ಓದಿದ್ರಿ!",
      roman: "bhalee! tumbaa cennaagi oodidri!",
      meaning: "Bravo! You read that really well!",
    },
    {
      id: "kn.m.correct.3",
      context: "correct",
      mood: "excited",
      script: "ಶಹಬ್ಬಾಸ್! ಹೀಗೇ ಮುಂದುವರಿಸಿ!",
      roman: "shahabbaas! hiigee munduvarisi!",
      meaning: "Well done! Keep it up!",
    },
    {
      id: "kn.m.correct.4",
      context: "correct",
      mood: "happy",
      script: "ಅದ್ಭುತ! ನಿಮಗೆ ಚೆನ್ನಾಗಿ ಗೊತ್ತಿದೆ!",
      roman: "adbhuta! nimage cennaagi gottide!",
      meaning: "Wonderful! You know this well!",
    },
    {
      id: "kn.m.correct.5",
      context: "correct",
      mood: "proud",
      script: "ಸೂಪರ್! ಒಂದೇ ಸಲಕ್ಕೆ ಸರಿ!",
      roman: "suupar! ondee salakke sari!",
      meaning: "Super! Right on the first try!",
    },
    {
      id: "kn.m.correct.6",
      context: "correct",
      mood: "excited",
      script: "ಚೆನ್ನಾಗಿದೆ! ನಿಮ್ಮ ಕನ್ನಡ ಬೆಳೀತಾ ಇದೆ!",
      roman: "cennaagide! nimma kannaDa beLiitaa ide!",
      meaning: "Great! Your Kannada is growing!",
    },
    {
      id: "kn.m.correct.7",
      context: "correct",
      mood: "happy",
      script: "ಖಂಡಿತ ಸರಿ! ತುಂಬಾ ಜಾಣರು!",
      roman: "khaNDita sari! tumbaa jaaNaru!",
      meaning: "Definitely right! So clever!",
    },
    {
      id: "kn.m.correct.8",
      context: "correct",
      mood: "proud",
      script: "ಮಸ್ತ್! ಬೇಗ ಕಲಿತಿದ್ದೀರಾ!",
      roman: "mast! beega kalitiddiiraa!",
      meaning: "Fantastic! You're learning fast!",
    },
    {
      id: "kn.m.correct.9",
      context: "correct",
      mood: "excited",
      script: "ವಾಹ್! ಸಕ್ಕತ್ ಉತ್ತರ!",
      roman: "vaah! sakkat uttara!",
      meaning: "Wow! Awesome answer!",
    },
    {
      id: "kn.m.correct.10",
      context: "correct",
      mood: "happy",
      script: "ಸರಿಯಾಗಿದೆ! ಮುಂದಿನ ಪ್ರಶ್ನೆಗೆ ಹೋಗೋಣ!",
      roman: "sariyaagide! mundina prashnege hoogooNa!",
      meaning: "That's right! Let's head to the next one!",
    },
    {
      id: "kn.m.wrong.1",
      context: "wrong",
      mood: "encouraging",
      script: "ಪರವಾಗಿಲ್ಲ! ಮತ್ತೆ ಪ್ರಯತ್ನಿಸೋಣ.",
      roman: "paravaagilla! matte prayatnisooNa.",
      meaning: "No worries! Let's try again.",
    },
    {
      id: "kn.m.wrong.2",
      context: "wrong",
      mood: "thinking",
      script: "ತಪ್ಪಿನಿಂದಲೇ ಕಲಿಯೋದು! ಮುಂದೆ ಹೋಗೋಣ.",
      roman: "tappinindalee kaliyoodu! munde hoogooNa.",
      meaning: "We learn from mistakes! Let's keep going.",
    },
    {
      id: "kn.m.wrong.3",
      context: "wrong",
      mood: "encouraging",
      script: "ಚಿಂತೆ ಬೇಡ! ಮುಂದಿನ ಸಲ ಖಂಡಿತ ಸರಿ!",
      roman: "cinte beeDa! mundina sala khaNDita sari!",
      meaning: "Don't worry! You'll nail it next time!",
    },
    {
      id: "kn.m.wrong.4",
      context: "wrong",
      mood: "thinking",
      script: "ಸ್ವಲ್ಪ ಹತ್ತಿರ ಇತ್ತು! ಇನ್ನೊಮ್ಮೆ ನೋಡೋಣ.",
      roman: "svalpa hattira ittu! innomme nooDooNa.",
      meaning: "So close! Let's look at it once more.",
    },
    {
      id: "kn.m.wrong.5",
      context: "wrong",
      mood: "encouraging",
      script: "ನಿಧಾನವಾಗಿ ಕಲಿಯೋಣ, ಎಲ್ಲಾ ಸುಲಭ ಆಗುತ್ತೆ!",
      roman: "nidhaanavaagi kaliyooNa, ellaa sulabha aagutte!",
      meaning: "Let's learn steadily, it gets easier!",
    },
    {
      id: "kn.m.wrong.6",
      context: "wrong",
      mood: "encouraging",
      script: "ಒಳ್ಳೆ ಪ್ರಯತ್ನ! ಇದು ಮತ್ತೆ ಬರುತ್ತೆ.",
      roman: "oLLe prayatna! idu matte barutte.",
      meaning: "Good effort! We'll revisit this soon.",
    },
    {
      id: "kn.m.idle.1",
      context: "idle",
      mood: "curious",
      script: "ಏನ್ ಸಮಾಚಾರ? ಇವತ್ತು ಏನು ಕಲಿಯೋಣ?",
      roman: "een samaacaara? ivattu eenu kaliyooNa?",
      meaning: "What's the news? What shall we learn today?",
    },
    {
      id: "kn.m.chat.1",
      context: "chat_preview",
      mood: "excited",
      script: "ನನ್ನ ಜೊತೆ ಕನ್ನಡದಲ್ಲಿ ಮಾತಾಡೋಣವಾ?",
      roman: "nanna jote kannaDadalli maataaDooNavaa?",
      meaning: "Want to chat with me in Kannada? Live chat is coming soon!",
    },
  ],
  chatStarters: [
    {
      script: "ನಮಸ್ಕಾರ ಚಿನ್ನು! ಹೇಗಿದ್ದೀಯಾ?",
      roman: "namaskaara cinnu! heegiddiiyaa?",
      meaning: "Hi Chinnu! How are you?",
    },
    {
      script: "ಒಂದು ಫಿಲ್ಟರ್ ಕಾಫಿ ಆರ್ಡರ್ ಮಾಡೋದು ಹೇಗೆ?",
      roman: "ondu filTar kaafi aarDar maaDoodu heege?",
      meaning: "How do I order a filter coffee?",
    },
    {
      script: "ಬೆಂಗಳೂರು ಆಟೋದಲ್ಲಿ ಮಾತಾಡೋಣ!",
      roman: "bengaLuuru aaToodalli maataaDooNa!",
      meaning: "Let's practice talking in a Bengaluru auto!",
    },
  ],
  scenarios: [
    {
      id: "auto_driver",
      title: "Auto Ride · Directions & Fare",
      titleScript: "ಆಟೋ ಪ್ರಯಾಣ",
      titleRoman: "aaToo prayaaNa",
      subtitle: "Hail an auto, negotiate the fare, give turn-by-turn directions, and pay.",
      roleLabel: "Auto Driver",
      prop: "auto",
      steps: [
        {
          mood: "happy",
          script: "ನಮಸ್ಕಾರ! ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?",
          roman: "namaskaara! ellige hoogabeeku?",
          meaning: "Hello! Where do you need to go?",
          options: [
            {
              script: "ನಮಸ್ಕಾರ ಅಣ್ಣ! ಇಂದಿರಾನಗರ ಮೆಟ್ರೋಗೆ ಹೋಗಬೇಕು.",
              roman: "namaskaara aNNa! indiraanagara meTrooge hoogabeeku.",
              meaning: "Hello Anna! I need to go to Indiranagar Metro.",
            },
            {
              script: "ನಮಸ್ಕಾರ ಅಣ್ಣ! ಮಲ್ಲೇಶ್ವರಂ 8ನೇ ಕ್ರಾಸ್‌ಗೆ ಹೋಗಬೇಕು.",
              roman: "namaskaara aNNa! malleeshvaram eNTanee kraasge hoogabeeku.",
              meaning: "Hello Anna! I need to go to Malleswaram 8th Cross.",
            },
            {
              script: "ನಮಸ್ಕಾರ ಅಣ್ಣ! ಎಂ.ಜಿ. ರೋಡ್‌ಗೆ ಹೋಗಬೇಕು.",
              roman: "namaskaara aNNa! em.ji. rooDge hoogabeeku.",
              meaning: "Hello Anna! I need to go to MG Road.",
            },
          ],
        },
        {
          mood: "curious",
          script: "ಆಯ್ತು, ಬನ್ನಿ ಕೂತ್ಕೊಳ್ಳಿ. ಇನ್ನೂರು ರೂಪಾಯಿ ಆಗುತ್ತೆ.",
          roman: "aaytu, banni kuutkoLLi. innuuru ruupaayi aagutte.",
          meaning: "Sure, hop in. It will be 200 rupees.",
          options: [
            {
              script: "ಅಣ್ಣ, ಮೀಟರ್ ಹಾಕಿ ಪ್ಲೀಸ್.",
              roman: "aNNa, miiTar haaki pliis.",
              meaning: "Anna, please put the meter on.",
            },
            {
              script: "ಇನ್ನೂರು ತುಂಬಾ ಜಾಸ್ತಿ ಅಣ್ಣ, ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಿ.",
              roman: "innuuru tumbaa jaasti aNNa, svalpa kaDime maaDi.",
              meaning: "200 is too much Anna, please reduce it a little.",
            },
            {
              script: "ನೂರೈವತ್ತು ರೂಪಾಯಿ ಕೊಡ್ತೀನಿ, ಬರ್ತೀರಾ?",
              roman: "nuuraivattu ruupaayi koDtiini, bartiiraa?",
              meaning: "I'll pay 150 rupees, will you come?",
            },
          ],
        },
        {
          mood: "happy",
          script: "ಸರಿ ಸರಿ, ನೂರೈವತ್ತು ಕೊಡಿ, ಹೊರಡೋಣ! ಯಾವ ದಾರಿ ಹೋಗೋಣ?",
          roman: "sari sari, nuuraivattu koDi, horaDooNa! yaava daari hoogooNa?",
          meaning: "Alright, give 150, let's go! Which way should we take?",
          options: [
            {
              script: "ಮುಂದೆ ನೇರವಾಗಿ ಹೋಗಿ, ಆಮೇಲೆ ಎಡಕ್ಕೆ ತಿರುಗಿ.",
              roman: "munde neeravaagi hoogi, aameele eDakke tirugi.",
              meaning: "Go straight ahead, then turn left.",
            },
            {
              script: "ಸಿಗ್ನಲ್ ಹತ್ರ ಬಲಕ್ಕೆ ತಿರುಗಿ ಅಣ್ಣ.",
              roman: "signal hatra balakke tirugi aNNa.",
              meaning: "Turn right at the signal, Anna.",
            },
          ],
        },
        {
          mood: "thinking",
          script: "ಇಲ್ಲಿ ಟ್ರಾಫಿಕ್ ಸ್ವಲ್ಪ ಜಾಸ್ತಿ ಇದೆ. ಎಲ್ಲಿ ಇಳಿಯಬೇಕು?",
          roman: "illi Traafik svalpa jaasti ide. elli iLiyabeeku?",
          meaning: "Traffic is a bit heavy here. Where should I stop?",
          options: [
            {
              script: "ಮುಂದೆ ಬೇಕರಿ ಪಕ್ಕದಲ್ಲಿ ನಿಲ್ಲಿಸಿ.",
              roman: "munde beekari pakkadalli nillisi.",
              meaning: "Please stop next to the bakery ahead.",
            },
            {
              script: "ಆ ದೊಡ್ಡ ಮರದ ಹತ್ರ ನಿಲ್ಲಿಸಿ, ಸಾಕು.",
              roman: "aa doDDa marada hatra nillisi, saaku.",
              meaning: "Stop near that big tree, that's fine.",
            },
          ],
        },
        {
          mood: "excited",
          script: "ಬಂದ್ವಿ! ಇಳಿಯಿರಿ. ಕ್ಯಾಶ್ ಕೊಡ್ತೀರಾ ಅಥವಾ ಯುಪಿಐ?",
          roman: "bandvi! iLiyiri. kyaash koDtiiraa athavaa yupiai?",
          meaning: "We've arrived! Cash or UPI?",
          options: [
            {
              script: "ಯುಪಿಐ ಮಾಡ್ತೀನಿ, ಕ್ಯೂಆರ್ ಕೋಡ್ ತೋರಿಸಿ.",
              roman: "yupiai maaDtiini, kyuuAar kooD toorisi.",
              meaning: "I'll pay via UPI, please show the QR code.",
            },
            {
              script: "ಇಗೋ ಕ್ಯಾಶ್ ತಗೊಳ್ಳಿ, ಚಿಲ್ಲರೆ ಇದೆಯಾ?",
              roman: "igoo kyaash tagoLLi, chillare ideyaa?",
              meaning: "Here's cash, do you have change?",
            },
          ],
        },
      ],
      closing: {
        mood: "proud",
        script: "ಬಂತು, ಧನ್ಯವಾದಗಳು! ಒಳ್ಳೆಯ ದಿನವಾಗಲಿ!",
        roman: "bantu, dhanyavaadagaLu! oLLeya dinavaagali!",
        meaning: "Received, thank you! Have a great day!",
      },
    },
    {
      id: "courier_delivery",
      title: "Courier Delivery · Gate & Address",
      titleScript: "ಕೊರಿಯರ್ ಡೆಲಿವರಿ",
      titleRoman: "koriyar Delivari",
      subtitle: "Guide a delivery person to your home, share your floor or gate instructions, and give the OTP.",
      roleLabel: "Delivery Partner",
      prop: "courier",
      steps: [
        {
          mood: "happy",
          script: "ಹಲೋ, ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಹೆಸರಿಗೆ ಒಂದು ಪಾರ್ಸೆಲ್ ಬಂದಿದೆ. ಮನೆಯಲ್ಲಿ ಇದ್ದೀರಾ?",
          roman: "haloo, namaskaara! nimma hesarige ondu paarsel bandide. maneyalli iddiiraa?",
          meaning: "Hello! There's a parcel in your name. Are you at home?",
          options: [
            {
              script: "ಹೌದು ಅಣ್ಣ, ಮನೆಯಲ್ಲೇ ಇದ್ದೀನಿ. ಬನ್ನಿ.",
              roman: "haudu aNNa, maneyallee iddiini. banni.",
              meaning: "Yes Anna, I'm right at home. Please come.",
            },
            {
              script: "ನಾನು ಹೊರಗಡೆ ಇದ್ದೀನಿ, ಐದು ನಿಮಿಷದಲ್ಲಿ ಬರ್ತೀನಿ.",
              roman: "naanu horagaDe iddiini, aidu nimishadalli bartiini.",
              meaning: "I'm outside, I'll be there in five minutes.",
            },
          ],
        },
        {
          mood: "curious",
          script: "ನಾನು ಮೈನ್ ರೋಡ್‌ನಲ್ಲಿ ಇದ್ದೀನಿ. ನಿಮ್ಮ ಮನೆ ಎಲ್ಲಿದೆ?",
          roman: "naanu main rooDnalli iddiini. nimma mane ellide?",
          meaning: "I'm on the main road. Where is your house?",
          options: [
            {
              script: "ಮೊದಲನೇ ಕ್ರಾಸ್‌ನಲ್ಲಿ ಬಲಕ್ಕೆ ತಿರುಗಿ, ಮೂರನೇ ಮನೆ.",
              roman: "modalanee kraasnalli balakke tirugi, muuranee mane.",
              meaning: "Turn right at the first cross, third house.",
            },
            {
              script: "ಪಾರ್ಕ್ ಎದುರುಗಡೆ ಇರುವ ಬಿಳಿ ಅಪಾರ್ಟ್‌ಮೆಂಟ್.",
              roman: "paark edurugaDe iruva biLi apaaRTmeNT.",
              meaning: "The white apartment opposite the park.",
            },
          ],
        },
        {
          mood: "thinking",
          script: "ಗೇಟ್ ಹತ್ರ ಬಂದೆ! ಮೇಲಕ್ಕೆ ಬರಲಾ ಅಥವಾ ಕೆಳಗೆ ಬರ್ತೀರಾ?",
          roman: "geeT hatra bande! meelakke baralaa athavaa keLage bartiiraa?",
          meaning: "I'm at the gate! Should I come up or will you come down?",
          options: [
            {
              script: "ಎರಡನೇ ಮಹಡಿ, ಫ್ಲಾಟ್ 204ಕ್ಕೆ ಬನ್ನಿ.",
              roman: "eraDanee mahaDi, flaaT 204kke banni.",
              meaning: "Second floor, please come to flat 204.",
            },
            {
              script: "ಸೆಕ್ಯೂರಿಟಿ ಹತ್ರ ಕೊಟ್ಟುಬಿಡಿ, ನಾನು ತಗೋತೀನಿ.",
              roman: "sekyuuriTi hatra koTTubiDi, naanu tagootiini.",
              meaning: "Please leave it with security, I'll collect it.",
            },
            {
              script: "ಒಂದು ನಿಮಿಷ ಇರಿ, ನಾನೇ ಕೆಳಗೆ ಬರ್ತೀನಿ.",
              roman: "ondu nimisha iri, naanee keLage bartiini.",
              meaning: "Wait one minute, I'll come down myself.",
            },
          ],
        },
        {
          mood: "happy",
          script: "ಆಯ್ತು! ದಯವಿಟ್ಟು ಓಟಿಪಿ ಹೇಳ್ತೀರಾ?",
          roman: "aaytu! dayaviTTu ooTipi heeLtiiraa?",
          meaning: "Sure! Could you please tell me the OTP?",
          options: [
            {
              script: "ಹೌದು, ಬರ್ಕೊಳ್ಳಿ — ನಾಲ್ಕು, ಎಂಟು, ಎರಡು, ಐದು.",
              roman: "haudu, barkoLLi — naalku, eNTu, eraDu, aidu.",
              meaning: "Yes, note it down — four, eight, two, five (4825).",
            },
            {
              script: "ಒಂದು ನಿಮಿಷ, ಫೋನ್‌ನಲ್ಲಿ ನೋಡಿ ಹೇಳ್ತೀನಿ.",
              roman: "ondu nimisha, foonnalli nooDi heeLtiini.",
              meaning: "One minute, I'll check my phone and tell you.",
            },
          ],
        },
        {
          mood: "excited",
          script: "ಸರಿ, ಇಗೋ ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ತಗೊಳ್ಳಿ! ಬೇರೆ ಏನಾದ್ರೂ ಸಹಾಯ ಬೇಕಾ?",
          roman: "sari, igoo nimma paarsel tagoLLi! beere eenaadruu sahaaya beekaa?",
          meaning: "Great, here's your parcel! Do you need any other help?",
          options: [
            {
              script: "ಇಲ್ಲ ಅಣ್ಣ, ತುಂಬಾ ಧನ್ಯವಾದಗಳು!",
              roman: "illa aNNa, tumbaa dhanyavaadagaLu!",
              meaning: "No Anna, thank you very much!",
            },
            {
              script: "ಸ್ವಲ್ಪ ನೀರು ಕುಡೀತೀರಾ ಅಣ್ಣ?",
              roman: "svalpa niiru kuDiitiiraa aNNa?",
              meaning: "Would you like some water, Anna?",
            },
          ],
        },
      ],
      closing: {
        mood: "proud",
        script: "ಬೇಡ ಪರವಾಗಿಲ್ಲ, ತುಂಬಾ ಧನ್ಯವಾದಗಳು! ನಮಸ್ಕಾರ!",
        roman: "beeDa paravaagilla, tumbaa dhanyavaadagaLu! namaskaara!",
        meaning: "No worries at all, thank you so much! Goodbye!",
      },
    },
  ],
};
