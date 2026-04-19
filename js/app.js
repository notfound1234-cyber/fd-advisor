/* ═══════════════════════════════════════════════════════════
   FD ADVISOR — LANGUAGE ENGINE + CALCULATOR + CHAT
   Languages: en · hi · bn · bh
   ═══════════════════════════════════════════════════════════ */

/* ─── LANGUAGE DATA ─── */
const T = {
  /* ── NAV ── */
  'nav-jargon':    { en:'Jargon Guide',     hi:'जार्गन समझें',       bn:'পরিভাষা বুঝুন',     bh:'जार्गन समझीं' },
  'nav-whyfd':     { en:'Why FD?',          hi:'FD क्यों?',          bn:'FD কেন?',           bh:'FD काहे?' },
  'nav-calc':      { en:'Calculator',       hi:'कैलकुलेटर',          bn:'ক্যালকুলেটর',       bh:'हिसाब' },
  'nav-banks':     { en:'Bank Rates',       hi:'बैंक दरें',          bn:'ব্যাংক রেট',        bh:'बैंक दर' },
  'nav-testi':     { en:'Success Stories',  hi:'सफलता कहानियां',     bn:'সাফল্যের গল্প',     bh:'सफलता कहानी' },
  'nav-faq':       { en:'FAQ',              hi:'FAQ',                bn:'FAQ',               bh:'FAQ' },

  /* ── HERO ── */
  'hero-badge':    { en:'🇮🇳 India\'s First Multilingual FD Advisor', hi:'🇮🇳 भारत का पहला बहुभाषी FD सलाहकार', bn:'🇮🇳 ভারতের প্রথম বহুভাষিক FD উপদেষ্টা', bh:'🇮🇳 भारत के पहिला बहुभाषी FD सलाहकार' },
  'hero-h1':       {
    en: '<span class="accent">Fixed Deposit</span> — Explained in <span class="gold">Your Language</span>',
    hi: '<span class="accent">Fixed Deposit</span> समझें — <span class="gold">अपनी भाषा में</span>',
    bn: '<span class="accent">Fixed Deposit</span> বুঝুন — <span class="gold">আপনার ভাষায়</span>',
    bh: '<span class="accent">Fixed Deposit</span> समझीं — <span class="gold">आपन भाषा में</span>'
  },
  'hero-sub':      {
    en: 'Confused by terms like "7.25% p.a. — 12M tenor — Cumulative"? Don\'t worry! We explain every FD term in plain language and guide you step by step.',
    hi: '"7.25% p.a. — 12M tenor — Cumulative" जैसे शब्द देखकर घबराएं नहीं। हम आपको FD की हर बात सरल भाषा में समझाएंगे।',
    bn: '"7.25% p.a. — 12M tenor — Cumulative" দেখে ঘাবড়াবেন না। আমরা সহজ ভাষায় সব বুঝিয়ে দেব।',
    bh: '"7.25% p.a. — 12M tenor — Cumulative" देखके घबराईं मत। हम आपके सब कुछ सरल भाषा में समझाइब।'
  },
  'hero-rate-label':{ en:'Example — A Typical FD Offer', hi:'उदाहरण — एक सामान्य FD ऑफर', bn:'উদাহরণ — একটি সাধারণ FD অফার', bh:'उदाहरण — एगो सामान्य FD ऑफर' },
  'hero-bank':     { en:'🏦 Your Bank', hi:'🏦 आपका बैंक', bn:'🏦 আপনার ব্যাংক', bh:'🏦 आपन बैंक' },
  'hero-tenor':    { en:'📅 12 Months', hi:'📅 12 महीने', bn:'📅 ১২ মাস', bh:'📅 12 महीना' },
  'hero-insured':  { en:'✅ DICGC Insured', hi:'✅ DICGC बीमित', bn:'✅ DICGC বীমাকৃত', bh:'✅ DICGC बीमित' },
  'hero-cta1':     { en:'Understand Jargon →', hi:'जार्गन समझें →', bn:'পরিভাষা বুঝুন →', bh:'जार्गन समझीं →' },
  'hero-cta2':     { en:'Calculate Returns', hi:'रिटर्न कैलकुलेट करें', bn:'রিটার্ন হিসাব করুন', bh:'फायदा हिसाब करीं' },
  'hero-tagline':  {
    en: '"Don\'t just save money, learn to grow it too"',
    hi: '"Sirf paise bachana nahi, unhe badhana bhi zaroori hai"',
    bn: '"Shudhu taka bachano noy, taka baranoo shikhun"',
    bh: '"Sirf paisa bachawal naikhe, badhawl bhi zaroori ba"'
  },

  /* ── JARGON SECTION ── */
  'jargon-tag':    { en:'Jargon Buster', hi:'जार्गन बस्टर', bn:'পরিভাষা ব্যাখ্যা', bh:'जार्गन समझाव' },
  'jargon-title':  { en:'Banking Words — Plain & Simple', hi:'बैंकिंग शब्द — सरल भाषा में', bn:'ব্যাংকিং শব্দ — সহজ ভাষায়', bh:'बैंकिंग शब्द — आसान भाषा में' },
  'jargon-desc':   { en:'Every confusing English term in FD offers, explained clearly in your language.', hi:'FD के ऑफर में दिखने वाले मुश्किल अंग्रेजी शब्दों का मतलब अब आपकी भाषा में।', bn:'FD অফারে কঠিন ইংরেজি শব্দের মানে এখন আপনার ভাষায়।', bh:'FD ऑफर में कठिन अंग्रेजी शब्द के मतलब अब आपन भाषा में।' },
  /* jargon card contents */
  'j1-plain': {
    en: '<span class="hl">Per Year</span> — How much interest you earn in one year. 8.50% p.a. means ₹8,500 earned on ₹1 lakh every year.',
    hi: '<span class="hl">प्रति वर्ष</span> — एक साल में आपको कितना ब्याज मिलेगा। 8.50% p.a. का मतलब है ₹1 लाख पर साल में ₹8,500 ब्याज।',
    bn: '<span class="hl">প্রতি বছর</span> — এক বছরে কত সুদ পাবেন। 8.50% p.a. মানে ₹১ লাখে বছরে ₹৮,৫০০ সুদ।',
    bh: '<span class="hl">प्रति साल</span> — एक साल में कतना ब्याज मिली। 8.50% p.a. माने ₹1 लाख पर साल में ₹8,500 ब्याज।'
  },
  'j2-plain': {
    en: '<span class="hl">Duration / Lock-in Period</span> — How long you keep money in the FD. "12M" = 12 months. Withdrawing early may attract a 0.5–1% penalty.',
    hi: '<span class="hl">अवधि</span> — कितने समय के लिए पैसा जमा करना है। "12M" = 12 महीने। पहले निकाला तो 0.5–1% जुर्माना।',
    bn: '<span class="hl">মেয়াদ</span> — কতদিনের জন্য টাকা জমা। "12M" = ১২ মাস। আগে তুললে জরিমানা।',
    bh: '<span class="hl">अवधि</span> — कतना समय के लिए पइसा रखल जाई। "12M" = 12 महीना। पहिले निकाला त जुर्माना।'
  },
  'j3-plain': {
    en: '<span class="hl">Small Finance Bank</span> — A bank licensed by RBI, focused on smaller customers. They sometimes offer slightly higher interest rates. DICGC insured up to ₹5 lakh.',
    hi: '<span class="hl">छोटा वित्त बैंक</span> — RBI द्वारा लाइसेंस प्राप्त बैंक। कभी-कभी बड़े बैंकों से ज़्यादा ब्याज देते हैं। DICGC बीमा से ₹5 लाख तक सुरक्षित।',
    bn: '<span class="hl">ক্ষুদ্র অর্থ ব্যাংক</span> — RBI লাইসেন্সপ্রাপ্ত ব্যাংক। কখনো বড় ব্যাংকের চেয়ে বেশি সুদ দেয়। DICGC বীমায় ₹৫ লাখ নিরাপদ।',
    bh: '<span class="hl">छोट वित्त बैंक</span> — RBI लइसेंसधारी बैंक। कबो-कबो बड़ बैंक से जादा ब्याज देला। DICGC बीमा से ₹5 लाख तक सुरक्षित।'
  },
  'j4-plain': {
    en: '<span class="hl">Government deposit insurance</span> — Even if the bank shuts down, the government returns up to ₹5 lakh. Applies to SBI, HDFC, ICICI and all DICGC-registered banks.',
    hi: '<span class="hl">सरकारी जमा बीमा</span> — अगर बैंक डूब जाए तो भी सरकार ₹5 लाख तक वापस करती है। SBI, HDFC, ICICI — सभी बैंकों पर लागू।',
    bn: '<span class="hl">সরকারি আমানত বীমা</span> — ব্যাংক বন্ধ হলেও সরকার ₹৫ লাখ ফেরত দেয়। SBI, HDFC, ICICI — সব ব্যাংকে প্রযোজ্য।',
    bh: '<span class="hl">सरकारी जमा बीमा</span> — अगर बैंक डूब जाए तबो सरकार ₹5 लाख तक वापस करेला। SBI, HDFC, ICICI — सब बैंक पर लागू।'
  },
  'j5-plain': {
    en: '<span class="hl">Cumulative</span> = Interest paid at end (higher total). <span class="hl">Non-Cumulative</span> = Interest paid monthly/quarterly (regular income).',
    hi: '<span class="hl">Cumulative</span> = ब्याज अंत में (ज़्यादा फायदा)। <span class="hl">Non-Cumulative</span> = ब्याज हर महीने/तिमाही (मासिक आय)।',
    bn: '<span class="hl">Cumulative</span> = সুদ শেষে (বেশি লাভ)। <span class="hl">Non-Cumulative</span> = মাসে/তিন মাসে সুদ (নিয়মিত আয়)।',
    bh: '<span class="hl">Cumulative</span> = ब्याज आखिर में (जादा फायदा)। <span class="hl">Non-Cumulative</span> = ब्याज हर महीना (महीनावारी कमाई)।'
  },
  'j6-plain': {
    en: 'If annual interest exceeds <span class="hl">₹40,000</span>, the bank deducts tax (TDS) at source. Submit Form 15G (age < 60) or 15H (senior citizens) to avoid it.',
    hi: 'अगर एक साल में ब्याज <span class="hl">₹40,000</span> से ज़्यादा हो तो बैंक TDS काटता है। Form 15G (60 से कम) या 15H (वरिष्ठ) भरकर बचाएं।',
    bn: 'বার্ষিক সুদ <span class="hl">₹৪০,০০০</span> এর বেশি হলে ব্যাংক TDS কাটে। Form 15G (৬০ নিচে) বা 15H (প্রবীণ) জমা দিন।',
    bh: 'साल में ब्याज <span class="hl">₹40,000</span> से जादा होई त बैंक TDS काटेला। Form 15G या 15H भरके बचाईं।'
  },

  /* ── WHY CHOOSE FD ── */
  'whyfd-tag':     { en:'FD vs Other Investments', hi:'FD vs अन्य निवेश', bn:'FD vs অন্যান্য বিনিয়োগ', bh:'FD vs दोसर निवेश' },
  'whyfd-title':   { en:'Why Choose Fixed Deposit?', hi:'Fixed Deposit क्यों चुनें?', bn:'Fixed Deposit কেন বেছে নেবেন?', bh:'Fixed Deposit काहे चुनीं?' },
  'whyfd-desc':    { en:'Compare FD with Stocks, Mutual Funds and Gold.', hi:'FD की तुलना शेयर बाज़ार, म्यूचुअल फंड और सोने से करें।', bn:'FD-কে শেয়ার বাজার, মিউচুয়াল ফান্ড ও সোনার সাথে তুলনা করুন।', bh:'FD के तुलना शेयर बाज़ार, म्यूचुअल फंड आ सोना से करीं।' },
  'whyfd-best':    { en:'⭐ Safest', hi:'⭐ सबसे सुरक्षित', bn:'⭐ সবচেয়ে নিরাপদ', bh:'⭐ सबसे सुरक्षित' },
  'whyfd-risk':    { en:'Risk', hi:'जोखिम', bn:'ঝুঁকি', bh:'जोखिम' },
  'whyfd-fd1':     { en:'✅ DICGC Insured — up to ₹5 lakh safe', hi:'✅ DICGC बीमा — ₹5 लाख तक सुरक्षित', bn:'✅ DICGC বীমা — ₹৫ লাখ পর্যন্ত নিরাপদ', bh:'✅ DICGC बीमा — ₹5 लाख तक सुरक्षित' },
  'whyfd-fd2':     { en:'✅ Guaranteed Returns — zero risk', hi:'✅ गारंटीड रिटर्न — कोई जोखिम नहीं', bn:'✅ নিশ্চিত রিটার্ন — কোনো ঝুঁকি নেই', bh:'✅ पक्का रिटर्न — कवनो जोखिम नइखे' },
  'whyfd-fd3':     { en:'✅ Senior Citizens get 0.5% extra', hi:'✅ Senior Citizens को 0.5% अतिरिक्त', bn:'✅ প্রবীণদের ০.৫% বেশি', bh:'✅ बुजुर्ग के 0.5% जादा' },
  'whyfd-stocks':  { en:'Stock Market', hi:'शेयर बाज़ार', bn:'শেয়ার বাজার', bh:'शेयर बाज़ार' },
  'whyfd-st1':     { en:'⚠️ Market volatility', hi:'⚠️ बाज़ार में उतार-चढ़ाव', bn:'⚠️ বাজারে ওঠানামা', bh:'⚠️ बाज़ार में उतार-चढ़ाव' },
  'whyfd-st2':     { en:'❌ No guarantee — loss possible', hi:'❌ कोई गारंटी नहीं — नुकसान संभव', bn:'❌ কোনো গ্যারান্টি নেই — লোকসান সম্ভব', bh:'❌ कवनो गारंटी नइखे — नुकसान हो सकेला' },
  'whyfd-st3':     { en:'📚 Needs knowledge & experience', hi:'📚 बहुत ज्ञान और अनुभव चाहिए', bn:'📚 জ্ঞান ও অভিজ্ঞতা দরকার', bh:'📚 बहुत ज्ञान आ अनुभव चाहीं' },
  'whyfd-mf':      { en:'Mutual Funds', hi:'म्यूचुअल फंड', bn:'মিউচুয়াল ফান্ড', bh:'म्यूचुअल फंड' },
  'whyfd-mf1':     { en:'⚠️ Returns depend on market', hi:'⚠️ रिटर्न बाज़ार पर निर्भर', bn:'⚠️ রিটার্ন বাজারের উপর নির্ভর', bh:'⚠️ रिटर्न बाज़ार पर निर्भर बा' },
  'whyfd-mf2':     { en:'❌ Returns not fixed', hi:'❌ रिटर्न फिक्स नहीं होता', bn:'❌ রিটার্ন নির্দিষ্ট নয়', bh:'❌ रिटर्न फिक्स नइखे' },
  'whyfd-mf3':     { en:'📅 Better for long term', hi:'📅 लंबी अवधि में बेहतर', bn:'📅 দীর্ঘমেয়াদে ভালো', bh:'📅 लंबा समय में बढ़िया' },
  'whyfd-gold':    { en:'Gold', hi:'सोना (Gold)', bn:'সোনা (Gold)', bh:'सोना (Gold)' },
  'whyfd-g1':      { en:'⚠️ Price volatility', hi:'⚠️ कीमत में उतार-चढ़ाव', bn:'⚠️ দামে ওঠানামা', bh:'⚠️ कीमत में उतार-चढ़ाव' },
  'whyfd-g2':      { en:'❌ No interest / dividends', hi:'❌ कोई ब्याज / डिविडेंड नहीं', bn:'❌ কোনো সুদ / লভ্যাংশ নেই', bh:'❌ कवनो ब्याज / डिविडेंड नइखे' },
  'whyfd-g3':      { en:'🔒 Theft risk with physical gold', hi:'🔒 फिज़िकल सोने में चोरी का जोखिम', bn:'🔒 ভৌত সোনায় চুরির ঝুঁকি', bh:'🔒 असली सोना में चोरी के खतरा' },
  'whyfd-note':    { en:'* Stock, MF and Gold returns depend on market. Past performance is not future guarantee.', hi:'* शेयर, म्यूचुअल फंड और सोने के रिटर्न बाज़ार पर निर्भर हैं। पिछला प्रदर्शन भविष्य की गारंटी नहीं।', bn:'* শেয়ার, মিউচুয়াল ফান্ড ও সোনার রিটার্ন বাজারের ওপর নির্ভরশীল।', bh:'* शेयर, म्यूचुअल फंड आ सोना के रिटर्न बाज़ार पर निर्भर बा।' },
  /* ── COUNTER BAR ── */
  'counter-users':    { en:'Happy Users', hi:'खुश उपयोगकर्ता', bn:'সন্তুষ্ট ব্যবহারকারী', bh:'खुश लोग' },
  'counter-invested': { en:'Total FD Invested', hi:'कुल FD निवेश', bn:'মোট FD বিনিয়োগ', bh:'कुल FD निवेश' },
  'counter-langs':    { en:'Languages Supported', hi:'समर्थित भाषाएं', bn:'সমর্থিত ভাষা', bh:'भाषा समर्थित' },
  'counter-banks':    { en:'Partner Banks', hi:'पार्टनर बैंक', bn:'অংশীদার ব্যাংক', bh:'पार्टनर बैंक' },
  /* ── TESTIMONIALS ── */
  'testi-tag':     { en:'Success Stories', hi:'सफलता की कहानियां', bn:'সাফল্যের গল্প', bh:'सफलता के कहानी' },
  'testi-title':   { en:'What Our Users Say', hi:'हमारे उपयोगकर्ता क्या कहते हैं', bn:'আমাদের ব্যবহারকারীরা কী বলেন', bh:'हमार उपयोगकर्ता का कहेलन' },
  'testi-invested':{ en:'Invested', hi:'जमा', bn:'জমা', bh:'जमा' },
  'testi-earned':  { en:'Earned', hi:'कमाया', bn:'আয়', bh:'कमाइल' },
  'testi1-q': { en:'"I knew nothing about FD. This site explained everything in Hindi. Now I invest wisely!"', hi:'"मुझे FD के बारे में कुछ नहीं पता था। इस वेबसाइट ने सब कुछ हिंदी में समझा दिया। अब मैं समझदारी से FD में निवेश करता हूं!"', bn:'"FD সম্পর্কে কিছু জানতাম না। এই ওয়েবসাইট সব বুঝিয়ে দিল!"', bh:'"हमरा FD के बारे में कुछो ना पता रहे। ई वेबसाइट सब समझा देलक!"' },
  'testi1-name': { en:'Rajesh Kumar', hi:'राजेश कुमार', bn:'রাজেশ কুমার', bh:'राजेश कुमार' },
  'testi1-loc':  { en:'Patna, Bihar', hi:'पटना, बिहार', bn:'পাটনা, বিহার', bh:'पटना, बिहार' },
  'testi2-q': { en:'"Calculator showed exact returns. Very easy and reliable!"', hi:'"कैलकुलेटर से पहले ही पता चल गया कि कितना मिलेगा। बहुत आसान और भरोसेमंद। सबको recommend करती हूं!"', bn:'"ক্যালকুলেটর দিয়ে আগেই জেনে গেলাম কত পাব!"', bh:'"कैलकुलेटर से पहिलहीं पता चल गइल कतना मिली!"' },
  'testi2-name': { en:'Priya Sharma', hi:'प्रिया शर्मा', bn:'প্রিয়া শর্মা', bh:'प्रिया शर्मा' },
  'testi2-loc':  { en:'Delhi', hi:'दिल्ली', bn:'দিল্লি', bh:'दिल्ली' },
  'testi3-q': { en:'"I understood everything in Bengali. FD Advisor made it so simple!"', hi:'"बांग्ला में सब समझ आ गया। FD Advisor ने बहुत आसान कर दिया!"', bn:'"আমি বাংলায় সব বুঝতে পেরেছি। FD Advisor অনেক সহজ করে দিয়েছে। ধন্যবাদ!"', bh:'"बंगाली में सब समझ आ गइल। धन्यवाद!"' },
  'testi3-name': { en:'Anita Das', hi:'अनिता दास', bn:'অনিতা দাস', bh:'अनिता दास' },
  'testi3-loc':  { en:'Kolkata', hi:'कोलकाता', bn:'কলকাতা', bh:'कोलकाता' },
  /* ── FAQ ── */
  'faq-tag':  { en:'Frequently Asked Questions', hi:'अक्सर पूछे जाने वाले सवाल', bn:'প্রায়শই জিজ্ঞাসিত প্রশ্ন', bh:'अक्सर पूछल जाए वाला सवाल' },
  'faq-title':{ en:'Your Questions — Our Answers', hi:'आपके सवाल — हमारे जवाब', bn:'আপনার প্রশ্ন — আমাদের উত্তর', bh:'आपन सवाल — हमार जवाब' },
  'faq1-q': { en:'What is the minimum FD amount?', hi:'FD में न्यूनतम कितना जमा कर सकते हैं?', bn:'FD-তে ন্যূনতম কত জমা করা যায়?', bh:'FD में कम से कम कतना जमा कर सकीलें?' },
  'faq1-a': { en:'Most banks start at ₹1,000. Some require ₹5,000 or ₹10,000.', hi:'अधिकांश बैंकों में न्यूनतम ₹1,000 से FD खोल सकते हैं। कुछ बैंक ₹5,000 या ₹10,000 से शुरू करते हैं।', bn:'বেশিরভাগ ব্যাংকে ₹১,০০০ দিয়ে FD খোলা যায়।', bh:'जादातर बैंक में ₹1,000 से FD खुलेला।' },
  'faq2-q': { en:'Can I break an FD early?', hi:'क्या FD को समय से पहले तोड़ सकते हैं?', bn:'FD কি মেয়াদের আগে ভাঙা যায়?', bh:'का FD के समय से पहिले तोड़ सकीलें?' },
  'faq2-a': { en:'Yes, but 0.5–1% penalty applies. Tax Saver FD has 5-year lock-in.', hi:'हाँ, लेकिन समय से पहले तोड़ने पर 0.5–1% पेनल्टी लगती है और ब्याज दर कम हो जाती है। Tax Saver FD में 5 साल का lock-in होता है।', bn:'হ্যাঁ, তবে ০.৫-১% জরিমানা ও কম সুদ হবে।', bh:'हँ, लेकिन 0.5–1% जुर्माना लागेला।' },
  'faq3-q': { en:'When is TDS deducted on FD?', hi:'FD पर TDS कब कटता है?', bn:'FD-তে TDS কখন কাটা হয়?', bh:'FD पर TDS कब कटेला?' },
  'faq3-a': { en:'When annual interest exceeds ₹40,000 (₹50,000 for seniors). File Form 15G/15H to avoid.', hi:'एक साल में ₹40,000 से ज़्यादा ब्याज होने पर बैंक TDS काटता है (Senior Citizens के लिए ₹50,000)। Form 15G/15H भरकर बचा सकते हैं।', bn:'বার্ষিক সুদ ₹৪০,০০০ এর বেশি হলে TDS কাটা হয়।', bh:'साल में ₹40,000 से जादा ब्याज पर TDS कटेला।' },
  'faq4-q': { en:'How much extra for Senior Citizens?', hi:'Senior Citizens को कितना अतिरिक्त ब्याज मिलता है?', bn:'Senior Citizens কত বেশি সুদ পান?', bh:'बुजुर्ग लोग के कतना जादा ब्याज मिलेला?' },
  'faq4-a': { en:'0.25–0.50% extra. Many banks offer up to 7.5% for seniors!', hi:'60 साल से ज़्यादा उम्र वालों को लगभग सभी बैंकों में 0.25–0.50% अतिरिक्त ब्याज मिलता है। कई बैंकों में Senior Citizens को 7.5% तक ब्याज मिल सकता है!', bn:'৬০ বছরের বেশি বয়সীদের ০.২৫-০.৫০% বেশি সুদ।', bh:'60 से उपर वालन के 0.25–0.50% जादा ब्याज मिलेला।' },
  'faq5-q': { en:'What is DICGC insurance?', hi:'DICGC बीमा क्या है?', bn:'DICGC বীমা কী?', bh:'DICGC बीमा का होला?' },
  'faq5-a': { en:'Government deposit insurance. Up to ₹5 lakh safe even if bank fails. Applies to SBI, HDFC, ICICI and all banks.', hi:'DICGC सरकारी जमा बीमा है। अगर बैंक डूब जाए तो भी आपके ₹5 लाख तक वापस मिलते हैं। SBI, HDFC, ICICI — सभी बैंकों पर लागू।', bn:'সরকারি আমানত বীমা। ব্যাংক বন্ধ হলেও ₹৫ লাখ ফেরত।', bh:'सरकारी जमा बीमा बा। बैंक डूबो जाए त ₹5 लाख तक वापस मिलेला।' },
  'faq6-q': { en:'Cumulative vs Non-Cumulative FD?', hi:'Cumulative और Non-Cumulative FD में क्या अंतर है?', bn:'Cumulative ও Non-Cumulative FD-র পার্থক্য কী?', bh:'Cumulative आ Non-Cumulative में का अंतर बा?' },
  'faq6-a': { en:'Cumulative pays at end (more profit). Non-Cumulative pays monthly — good for regular income.', hi:'Cumulative FD में ब्याज अंत में मिलता है (ज़्यादा फायदा)। Non-Cumulative में ब्याज हर महीने/तिमाही मिलता है — मासिक आय के लिए अच्छा।', bn:'Cumulative-এ শেষে সুদ (বেশি লাভ)। Non-Cumulative-এ মাসে মাসে সুদ।', bh:'Cumulative में ब्याज आखिर में। Non-Cumulative में हर महीना मिलेला।' },

  /* ── BOOKING ── */
  'booking-tag':   { en:'Booking Guide', hi:'बुकिंग गाइड', bn:'বুকিং গাইড', bh:'बुकिंग गाइड' },
  'booking-title': { en:'Book Your FD — 5 Easy Steps', hi:'FD बुक करना — बस 5 आसान कदम', bn:'FD বুক করুন — মাত্র ৫টি ধাপ', bh:'FD बुकिंग — बस 5 आसान कदम' },
  's1-title': { en:'Choose Bank',     hi:'बैंक चुनें',       bn:'ব্যাংক বেছে নিন',  bh:'बैंक चुनीं' },
  's1-desc':  { en:'Compare rates and safety. Always pick a DICGC-insured bank.',         hi:'ब्याज दर और सुरक्षा देखकर बैंक तय करें। DICGC बीमा वाला चुनें।', bn:'সুদের হার ও নিরাপত্তা দেখুন। DICGC বীমাযুক্ত বেছে নিন।',  bh:'ब्याज दर आ सुरक्षा देखके बैंक चुनीं। DICGC बीमा वाला।' },
  's2-title': { en:'Fix Amount',      hi:'राशि तय करें',     bn:'পরিমাণ ঠিক করুন',  bh:'रकम तय करीं' },
  's2-desc':  { en:'Min ₹1,000. Split amounts above ₹5 lakh across different banks.',     hi:'न्यूनतम ₹1,000 से शुरू। ₹5 लाख से ज़्यादा को अलग बैंकों में रखें।', bn:'ন্যূনতম ₹১,০০০। ₹৫ লাখের বেশি ভাগ করুন।',               bh:'कम से कम ₹1,000। ₹5 लाख से जादा अलग-अलग बैंक में रखीं।' },
  's3-title': { en:'Pick Duration',   hi:'अवधि चुनें',       bn:'মেয়াদ বেছে নিন',  bh:'अवधि चुनीं' },
  's3-desc':  { en:'7 days to 10 years. Best rates usually at 1–3 years.',                hi:'7 दिन से 10 साल। ज़्यादातर बैंकों में 1–3 साल पर सबसे अच्छा रेट।', bn:'৭ দিন থেকে ১০ বছর। সেরা রেট সাধারণত ১-৩ বছরে।',          bh:'7 दिन से 10 साल। 1–3 साल पर सबसे नीमन रेट मिलेला।' },
  's4-title': { en:'Complete KYC',    hi:'KYC पूरा करें',    bn:'KYC সম্পন্ন করুন', bh:'KYC पूरा करीं' },
  's4-desc':  { en:'Bring Aadhaar, PAN & passbook. Online? Video KYC works too.',         hi:'आधार, PAN और पासबुक लेकर जाएं। ऑनलाइन में Video KYC भी होती है।', bn:'আধার, PAN ও পাসবুক নিন। অনলাইনে Video KYC-ও হয়।',        bh:'आधार, PAN आ पासबुक लेके जाईं। ऑनलाइन में Video KYC भी होला।' },
  's5-title': { en:'Get FD Receipt',  hi:'FD रसीद पाएं',     bn:'FD রসিদ পান',      bh:'FD रसीद पाईं' },
  's5-desc':  { en:'Keep your FD certificate safe. Note the maturity date carefully.',    hi:'FD Certificate संभाल कर रखें। Maturity तारीख नोट करें।',           bn:'FD Certificate সংরক্ষণ করুন। Maturity তারিখ লিখে রাখুন।',  bh:'FD Certificate संभाल के रखीं। Maturity तारीख नोट करीं।' },

  /* ── CALCULATOR ── */
  'calc-tag':      { en:'FD Calculator', hi:'FD कैलकुलेटर', bn:'FD ক্যালকুলেটর', bh:'FD हिसाब' },
  'calc-title':    { en:'Know Your Returns Instantly', hi:'अपना रिटर्न अभी जानें', bn:'আপনার রিটার্ন এখনই জানুন', bh:'आपन फायदा अभी जानीं' },
  'calc-principal':{ en:'Deposit Amount (₹)', hi:'जमा राशि (₹)', bn:'আমানতের পরিমাণ (₹)', bh:'जमा रकम (₹)' },
  'calc-rate':     { en:'Interest Rate (%)', hi:'ब्याज दर (%)', bn:'সুদের হার (%)', bh:'ब्याज दर (%)' },
  'calc-tenure':   { en:'Duration (Months)', hi:'अवधि (महीने)', bn:'মেয়াদ (মাস)', bh:'अवधि (महीना)' },
  'calc-type':     { en:'Interest Type', hi:'ब्याज का प्रकार', bn:'সুদের ধরন', bh:'ब्याज के प्रकार' },
  'opt-compound':  { en:'Cumulative (Compound)', hi:'Cumulative (चक्रवृद्धि)', bn:'Cumulative (চক্রবৃদ্ধি)', bh:'Cumulative (चक्रवृद्धि)' },
  'opt-simple':    { en:'Non-Cumulative (Simple)', hi:'Non-Cumulative (साधारण)', bn:'Non-Cumulative (সাধারণ)', bh:'Non-Cumulative (साधारण)' },
  'res-label':     { en:'Maturity Amount', hi:'परिपक्वता राशि', bn:'পরিপক্বতার পরিমাণ', bh:'मैच्योरिटी रकम' },
  'res-int':       { en:'interest earned', hi:'ब्याज कमाया', bn:'সুদ অর্জিত', bh:'ब्याज कमाइल' },
  'res-principal': { en:'Principal', hi:'मूल राशि', bn:'মূল পরিমাণ', bh:'मूल रकम' },
  'res-interest':  { en:'Total Interest', hi:'कुल ब्याज', bn:'মোট সুদ', bh:'कुल ब्याज' },
  'res-tenure':    { en:'Duration', hi:'अवधि', bn:'মেয়াদ', bh:'अवधि' },
  'res-rate':      { en:'Annual Rate', hi:'वार्षिक दर', bn:'বার্ষিক হার', bh:'सालाना दर' },
  'months':        { en:'Months', hi:'महीने', bn:'মাস', bh:'महीना' },
  'years':         { en:'Years', hi:'साल', bn:'বছর', bh:'साल' },

  /* ── BANKS ── */
  'banks-tag':     { en:'FD Rates — Comparison', hi:'FD रेट्स — तुलना', bn:'FD রেট — তুলনা', bh:'FD रेट — तुलना' },
  'banks-title':   { en:'FD Interest Rates of Major Banks', hi:'प्रमुख बैंकों की FD ब्याज दरें', bn:'প্রধান ব্যাংকের FD সুদের হার', bh:'प्रमुख बैंक के FD ब्याज दर' },
  'th-bank':       { en:'Bank', hi:'बैंक', bn:'ব্যাংক', bh:'बैंक' },
  'th-1yr':        { en:'1 Year Rate', hi:'1 साल दर', bn:'১ বছর হার', bh:'1 साल दर' },
  'th-3yr':        { en:'3 Year Rate', hi:'3 साल दर', bn:'৩ বছর হার', bh:'3 साल दर' },
  'th-min':        { en:'Min Amount', hi:'न्यूनतम राशि', bn:'ন্যূনতম পরিমাণ', bh:'कम से कम रकम' },
  'th-safety':     { en:'Safety', hi:'सुरक्षा', bn:'নিরাপত্তা', bh:'सुरक्षा' },
  'badge-best':    { en:'Most Trusted', hi:'सबसे भरोसेमंद', bn:'সবচেয়ে বিশ্বস্ত', bh:'सबसे भरोसेमंद' },

  /* ── TIPS ── */
  'tips-tag':      { en:'Smart FD Tips', hi:'स्मार्ट निवेश टिप्स', bn:'স্মার্ট FD টিপস', bh:'होशियार FD टिप्स' },
  'tips-title':    { en:'Know This Before Investing', hi:'FD में पैसा लगाने से पहले ये जानें', bn:'বিনিয়োগের আগে এটা জানুন', bh:'FD में पइसा लगावे से पहिले ई जानीं' },
  'tips-quote':    {
    en: '"Understanding money isn\'t hard, you just need the right way to explain it"',
    hi: '"Paise samajhna mushkil nahi, bas sahi tarike se samjhana aana chahiye"',
    bn: '"Taka bojha kothhin noy, shudhu shothik bhabey bojhate hobe"',
    bh: '"Paisa samajhal mushkil naikhe, bas sahi tarika se samjhawal aana chahiyen"'
  },
  't1-title': { en:'Never keep more than ₹5 lakh in one bank', hi:'₹5 लाख से ज़्यादा मत रखें एक बैंक में', bn:'একটি ব্যাংকে ₹৫ লাখের বেশি রাখবেন না', bh:'एक बैंक में ₹5 लाख से जादा मत रखीं' },
  't1-text':  { en:'DICGC insurance covers only ₹5 lakh. For larger amounts, split across multiple banks.', hi:'DICGC बीमा सिर्फ ₹5 लाख तक है। इससे ज़्यादा हो तो दूसरे बैंक में रखें।', bn:'DICGC বীমা শুধু ₹৫ লাখ পর্যন্ত। বেশি হলে অন্য ব্যাংকে ভাগ করুন।', bh:'DICGC बीमा बस ₹5 लाख तक बा। एससे जादा हो त दूसर बैंक में रखीं।' },
  't2-title': { en:'Try the Laddering Strategy', hi:'Laddering Strategy आजमाएं', bn:'Laddering কৌশল ব্যবহার করুন', bh:'Laddering Strategy अपनाईं' },
  't2-text':  { en:'Split money across different durations (3M, 6M, 1Y, 3Y) so something always matures.', hi:'पैसे को अलग-अलग अवधि में बांटें — 3M, 6M, 1Y, 3Y। हमेशा कुछ mature होता रहेगा।', bn:'টাকা ভাগ করুন ৩M, ৬M, ১Y, ৩Y মেয়াদে। সবসময় কিছু mature হবে।', bh:'पइसा अलग-अलग अवधि में बांटीं — 3M, 6M, 1Y, 3Y। हमेशा कुछ mature होत रही।' },
  't3-title': { en:'File Form 15G / 15H', hi:'Form 15G/15H ज़रूर भरें', bn:'Form 15G/15H অবশ্যই পূরণ করুন', bh:'Form 15G/15H जरूर भरीं' },
  't3-text':  { en:'If your income is below taxable limit, submit this form to stop TDS deduction.', hi:'अगर आपकी सालाना आय टैक्स सीमा से कम है तो यह फॉर्म भरकर TDS बचाएं।', bn:'আয় ট্যাক্স সীমার কম হলে এই ফর্ম পূরণ করে TDS বাঁচান।', bh:'अगर साल के कमाई टैक्स सीमा से कम बा त ई फॉर्म भरके TDS बचाईं।' },
  't4-title': { en:'Senior Citizens get 0.5% extra', hi:'Senior Citizens को मिलता है 0.5% ज़्यादा', bn:'Senior Citizens পান ০.৫% বেশি', bh:'बुजुर्ग लोग के मिलेला 0.5% जादा' },
  't4-text':  { en:'Almost all banks give 0.25–0.5% extra interest to citizens above 60 years.', hi:'60 साल से ज़्यादा उम्र वालों को ज़्यादातर बैंक 0.25–0.5% अतिरिक्त ब्याज देते हैं।', bn:'৬০ বছরের বেশি বয়সীদের প্রায় সব ব্যাংক ০.২৫-০.৫% বেশি সুদ দেয়।', bh:'60 साल से उपर के लोग के जादातर बैंक 0.25–0.5% जादा ब्याज देला।' },
  't5-title': { en:'Check Auto-Renewal Carefully', hi:'Auto-Renewal सावधानी से चुनें', bn:'Auto-Renewal সতর্কভাবে বেছে নিন', bh:'Auto-Renewal सावधानी से चुनीं' },
  't5-text':  { en:'Auto-renewal locks you in at the new (possibly lower) rate. Check manually at maturity.', hi:'Auto-Renewal करने से FD नए (कम) रेट पर renew हो सकती है। Maturity पर manually जांचें।', bn:'Auto-Renewal করলে নতুন (কম) রেটে FD হতে পারে। Maturity-তে manually যাচাই করুন।', bh:'Auto-Renewal से FD नया (कम) रेट पर हो सकेला। Maturity पर खुदे जांचीं।' },
  't6-title': { en:'Post Office FD is Government-Backed', hi:'Post Office FD भी एक विकल्प है', bn:'Post Office FD একটি বিকল্প', bh:'Post Office FD भी एगो विकल्प बा' },
  't6-text':  { en:'Post Office FDs carry a full Government of India guarantee — even safer than DICGC.', hi:'Post Office FD सरकारी गारंटी के साथ आती है — DICGC से भी ज़्यादा सुरक्षित।', bn:'Post Office FD সরকারি গ্যারান্টিসহ — DICGC-এর চেয়েও নিরাপদ।', bh:'Post Office FD सरकारी गारंटी के साथ बा — DICGC से भी जादा सुरक्षित।' },

  /* ── FOOTER ── */
  'footer-desc': {
    en:  'My Mission : "A Simple FD advisor built for you in your language at your pace with guidance that feels Human"',
    hi:  'My Mission : "A Simple FD advisor built for you in your language at your pace with guidance that feels Human"',
    bn:  'My Mission : "A Simple FD advisor built for you in your language at your pace with guidance that feels Human"',
    bh:  'My Mission : "A Simple FD advisor built for you in your language at your pace with guidance that feels Human"'
  },
  'footer-disclaimer': {
    en:  '© 2026 FD Advisor. This website is for informational purposes only, not investment advice. Consult a financial expert before investing.',
    hi:  '© 2026 FD सलाहकार। यह वेबसाइट वित्तीय जानकारी के लिए है, निवेश सलाह नहीं। निवेश से पहले विशेषज्ञ से परामर्श लें।',
    bn:  '© 2026 FD উপদেষ্টা। আর্থিক তথ্যের জন্য, বিনিয়োগ পরামর্শ নয়। বিনিয়োগের আগে বিশেষজ্ঞের পরামর্শ নিন।',
    bh:  '© 2026 FD सलाहकार। ई वेबसाइट जानकारी खातिर बा, निवेश सलाह नइखे। निवेश से पहिले विशेषज्ञ से बात करीं।'
  },
  /* ── FAQ AI CTA ── */
  'faq-more':    { en:'Have more questions? Ask our AI Assistant!', hi:'और कोई सवाल है? हमारे AI सहायक से पूछें!', bn:'আরও প্রশ্ন আছে? AI সহকারীকে জিজ্ঞেস করুন!', bh:'और कोई सवाल बा? AI सहायक से पूछीं!' },
  'faq-ask-ai':  { en:'🤖 Ask AI Assistant', hi:'🤖 AI Assistant से पूछें', bn:'🤖 AI সহকারীকে জিজ্ঞেস করুন', bh:'🤖 AI सहायक से पूछीं' },

  /* ── AI ASSISTANT WIDGET ── */
  'ai-chat-name':   { en:'FD AI Assistant', hi:'FD AI सहायक', bn:'FD AI সহকারী', bh:'FD AI सहायक' },
  'ai-chat-status': { en:'Online — Instant Replies', hi:'ऑनलाइन — तुरंत जवाब', bn:'অনলাইন — তাৎক্ষণিক উত্তর', bh:'ऑनलाइन — फटाफट जवाब' },
  'ai-chat-ph':     { en:'Ask your question...', hi:'अपना सवाल पूछें...', bn:'আপনার প্রশ্ন জিজ্ঞেস করুন...', bh:'आपन सवाल पूछीं...' },
  'ai-chat-init':   {
    en: 'Hello! 🙏 I\'m your AI FD Assistant. Ask me anything about Fixed Deposits — I\'ll explain in your language!',
    hi: 'नमस्ते! 🙏 मैं आपका AI FD सहायक हूं। Fixed Deposit के बारे में कोई भी सवाल पूछें — मैं आपकी भाषा में जवाब दूंगा!',
    bn: 'নমস্কার! 🙏 আমি আপনার AI FD সহকারী। Fixed Deposit সম্পর্কে যেকোনো প্রশ্ন করুন — আপনার ভাষায় উত্তর দেব!',
    bh: 'प्रणाम! 🙏 हम आपन AI FD सहायक बानी। Fixed Deposit के बारे में कुछ भी पूछीं — आपन भाषा में बताइब!'
  },
  'ai-qq1': { en:'What is FD?', hi:'FD क्या है?', bn:'FD কী?', bh:'FD का होला?' },
  'ai-qq2': { en:'Best bank?', hi:'सबसे अच्छा बैंक?', bn:'সেরা ব্যাংক?', bh:'सबसे नीमन बैंक?' },
  'ai-qq3': { en:'Returns on ₹1 lakh?', hi:'₹1 लाख पर कितना मिलेगा?', bn:'₹১ লাখে কত পাব?', bh:'₹1 लाख पर कतना मिली?' },
  'ai-fab-label':   { en:'AI Assistant', hi:'AI सहायक', bn:'AI সহকারী', bh:'AI सहायक' },

  /* ── RECOMMENDER ── */
  'rec-tag':       { en:'🎯 FD For You', hi:'🎯 आपके लिए FD', bn:'🎯 আপনার জন্য FD', bh:'🎯 आपन खातिर FD' },
  'rec-title':     { en:'Choose the Right FD for Your Goal', hi:'आपके लक्ष्य के लिए सही FD चुनें', bn:'আপনার লক্ষ্যের জন্য সঠিক FD বেছে নিন', bh:'आपन लक्ष्य खातिर सही FD चुनीं' },
  'rec-desc':      { en:'Select your goal, amount and duration — we\'ll suggest the best FD for you.', hi:'अपना लक्ष्य, राशि और अवधि चुनें — हम आपको सबसे अच्छी FD बताएंगे।', bn:'আপনার লক্ষ্য, পরিমাণ ও মেয়াদ বেছে নিন — আমরা সেরা FD বলব।', bh:'आपन लक्ष्य, रकम और अवधि चुनीं — हम सबसे नीमन FD बताइब।' },
  'rec-goal-label':{ en:'🎯 What is your goal?', hi:'🎯 आपका लक्ष्य क्या है?', bn:'🎯 আপনার লক্ষ্য কী?', bh:'🎯 आपन लक्ष्य का बा?' },
  'rec-g1':        { en:'🚨 Emergency Fund', hi:'🚨 आपातकालीन फंड', bn:'🚨 জরুরি তহবিল', bh:'🚨 इमर्जेंसी फंड' },
  'rec-g2':        { en:'💒 Marriage', hi:'💒 शादी', bn:'💒 বিবাহ', bh:'💒 बियाह' },
  'rec-g3':        { en:'🎓 Education', hi:'🎓 शिक्षा', bn:'🎓 শিক্ষা', bh:'🎓 पढ़ाई' },
  'rec-g4':        { en:'🏦 Tax Saving', hi:'🏦 टैक्स बचत', bn:'🏦 কর সঞ্চয়', bh:'🏦 टैक्स बचत' },
  'rec-g5':        { en:'📈 Wealth Growth', hi:'📈 संपत्ति वृद्धि', bn:'📈 সম্পদ বৃদ্ধি', bh:'📈 पइसा बढ़ाईं' },
  'rec-amt-label': { en:'💰 How much to invest?', hi:'💰 कितना निवेश करना है?', bn:'💰 কত বিনিয়োগ করবেন?', bh:'💰 कतना लगाईं?' },
  'rec-dur-label': { en:'⏳ For how long?', hi:'⏳ कितने समय के लिए?', bn:'⏳ কত সময়ের জন্য?', bh:'⏳ कतना समय खातिर?' },
  'rec-d1':        { en:'6 Months', hi:'6 महीने', bn:'৬ মাস', bh:'6 महीना' },
  'rec-d2':        { en:'1 Year', hi:'1 साल', bn:'১ বছর', bh:'1 साल' },
  'rec-d3':        { en:'2 Years', hi:'2 साल', bn:'২ বছর', bh:'2 साल' },
  'rec-d4':        { en:'3 Years', hi:'3 साल', bn:'৩ বছর', bh:'3 साल' },
  'rec-d5':        { en:'5 Years', hi:'5 साल', bn:'৫ বছর', bh:'5 साल' },
  'rec-cta':       { en:'Show My FD Recommendation →', hi:'मेरी FD सलाह देखें →', bn:'আমার FD পরামর্শ দেখুন →', bh:'हमार FD सलाह देखीं →' },
  'rec-invest':    { en:'Investment', hi:'निवेश', bn:'বিনিয়োগ', bh:'निवेश' },
  'rec-returns':   { en:'Est. Returns', hi:'अनुमानित रिटर्न', bn:'আনুমানিক রিটার্ন', bh:'अनुमानित रिटर्न' },
  'rec-duration':  { en:'Duration', hi:'अवधि', bn:'মেয়াদ', bh:'अवधि' },
  'rec-tip':       { en:'Tip', hi:'टिप', bn:'টিপ', bh:'टिप' },
  'rec-again':     { en:'🔄 Choose Again', hi:'🔄 फिर से चुनें', bn:'🔄 আবার বেছে নিন', bh:'🔄 फिर से चुनीं' },

  /* ── BOOKING CTA ── */
  'booking-cta':   { en:'🚀 Start Guided Booking →', hi:'🚀 Guided Booking शुरू करें →', bn:'🚀 গাইডেড বুকিং শুরু করুন →', bh:'🚀 Guided Booking शुरू करीं →' },

  /* ── BANKS UPDATED ── */
  'banks-updated': { en:'📅 Rates as of April 2026 — rates may change', hi:'📅 अप्रैल 2026 की दरें — दरें बदल सकती हैं', bn:'📅 এপ্রিল ২০২৬ এর হার — হার পরিবর্তন হতে পারে', bh:'📅 अप्रैल 2026 के दर — दर बदल सकेला' },

  /* ── CALCULATOR DOWNLOAD ── */
  'calc-download': { en:'📥 Download Result', hi:'📥 रिजल्ट डाउनलोड करें', bn:'📥 ফলাফল ডাউনলোড করুন', bh:'📥 रिजल्ट डाउनलोड करीं' },

  /* ── FD TRACKER ── */
  'track-tag':     { en:'📅 FD Tracker', hi:'📅 FD ट्रैकर', bn:'📅 FD ট্র্যাকার', bh:'📅 FD ट्रैकर' },
  'track-title':   { en:'Track Your FD', hi:'अपनी FD ट्रैक करें', bn:'আপনার FD ট্র্যাক করুন', bh:'आपन FD ट्रैक करीं' },
  'track-desc':    { en:'Enter your FD details — we\'ll show how many days remain and how much interest you\'ve earned.', hi:'अपनी FD की डिटेल भरें — हम आपको बताएंगे कितने दिन बचे हैं और कितना ब्याज कमा चुके हैं।', bn:'আপনার FD-র বিবরণ দিন — আমরা বলব কত দিন বাকি এবং কত সুদ অর্জিত হয়েছে।', bh:'आपन FD के डिटेल भरीं — हम बताइब कतना दिन बचल बा और कतना ब्याज कमाइल बा।' },
  'track-amt':     { en:'Deposit Amount (₹)', hi:'जमा राशि (₹)', bn:'জমার পরিমাণ (₹)', bh:'जमा रकम (₹)' },
  'track-rate':    { en:'Interest Rate (% p.a.)', hi:'ब्याज दर (% p.a.)', bn:'সুদের হার (% p.a.)', bh:'ब्याज दर (% p.a.)' },
  'track-start':   { en:'Start Date', hi:'शुरू तारीख', bn:'শুরুর তারিখ', bh:'शुरू तारीख' },
  'track-end':     { en:'Maturity Date', hi:'मैच्यूरिटी तारीख', bn:'ম্যাচিউরিটি তারিখ', bh:'मैच्यूरिटी तारीख' },
  'track-btn':     { en:'📊 Track Now', hi:'📊 ट्रैक करें', bn:'📊 ট্র্যাক করুন', bh:'📊 ट्रैक करीं' },
  'track-elapsed': { en:'Days Elapsed', hi:'बीते दिन', bn:'অতিবাহিত দিন', bh:'बीतल दिन' },
  'track-remaining':{ en:'Days Remaining', hi:'बाकी दिन', bn:'বাকি দিন', bh:'बाकी दिन' },
  'track-earned':  { en:'Earned So Far', hi:'अब तक कमाया', bn:'এখন পর্যন্ত অর্জিত', bh:'अबतक कमाइल' },
  'track-total':   { en:'Total at Maturity', hi:'मैच्यूरिटी पर कुल', bn:'ম্যাচিউরিটিতে মোট', bh:'मैच्यूरिटी पर कुल' },
  'track-remind':  { en:'🔔 Set Maturity Reminder', hi:'🔔 Maturity Reminder सेट करें', bn:'🔔 ম্যাচিউরিটি রিমাইন্ডার সেট করুন', bh:'🔔 Maturity Reminder सेट करीं' },

  /* ── BOOKING MODAL ── */
  'bm-s1':    { en:'🏦 Step 1: Choose Your Bank', hi:'🏦 स्टेप 1: बैंक चुनें', bn:'🏦 ধাপ ১: ব্যাংক বেছে নিন', bh:'🏦 स्टेप 1: बैंक चुनीं' },
  'bm-s2':    { en:'💰 Step 2: Enter Amount', hi:'💰 स्टेप 2: राशि भरें', bn:'💰 ধাপ ২: পরিমাণ লিখুন', bh:'💰 स्टेप 2: रकम भरीं' },
  'bm-s3':    { en:'📅 Step 3: Select Tenure', hi:'📅 स्टेप 3: अवधि चुनें', bn:'📅 ধাপ ৩: মেয়াদ বেছে নিন', bh:'📅 स्टेप 3: अवधि चुनीं' },
  'bm-s4':    { en:'📋 Step 4: KYC Checklist', hi:'📋 स्टेप 4: KYC चेकलिस्ट', bn:'📋 ধাপ ৪: KYC চেকলিস্ট', bh:'📋 स्टेप 4: KYC चेकलिस्ट' },
  'bm-s5':    { en:'🎉 Congratulations! Your FD is ready!', hi:'🎉 बधाई! आपकी FD तैयार है!', bn:'🎉 অভিনন্দন! আপনার FD প্রস্তুত!', bh:'🎉 बधाई! आपन FD तैयार बा!' },
  'bm-dicgc': { en:'⚠️ Over ₹5 lakh! Split across banks for DICGC insurance coverage.', hi:'⚠️ ₹5 लाख से ज़्यादा! DICGC सुरक्षा के लिए राशि बाँटें।', bn:'⚠️ ₹৫ লাখের বেশি! DICGC সুরক্ষার জন্য ভাগ করুন।', bh:'⚠️ ₹5 लाख से जादा! DICGC सुरक्षा खातिर बाँटीं।' },
  'bm-kyc1':  { en:'Aadhaar Card ready', hi:'आधार कार्ड तैयार', bn:'আধার কার্ড প্রস্তুত', bh:'आधार कार्ड तैयार' },
  'bm-kyc2':  { en:'PAN Card ready', hi:'PAN कार्ड तैयार', bn:'PAN কার্ড প্রস্তুত', bh:'PAN कार्ड तैयार' },
  'bm-kyc3':  { en:'Bank Passbook / Account', hi:'बैंक पासबुक / अकाउंट', bn:'ব্যাংক পাসবুক / অ্যাকাউন্ট', bh:'बैंक पासबुक / अकाउंट' },
  'bm-kyc4':  { en:'Mobile Number (OTP)', hi:'मोबाइल नंबर (OTP)', bn:'মোবাইল নম্বর (OTP)', bh:'मोबाइल नंबर (OTP)' },
  'bm-prev':  { en:'← Back', hi:'← पीछे', bn:'← পিছনে', bh:'← पीछे' },
  'bm-next':  { en:'Next →', hi:'आगे →', bn:'পরবর্তী →', bh:'आगे →' },
  'bm-complete':{ en:'✅ Complete', hi:'✅ पूरा करें', bn:'✅ সম্পূর্ণ', bh:'✅ पूरा करीं' },
  'bm-done':  { en:'🎉 Done!', hi:'🎉 हो गया!', bn:'🎉 হয়ে গেছে!', bh:'🎉 हो गइल!' },
  'bm-preview':{ en:'Estimated Returns: Calculating...', hi:'अनुमानित रिटर्न: गणना कर रहे हैं...', bn:'আনুমানিক রিটার্ন: গণনা করা হচ্ছে...', bh:'अनुमानित रिटर्न: हिसाब हो रहल बा...' },

  /* ── QUICK ACTIONS ── */
  'qa-heading':  { en:'What would you like to do?', hi:'आप क्या करना चाहेंगे?', bn:'আপনি কী করতে চান?', bh:'आप का करे के चाहत बानी?' },
  'qa-calc':     { en:'Calculate Returns', hi:'रिटर्न कैलकुलेट करें', bn:'রিটার্ন ক্যালকুলেট করুন', bh:'रिटर्न हिसाब करीं' },
  'qa-book':     { en:'Book an FD', hi:'FD बुक करें', bn:'FD বুক করুন', bh:'FD बुक करीं' },
  'qa-recommend':{ en:'Get FD Advice', hi:'FD सलाह लें', bn:'FD পরামর্শ নিন', bh:'FD सलाह लीं' },
  'qa-track':    { en:'Track My FD', hi:'FD ट्रैक करें', bn:'FD ট্র্যাক করুন', bh:'FD ट्रैक करीं' },
  'qa-compare':  { en:'Compare Banks', hi:'बैंक तुलना करें', bn:'ব্যাংক তুলনা করুন', bh:'बैंक तुलना करीं' },
  'qa-ai':       { en:'Ask AI Assistant', hi:'AI सहायक से पूछें', bn:'AI সহকারীকে জিজ্ঞেস করুন', bh:'AI सहायक से पूछीं' }
};

