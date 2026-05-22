/* ============================================================
   VoteSmart AI — app.js
   ============================================================ */

'use strict';

/* ── LANGUAGE SYSTEM ───────────────────────────────────────────── */
let currentLang = 'en';

const TRANSLATIONS = {
  en: {
    'nav-journey': 'Journey', 'nav-timeline': 'Timeline', 'nav-quiz': 'Quiz', 'nav-chat': 'AI Chat',
    'mob-journey': '🗺️ Journey', 'mob-timeline': '📅 Timeline', 'mob-quiz': '🏆 Quiz', 'mob-chat': '🤖 AI Chat',
    'hero-badge': '🇮🇳 For India\'s Voters — Free & AI-Powered',
    'hero-title-hi': 'स्मार्ट मतदान।',
    'hero-title': 'Vote with Confidence!',
    'hero-sub': 'Your AI companion that guides you through the entire Indian voting process — from eligibility to casting your ballot — in just a few simple steps.',
    'hero-sub-bold': 'Bilkul free. No sign-up needed.',
    'hero-btn-start': 'शुरू करें — Start Journey',
    'hero-btn-viva': 'Ask VIVA',
    'stat-1': 'Registered Voters', 'stat-2': 'Simple Steps', 'stat-3': 'Completely Free',
    'sp-title': '🗺️ Know by Your State',
    'sp-sub': 'Personalize for your State — get local election info & polling details.',
    'sp-default': 'Select Your State', 'sp-register': '📝 Register Now on ECI Portal ↗',
    'journey-tag': '🗺️ Guided Journey', 'journey-title': 'Your Path to Voting',
    'journey-sub': 'Six simple steps. Zero confusion. Complete guidance.',
    'btn-prev': '← Previous', 'btn-next': 'Next Step →',
    'timeline-tag': '📅 Smart Timeline', 'timeline-title': 'Election Calendar',
    'timeline-sub': 'Never miss a deadline. Stay ahead with our smart countdown tracker.',
    'reminder-h': '📣 Set Smart Reminders',
    'dyk-tag': '🧠 Indian Elections',
    'dyk-title': 'Did You Know?',
    'dyk-sub': 'Tap any card to read the same fact in Hindi 🇮🇳',
    'quiz-tag': '🏆 Gamified Learning', 'quiz-title': 'Election IQ Challenge 🧠',
    'quiz-sub': '10 Questions — 100 Points — Earn your Voter Badge!',
    'chat-tag': '🤖 AI Assistant', 'chat-title': 'Ask VIVA — Your Voting AI',
    'chat-sub': 'Get instant, beginner-friendly answers to all your voting questions.',
    'chat-sidebar-h': '💡 Quick Questions',
    'chat-tips-h': '🧠 VIVA can help with:',
    'chat-tip-1': 'Voter registration process', 'chat-tip-2': 'Required documents',
    'chat-tip-3': 'Polling booth info', 'chat-tip-4': 'EVM & VVPAT explained',
    'chat-tip-5': 'Candidate info',
    'viva-name': 'Namaste! I\'m VIVA! 🙏',
    'viva-intro': 'Your Virtual Indian Voting Assistant — वर्चుअल भारतीय मतदान सहायक. Ask me anything about the election process!',
    'ft-links': 'Quick Links', 'ft-resources': 'Official Resources', 'ft-disclaimer-h': 'Disclaimer',
    'ft-disclaimer': 'This is an educational tool. For official information, visit eci.gov.in. Data shown is for educational purposes only.',
    'ft-bottom': '🇮🇳 Made with ❤️ for India\'s Voters | VoteSmart AI — Antigravity Civic Tech',
  },
  hi: {
    'nav-journey': 'यात्रा', 'nav-timeline': 'समयरेखा', 'nav-quiz': 'प्रश्नोत्तरी', 'nav-chat': 'AI चैट',
    'mob-journey': '🗺️ यात्रा', 'mob-timeline': '📅 समयरेखा', 'mob-quiz': '🏆 प्रश्नोत्तरी', 'mob-chat': '🤖 AI चैट',
    'hero-badge': '🇮🇳 भारत के मतदाताओं के लिए — निःशुल्क और AI-संचालित',
    'hero-title-hi': 'स्मार्ट मतदान।',
    'hero-title': 'आत्मविश्वास से मतदान करें!',
    'hero-sub': 'आपका AI साथी जो पूरी भारतीय मतदान प्रक्रिया में मार्गदर्शन करता है — पात्रता से मतदान तक — कुछ आसान चरणों में।',
    'hero-sub-bold': 'बिल्कुल मुफ़्त। कोई साइन-अप नहीं।',
    'hero-btn-start': 'शुरू करें',
    'hero-btn-viva': 'VIVA से पूछें',
    'stat-1': 'पंजीकृत मतदाता', 'stat-2': 'आसान चरण', 'stat-3': 'पूर्णतः मुफ़्त',
    'sp-title': '🗺️ अपने राज्य के अनुसार जानें',
    'sp-sub': 'अपने राज्य के लिए जानकारी प्राप्त करें — स्थानीय चुनाव जानकारी और मतदान केंद्र विवरण।',
    'sp-default': 'अपना राज्य चुनें', 'sp-register': '📝 ECI पोर्टल पर पंजीकरण करें ↗',
    'journey-tag': '🗺️ निर्देशित यात्रा', 'journey-title': 'मतदान का आपका मार्ग',
    'journey-sub': 'छह सरल चरण। कोई भ्रम नहीं। पूरा मार्गदर्शन।',
    'btn-prev': '← पिछला', 'btn-next': 'अगला चरण →',
    'timeline-tag': '📅 स्मार्ट समयरेखा', 'timeline-title': 'चुनाव कैलेंडर',
    'timeline-sub': 'कोई समय-सीमा न चूकें। हमारे स्मार्ट काउंटडाउन ट्रैकर के साथ आगे रहें।',
    'reminder-h': '📣 स्मार्ट रिमाइंडर सेट करें',
    'dyk-tag': '🧠 भारत का चुनाव',
    'dyk-title': 'क्या आप जानते हैं?',
    'dyk-sub': 'किसी भी कार्ड पर टैप करें उसे अंग्रेज़ी में पढ़ने के लिए 🇮🇳',
    'quiz-tag': '🏆 खेल-खेल में सीखें', 'quiz-title': 'चुनाव IQ चुनौती 🧠',
    'quiz-sub': '10 सवाल — 100 अंक — अपना मतदाता बैज अर्जित करें!',
    'chat-tag': '🤖 AI सहायक', 'chat-title': 'VIVA से पूछें — आपका मतदान AI',
    'chat-sub': 'अपने सभी मतदान संबंधी प्रश्नों के तुरंत, सरल उत्तर पाएं।',
    'chat-sidebar-h': '💡 त्वरित प्रश्न',
    'chat-tips-h': '🧠 VIVA इनमें मदद कर सकता है:',
    'chat-tip-1': 'मतदाता पंजीकरण प्रक्रिया', 'chat-tip-2': 'आवश्यक दस्तावेज़',
    'chat-tip-3': 'मतदान केंद्र जानकारी', 'chat-tip-4': 'EVM और VVPAT समझें',
    'chat-tip-5': 'उम्मीदवार जानकारी',
    'viva-name': 'नमस्ते! मैं VIVA हूँ! 🙏',
    'viva-intro': 'आपका वर्चుअल भारतीय मतदान सहायक। चुनाव प्रक्रिया के बारे में कुछ भी पूछें!',
    'ft-links': 'त्वरित लिंक', 'ft-resources': 'आधिकारिक संसाधन', 'ft-disclaimer-h': 'अस्वीकृति',
    'ft-disclaimer': 'यह एक शैक्षणिक उपकरण है। आधिकारिक जानकारी के लिए eci.gov.in पर जाएं। दिखाया गया डेटा केवल शैक्षणिक उद्देश्यों के लिए है।',
    'ft-bottom': '🇮🇳 भारत के मतदाताओं के लिए ❤️ से बना | VoteSmart AI — Antigravity Civic Tech',
  }
};

/* ── JOURNEY DATA ────────────────────────────────────────────── */
const JOURNEY_STEPS = [
  {
    id: 1,
    icon: '🎂',
    title: 'Check Your Eligibility',
    subtitle: 'Make sure you qualify to vote in Indian elections.',
    checklist: [
      'I am at least 18 years old',
      'I am a citizen of India',
      'I am ordinarily resident in my constituency',
      'I am not disqualified under any law',
    ],
    tip: '💡 Age is counted as of January 1st of the qualifying year.',
  },
  {
    id: 2,
    icon: '📋',
    title: 'Register as a Voter',
    subtitle: 'Enrol your name in the Electoral Roll of your constituency.',
    checklist: [
      'Visit voters.eci.gov.in or the Voter Helpline App (1950)',
      'Fill Form 6 (new registration) online or offline',
      'Upload Aadhaar / Passport / Driving Licence as proof',
      'Submit and note your Application Reference Number',
    ],
    tip: '💡 You can also register at your nearest BLO (Booth Level Officer) office. The NVSP portal now redirects to voters.eci.gov.in — the official ECI Voters\' Services Portal.',
  },
  {
    id: 3,
    icon: '🪪',
    title: 'Get Your Voter ID (EPIC)',
    subtitle: 'Your Elector Photo Identity Card is the key to voting.',
    checklist: [
      'Check registration status on voters.eci.gov.in',
      'Download your e-EPIC (digital Voter ID) as PDF from the Voter Helpline App',
      'Verify your name and address on the card',
      'Report errors using Form 8 at voters.eci.gov.in',
    ],
    tip: '💡 Even without a physical card you can vote using e-EPIC + one other ID proof. Download the Voter Helpline App for your e-EPIC!',
  },
  {
    id: 4,
    icon: '🗺️',
    title: 'Find Your Polling Booth',
    subtitle: 'Locate your assigned booth before election day.',
    checklist: [
      'Search your name on electoralsearch.eci.gov.in',
      'Note your Booth Number, Part Number, and Serial Number',
      'Check the booth address — usually within 2 km of home',
      'Plan your route & carry your ID proof on election day',
    ],
    tip: '💡 Polling booths are usually within 2 km of your residence.',
  },
  {
    id: 5,
    icon: '🗳️',
    title: 'Cast Your Vote',
    subtitle: 'Visit the polling station and exercise your franchise.',
    checklist: [
      'Carry your EPIC or any one of 12 alternative IDs',
      'Arrive early — booths open at 7:00 AM',
      'Collect the ballot slip from the Polling Officer',
      'Press the EVM button next to your chosen candidate',
      'Collect your VVPAT slip and verify',
    ],
    tip: '💡 Voting usually takes under 5 minutes. The ink mark on your finger lasts ~72 hours.',
  },
  {
    id: 6,
    icon: '🏆',
    title: 'Follow the Results',
    subtitle: 'Stay informed and celebrate your civic participation!',
    checklist: [
      'Watch results live at results.eci.gov.in',
      'Track your constituency on the Voter Helpline App',
      'Share the experience on WhatsApp — encourage friends to vote!',
      'Claim your VoteSmart AI "Voter Expert" Badge right here!',
    ],
    tip: '💡 Results for each seat are updated in real-time. Counting usually starts at 8 AM and results come by evening!',
  },
];

/* ── TIMELINE DATA ───────────────────────────────────────────── */
const TIMELINE_EVENTS = [
  { label: 'Voter Registration Deadline', date: new Date('2025-01-15'), icon: '📋', status: 'done' },
  { label: 'Model Code of Conduct Begins', date: new Date('2025-03-10'), icon: '📜', status: 'done' },
  { label: 'Phase 1 Polling Day',          date: new Date('2025-04-19'), icon: '🗳️', status: 'done' },
  { label: 'Phase 2 Polling Day',          date: new Date('2025-04-26'), icon: '🗳️', status: 'active' },
  { label: 'Phase 3 Polling Day',          date: new Date('2025-05-07'), icon: '🗳️', status: 'upcoming' },
  { label: 'Phase 4 Polling Day',          date: new Date('2025-05-13'), icon: '🗳️', status: 'upcoming' },
  { label: 'Counting Day',                 date: new Date('2025-06-04'), icon: '📊', status: 'upcoming' },
  { label: 'Results Declared',             date: new Date('2025-06-05'), icon: '🏆', status: 'upcoming' },
];

const COUNTDOWN_EVENTS = [
  { label: 'Next Polling Phase', event: 'Phase 3 Polling Day', date: new Date('2025-05-07') },
  { label: 'Counting Day',       event: 'Counting of Votes',   date: new Date('2025-06-04') },
  { label: 'Results',            event: 'Results Declaration', date: new Date('2025-06-05') },
];