/* ─── AI ASSISTANT KNOWLEDGE BASE ─── */
const aiKB = {
  en: [
    [/what.*fd|fixed deposit|fd.*mean/i, '<span class="mh">Fixed Deposit (FD)</span> is a savings tool where you deposit money in a bank for a fixed period at a guaranteed interest rate. It\'s one of the safest investments in India! Your money is insured up to ₹5 lakh by DICGC. 🏦'],
    [/best.*bank|which bank|highest|top bank/i, 'FD rates vary by bank. Some popular options:\n🏦 <span class="mh">SBI — 6.80%</span>\n🏦 HDFC — 7.10%\n🏦 ICICI — 6.90%\n🏦 Post Office — 7.10%\n\nAlways compare rates and check DICGC insurance before choosing! Use our comparison table above. 📊'],
    [/1.*lakh|lakh.*return|how much|कितना|100000/i, 'If you deposit <span class="mh">₹1,00,000 at 7.25% p.a.</span> for 12 months:\n• Cumulative → You get ₹1,07,471 (₹7,471 profit!)\n• Non-Cumulative → ~₹604/month as regular income\n\nUse our calculator above for exact returns! 📊'],
    [/interest|earn|return|profit/i, '<span class="mh">Interest = reward your money earns.</span> At 7.25% p.a., ₹1 lakh becomes ₹1,07,250 in 12 months — ₹7,250 profit for simply saving! The best part? It\'s risk-free! 🎉'],
    [/safe|risk|secure|dicgc|insur/i, 'FDs are among the <span class="mh">safest investments</span> in India! DICGC insurance guarantees ₹5 lakh per bank even if the bank fails. Tip: Split large amounts across multiple banks for maximum safety. 🛡️'],
    [/senior|old|60|elder/i, 'Great news for seniors! 👴 Most banks offer <span class="mh">0.25–0.50% extra interest</span> to citizens above 60 years. This can mean up to 7.5% or more at many banks!'],
    [/tax|tds|15g|15h/i, 'TDS applies when annual FD interest exceeds <span class="mh">₹40,000</span> (₹50,000 for seniors). Submit Form 15G/15H to avoid TDS if your total income is below taxable limit. 📋'],
    [/$/, 'I can help with any FD question! Ask me about interest rates, best banks, safety, tax savings, or how to book an FD. I\'m here to make Fixed Deposits simple for you! 😊']
  ],
  hi: [
    [/fd.*क्या|fixed deposit|एफडी/, '<span class="mh">Fixed Deposit (FD)</span> एक बचत योजना है जिसमें आप बैंक में पैसे जमा करते हैं — एक तय समय के लिए, तय ब्याज दर पर। यह भारत का सबसे सुरक्षित निवेश है! DICGC बीमा से ₹5 लाख तक गारंटी। 🏦'],
    [/सबसे अच्छा|कौन.*बैंक|बेस्ट|सबसे ज़्यादा|सबसे ज्यादा/, 'अभी प्रमुख बैंकों के FD रेट:\n🏦 <span class="mh">SBI — 6.80%</span>\n🏦 HDFC — 7.10%\n🏦 ICICI — 6.90%\n🏦 Post Office — 7.10%\n\nसभी DICGC बीमित हैं (₹5 लाख तक)। तुलना के लिए ऊपर टेबल देखें!'],
    [/1.*लाख|लाख.*रिटर्न|कितना.*मिल|100000/, '₹1,00,000 जमा करें <span class="mh">7.25% p.a.</span> पर 12 महीने के लिए:\n• Cumulative → ₹1,07,471 मिलेंगे (₹7,471 का फायदा!)\n• Non-Cumulative → ~₹604/महीना नियमित आय\n\nऊपर कैलकुलेटर से अपनी राशि चेक करें! 📊'],
    [/ब्याज|इंटरेस्ट|फायदा|कमाई/, 'ब्याज = आपके पैसे पर मिलने वाला <span class="mh">इनाम</span>! 7.25% p.a. पर ₹1 लाख → 12 महीने में ₹1,07,250। ₹7,250 का शुद्ध फायदा — बिना किसी जोखिम के! 🎉'],
    [/सुरक्षित|जोखिम|safe|dicgc|बीमा/, 'FD भारत का <span class="mh">सबसे सुरक्षित निवेश</span> है! DICGC बीमा ₹5 लाख तक की गारंटी देता है — बैंक डूबे तो भी पैसा वापस। टिप: बड़ी रकम को कई बैंकों में बांटें! 🛡️'],
    [/टैक्स|tds|15g|15h/, 'ब्याज ₹40,000 से ज़्यादा होने पर बैंक <span class="mh">TDS काटता है</span>। अगर आपकी कुल आय टैक्स सीमा से कम है तो Form 15G/15H भरकर TDS बचाएं! 📋'],
    [/$/, 'मैं FD से जुड़े हर सवाल में मदद कर सकता हूं! ब्याज दर, बेस्ट बैंक, सुरक्षा, टैक्स बचत, या FD कैसे बुक करें — कुछ भी पूछें! 😊']
  ],
  bn: [
    [/fd.*কী|fixed deposit|এফডি/, '<span class="mh">Fixed Deposit (FD)</span> একটি সঞ্চয় প্রকল্প — নির্দিষ্ট সময়ের জন্য ব্যাংকে টাকা জমা রাখুন, নিশ্চিত সুদ পান। ভারতের সবচেয়ে নিরাপদ বিনিয়োগ! DICGC বীমায় ₹৫ লাখ গ্যারান্টি। 🏦'],
    [/সেরা|কোন.*ব্যাংক|বেস্ট|সবচেয়ে/, 'বর্তমান প্রধান ব্যাংকের FD রেট:\n🏦 <span class="mh">SBI — 6.80%</span>\n🏦 HDFC — 7.10%\n🏦 ICICI — 6.90%\n🏦 Post Office — 7.10%\n\nসবই DICGC বীমাযুক্ত (₹৫ লাখ পর্যন্ত)!'],
    [/১.*লাখ|লাখ.*রিটার্ন|কত.*পাব|100000/, '₹১,০০,০০০ জমা করলে <span class="mh">8.5% p.a.</span> হারে ১২ মাসে:\n• Cumulative → ₹১,০৮,৮৩৯ পাবেন (₹৮,৮৩৯ লাভ!)\n• Non-Cumulative → ~₹৭০৮/মাস নিয়মিত আয়\n\nউপরে ক্যালকুলেটরে চেক করুন! 📊'],
    [/$/, 'FD সম্পর্কে যেকোনো প্রশ্ন করুন! সুদের হার, সেরা ব্যাংক, নিরাপত্তা, ট্যাক্স — সব বুঝিয়ে দেব! 😊']
  ],
  bh: [
    [/fd.*का|fixed deposit|एफडी/, '<span class="mh">Fixed Deposit (FD)</span> एगो बचत योजना बा — बैंक में पइसा जमा करीं, तय समय पर तय ब्याज मिली। भारत के सबसे सुरक्षित निवेश! DICGC बीमा से ₹5 लाख तक गारंटी। 🏦'],
    [/सबसे नीमन|कौन.*बैंक|बेस्ट|सबसे जादा/, 'अभी प्रमुख बैंक के FD रेट:\n🏦 <span class="mh">SBI — 6.80%</span>\n🏦 HDFC — 7.10%\n🏦 ICICI — 6.90%\n🏦 Post Office — 7.10%\n\nसब DICGC बीमित बा (₹5 लाख तक)!'],
    [/1.*लाख|लाख.*रिटर्न|कतना.*मिल|100000/, '₹1,00,000 जमा करीं <span class="mh">8.5% p.a.</span> पर 12 महीना खातिर:\n• Cumulative → ₹1,08,839 मिली (₹8,839 के फायदा!)\n• Non-Cumulative → ~₹708/महीना आय\n\nऊपर हिसाब से देखीं! 📊'],
    [/$/, 'FD से जुड़ल कुछ भी पूछीं! ब्याज दर, नीमन बैंक, सुरक्षा, टैक्स — सब बताइब! 😊']
  ]
};