/* ── QUIZ DATA ───────────────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    q: 'What is the minimum age to vote in Indian elections?',
    opts: ['16 years', '18 years', '21 years', '25 years'],
    ans: 1,
    exp: 'The Constitution of India (Article 326) grants voting rights to all citizens who are at least 18 years of age.',
  },
  {
    q: 'What does EPIC stand for?',
    opts: ['Elector Photo Identity Certificate', 'Election Photo Identity Card', 'Electoral Photo Identification Card', 'Elector Personal Identity Card'],
    ans: 1,
    exp: 'EPIC stands for Elector Photo Identity Card — commonly called the Voter ID card, issued by the Election Commission of India.',
  },
  {
    q: 'Which body conducts general elections in India?',
    opts: ['Supreme Court of India', 'Ministry of Home Affairs', 'Election Commission of India', 'Lok Sabha Secretariat'],
    ans: 2,
    exp: 'The Election Commission of India (ECI), established under Article 324, is an autonomous constitutional authority responsible for administering elections.',
  },
  {
    q: 'What is VVPAT?',
    opts: ['Voter Verified Paper Audit Trail', 'Vote Verification Public Access Terminal', 'Verified Voter Poll Audit Track', 'Voter Validated Paper Audit Token'],
    ans: 0,
    exp: 'VVPAT (Voter Verified Paper Audit Trail) is a machine attached to the EVM that prints a slip showing the symbol and name of the candidate you voted for.',
  },
  {
    q: 'Which form is used to apply for a new voter registration?',
    opts: ['Form 4', 'Form 6', 'Form 8', 'Form 9'],
    ans: 1,
    exp: 'Form 6 is used for new voter registration. Form 8 is for corrections, and Form 7 is for deletion of entries.',
  },
  {
    q: 'What is the full form of EVM?',
    opts: ['Electronic Voting Machine', 'Electronic Vote Monitor', 'Electoral Voting Mechanism', 'Election Vote Manager'],
    ans: 0,
    exp: 'EVM stands for Electronic Voting Machine. India has used EVMs since 1982, replacing paper ballots to reduce fraud and speed up counting.',
  },
  {
    q: 'On which portal can you check your name in the Electoral Roll?',
    opts: ['digitalindia.gov.in', 'india.gov.in', 'electoralsearch.eci.gov.in', 'nvsp.in/check'],
    ans: 2,
    exp: 'electoralsearch.eci.gov.in is the official ECI portal to search your name in the Electoral Roll by name, EPIC number, or mobile number.',
  },
  {
    q: 'What is "Model Code of Conduct"?',
    opts: ['A law passed by Parliament', 'Guidelines for voters at polling booths', 'Rules parties & candidates must follow during elections', 'A code for EVMs'],
    ans: 2,
    exp: 'The Model Code of Conduct (MCC) is a set of guidelines issued by the ECI that political parties and candidates must follow from announcement of elections till results.',
  },
  {
    q: 'How many Lok Sabha constituencies are there in India?',
    opts: ['450', '500', '543', '600'],
    ans: 2,
    exp: 'India has 543 Lok Sabha constituencies. Each elects one Member of Parliament (MP) through a First-Past-The-Post system.',
  },
  {
    q: 'Which of these is an alternative ID accepted at polling booths?',
    opts: ['PAN Card', 'Library Card', 'Movie Ticket', 'Subscription Bill'],
    ans: 0,
    exp: 'PAN Card is one of 12 alternative photo IDs accepted by ECI if you don\'t have your EPIC. Others include Aadhaar, Passport, Driving Licence, etc.',
  },
];

/* ── CHATBOT DATA ────────────────────────────────────────────── */
const QUICK_QUESTIONS = [
  'Am I eligible to vote?',
  'How do I register as a voter?',
  'What documents do I need at the booth?',
  'What is NOTA?',
  'How does EVM work?',
  'Can I vote without Voter ID?',
];

const VIVA_KB = [
  {
    triggers: ['eligible', 'eligibility', 'qualify', 'who can vote', 'yogya', 'yogy'],
    answer: '✅ **मतदान के लिए पात्रता / Voting Eligibility:**\n• You are an **Indian citizen**\n• You are at least **18 years old** (as of Jan 1 of qualifying year)\n• Your name is on the **Electoral Roll**\n• You are not disqualified under any law\n\nइन सभी शर्तों को पूरा करने पर, register करें: [voters.eci.gov.in](https://voters.eci.gov.in)! 🗳️',
  },
  {
    triggers: ['register', 'registration', 'enroll', 'form 6', 'nvsp', 'panji', 'apply'],
    answer: '📋 **मतदाता पंजीकरण / Voter Registration:**\n1. Go to **[voters.eci.gov.in](https://voters.eci.gov.in)** or install the *Voter Helpline App*\n2. Click **"New Voter Registration"** → Fill **Form 6**\n3. Upload proof of age and address (Aadhaar/Passport/etc.)\n4. Submit and note your **Application Reference Number**\n\n💡 आप अपने नजदीकी **BLO (Booth Level Officer)** ऑफिस में जाकर offline भी रजिस्टर कर सकते हैं।',
  },
  {
    triggers: ['document', 'id proof', 'what to carry', 'bring', 'id at booth'],
    answer: '🪪 At the polling booth, carry your **Voter ID (EPIC)** or any ONE of these alternative IDs:\n• Aadhaar Card\n• PAN Card\n• Passport\n• Driving Licence\n• NREGA Job Card\n• Bank/Post Office Passbook with photo\n• Smart Card issued by RGI\n• Pension document with photo\n• Service ID cards of Central/State Govts\n• MP/MLA/MLC official identity card',
  },
  {
    triggers: ['nota', 'none of the above'],
    answer: '🚫 **NOTA** stands for **"None Of The Above"** — it is an option on the EVM that allows you to reject all candidates without abstaining from voting.\n\nIndia introduced NOTA in 2013 after a Supreme Court order. If NOTA gets the highest votes, a re-election is NOT held (as per current rules) — the candidate with most votes still wins.',
  },
  {
    triggers: ['evm', 'electronic voting', 'how evm', 'evm work'],
    answer: '🖥️ **How EVMs work:**\n1. The EVM has two units — the **Control Unit** (with Polling Officer) and the **Ballot Unit** (where you vote)\n2. When the officer presses "Ballot", you press the **blue button** next to your candidate\n3. A **beep** confirms your vote\n4. A **VVPAT slip** appears for 7 seconds showing your choice\n\nEVMs are standalone devices — not connected to any network, making them tamper-resistant.',
  },
  {
    triggers: ['without voter id', 'no voter id', 'lost voter id', 'alternative id', 'bina voter'],
    answer: '✅ **Voter ID के बिना भी vote कर सकते हैं!**\n\nYou can use:\n• **e-EPIC** — download it from [voters.eci.gov.in](https://voters.eci.gov.in) or the Voter Helpline App\n• Any of the **12 alternative photo IDs** approved by ECI:\n  Aadhaar, PAN Card, Passport, Driving Licence, NREGA Job Card, Bank Passbook with photo\n\nSabse important: **नाम Electoral Roll में होना चाहिए!** 📋',
  },
  {
    triggers: ['booth', 'polling station', 'where to vote', 'find booth', 'booth kahan', 'booth kaha'],
    answer: '🗺️ **अपना Polling Booth कैसे खोजें?**\n1. Go to **[electoralsearch.eci.gov.in](https://electoralsearch.eci.gov.in)**\n2. अपना नाम, EPIC number, या mobile से search करें\n3. आपका **Part Number, Booth Number, और Booth Address** दिखेगा\n\n⏰ Polling hours: **सुबह 7:00 बजे से शाम 6:00 बजे** (राज्य अनुसार अलग हो सकता है)\n📍 Booths are usually within **2 km** of your residence.',
  },
  {
    triggers: ['vvpat', 'paper slip', 'paper trail'],
    answer: '🖨️ **VVPAT (Voter Verified Paper Audit Trail)** is a machine attached to the EVM.\n\nAfter you press the button on the EVM:\n• A paper slip prints showing the **symbol, name, and serial number** of the candidate you voted for\n• The slip is visible for **7 seconds** through a transparent window\n• It then falls into a sealed compartment\n\nThis gives you visual confirmation that your vote was recorded correctly.',
  },
  {
    triggers: ['mcc', 'model code', 'code of conduct'],
    answer: '📜 The **Model Code of Conduct (MCC)** is a set of guidelines issued by the ECI that kicks in the moment elections are announced.\n\nKey rules:\n• Parties cannot make new promises/freebies after MCC\n• Govt cannot use public money for political ads\n• No hate speech or appeal to religion/caste\n• All political meetings need prior police permission\n\nViolations can be reported to your District Election Officer.',
  },
  {
    triggers: ['lok sabha', 'rajya sabha', 'parliament', 'constituency', '543'],
    answer: '🏛️ India\'s Parliament has two houses:\n• **Lok Sabha** — 543 directly elected seats; elections every 5 years\n• **Rajya Sabha** — 245 seats; members elected by state legislative assemblies\n\nGeneral Elections decide Lok Sabha members. You vote for your **local MP** who represents your constituency.',
  },
  {
    triggers: ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'good morning', 'good evening', 'helo', 'kya haal'],
    answer: '🙏 **नमस्ते! I\'m VIVA** — your Virtual Indian Voting Assistant!\n\nMain aapki madad kar sakta hoon:\n• ✅ Voter registration & eligibility\n• 🗺️ Polling booth dhundna\n• 📋 Election day ke documents\n• 🖥️ EVM & VVPAT kaise kaam karta hai\n• 📜 Election laws & Model Code of Conduct\n\n**मतदान करना आपका हक है। Vote karein, India banayein! 🇮🇳**',
  },
  {
    triggers: ['helpline', '1950', 'customer care', 'contact', 'help number'],
    answer: '📞 **ECI Voter Helpline:**\n• **Toll-Free: 1950** — 24x7 available during elections\n• **Website:** [voters.eci.gov.in](https://voters.eci.gov.in)\n• **App:** Voter Helpline App (Play Store / App Store)\n• **SMS:** Type ECISUPPORT and send to 1950\n\nKisi bhi election-related problem ke liye 1950 par call kar sakte hain! 📞',
  },
  {
    triggers: ['aadhaar', 'aadhar', 'link', 'voter id link aadhar'],
    answer: '🔗 **Aadhaar-Voter ID Linking:**\nECI ne Aadhaar ko Voter ID se link karne ki suvidha di hai.\n\nKaise karein:\n1. Go to [voters.eci.gov.in](https://voters.eci.gov.in)\n2. Click **"Electoral Roll Services"** → **"Search in Electoral Roll"**\n3. Select **"Feed Aadhaar Number"**\n\n💡 Yeh **voluntary** hai — aap chahein toh link karein. Bina link ke bhi vote kar sakte hain! ✅',
  },
];

const FALLBACK_RESPONSES = [
  'Bahut badhiya sawaal! 🙏 Sabse accurate jaankari ke liye visit karein: **[voters.eci.gov.in](https://voters.eci.gov.in)** ya call karein **Voter Helpline: 1950** (Toll-Free).',
  'Main abhi sikh raha hoon! 😊 Yeh information ke liye check karein: **ECI Voters\' Portal [voters.eci.gov.in](https://voters.eci.gov.in)** ya ECI Voter Helpline App — sabse updated info wahan milegi!',
  'Is sawaal ke liye **Election Commission of India** ([eci.gov.in](https://eci.gov.in)) best resource hai. Aap **"ECISUPPORT" SMS 1950** par bhi bhej sakte hain! 📱',
  'Interesting question! 🤔 For state-specific queries, check your CEO\'s official website or call **1950** — India\'s dedicated voter helpline. **Jagruk nagrik, mazboot loktantra! 🇮🇳**',
];

/* ── STATE DATA ──────────────────────────────────────────────── */
const STATE_INFO = {
  'Delhi': '🏛️ Delhi: 70 Assembly seats | 7 Lok Sabha seats | Register: voters.eci.gov.in | CEO Delhi: ceodelhi.gov.in | Helpline: 1950',
  'Maharashtra': '🏛️ Maharashtra: 288 Assembly seats | 48 Lok Sabha seats | CEO: ceo.maharashtra.gov.in | Register: voters.eci.gov.in',
  'Uttar Pradesh': '🏛️ Uttar Pradesh: 403 Assembly seats (India\'s largest!) | 80 Lok Sabha seats | CEO: ceouttarpradesh.nic.in',
  'Tamil Nadu': '🏛️ Tamil Nadu: 234 Assembly seats | 39 Lok Sabha seats | CEO: elections.tn.gov.in | Register: voters.eci.gov.in',
  'Karnataka': '🏛️ Karnataka: 224 Assembly seats | 28 Lok Sabha seats | CEO: ceokarnataka.kar.nic.in',
  'West Bengal': '🏛️ West Bengal: 294 Assembly seats | 42 Lok Sabha seats | CEO: ceowestbengal.nic.in',
  'Gujarat': '🏛️ Gujarat: 182 Assembly seats | 26 Lok Sabha seats | CEO: ceo.gujarat.gov.in',
  'Rajasthan': '🏛️ Rajasthan: 200 Assembly seats | 25 Lok Sabha seats | CEO: ceorajasthan.nic.in',
  'Bihar': '🏛️ Bihar: 243 Assembly seats | 40 Lok Sabha seats | CEO: ceobihar.nic.in',
  'Madhya Pradesh': '🏛️ Madhya Pradesh: 230 Assembly seats | 29 Lok Sabha seats | CEO: ceomadhyapradesh.nic.in',
  'Punjab': '🏛️ Punjab: 117 Assembly seats | 13 Lok Sabha seats | CEO: ceopunjab.nic.in',
  'Kerala': '🏛️ Kerala: 140 Assembly seats | 20 Lok Sabha seats | CEO: ceo.kerala.gov.in',
  'Andhra Pradesh': '🏛️ Andhra Pradesh: 175 Assembly seats | 25 Lok Sabha seats | CEO: ceoandhra.nic.in',
  'Telangana': '🏛️ Telangana: 119 Assembly seats | 17 Lok Sabha seats | CEO: ceotelangana.nic.in',
  'Odisha': '🏛️ Odisha: 147 Assembly seats | 21 Lok Sabha seats | CEO: ceoorissa.nic.in',
  'Jharkhand': '🏛️ Jharkhand: 81 Assembly seats | 14 Lok Sabha seats | CEO: jharkhand.gov.in/ceo',
  'Haryana': '🏛️ Haryana: 90 Assembly seats | 10 Lok Sabha seats | CEO: ceoharyana.gov.in',
  'Assam': '🏛️ Assam: 126 Assembly seats | 14 Lok Sabha seats | CEO: ceoassam.nic.in',
};

/* ── ELECTION FUN FACTS ──────────────────────────────────────── */
const ELECTION_FACTS = [
  '🗳️ India has the world\'s largest electorate — over 97 crore registered voters!',
  '🏛️ भारत का पहला आम चुनाव 1951-52 में हुआ था, जब लगभग 17.3 करोड़ लोगों ने मतदान किया।',
  '📊 India has 543 Lok Sabha seats across 28 states and 8 Union Territories.',
  '🖥️ EVMs were first used in a by-election in Kerala in 1982 — India was a pioneer!',
  '🌍 With 969+ million voters, India\'s General Election is the world\'s largest democratic exercise.',
  '⏱️ A polling officer can allow up to 1,500 voters per booth on election day.',
  '🇮🇳 The Election Commission of India was established on January 25, 1950 — one day before Republic Day!',
  '🔵 The Ashoka Chakra on our flag has 24 spokes, representing 24 hours — constant progress.',
  '📝 NOTA (None of the Above) was introduced in India in 2013 after a Supreme Court order.',
  '🏆 India conducts elections in phases to ensure security — sometimes up to 7 phases!',
  '🖊️ The indelible ink used on voters\' fingers was first used in 1962 and is made in Mysuru.',
  '📱 You can download your e-EPIC (digital Voter ID) from voters.eci.gov.in — completely free!',
  '👴 India\'s oldest voter was Shyam Saran Negi of Himachal Pradesh, who voted in every election since 1951.',
  '🎯 India\'s first Chief Election Commissioner was Sukumar Sen, who conducted the 1952 elections masterfully.',
  '🌐 The ECI\'s Voter Helpline 1950 is available in multiple Indian languages!',
];