/* ─── STATE ─── */
let currentLang = 'hi';
let fabOpen = false;
let aiFabOpen = false;

/* ─── LANGUAGE ENGINE ─── */
function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.body.className = `lang-${lang}`;

  // Update all [data-key] elements
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (T[key] && T[key][lang] !== undefined) {
      if (el.tagName === 'INPUT' && el.type !== 'range') {
        el.placeholder = T[key][lang];
      } else if (el.tagName === 'OPTION') {
        el.textContent = T[key][lang];
      } else {
        el.innerHTML = T[key][lang];
      }
    }
  });

  // Update nav active pill
  const pill = document.getElementById('navLangPill');
  const labels = { en:'🌐 EN', hi:'🇮🇳 HI', bn:'🌺 BN', bh:'🏵️ BH' };
  if (pill) pill.innerHTML = labels[lang] || '🌐';

  // Fab options highlight
  document.querySelectorAll('.lang-fab-option').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-lang') === lang);
  });

  // Footer language chips — highlight active
  document.querySelectorAll('.footer-lang-chip').forEach(chip => {
    const chipLang = chip.getAttribute('onclick')?.match(/selectLang\('(\w+)'\)/)?.[1];
    chip.classList.toggle('active', chipLang === lang);
  });

  // Re-init chat first message
  const initMsg = document.querySelector('#chatMessages .msg.bot .msg-bubble');
  if (initMsg && T['chat-init']) initMsg.innerHTML = T['chat-init'][lang] || '';

  // Quick questions
  document.querySelectorAll('.quick-q[data-key]').forEach(el => {
    const k = el.getAttribute('data-key');
    if (T[k]) el.textContent = T[k][lang] || '';
  });

  updateCalc();

  // Update AI assistant widget texts
  const aiInitMsg = document.querySelector('#aiChatMessages .msg.bot .msg-bubble');
  if (aiInitMsg && T['ai-chat-init']) aiInitMsg.innerHTML = T['ai-chat-init'][lang] || '';
  document.querySelectorAll('.ai-quick-q[data-key]').forEach(el => {
    const k = el.getAttribute('data-key');
    if (T[k]) el.textContent = T[k][lang] || '';
  });
}