/* ── DID YOU KNOW DATA ───────────────────────────────────────── */
const DYK_CARDS = [
  { icon: '🖊️', title: 'Indelible Ink', fact: 'The magical blue ink used on voters\' fingers is made in Mysuru (Mysore) and lasts 3-5 days. It was first used in 1962!', hindi: 'उंगली पर लगाई जाने वाली नीली स्याही मैसूरु में बनती है।' },
  { icon: '🗳️', title: 'EVM Pioneer', fact: 'India was one of the first countries in the world to use Electronic Voting Machines — since 1982!', hindi: 'भारत ने 1982 में EVMs का उपयोग शुरू किया — दुनिया के पहले देशों में।' },
  { icon: '👑', title: 'World\'s Biggest', fact: 'India\'s General Election is the largest democratic exercise on Earth — 97+ crore voters across 10 lakh+ booths!', hindi: 'भारतीय चुनाव विश्व का सबसे बड़ा लोकतांत्रिक उत्सव है।' },
  { icon: '📅', title: 'Since 1952', fact: 'India\'s first General Election ran from Oct 1951 to Feb 1952 — and 45% of voters turned out despite 85% illiteracy!', hindi: '1952 के चुनाव में 85% निरक्षरता के बाद भी 45% मतदान हुआ।' },
];

/* ── APP STATE ───────────────────────────────────────────────── */
let appState = {
  currentStep: 0,
  completedSteps: [],
  checklistProgress: {},
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  quizFinished: false,
  selectedState: '',
  remindersSet: [],
};

/* ── INIT ────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initTheme();
  initLanguage();
  initCursor();
  initNavbar();
  initHeroParticles();
  initTicker();
  initDYK();
  initJourney();
  initTimeline();
  initQuiz();
  initChatbot();
});

/* ── PERSIST STATE ───────────────────────────────────────────── */
function saveState() {
  try { localStorage.setItem('votesmart_state', JSON.stringify(appState)); } catch (_) {}
}
function loadState() {
  try {
    const saved = localStorage.getItem('votesmart_state');
    if (saved) appState = { ...appState, ...JSON.parse(saved) };
  } catch (_) {}
}

/* ── NAVIGATION ──────────────────────────────────────────────── */
function navigate(section) {
  const el = document.getElementById(section);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ── HERO PARTICLES ──────────────────────────────────────────── */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let particles = [];
  const COLORS = ['#FF6B3540', '#13880840', '#ffffff20', '#FF8C5A30'];

  function resize() {
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function spawn() {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: -Math.random() * 0.6 - 0.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 1,
      decay: Math.random() * 0.003 + 0.001,
    });
  }

  for (let i = 0; i < 60; i++) spawn();

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.fill();
      ctx.globalAlpha = 1;
      p.x += p.dx; p.y += p.dy; p.life -= p.decay;
      if (p.life <= 0) { particles[i] = null; spawn(); }
    });
    particles = particles.filter(Boolean);
    requestAnimationFrame(draw);
  }
  draw();
}

/* ── TICKER ──────────────────────────────────────────────────── */
function initTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;
  // Duplicate for seamless loop
  const allFacts = [...ELECTION_FACTS, ...ELECTION_FACTS];
  track.innerHTML = allFacts.map(f => `<span class="ticker-item">${f}</span>`).join('');
}

/* ── DID YOU KNOW ────────────────────────────────────────────── */
function initDYK() {
  const grid = document.getElementById('dykGrid');
  if (!grid) return;

  const isHindi = currentLang === 'hi';
  const hint1 = isHindi ? 'English में पढ़ने के लिए टैप करें 🔄' : 'Tap for Hindi 🔄';
  const hint2 = isHindi ? 'वापस पलटें' : 'Tap to flip back';

  grid.innerHTML = DYK_CARDS.map(c => `
    <div class="dyk-card">
      <div class="dyk-inner">
        <div class="dyk-front">
          <div class="dyk-icon">${c.icon}</div>
          <h4>${isHindi ? (c.title_hi || c.title) : c.title}</h4>
          <p>${isHindi ? c.hindi : c.fact}</p>
          <span class="dyk-flip-hint">${hint1}</span>
        </div>
        <div class="dyk-back">
          <div class="dyk-icon">${c.icon}</div>
          <p class="dyk-hindi">${isHindi ? c.fact : c.hindi}</p>
          <span class="dyk-flip-hint">${hint2}</span>
        </div>
      </div>
    </div>
  `).join('');

  // One-card-at-a-time: clicking a second card auto-unflips the first
  let activeCard = null;
  grid.querySelectorAll('.dyk-card').forEach(card => {
    card.addEventListener('click', () => {
      const isFlipped = card.classList.contains('flipped');
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove('flipped'); // auto-unflip previous card
      }
      card.classList.toggle('flipped', !isFlipped);
      activeCard = !isFlipped ? card : null;
    });
  });
}


/* ── STATE PICKER ────────────────────────────────────────────── */
function updateState() {
  const select = document.getElementById('stateSelect');
  const info = document.getElementById('stateInfo');
  const badge = document.getElementById('navStateBadge');
  const registerBtn = document.getElementById('registerNowBtn');
  const state = select.value;
  appState.selectedState = state;
  saveState();

  if (state) {
    badge.textContent = `🗺️ ${state}`;
    info.textContent = STATE_INFO[state] || `📍 ${state} — Visit voters.eci.gov.in for local election info & registration.`;
    if (registerBtn) registerBtn.style.display = 'inline-flex';
  } else {
    badge.textContent = '🗺️ All India';
    info.textContent = '';
    if (registerBtn) registerBtn.style.display = 'none';
  }
}

/* ── JOURNEY ─────────────────────────────────────────────────── */
function initJourney() {
  const pillsEl = document.getElementById('stepPills');
  const cardsEl = document.getElementById('stepCards');

  JOURNEY_STEPS.forEach((step, i) => {
    // Pills
    const pill = document.createElement('button');
    pill.className = 'step-pill' + (i === appState.currentStep ? ' active' : '') +
      (appState.completedSteps.includes(i) ? ' completed' : '');
    pill.textContent = `${step.id}. ${step.title.split(' ').slice(0, 2).join(' ')}`;
    pill.onclick = () => goToStep(i);
    pill.id = `pill-${i}`;
    pillsEl.appendChild(pill);

    // Cards
    const card = document.createElement('div');
    card.className = 'step-card' + (i === appState.currentStep ? ' active' : '');
    card.id = `step-card-${i}`;

    const progress = appState.checklistProgress[i] || [];
    const checks = step.checklist.map((item, ci) => {
      const done = progress.includes(ci);
      return `<div class="checklist-item${done ? ' done' : ''}" onclick="toggleCheck(${i},${ci})" id="check-${i}-${ci}">
        <div class="checklist-check">${done ? '✓' : ''}</div>
        <span>${item}</span>
      </div>`;
    }).join('');

    card.innerHTML = `
      <div class="step-card-header">
        <div class="step-icon-wrap">${step.icon}</div>
        <div>
          <h3>${step.title}</h3>
          <p>${step.subtitle}</p>
        </div>
      </div>
      <div class="step-checklist">${checks}</div>
      <div style="margin-top:20px;padding:14px 18px;background:rgba(255,107,53,0.07);border:1px solid rgba(255,107,53,0.2);border-radius:12px;font-size:0.88rem;color:#FF8C5A;">${step.tip}</div>
    `;
    cardsEl.appendChild(card);
  });

  updateJourneyProgress();
}

function goToStep(index) {
  document.querySelectorAll('.step-card').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.step-pill').forEach(p => p.classList.remove('active'));
  document.getElementById(`step-card-${index}`)?.classList.add('active');
  document.getElementById(`pill-${index}`)?.classList.add('active');
  appState.currentStep = index;
  saveState();
  updateJourneyProgress();
}

function changeStep(dir) {
  const next = appState.currentStep + dir;
  if (next < 0 || next >= JOURNEY_STEPS.length) return;
  goToStep(next);
}

function updateJourneyProgress() {
  const pct = ((appState.currentStep + 1) / JOURNEY_STEPS.length) * 100;
  const fill = document.getElementById('journeyProgressFill');
  const label = document.getElementById('journeyProgressLabel');
  const prev = document.getElementById('prevStepBtn');
  const next = document.getElementById('nextStepBtn');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = `Step ${appState.currentStep + 1} of ${JOURNEY_STEPS.length}`;
  if (prev) prev.disabled = appState.currentStep === 0;
  if (next) {
    const isLast = appState.currentStep === JOURNEY_STEPS.length - 1;
    next.textContent = isLast ? '🎉 Complete!' : 'Next Step →';
    next.disabled = false;
  }
}

function toggleCheck(stepIndex, checkIndex) {
  const prog = appState.checklistProgress[stepIndex] || [];
  const idx = prog.indexOf(checkIndex);
  if (idx > -1) prog.splice(idx, 1);
  else prog.push(checkIndex);
  appState.checklistProgress[stepIndex] = prog;

  const el = document.getElementById(`check-${stepIndex}-${checkIndex}`);
  if (el) {
    const done = prog.includes(checkIndex);
    el.classList.toggle('done', done);
    el.querySelector('.checklist-check').textContent = done ? '✓' : '';
  }

  // Mark step completed when all checks done
  const total = JOURNEY_STEPS[stepIndex].checklist.length;
  if (prog.length === total && !appState.completedSteps.includes(stepIndex)) {
    appState.completedSteps.push(stepIndex);
    document.getElementById(`pill-${stepIndex}`)?.classList.add('completed');
    showToast(`Step ${stepIndex + 1} completed! 🎉`, 'Great progress on your voting journey.');
    if (appState.completedSteps.length === JOURNEY_STEPS.length) {
      setTimeout(() => showBadge('🏆', 'Voting Journey Master!', 'You\'ve completed all 6 steps. You\'re fully prepared to vote!'), 800);
    }
  }
  saveState();
}
/* ── TIMELINE ────────────────────────────────────────────────── */
function initTimeline() {
  renderCountdowns();
  renderTimelineVisual();
  renderReminderButtons();
  setInterval(renderCountdowns, 1000);
}

function renderCountdowns() {
  const el = document.getElementById('countdownCards');
  if (!el) return;
  const now = new Date();
  el.innerHTML = COUNTDOWN_EVENTS.map(ev => {
    const diff = ev.date - now;
    const passed = diff < 0;
    const abs = Math.abs(diff);
    const days    = Math.floor(abs / 86400000);
    const hours   = Math.floor((abs % 86400000) / 3600000);
    const minutes = Math.floor((abs % 3600000) / 60000);
    const seconds = Math.floor((abs % 60000) / 1000);
    return `<div class="countdown-card${passed ? ' passed' : ''}">
      <div class="cc-label">${ev.label}</div>
      <div class="cc-event">${ev.event}</div>
      <div class="cc-timer">
        ${passed
          ? `<span style="color:var(--green-lt);font-size:0.85rem;font-weight:600;">✅ Completed</span>`
          : `<div class="cc-unit"><span class="cc-num">${days}</span><span class="cc-sub">Days</span></div>
             <div class="cc-unit"><span class="cc-num">${String(hours).padStart(2,'0')}</span><span class="cc-sub">Hrs</span></div>
             <div class="cc-unit"><span class="cc-num">${String(minutes).padStart(2,'0')}</span><span class="cc-sub">Min</span></div>
             <div class="cc-unit"><span class="cc-num">${String(seconds).padStart(2,'0')}</span><span class="cc-sub">Sec</span></div>`
        }
      </div>
    </div>`;
  }).join('');
}

function renderTimelineVisual() {
  const el = document.getElementById('timelineVisual');
  if (!el) return;
  el.innerHTML = TIMELINE_EVENTS.map(ev => `
    <div class="tl-item">
      <div class="tl-dot ${ev.status}">${ev.icon}</div>
      <div class="tl-body">
        <div class="tl-date">${ev.date.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}</div>
        <div class="tl-title">${ev.label}</div>
        <div class="tl-desc">${ev.status === 'done' ? '✅ Completed' : ev.status === 'active' ? '🔴 In Progress' : '⏳ Upcoming'}</div>
      </div>
    </div>
  `).join('');
}

function renderReminderButtons() {
  const el = document.getElementById('reminderButtons');
  if (!el) return;
  const reminders = [
    { id: 'polling', label: '🗳️ Polling Day', desc: 'Get reminded on polling day' },
    { id: 'counting', label: '📊 Counting Day', desc: 'Results day reminder' },
    { id: 'reg', label: '📋 Registration Deadline', desc: 'Register before cutoff' },
  ];
  el.innerHTML = reminders.map(r => `
    <button class="reminder-btn ${appState.remindersSet.includes(r.id) ? 'set' : ''}"
      onclick="setReminder('${r.id}', this)" id="reminder-${r.id}">
      ${appState.remindersSet.includes(r.id) ? '✅' : ''} ${r.label}
    </button>
  `).join('');
}

function setReminder(id, btn) {
  if (appState.remindersSet.includes(id)) return;
  appState.remindersSet.push(id);
  btn.classList.add('set');
  btn.innerHTML = `✅ ${btn.textContent.trim()}`;
  saveState();
  showToast('Reminder Set! 🔔', 'We\'ll remind you via browser notification.');
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

/* ── QUIZ ─────────────────────────────────────────────────────── */
function initQuiz() {
  renderQuiz();
}

function renderQuiz() {
  const el = document.getElementById('quizContainer');
  if (!el) return;

  if (appState.quizFinished) {
    renderQuizResult(el);
    return;
  }

  const q = QUIZ_QUESTIONS[appState.quizIndex];
  const pct = ((appState.quizIndex) / QUIZ_QUESTIONS.length) * 100;

  el.innerHTML = `
    <div class="quiz-header">
      <div class="quiz-score-row">
        <span class="quiz-score">Question ${appState.quizIndex + 1} / ${QUIZ_QUESTIONS.length}</span>
        <span class="quiz-pts">⚡ ${appState.quizScore} pts</span>
      </div>
      <div class="quiz-bar"><div class="quiz-bar-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options" id="quizOptions">
      ${q.opts.map((opt, i) => `
        <div class="quiz-option" onclick="selectAnswer(${i})" id="opt-${i}">
          <div class="opt-letter">${String.fromCharCode(65+i)}</div>
          <span>${opt}</span>
        </div>
      `).join('')}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <div class="quiz-actions">
      <button class="btn-primary" id="quizNextBtn" onclick="nextQuestion()" style="display:none;">
        ${appState.quizIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question →' : 'See Results 🏆'}
      </button>
    </div>
  `;
}

function selectAnswer(selected) {
  if (appState.quizAnswered) return;
  appState.quizAnswered = true;

  const q = QUIZ_QUESTIONS[appState.quizIndex];
  const correct = selected === q.ans;
  if (correct) appState.quizScore += 10;

  document.querySelectorAll('.quiz-option').forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === q.ans) opt.classList.add('correct');
    else if (i === selected && !correct) opt.classList.add('wrong');
  });

  const fb = document.getElementById('quizFeedback');
  if (fb) {
    fb.className = `quiz-feedback ${correct ? 'correct-fb' : 'wrong-fb'} show`;
    fb.innerHTML = `${correct ? '✅ Correct! +10 pts' : `❌ Not quite. The answer is <strong>${q.opts[q.ans]}</strong>.`}<br><small>${q.exp}</small>`;
  }

  const nextBtn = document.getElementById('quizNextBtn');
  if (nextBtn) nextBtn.style.display = 'flex';

  saveState();
}