/* ─── FAB TOGGLE ─── */
function toggleFab() {
  fabOpen = !fabOpen;
  const trigger = document.getElementById('fabTrigger');
  const backdrop = document.getElementById('langBackdrop');
  const options = document.querySelectorAll('.lang-fab-option');

  trigger.classList.toggle('open', fabOpen);
  backdrop.classList.toggle('open', fabOpen);

  if (fabOpen) {
    options.forEach((opt, i) => {
      setTimeout(() => opt.classList.add('vis'), i * 55);
    });
  } else {
    options.forEach(opt => opt.classList.remove('vis'));
  }
}

function selectLang(lang) {
  applyLang(lang);
  if (fabOpen) toggleFab(); // close menu if open
}

/* ─── CALCULATOR ─── */
function fmt(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }

function updateCalc() {
  const p = parseFloat(document.getElementById('principal').value);
  const r = parseFloat(document.getElementById('rate').value);
  const t = parseInt(document.getElementById('tenure').value);
  const type = document.getElementById('compType').value;

  document.getElementById('principalVal').textContent = fmt(p);
  document.getElementById('rateVal').textContent = r.toFixed(2) + '%';

  const mo = T.months[currentLang] || 'Months';
  const yr = T.years[currentLang]  || 'Years';
  const tenStr = t >= 12
    ? `${t % 12 === 0 ? t/12 : (t/12).toFixed(1)} ${yr}`
    : `${t} ${mo}`;
  document.getElementById('tenureVal').textContent = t >= 12
    ? `${t % 12 === 0 ? t/12 : (t/12).toFixed(1)}Y`
    : `${t}M`;

  let maturity, interest;
  if (type === 'compound') {
    maturity = p * Math.pow(1 + r / 400, t / 3);
    interest = maturity - p;
  } else {
    interest = p * (r / 100) * (t / 12);
    maturity = p + interest;
  }

  const intLabel = T['res-int'][currentLang] || 'interest earned';

  document.getElementById('maturityAmt').textContent = fmt(maturity);
  document.getElementById('interestEarned').textContent = `+ ${fmt(interest)} ${intLabel}`;
  document.getElementById('principalDisp').textContent = fmt(p);
  document.getElementById('interestDisp').textContent  = fmt(interest);
  document.getElementById('tenureDisp').textContent    = tenStr;
  document.getElementById('rateDisp').textContent      = r.toFixed(2) + '%';

  // Range track fill
  document.getElementById('principal').style.setProperty('--pct', ((p-10000)/990000*100).toFixed(1)+'%');
  document.getElementById('rate').style.setProperty('--pct', ((r-4)/6*100).toFixed(1)+'%');
  document.getElementById('tenure').style.setProperty('--pct', ((t-3)/117*100).toFixed(1)+'%');
}