function nextQuestion() {
  appState.quizIndex++;
  appState.quizAnswered = false;

  if (appState.quizIndex >= QUIZ_QUESTIONS.length) {
    appState.quizFinished = true;
    saveState();
    renderQuizResult(document.getElementById('quizContainer'));
    const score = appState.quizScore;
    const max = QUIZ_QUESTIONS.length * 10;
    if (score >= max * 0.8) {
      setTimeout(() => showBadge('🎓', 'Election Expert!', `You scored ${score}/${max}. You truly know your elections!`), 500);
    }
    return;
  }

  saveState();
  renderQuiz();
}

function renderQuizResult(el) {
  const score = appState.quizScore;
  const max = QUIZ_QUESTIONS.length * 10;
  const pct = Math.round((score / max) * 100);
  let badge, msg, hindiMsg;
  if (pct >= 90) { badge = '🥇'; msg = 'Election Expert! Outstanding!'; hindiMsg = 'शाबाश! आप चुनाव विशेषज्ञ हैं! 🏆'; }
  else if (pct >= 70) { badge = '🥈'; msg = 'Great Knowledge! Well done!'; hindiMsg = 'बहुत बढ़िया! आपका ज्ञान कमाल है!'; }
  else if (pct >= 50) { badge = '🥉'; msg = 'Good effort! Keep learning!'; hindiMsg = 'अच्छी कोशिश! और पढ़ें और आगे बढ़ें!'; }
  else { badge = '📚'; msg = 'Keep studying — you\'ll get there!'; hindiMsg = 'पढ़ते रहें — अगली बार ज़रूर होगा! 💪'; }

  const shareText = `I scored ${score}/${max} (${pct}%) on the VoteSmart AI Election IQ Quiz! 🇮🇳 Test your voting knowledge at VoteSmart AI. #VoteSmart #IndiaVotes #JagrukhNagrik`;

  el.innerHTML = `
    <div class="quiz-result">
      <div class="result-badge">${badge}</div>
      <div class="result-title">${msg}</div>
      <div class="result-hindi">${hindiMsg}</div>
      <div class="result-score">You scored <strong>${score}/${max}</strong> — ${pct}%</div>
      <div class="result-share-bar">
        <span>Share your result:</span>
        <button class="share-btn whatsapp" onclick="shareResult('whatsapp', '${shareText.replace(/'/g,"\\'")}')">📱 WhatsApp</button>
        <button class="share-btn twitter" onclick="shareResult('twitter', '${shareText.replace(/'/g,"\\'")}')">𝕏 Twitter</button>
        <button class="share-btn copy" onclick="copyResult('${shareText.replace(/'/g,"\\'")}')">📋 Copy</button>
      </div>
      <div class="result-actions">
        <button class="btn-primary" onclick="retakeQuiz()">🔄 दोबारा खेलें / Retake Quiz</button>
        <button class="btn-ghost" onclick="navigate('chatbot')">🤖 VIVA से पूछें</button>
      </div>
    </div>
  `;
}

function shareResult(platform, text) {
  const encoded = encodeURIComponent(text);
  if (platform === 'whatsapp') {
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  } else if (platform === 'twitter') {
    window.open(`https://twitter.com/intent/tweet?text=${encoded}`, '_blank');
  }
}

function copyResult(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied! 📋', 'Share your result with friends!');
  }).catch(() => {
    showToast('Score copied! 🎉', text.substring(0, 50) + '...');
  });
}

function retakeQuiz() {
  appState.quizIndex = 0;
  appState.quizScore = 0;
  appState.quizAnswered = false;
  appState.quizFinished = false;
  saveState();
  renderQuiz();
}

/* ── VIVA LANGUAGE MODE ──────────────────────────────────────── */
let vivaLang = 'en';

function setVivaLang(lang) {
  vivaLang = lang;
  document.getElementById('langEn')?.classList.toggle('active', lang === 'en');
  document.getElementById('langHi')?.classList.toggle('active', lang === 'hi');
  const placeholder = lang === 'hi' ? 'अपना सवाल हिंदी में लिखें...' : 'कुछ भी पूछें / Ask anything about voting...';
  const input = document.getElementById('chatInput');
  if (input) input.placeholder = placeholder;
  showToast(lang === 'hi' ? 'हिंदी मोड चालू! 🙏' : 'English mode on! 👍',
            lang === 'hi' ? 'VIVA अब हिंदी में जवाब देगा' : 'VIVA will respond in English');
}

/* ── CHATBOT (VIVA) ──────────────────────────────────────────── */
const QUICK_QUESTIONS_HI = [
  'क्या मैं वोट दे सकता हूँ?',
  'मतदाता पंजीकरण कैसे करें?',
  'बूथ पर क्या लाना है?',
  'NOTA क्या होता है?',
  'EVM कैसे काम करता है?',
  'Voter ID के बिना vote?',
];

function initChatbot() {
  const qqEl = document.getElementById('quickQuestions');
  if (qqEl) {
    const questions = vivaLang === 'hi' ? QUICK_QUESTIONS_HI : QUICK_QUESTIONS;
    qqEl.innerHTML = questions.map(q =>
      `<button class="quick-q" onclick="askQuick('${q.replace(/'/g,"\\'")}')">💬 ${q}</button>`
    ).join('');
  }
}