/* ─── FAQ ACCORDION ─── */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  // Toggle current
  if (!isOpen) item.classList.add('open');
}

/* ─── ANIMATED COUNTERS ─── */
let countersAnimated = false;
function animateCounters() {
  if (countersAnimated) return;
  const bar = document.querySelector('.counter-bar');
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.85) {
    countersAnimated = true;
    document.querySelectorAll('.counter-num').forEach(el => {
      const target = parseInt(el.dataset.target);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();
      el.closest('.counter-item').classList.add('animated');
      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = prefix + current.toLocaleString('en-IN') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }
}
window.addEventListener('scroll', animateCounters, { passive: true });

/* ─── AI ASSISTANT TOGGLE ─── */
function toggleAiFab() {
  aiFabOpen = !aiFabOpen;
  const trigger = document.getElementById('aiFabTrigger');
  const popup = document.getElementById('aiChatPopup');
  const backdrop = document.getElementById('aiBackdrop');

  trigger.classList.toggle('open', aiFabOpen);
  popup.classList.toggle('open', aiFabOpen);
  backdrop.classList.toggle('open', aiFabOpen);

  if (aiFabOpen) {
    setTimeout(() => document.getElementById('aiChatInput')?.focus(), 350);
  }
}

/* ─── AI ASSISTANT CHAT ─── */
function getAiBotReply(text) {
  const kb = aiKB[currentLang] || aiKB.en;
  for (const [pattern, reply] of kb) {
    if (pattern && pattern.test && pattern.test(text)) return reply;
    if (typeof pattern === 'string' && text.toLowerCase().includes(pattern)) return reply;
  }
  return kb[kb.length - 1][1];
}

function sendAiQuick(key) {
  const text = T[key] ? T[key][currentLang] : key;
  document.getElementById('aiChatInput').value = text;
  sendAiMessage();
}

function sendAiMessage() {
  const inp = document.getElementById('aiChatInput');
  const text = inp.value.trim();
  if (!text) return;
  const msgs = document.getElementById('aiChatMessages');

  // User bubble
  const u = document.createElement('div');
  u.className = 'msg user';
  u.innerHTML = `<div class="msg-icon">👤</div><div class="msg-bubble">${text}</div>`;
  msgs.appendChild(u);
  inp.value = '';
  msgs.scrollTop = msgs.scrollHeight;

  // Typing indicator
  const td = document.createElement('div');
  td.className = 'msg bot'; td.id = 'aiTypingDots';
  td.innerHTML = `<div class="msg-icon">🤖</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
  msgs.appendChild(td);
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    document.getElementById('aiTypingDots')?.remove();
    const b = document.createElement('div');
    b.className = 'msg bot';
    b.innerHTML = `<div class="msg-icon">🤖</div><div class="msg-bubble">${getAiBotReply(text)}</div>`;
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
  }, 1100);
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  // Close FAB when backdrop clicked
  document.getElementById('langBackdrop')?.addEventListener('click', () => {
    if (fabOpen) toggleFab();
  });

  // Close AI when backdrop clicked
  document.getElementById('aiBackdrop')?.addEventListener('click', () => {
    if (aiFabOpen) toggleAiFab();
  });

  // Set default language
  applyLang('en');
  updateCalc();

  // Trigger counter check in case already in view
  setTimeout(animateCounters, 600);

  // ─── SPLASH SCREEN ───
  setTimeout(() => {
    const splash = document.getElementById('splashScreen');
    if (splash) { splash.classList.add('hidden'); setTimeout(() => splash.remove(), 700); }
  }, 1400);

  // ─── DARK MODE (from localStorage) ───
  if (localStorage.getItem('fd-dark') === 'true') {
    document.body.classList.add('dark');
    const dt = document.getElementById('darkToggle');
    if (dt) dt.textContent = '☀️';
  }

  // ─── HERO RATE COUNT-UP ───
  const heroNum = document.getElementById('heroRateNum');
  if (heroNum) {
    const target = parseFloat(heroNum.dataset.target);
    let current = 0;
    const step = target / 40;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      heroNum.textContent = current.toFixed(2);
    }, 30);
  }

  // ─── TRACKER DEFAULT DATES ───
  const today = new Date();
  const startEl = document.getElementById('trackStart');
  const endEl = document.getElementById('trackEnd');
  if (startEl) {
    const d = new Date(today); d.setFullYear(d.getFullYear() - 1);
    startEl.value = d.toISOString().split('T')[0];
  }
  if (endEl) {
    const d = new Date(today); d.setMonth(d.getMonth() + 6);
    endEl.value = d.toISOString().split('T')[0];
  }
});

/* ═══════════════════════════════════════
   DARK MODE TOGGLE
   ═══════════════════════════════════════ */
function toggleDark() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('fd-dark', isDark);
  const dt = document.getElementById('darkToggle');
  if (dt) dt.textContent = isDark ? '☀️' : '🌙';
}

/* ═══════════════════════════════════════
   GOAL-BASED FD RECOMMENDER
   ═══════════════════════════════════════ */
let recGoal = '', recDur = '12';
function selectGoal(el, goal) {
  recGoal = goal;
  document.querySelectorAll('.rec-goal-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}
function selectDur(el, dur) {
  recDur = dur;
  document.querySelectorAll('.rec-dur-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}
function updateRecAmount() {
  const v = parseInt(document.getElementById('recAmount').value);
  document.getElementById('recAmtVal').textContent = '₹' + v.toLocaleString('en-IN');
}
function getRecommendation() {
  if (!recGoal) { alert('कृपया पहले अपना लक्ष्य चुनें!'); return; }
  const amt = parseInt(document.getElementById('recAmount').value);
  const months = parseInt(recDur);
  const goals = {
    emergency: { icon:'🚨', title:'Emergency Fund FD', rate:6.8, tip:'6 months or less with premature withdrawal facility.', type:'Non-Cumulative' },
    marriage:  { icon:'💒', title:'Marriage Fund FD', rate:7.1, tip:'Lock in 2-3 years for best rates. Use Cumulative.', type:'Cumulative' },
    education: { icon:'🎓', title:'Education Fund FD', rate:7.0, tip:'Match FD tenure with education timeline. Tax-free up to ₹1.5L under 80C.', type:'Cumulative' },
    tax:       { icon:'🏦', title:'Tax Saver FD', rate:7.0, tip:'5-year lock-in under Section 80C. Save up to ₹46,800 tax!', type:'Cumulative (5Y Lock-in)' },
    wealth:    { icon:'📈', title:'Wealth Growth FD', rate:7.25, tip:'Use FD Laddering: split across 1Y, 2Y, 3Y tenures.', type:'Cumulative' }
  };
  const g = goals[recGoal];
  const r = g.rate / 100;
  const y = months / 12;
  const maturity = Math.round(amt * Math.pow(1 + r / 4, 4 * y));
  const interest = maturity - amt;

  document.getElementById('recResIcon').textContent = g.icon;
  document.getElementById('recResTitle').textContent = g.title;
  document.getElementById('recResBody').innerHTML = `<strong>${g.type}</strong> — Rate: <strong>${g.rate}% p.a.</strong>`;
  document.getElementById('recResAmt').textContent = '₹' + amt.toLocaleString('en-IN');
  document.getElementById('recResReturn').textContent = '+ ₹' + interest.toLocaleString('en-IN');
  document.getElementById('recResDur').textContent = months + ' months';
  document.getElementById('recResTip').textContent = g.tip;
  document.getElementById('recResult').style.display = 'block';
  document.getElementById('recResult').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ═══════════════════════════════════════
   FD MATURITY TRACKER
   ═══════════════════════════════════════ */
function trackFD() {
  const amt = parseFloat(document.getElementById('trackAmt').value);
  const rate = parseFloat(document.getElementById('trackRate').value) / 100;
  const start = new Date(document.getElementById('trackStart').value);
  const end = new Date(document.getElementById('trackEnd').value);
  const today = new Date();
  if (isNaN(start) || isNaN(end) || end <= start) { alert('Please enter valid dates'); return; }
  const totalDays = Math.ceil((end - start) / 86400000);
  const elapsed = Math.max(0, Math.ceil((today - start) / 86400000));
  const remaining = Math.max(0, totalDays - elapsed);
  const pct = Math.min(100, Math.round((elapsed / totalDays) * 100));
  const totalYears = totalDays / 365;
  const totalInterest = Math.round(amt * Math.pow(1 + rate / 4, 4 * totalYears) - amt);
  const earnedSoFar = Math.round(totalInterest * Math.min(1, elapsed / totalDays));

  document.getElementById('trackFill').style.width = pct + '%';
  document.getElementById('trackPercent').textContent = pct + '% complete';
  document.getElementById('trackElapsed').textContent = elapsed + ' days';
  document.getElementById('trackRemaining').textContent = remaining + ' days';
  document.getElementById('trackEarned').textContent = '₹' + earnedSoFar.toLocaleString('en-IN');
  document.getElementById('trackTotal').textContent = '₹' + (amt + totalInterest).toLocaleString('en-IN');
  document.getElementById('trackerResult').style.display = 'block';
}

/* ═══════════════════════════════════════
   BOOKING SIMULATION MODAL
   ═══════════════════════════════════════ */
let bmCurrentStep = 1;
const bmRates = { SBI:6.80, HDFC:7.10, ICICI:6.90, PNB:7.00, BOB:6.85, Axis:7.00, Post:6.90 };

function openBookingModal() {
  bmCurrentStep = 1;
  document.getElementById('bookingModal').style.display = 'flex';
  updateBmStep();
  document.body.style.overflow = 'hidden';
}
function closeBookingModal() {
  document.getElementById('bookingModal').style.display = 'none';
  document.body.style.overflow = '';
}
function bmNavigate(dir) {
  if (dir === 1 && bmCurrentStep === 4) {
    const checks = [document.getElementById('bmKyc1'),document.getElementById('bmKyc2'),document.getElementById('bmKyc3'),document.getElementById('bmKyc4')];
    if (!checks.every(c => c.checked)) { alert('Please complete all KYC items'); return; }
  }
  bmCurrentStep = Math.max(1, Math.min(5, bmCurrentStep + dir));
  updateBmStep();
  if (bmCurrentStep === 3) updateBmPreview();
  if (bmCurrentStep === 5) showBmSummary();
}
function updateBmStep() {
  for (let i = 1; i <= 5; i++) {
    document.getElementById('bmStep' + i).classList.toggle('active', i === bmCurrentStep);
    const dot = document.getElementById('bmDot' + i);
    dot.className = 'bm-dot' + (i === bmCurrentStep ? ' active' : (i < bmCurrentStep ? ' done' : ''));
  }
  document.getElementById('bmPrev').style.visibility = bmCurrentStep === 1 ? 'hidden' : 'visible';
  const L = currentLang || 'en';
  const nextText = bmCurrentStep === 4 ? (T['bm-complete']?.[L]||'✅ Complete') : bmCurrentStep === 5 ? (T['bm-done']?.[L]||'🎉 Done!') : (T['bm-next']?.[L]||'Next →');
  document.getElementById('bmNext').textContent = nextText;
  if (bmCurrentStep === 5) {
    document.getElementById('bmNext').onclick = closeBookingModal;
    document.getElementById('bmPrev').style.visibility = 'hidden';
  } else {
    document.getElementById('bmNext').onclick = () => bmNavigate(1);
  }
}
function checkDICGC() {
  const amt = parseInt(document.getElementById('bmAmt').value);
  document.getElementById('bmDicgcWarn').style.display = amt > 500000 ? 'block' : 'none';
}
function updateBmPreview() {
  const bank = document.getElementById('bmBank').value;
  const amt = parseInt(document.getElementById('bmAmt').value) || 100000;
  const months = parseInt(document.getElementById('bmTenure').value);
  const rate = bmRates[bank] / 100;
  const maturity = Math.round(amt * Math.pow(1 + rate / 4, 4 * months / 12));
  document.getElementById('bmPreview').innerHTML = `💰 Maturity Amount: <strong>₹${maturity.toLocaleString('en-IN')}</strong> (Interest: ₹${(maturity - amt).toLocaleString('en-IN')})`;
}
function showBmSummary() {
  const bank = document.getElementById('bmBank').value;
  const amt = parseInt(document.getElementById('bmAmt').value) || 100000;
  const months = parseInt(document.getElementById('bmTenure').value);
  const rate = bmRates[bank];
  const maturity = Math.round(amt * Math.pow(1 + rate / 100 / 4, 4 * months / 12));
  document.getElementById('bmSummary').innerHTML = `
    <strong>🏦 Bank:</strong> ${bank}<br>
    <strong>💰 Amount:</strong> ₹${amt.toLocaleString('en-IN')}<br>
    <strong>📅 Tenure:</strong> ${months} months<br>
    <strong>📊 Rate:</strong> ${rate}% p.a.<br>
    <strong>✅ Maturity:</strong> ₹${maturity.toLocaleString('en-IN')}<br>
    <strong>🎉 Interest Earned:</strong> ₹${(maturity - amt).toLocaleString('en-IN')}
  `;
  // Confetti!
  const container = document.getElementById('bmConfetti');
  container.innerHTML = '';
  const colors = ['#D4521A','#C8961A','#1A6B6B','#FFD59A','#E53E3E','#38A169'];
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.animationDuration = (1.5 + Math.random()) + 's';
    container.appendChild(piece);
  }
}

/* ═══════════════════════════════════════
   VOICE INPUT (Web Speech API)
   ═══════════════════════════════════════ */
function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) { alert('Voice input not supported in this browser. Try Chrome.'); return; }
  const recognition = new SpeechRecognition();
  recognition.lang = currentLang === 'hi' ? 'hi-IN' : currentLang === 'bn' ? 'bn-IN' : currentLang === 'bh' ? 'hi-IN' : 'en-IN';
  recognition.interimResults = false;
  const btn = document.getElementById('aiVoiceBtn');
  btn.classList.add('listening');
  recognition.start();
  recognition.onresult = (e) => {
    const text = e.results[0][0].transcript;
    document.getElementById('aiChatInput').value = text;
    btn.classList.remove('listening');
    sendAiMessage();
  };
  recognition.onerror = () => btn.classList.remove('listening');
  recognition.onend = () => btn.classList.remove('listening');
}

/* ═══════════════════════════════════════
   DOWNLOAD / PRINT CALCULATOR RESULT
   ═══════════════════════════════════════ */
function downloadCalcResult() {
  window.print();
}