function askQuick(question) {
  const input = document.getElementById('chatInput');
  if (input) input.value = question;
  sendMessage();
  // On mobile, scroll chat into view after submitting
  if (window.innerWidth <= 768) {
    setTimeout(() => {
      document.getElementById('chatbot')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }
}

function handleChatKeypress(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    sendMessage();
  }
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  appendMessage('user', text);
  showTyping();
  const delay = 800 + Math.random() * 600;
  setTimeout(() => {
    removeTyping();
    const response = getVivaResponse(text);
    appendMessage('bot', response);
  }, delay);
}

function getVivaResponse(text) {
  const lower = text.toLowerCase();
  for (const entry of VIVA_KB) {
    if (entry.triggers.some(t => lower.includes(t))) {
      return entry.answer;
    }
  }
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}

function appendMessage(role, text) {
  const win = document.getElementById('chatWindow');
  if (!win) return;

  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;

  const avatar = role === 'bot'
    ? `<div class="chat-avatar">🤖</div>`
    : `<div class="chat-avatar">👤</div>`;

  // Simple markdown: **bold**, newlines, links
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:#FF8C5A;text-decoration:underline;">$1</a>')
    .replace(/\n/g, '<br>');

  div.innerHTML = `${avatar}<div class="chat-bubble">${formatted}</div>`;
  win.appendChild(div);
  win.scrollTop = win.scrollHeight;
}

function showTyping() {
  const win = document.getElementById('chatWindow');
  if (!win) return;
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = 'typingIndicator';
  div.innerHTML = `<div class="chat-avatar">🤖</div>
    <div class="chat-bubble">
      <div class="chat-typing">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  win.appendChild(div);
  win.scrollTop = win.scrollHeight;
}

function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

/* ── VOICE INPUT ─────────────────────────────────────────────── */
let recognition = null;
let isListening = false;

function toggleVoice() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    showToast('Voice not supported', 'Your browser doesn\'t support voice input. Try Chrome.');
    return;
  }
  if (isListening) {
    recognition?.stop();
    return;
  }
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.lang = 'en-IN';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    isListening = true;
    document.getElementById('voiceBtn')?.classList.add('active');
    document.getElementById('voiceIndicator')?.classList.add('active');
  };
  recognition.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const input = document.getElementById('chatInput');
    if (input) input.value = transcript;
    sendMessage();
  };
  recognition.onend = () => {
    isListening = false;
    document.getElementById('voiceBtn')?.classList.remove('active');
    document.getElementById('voiceIndicator')?.classList.remove('active');
  };
  recognition.onerror = () => recognition.onend();
  recognition.start();
}

/* ── PROGRESS TOAST ──────────────────────────────────────────── */
let toastTimer = null;

function showToast(title, sub) {
  const toast = document.getElementById('progressToast');
  const subEl = document.getElementById('progressToastSub');
  if (!toast) return;
  if (toastTimer) clearTimeout(toastTimer);
  const titleEl = toast.querySelector('.pt-title');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = sub;
  toast.classList.add('show');
  toastTimer = setTimeout(() => closeToast(), 4000);
}

function closeToast() {
  document.getElementById('progressToast')?.classList.remove('show');
}

/* ── BADGE MODAL ─────────────────────────────────────────────── */
function showBadge(icon, title, desc) {
  const overlay = document.getElementById('badgeModalOverlay');
  const content = document.getElementById('badgeContent');
  if (!overlay || !content) return;

  content.innerHTML = `
    <div style="font-size:4rem;margin-bottom:16px;">${icon}</div>
    <h3 style="font-family:'Outfit',sans-serif;font-size:1.6rem;font-weight:800;margin-bottom:8px;">${title}</h3>
    <p style="color:var(--text-secondary);margin-bottom:24px;">${desc}</p>
  `;

  // Confetti
  const confetti = document.getElementById('badgeConfetti');
  if (confetti) {
    confetti.innerHTML = '';
    const colors = ['#FF6B35','#138808','#ffffff','#FFD700','#FF8C5A'];
    for (let i = 0; i < 24; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.cssText = `
        left:${Math.random()*100}%;
        top:${Math.random()*40}%;
        background:${colors[i % colors.length]};
        animation-delay:${Math.random()*0.8}s;
        animation-duration:${1.2 + Math.random()*0.8}s;
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
      `;
      confetti.appendChild(piece);
    }
  }
  overlay.classList.add('show');
}

function closeBadgeModal() {
  document.getElementById('badgeModalOverlay')?.classList.remove('show');
}

/* ═══════════════════════════════════════════════════════════════
   DAY / NIGHT THEME ENGINE
   ═══════════════════════════════════════════════════════════════ */
function initTheme() {
  const saved = localStorage.getItem('votesmart_theme') || 'dark';
  applyTheme(saved, false);
}

function toggleTheme() {
  const isLight = document.body.classList.contains('light-mode');
  applyTheme(isLight ? 'dark' : 'light', true);
}

function applyTheme(mode, animate) {
  const body = document.body;
  const label = document.getElementById('themeLabel');
  const metaTheme = document.getElementById('metaThemeColor');

  if (animate) {
    const flash = document.createElement('div');
    flash.style.cssText = `
      position:fixed;inset:0;z-index:99996;pointer-events:none;
      background:${mode === 'light' ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)'};
      opacity:0;transition:opacity 0.35s ease;
    `;
    document.body.appendChild(flash);
    requestAnimationFrame(() => { flash.style.opacity = '1'; });
    setTimeout(() => { flash.style.opacity = '0'; }, 350);
    setTimeout(() => flash.remove(), 700);
  }

  if (mode === 'light') {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    if (label) label.textContent = 'Night';
    if (metaTheme) metaTheme.setAttribute('content', '#EFF3FB');
  } else {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    if (label) label.textContent = 'Day';
    if (metaTheme) metaTheme.setAttribute('content', '#05090F');
  }
  localStorage.setItem('votesmart_theme', mode);
}

/* ═══════════════════════════════════════════════════════════════
   CUSTOM CURSOR ENGINE  (click-burst only — system cursor shown)
   ═══════════════════════════════════════════════════════════════ */
function initCursor() {
  // Touch-only devices: nothing to do
  if (window.matchMedia('(hover:none) and (pointer:coarse)').matches) return;

  const canvas = document.getElementById('cursorCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  // Indian tricolor palette
  const PARTICLE_COLORS = [
    '#FF6B35', '#FF8C5A', '#FFB347',   // Saffron
    '#ffffff', '#e8f0ff',               // White
    '#138808', '#1AAD0A', '#4deb3d',   // Green
    '#1447A0', '#4a7dd4',              // Ashoka Blue
  ];

  const particles = [];

  function burstParticles(x, y) {
    const count = 20;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = Math.random() * 3.5 + 2;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: Math.random() * 4 + 2,
        life: 1,
        decay: Math.random() * 0.025 + 0.018,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      });
    }
  }

  window.addEventListener('mousedown', () => burstParticles(mouseX, mouseY));

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x  += p.vx;
      p.y  += p.vy;
      p.vy += 0.05;  // gravity
      p.vx *= 0.97;  // air drag
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.shadowBlur  = 14;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

/* ═══════════════════════════════════════════════════════════════
   LANGUAGE SYSTEM  (EN / HI full-page switch)
   ═══════════════════════════════════════════════════════════════ */
function initLanguage() {
  const saved = localStorage.getItem('votesmart_lang') || 'en';
  applyLanguage(saved, false); // silent on load
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'hi' : 'en', true);
}

function applyLanguage(lang, showToast) {
  currentLang = lang;
  const t = TRANSLATIONS[lang];

  // Update all data-i18n text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Update language toggle button label (shows the OTHER language)
  const label = document.getElementById('langSwitchLabel');
  if (label) label.textContent = lang === 'en' ? 'हिं' : 'EN';

  // Update <html lang> for accessibility
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

  // Re-render DYK cards with correct language front/back
  initDYK();

  // Also switch VIVA chatbot language to match
  if (lang === 'hi') setVivaLang('hi');
  else setVivaLang('en');

  localStorage.setItem('votesmart_lang', lang);

  if (showToast) {
    showToast(
      lang === 'hi' ? 'हिंदी भाषा चालू! 🇮🇳' : 'Switched to English! 🇮🇳',
      lang === 'hi' ? 'पूरी वेबसाइट अब हिंदी में है' : 'The entire website is now in English'
    );
  }
}
