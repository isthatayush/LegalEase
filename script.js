/* LegalEase Prototype JS - Indian legal helper with ChatGPT API integration */
const state = { 
  lang: 'en', 
  lastDraft: null, 
  theme: 'auto',
  apiKey: localStorage.getItem('le_openai_key') || '',
  anthropicKey: localStorage.getItem('le_anthropic_key') || '',
  googleKey: localStorage.getItem('le_google_key') || '',
  autoscrollEnabled: false,
  useAPI: localStorage.getItem('le_use_api') === 'true',
  useAdvancedAI: localStorage.getItem('le_use_advanced_ai') === 'true',
  useVoiceRecognition: localStorage.getItem('le_use_voice') === 'true',
  useDocumentAnalysis: localStorage.getItem('le_use_document_analysis') === 'true'
};

const i18n = {
  en: {
    app_name: 'LegalEase',
    tagline: 'Law made simple for everyone',
    search_label: 'Describe your problem',
    search_placeholder: 'Describe your problem in simple words…',
    ask_ai: 'Ask AI',
    fraud: 'Fraud',
    harassment: 'Harassment',
    cybercrime: 'Cybercrime',
    property_dispute: 'Property Dispute',
    consumer_issue: 'Consumer Issue',
    results_placeholder: 'Type your problem and press Ask AI to see guidance.',
    complaint_title: 'Complaint Draft Generator',
    complaint_desc: 'Fill the form to auto-generate a simple complaint you can submit.',
    name: 'Name',
    address: 'Address',
    incident_date: 'Incident Date',
    incident_place: 'Incident Place',
    incident_details: 'Incident Details',
    generate_draft: 'Generate Draft',
    download_complaint: 'Download PDF',
    did_you_know: 'Did you know?',
    future_scope: 'Future scope',
    coming_soon: 'coming soon',
    lawyer_connect: 'Lawyer Connect',
    ecourts_integration: 'eCourts integration',
    voice_query_support: 'Voice query support',
    try_voice: '🎤 Try voice (coming soon)',
    not_legal_advice: 'This is not legal advice. Prototype only.',
    results_law: 'Relevant law & sections',
    results_expl: 'Simple explanation',
    results_next: 'Next steps',
    authority_title: 'Contact Authorities',
    authority_desc: 'Quick access to important legal authorities and helplines.',
    police_title: 'Police',
    women_helpline_title: 'Women Helpline',
    cyber_crime_title: 'Cyber Crime',
    legal_aid_title: 'Legal Aid',
    call_now: 'Call Now',
    complaint_box_title: 'Submit Your Complaint',
    complaint_box_desc: 'Use this box to submit your complaint directly to the relevant authority.',
    submit_complaint: 'Submit Complaint',
    save_draft: 'Save as Draft',
    api_settings: 'AI Settings',
    api_key_label: 'OpenAI API Key',
    api_key_placeholder: 'Enter your OpenAI API key...',
    enable_api: 'Enable ChatGPT AI',
    api_key_saved: 'API key saved successfully!',
    api_key_cleared: 'API key cleared',
    api_help: 'Get your API key from OpenAI platform'
  },
  hi: {
    app_name: 'लीगलईज़',
    tagline: 'कानून सबके लिए आसान',
    search_label: 'समस्या बताइए',
    search_placeholder: 'सरल शब्दों में अपनी समस्या लिखें…',
    ask_ai: 'पूछें',
    fraud: 'धोखाधड़ी',
    harassment: 'उत्पीड़न',
    cybercrime: 'साइबर क्राइम',
    property_dispute: 'प्रॉपर्टी विवाद',
    consumer_issue: 'उपभोक्ता शिकायत',
    results_placeholder: 'समस्या लिखें और पूछें बटन दबाएँ।',
    complaint_title: 'शिकायत ड्राफ्ट जनरेटर',
    complaint_desc: 'फॉर्म भरें और ऑटो-जनरेटेड शिकायत प्राप्त करें।',
    name: 'नाम',
    address: 'पता',
    incident_date: 'घटना की तारीख',
    incident_place: 'घटना का स्थान',
    incident_details: 'घटना का विवरण',
    generate_draft: 'ड्राफ्ट बनाएं',
    download_complaint: 'PDF डाउनलोड करें',
    did_you_know: 'क्या आप जानते हैं?',
    future_scope: 'आगे की योजना',
    coming_soon: 'जल्द आ रहा है',
    lawyer_connect: 'वकील कनेक्ट',
    ecourts_integration: 'ई-कोर्ट्स इंटीग्रेशन',
    voice_query_support: 'वॉइस क्वेरी सपोर्ट',
    try_voice: '🎤 वॉइस आज़माएँ (जल्द)',
    not_legal_advice: 'यह कानूनी सलाह नहीं है। केवल प्रोटोटाइप।',
    results_law: 'सम्बंधित कानून एवं धाराएँ',
    results_expl: 'सरल व्याख्या',
    results_next: 'आगे के कदम',
    authority_title: 'अधिकारियों से संपर्क',
    authority_desc: 'महत्वपूर्ण कानूनी अधिकारियों और हेल्पलाइन तक त्वरित पहुंच।',
    police_title: 'पुलिस',
    women_helpline_title: 'महिला हेल्पलाइन',
    cyber_crime_title: 'साइबर क्राइम',
    legal_aid_title: 'कानूनी सहायता',
    call_now: 'अभी कॉल करें',
    complaint_box_title: 'अपनी शिकायत जमा करें',
    complaint_box_desc: 'इस बॉक्स का उपयोग करके अपनी शिकायत सीधे संबंधित अधिकारी को जमा करें।',
    submit_complaint: 'शिकायत जमा करें',
    save_draft: 'ड्राफ्ट के रूप में सहेजें',
    api_settings: 'AI सेटिंग्स',
    api_key_label: 'OpenAI API कुंजी',
    api_key_placeholder: 'अपनी OpenAI API कुंजी दर्ज करें...',
    enable_api: 'ChatGPT AI सक्षम करें',
    api_key_saved: 'API कुंजी सफलतापूर्वक सहेजी गई!',
    api_key_cleared: 'API कुंजी साफ़ की गई',
    api_help: 'OpenAI प्लेटफॉर्म से अपनी API कुंजी प्राप्त करें'
  }
};

const snippets = [
  { 
    title: 'IPC 420 – Cheating', 
    body: 'Deceiving someone to deliver property/money is punishable with up to 7 years imprisonment.',
    titleHi: 'आईपीसी 420 – छल',
    bodyHi: 'किसी को धोखा देकर संपत्ति/पैसा दिलाना 7 साल तक की जेल की सजा दिला सकता है।'
  },
  { 
    title: 'Consumer Rights', 
    body: 'You can file a complaint within 2 years of the cause of action under Consumer Protection Act.',
    titleHi: 'उपभोक्ता अधिकार',
    bodyHi: 'उपभोक्ता संरक्षण अधिनियम के तहत कार्रवाई के 2 साल के भीतर शिकायत दर्ज कर सकते हैं।'
  },
  { 
    title: 'IT Act Sec 66C/66D', 
    body: 'Identity theft and cheating by personation using computer resources is punishable.',
    titleHi: 'आईटी अधिनियम धारा 66C/66D',
    bodyHi: 'कंप्यूटर संसाधनों का उपयोग करके पहचान की चोरी और छल दंडनीय है।'
  },
  { 
    title: 'POSH Act', 
    body: 'Workplace sexual harassment is prohibited; Internal Committee must inquire within 90 days.',
    titleHi: 'पोश अधिनियम',
    bodyHi: 'कार्यस्थल यौन उत्पीड़न निषिद्ध है; आंतरिक समिति को 90 दिनों के भीतर जांच करनी होती है।'
  },
  { 
    title: 'Rent Deposit', 
    body: 'Security deposit should be returned after adjustments within a reasonable time.',
    titleHi: 'किराया जमानत',
    bodyHi: 'समायोजन के बाद सिक्योरिटी डिपॉज़िट को उचित समय के भीतर वापस करना चाहिए।'
  },
  { 
    title: 'IPC 498A – Dowry', 
    body: 'Demanding dowry is punishable with 3-7 years imprisonment and fine.',
    titleHi: 'आईपीसी 498A – दहेज',
    bodyHi: 'दहेज की मांग करना 3-7 साल की जेल और जुर्माने की सजा दिलाता है।'
  },
  { 
    title: 'Right to Information', 
    body: 'RTI Act allows citizens to access government information within 30 days.',
    titleHi: 'सूचना का अधिकार',
    bodyHi: 'आरटीआई अधिनियम नागरिकों को 30 दिनों के भीतर सरकारी जानकारी तक पहुंच की अनुमति देता है।'
  },
  { 
    title: 'Motor Vehicle Act', 
    body: 'Driving without license can result in fine up to ₹10,000 and imprisonment.',
    titleHi: 'मोटर वाहन अधिनियम',
    bodyHi: 'बिना लाइसेंस के गाड़ी चलाने पर ₹10,000 तक का जुर्माना और जेल की सजा हो सकती है।'
  },
  { 
    title: 'Domestic Violence Act', 
    body: 'Protection orders can be obtained within 3 days of filing complaint.',
    titleHi: 'घरेलू हिंसा अधिनियम',
    bodyHi: 'शिकायत दर्ज करने के 3 दिनों के भीतर सुरक्षा आदेश प्राप्त किया जा सकता है।'
  },
  { 
    title: 'Medical Negligence', 
    body: 'Compensation can be claimed under Consumer Protection Act for medical malpractice.',
    titleHi: 'चिकित्सकीय लापरवाही',
    bodyHi: 'चिकित्सकीय दुर्व्यवहार के लिए उपभोक्ता संरक्षण अधिनियम के तहत मुआवज़ा मांगा जा सकता है।'
  },
  { 
    title: 'Labor Laws', 
    body: 'Minimum wage varies by state; non-payment can lead to legal action.',
    titleHi: 'श्रम कानून',
    bodyHi: 'न्यूनतम मजदूरी राज्य के अनुसार अलग होती है; भुगतान न करने पर कानूनी कार्रवाई हो सकती है।'
  },
  { 
    title: 'Property Rights', 
    body: 'Property disputes can be resolved through civil courts within 3 years.',
    titleHi: 'संपत्ति अधिकार',
    bodyHi: 'संपत्ति विवादों को 3 साल के भीतर सिविल कोर्ट के माध्यम से हल किया जा सकता है।'
  },
  { 
    title: 'Cyber Crime', 
    body: 'Online harassment and cyberbullying are punishable under IT Act.',
    titleHi: 'साइबर अपराध',
    bodyHi: 'ऑनलाइन उत्पीड़न और साइबर बुलिंग आईटी अधिनियम के तहत दंडनीय है।'
  },
  { 
    title: 'Right to Education', 
    body: 'Free education is a fundamental right for children aged 6-14 years.',
    titleHi: 'शिक्षा का अधिकार',
    bodyHi: '6-14 साल के बच्चों के लिए मुफ्त शिक्षा एक मौलिक अधिकार है।'
  },
  { 
    title: 'Food Safety', 
    body: 'Food adulteration can result in imprisonment up to 6 months and fine.',
    titleHi: 'खाद्य सुरक्षा',
    bodyHi: 'खाद्य मिलावट से 6 महीने तक की जेल और जुर्माना हो सकता है।'
  },
  { 
    title: 'Environmental Laws', 
    body: 'Pollution control violations can lead to closure and heavy penalties.',
    titleHi: 'पर्यावरण कानून',
    bodyHi: 'प्रदूषण नियंत्रण उल्लंघन से बंदी और भारी जुर्माना हो सकता है।'
  }
];

function setYear(){
  const el = document.getElementById('year');
  if(el) el.textContent = String(new Date().getFullYear());
}

// Snippet pagination state
let currentSnippetPage = 0;
const snippetsPerPage = 5;

function renderSnippets(){
  const ul = document.getElementById('snippets');
  if(!ul) return;
  
  const isHi = state.lang === 'hi';
  const totalPages = Math.ceil(snippets.length / snippetsPerPage);
  
  // Reset to first page if current page is beyond available pages
  if(currentSnippetPage >= totalPages) {
    currentSnippetPage = 0;
  }
  
  const startIndex = currentSnippetPage * snippetsPerPage;
  const endIndex = Math.min(startIndex + snippetsPerPage, snippets.length);
  const currentSnippets = snippets.slice(startIndex, endIndex);
  
  // Clear existing content
  ul.innerHTML = '';
  
  // Add fade-out animation
  ul.style.opacity = '0';
  ul.style.transform = 'translateY(10px)';
  
  // After animation, update content
  setTimeout(() => {
    currentSnippets.forEach(s => {
      const li = document.createElement('li');
      const title = isHi ? s.titleHi : s.title;
      const body = isHi ? s.bodyHi : s.body;
      
      li.innerHTML = `<strong>${title}</strong> – <span class="muted">${body}</span>`;
      ul.appendChild(li);
    });
    
    // Add fade-in animation
    ul.style.opacity = '1';
    ul.style.transform = 'translateY(0)';
  }, 150);
  
  // Update navigation buttons
  updateSnippetNavigation(totalPages);
  
  // Start autoscroll if enabled
  startAutoscroll();
}

// Autoscroll functionality
let autoscrollInterval = null;
let autoscrollSpeed = 3000; // 3 seconds per page

function startAutoscroll() {
  if (state.autoscrollEnabled) {
    stopAutoscroll(); // Clear any existing interval
    autoscrollInterval = setInterval(() => {
      nextSnippetPage();
    }, autoscrollSpeed);
  }
}

function stopAutoscroll() {
  if (autoscrollInterval) {
    clearInterval(autoscrollInterval);
    autoscrollInterval = null;
  }
}

function toggleAutoscroll() {
  state.autoscrollEnabled = !state.autoscrollEnabled;
  localStorage.setItem('le_autoscroll', state.autoscrollEnabled.toString());
  
  if (state.autoscrollEnabled) {
    startAutoscroll();
  } else {
    stopAutoscroll();
  }
  
  // Update button text
  updateAutoscrollButton();
}

function updateAutoscrollButton() {
  const button = document.getElementById('autoscrollBtn');
  if (button) {
    const isHi = state.lang === 'hi';
    button.textContent = state.autoscrollEnabled 
      ? (isHi ? '⏸️ ऑटोस्क्रॉल बंद करें' : '⏸️ Stop Autoscroll')
      : (isHi ? '▶️ ऑटोस्क्रॉल शुरू करें' : '▶️ Start Autoscroll');
  }
}

function toggleSnippets() {
  const snippets = document.getElementById('snippets');
  const toggleBtn = document.getElementById('toggleSnippets');
  
  if (snippets && toggleBtn) {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    snippets.style.display = isExpanded ? 'none' : 'block';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
  }
}

function updateSnippetNavigation(totalPages) {
  let navContainer = document.getElementById('snippet-nav');
  
  if (!navContainer) {
    // Create navigation container
    navContainer = document.createElement('div');
    navContainer.id = 'snippet-nav';
    navContainer.className = 'snippet-navigation';
    
    // Insert after snippets list
    const snippetsContainer = document.getElementById('snippets').parentElement;
    snippetsContainer.appendChild(navContainer);
  }
  
  navContainer.innerHTML = '';
  
  if (totalPages <= 1) {
    // Hide navigation if only one page
    navContainer.style.display = 'none';
    return;
  }
  
  navContainer.style.display = 'flex';
  
  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.innerHTML = '←';
  prevBtn.className = 'snippet-nav-btn';
  prevBtn.disabled = currentSnippetPage === 0;
  prevBtn.onclick = () => {
    if (currentSnippetPage > 0) {
      currentSnippetPage--;
      renderSnippets();
    }
  };
  
  // Page indicator
  const pageIndicator = document.createElement('span');
  pageIndicator.className = 'snippet-page-indicator';
  pageIndicator.textContent = `${currentSnippetPage + 1} / ${totalPages}`;
  
  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.innerHTML = '→';
  nextBtn.className = 'snippet-nav-btn';
  nextBtn.disabled = currentSnippetPage >= totalPages - 1;
  nextBtn.onclick = () => {
    if (currentSnippetPage < totalPages - 1) {
      currentSnippetPage++;
      renderSnippets();
    }
  };
  
  navContainer.appendChild(prevBtn);
  navContainer.appendChild(pageIndicator);
  navContainer.appendChild(nextBtn);
}

function applyI18n(){
  const dict = i18n[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const key = node.getAttribute('data-i18n');
    if(key && dict[key]) node.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
    const key = node.getAttribute('data-i18n-placeholder');
    if(key && dict[key]) node.setAttribute('placeholder', dict[key]);
  });
  document.getElementById('lang-en')?.classList.toggle('active', state.lang==='en');
  document.getElementById('lang-hi')?.classList.toggle('active', state.lang==='hi');
  
  // Update autoscroll button text
  updateAutoscrollButton();
  
  // Reset pagination and refresh snippets with new language
  currentSnippetPage = 0;
  renderSnippets();
}

function mapQueryToLaw(q){
  const raw = q || '';
  const text = raw.toLowerCase();
  const isHi = state.lang === 'hi';
  const hasDevanagari = /[\u0900-\u097F]/.test(raw);
  const wantHinglish = isHi && !hasDevanagari; // Hindi selected but typed in Latin
  // Simple keyword heuristics (English + Hindi)
  const fraudEn = /fraud|cheat|scam|420|deposit|advance|refund/;
  const fraudHi = /धोखाधड़ी|धोखा|फ्रॉड|ठगी|जमानत|अग्रिम|रिफंड/i;
  const fraudHing = /dhokha|fraud|thag|thagi|jama|advance|ref(u|oo)nd|paise|pais(a|e)/i;
  if(fraudEn.test(text) || fraudHi.test(raw)){
    return isHi ? {
      law: 'आईपीसी 420 (धोखाधड़ी); उपभोक्ता संरक्षण अधिनियम',
      explanation: 'यदि किसी ने पैसे/संपत्ति के लिए छल किया या उचित रिफंड से मना किया, तो यह धोखाधड़ी और उपभोक्ता विवाद हो सकता है।',
      next: [
        'सबूत जुटाएँ: संदेश, रसीदें, बैंक स्टेटमेंट।',
        '7–15 दिनों के भीतर रिफंड मांगते हुए लिखित नोटिस भेजें।',
        'NCH या ई-दाखिल पोर्टल पर शिकायत दर्ज करें।'
      ],
      ...(wantHinglish && {
        law: 'IPC 420 (Dhokha); Consumer Protection Adhiniyam',
        explanation: 'Agar kisi ne paise/jaidad ke liye dhokha diya ya sahi refund se mana kiya, to yeh cheating aur consumer dispute ho sakta hai.',
        next: [
          'Saboot jodae: messages, receipts, bank statements.',
          '7–15 din ke andar refund maangte hue likhit notice bhejein.',
          'NCH ya e-Daakhil portal par shikayat darj karein.'
        ],
        h: { lawTitle: 'Sambandhit kanoon & dhaarayein', explTitle: 'Sarl vyakhya', nextTitle: 'Aage ke kadam' }
      })
    } : {
      law: 'IPC 420 (Cheating); Consumer Protection Act',
      explanation: 'If someone deceived you for money/property or refuses rightful refund, it may be cheating and a consumer dispute.',
      next: [
        'Collect proofs: messages, receipts, bank statements.',
        'Send a written notice demanding refund within 7–15 days.',
        'File complaint on Consumer Helpline (NCH) or e-Daakhil portal.'
      ]
    };
  }
  const harassEn = /harass|stalk|threat|abuse|molest|obscene|posh|workplace/;
  const harassHi = /उत्पीड़न|छेड़छाड़|धमकी|गाली|अश्लील|पीछा|पोश|कार्यस्थल/i;
  const harassHing = /utpidan|chedh|ched(ch)?a(d|t)|dhamki|gaali|ashl(e|ee)l|peecha|stalk|posh|kaaryasthal|workplace/i;
  if(harassEn.test(text) || harassHi.test(raw)){
    return isHi ? {
      law: 'आईपीसी 354/354A/354D; पोश अधिनियम (कार्यस्थल)',
      explanation: 'उत्पीड़न, पीछा करना या अश्लील संदेश दंडनीय हैं। कार्यस्थल के मामले पोश अधिनियम के तहत आती समिति के दायरे में आते हैं।',
      next: [
        'सबूत रखें: ईमेल, चैट, कॉल लॉग।',
        '3 माह के भीतर आंतरिक समिति (कार्यस्थल) में शिकायत करें।',
        'धमकी/पीछा होने पर नज़दीकी थाने में FIR दर्ज करें।'
      ],
      ...(wantHinglish && {
        law: 'IPC 354/354A/354D; POSH Adhiniyam (kaaryasthal)',
        explanation: 'Harassment, peecha karna ya ashleel messages dandneey hain. Kaam ki jagah ke mamle POSH ke daayre mein aate hain.',
        next: [
          'Saboot rakhein: emails, chats, call logs.',
          '3 mahine ke andar Internal Committee (workplace) ko complaint dein.',
          'Dhamki/peecha par najdeeki police station me FIR darj karein.'
        ],
        h: { lawTitle: 'Sambandhit kanoon & dhaarayein', explTitle: 'Sarl vyakhya', nextTitle: 'Aage ke kadam' }
      })
    } : {
      law: 'IPC 354/354A/354D; POSH Act (workplace)',
      explanation: 'Harassment, stalking or obscene messages are punishable. Workplace issues fall under POSH with Internal Committee.',
      next: [
        'Keep evidence: emails, chats, call logs.',
        'Complain to Internal Committee (workplace) within 3 months.',
        'For threats or stalking, file FIR at nearest police station.'
      ]
    };
  }
  const cyberEn = /cyber|online|upi|hack|phish|otp|instagram|facebook|whatsapp|bank|netbank/;
  const cyberHi = /साइबर|ऑनलाइन|हैक|फिश|ओटीपी|इंस्टाग्राम|फेसबुक|व्हाट्सएप|वॉट्सएप|बैंक/i;
  const cyberHing = /cyber|online|upi|hack|phish|otp|instagram|facebook|whatsapp|bank|netbank|fraud hua|paisa|kat|deduct/i;
  if(cyberEn.test(text) || cyberHi.test(raw)){
    return isHi ? {
      law: 'आईटी अधिनियम 66C/66D; आईपीसी 419/420',
      explanation: 'साइबर ठगी या पहचान की चोरी आईटी अधिनियम और आईपीसी के तहत आती है; नुकसान कम करने हेतु तुरंत रिपोर्ट करें।',
      next: [
        'बैंक हेल्पलाइन पर तुरंत कॉल कर खाता/कार्ड ब्लॉक करें।',
        'साइबरक्राइम पोर्टल (1930 / cybercrime.gov.in) पर रिपोर्ट करें।',
        'स्क्रीनशॉट, URL और ट्रांज़ैक्शन आईडी सुरक्षित रखें।'
      ],
      ...(wantHinglish && {
        law: 'IT Act 66C/66D; IPC 419/420',
        explanation: 'Cyber thagi ya identity theft par IT Act aur IPC lagu hote hain; nuksaan kam karne ke liye turant report karein.',
        next: [
          'Bank helpline par turant call karke account/cards block karein.',
          'Cybercrime portal (1930 / cybercrime.gov.in) par report karein.',
          'Screenshots, URLs aur transaction IDs sambhal kar rakhein.'
        ],
        h: { lawTitle: 'Sambandhit kanoon & dhaarayein', explTitle: 'Sarl vyakhya', nextTitle: 'Aage ke kadam' }
      })
    } : {
      law: 'IT Act 66C/66D; IPC 419/420',
      explanation: 'Cyber cheating or identity theft attracts IT Act and IPC sections; report quickly to limit loss.',
      next: [
        'Call bank helpline to block account/cards immediately.',
        'Report at cybercrime portal (1930 / cybercrime.gov.in).',
        'Preserve screenshots, URLs, and transaction IDs.'
      ]
    };
  }
  const propEn = /property|tenant|landlord|rent|deposit|lease|evict|possession/;
  const propHi = /प्रॉपर्टी|किरायेदार|मकान मालिक|किराया|जमानत|लीज|खाली|कब्जा/i;
  const propHing = /property|kirayedar|kiraya|makaan malik|deposit|lease|nikal|evict|kabza/i;
  if(propEn.test(text) || propHi.test(raw)){
    return isHi ? {
      law: 'राज्य किराया नियंत्रण अधिनियम; अनुबंध अधिनियम; उपभोक्ता संरक्षण',
      explanation: 'सिक्योरिटी डिपॉज़िट रोकना जैसे किरायेदारी विवाद किराया/अनुबंध कानूनों के अंतर्गत आते हैं; उपभोक्ता उपाय भी उपलब्ध हो सकता है।',
      next: [
        'एग्रीमेंट में डिपॉज़िट और नोटिस अवधि की शर्तें जाँचें।',
        'हैंडओवर के प्रमाण और मीटर रीडिंग के साथ लिखित मांग भेजें।',
        'न चुकाने पर उपभोक्ता फोरम/सिविल सूट में जाएँ।'
      ],
      ...(wantHinglish && {
        law: 'State Rent Control; Contract Act; Consumer Protection',
        explanation: 'Security deposit rokna jaise tenancy disputes rent/contract laws ke antargat aate hain; consumer remedy bhi ho sakta hai.',
        next: [
          'Agreement me deposit aur notice period ki clauses check karein.',
          'Handover proofs aur meter readings ke saath likhit demand bhejein.',
          'Payment na mile to Consumer Forum ya civil suit karein.'
        ],
        h: { lawTitle: 'Sambandhit kanoon & dhaarayein', explTitle: 'Sarl vyakhya', nextTitle: 'Aage ke kadam' }
      })
    } : {
      law: 'State Rent Control Act; Contract Act; Consumer Protection Act',
      explanation: 'Tenancy disputes like withheld security deposit fall under rent/contract laws; consumer remedy may apply.',
      next: [
        'Check tenancy agreement clauses for deposit and notice period.',
        'Send written demand with handover proofs and meter readings.',
        'Escalate via Consumer Forum or civil suit if unpaid.'
      ]
    };
  }
  const consEn = /refund|defect|warranty|service|late|delivery|quality|return/;
  const consHi = /रिफंड|खराब|वारंटी|सेवा|देर|डिलीवरी|गुणवत्ता|वापसी/i;
  const consHing = /refund|defect|warranty|service|late|delivery|quality|return|paise wapas|bad quality/i;
  if(consEn.test(text) || consHi.test(raw)){
    return isHi ? {
      law: 'उपभोक्ता संरक्षण अधिनियम, 2019',
      explanation: 'खराब वस्तु/सेवा, डिलीवरी में देरी या रिफंड से मना — ये उपभोक्ता विवाद हैं।',
      next: [
        'समयावधि के साथ विक्रेता को रिप्लेसमेंट/रिफंड हेतु ईमेल करें।',
        'दस्तावेज़ों सहित NCH या ई-दाखिल पर शिकायत करें।',
        'रिफंड, रिप्लेसमेंट और हानि के मुआवज़े की मांग करें।'
      ],
      ...(wantHinglish && {
        law: 'Consumer Protection Act, 2019',
        explanation: 'Kharab goods/services, delivery me delay ya refund se mana — yeh consumer disputes hain.',
        next: [
          'Seller ko time limit ke saath replacement/refund ke liye email karein.',
          'NCH ya e-Daakhil par documents ke saath complaint file karein.',
          'Refund, replacement aur loss ke liye compensation maangein.'
        ],
        h: { lawTitle: 'Sambandhit kanoon & dhaarayein', explTitle: 'Sarl vyakhya', nextTitle: 'Aage ke kadam' }
      })
    } : {
      law: 'Consumer Protection Act, 2019',
      explanation: 'Defective goods/services, delayed delivery, or refusal to refund are consumer disputes.',
      next: [
        'Email the seller requesting replacement/refund within a time limit.',
        'Complain to NCH or file on e-Daakhil with documents.',
        'Seek refund, replacement, and compensation for loss.'
      ]
    };
  }
  return isHi ? {
    law: 'सामान्य मार्गदर्शन',
    explanation: 'कृपया और विवरण दें। आपकी जानकारी के आधार पर सम्बंधित भारतीय कानून पहचाने जा सकते हैं।',
    next: [
      'किसने क्या किया, कब और कितनी राशि — यह लिखें।',
      'राज्य/स्थान बताएं क्योंकि किराया कानून राज्य-वार बदलते हैं।',
      'संवेदनशील डेटा न लिखें; खाता संख्या हटाएँ।'
    ],
    ...(wantHinglish && {
      law: 'Saamaanya margdarshan',
      explanation: 'Kripya aur details dein. Aapki jaankari ke adhaar par sambandhit Bharatiya kanoon pehchane ja sakte hain.',
      next: [
        'Kisne kya kiya, kab aur kitni rashi — yeh likhein.',
        'Rajya/staahaan batayein kyunki rent laws state-wise badalte hain.',
        'Sensitive data na likhein; account numbers hata dein.'
      ],
      h: { lawTitle: 'Sambandhit kanoon & dhaarayein', explTitle: 'Sarl vyakhya', nextTitle: 'Aage ke kadam' }
    })
  } : {
    law: 'General guidance',
    explanation: 'Please provide more details. Based on what you share, relevant Indian laws can be identified.',
    next: [
      'Mention who did what, when, and the amount involved.',
      'Include location/state as rent laws vary by state.',
      'Avoid sharing sensitive data; remove account numbers.'
    ]
  };
}

function renderResult(info){
  const root = document.getElementById('aiResults');
  if(!root) return;
  root.setAttribute('aria-busy','false');
  root.innerHTML = '';
  const dict = i18n[state.lang||'en'];
  
  // Add API indicator if powered by ChatGPT
  if (info.apiPowered) {
    const apiIndicator = document.createElement('div');
    apiIndicator.className = 'api-indicator';
    apiIndicator.innerHTML = `
      <span class="api-badge">🤖 AI Powered</span>
      <span class="api-status">Enhanced with ChatGPT</span>
    `;
    root.appendChild(apiIndicator);
  }
  
  // Add error indicator if API failed
  if (info.apiError) {
    const errorIndicator = document.createElement('div');
    errorIndicator.className = 'api-error-indicator';
    errorIndicator.innerHTML = `
      <span class="error-badge">⚠️ API Error</span>
      <span class="error-status">Using fallback rules</span>
    `;
    root.appendChild(errorIndicator);
  }
  
  const law = document.createElement('div');
  law.className = 'section';
  law.innerHTML = `<h3>${info.h?.lawTitle || dict.results_law}</h3><div class="muted">${info.law}</div>`;
  const expl = document.createElement('div');
  expl.className = 'section';
  expl.innerHTML = `<h3>${info.h?.explTitle || dict.results_expl}</h3><div>${info.explanation}</div>`;
  const next = document.createElement('div');
  next.className = 'section';
  next.innerHTML = `<h3>${info.h?.nextTitle || dict.results_next}</h3>`;
  const ul = document.createElement('ul');
  info.next.forEach(n => { const li = document.createElement('li'); li.textContent = n; ul.appendChild(li); });
  next.appendChild(ul);
  root.append(law, expl, next);
}

// Advanced AI Services Integration
async function callAdvancedAI(query, context = {}) {
  const isHi = state.lang === 'hi';
  const currentDate = new Date().toLocaleDateString('en-IN');
  
  // Try multiple AI services for better accuracy
  const aiServices = [];
  
  if (state.apiKey) {
    aiServices.push(callOpenAI(query, context, isHi, currentDate));
  }
  
  if (state.anthropicKey) {
    aiServices.push(callAnthropic(query, context, isHi, currentDate));
  }
  
  if (state.googleKey) {
    aiServices.push(callGoogleAI(query, context, isHi, currentDate));
  }
  
  // Use the first available service or fallback to heuristics
  if (aiServices.length === 0) {
    throw new Error('No AI services configured');
  }
  
  try {
    const results = await Promise.allSettled(aiServices);
    const successfulResults = results.filter(r => r.status === 'fulfilled');
    
    if (successfulResults.length > 0) {
      // Use the first successful result
      return successfulResults[0].value;
    } else {
      throw new Error('All AI services failed');
    }
  } catch (error) {
    console.warn('Advanced AI failed, falling back to basic heuristics:', error);
    throw error;
  }
}

async function callOpenAI(query, context, isHi, currentDate) {
  const systemPrompt = isHi ? 
    `आप एक अनुभवी भारतीय कानूनी सलाहकार हैं जो 15+ वर्षों से भारतीय कानून में काम कर रहे हैं। आपको उपयोगकर्ता की कानूनी समस्याओं के बारे में सटीक, व्यावहारिक और कार्रवाई योग्य सलाह देनी है।

**आपकी विशेषज्ञता:**
- भारतीय दंड संहिता (IPC)
- उपभोक्ता संरक्षण अधिनियम
- साइबर कानून (IT Act)
- श्रम कानून
- संपत्ति कानून
- महिला सुरक्षा कानून
- घरेलू हिंसा अधिनियम

**उत्तर प्रारूप:**
1. **संबंधित कानून और धाराएं** - सटीक कानूनी प्रावधानों का उल्लेख करें
2. **सरल व्याख्या** - आम आदमी की भाषा में समझाएं
3. **आगे के कदम** - क्रमबद्ध, व्यावहारिक कार्य योजना

**महत्वपूर्ण निर्देश:**
- केवल भारतीय कानूनों का उल्लेख करें
- वर्तमान तिथि: ${currentDate}
- सटीक धारा संख्याएं और अधिनियम नाम दें
- व्यावहारिक और कार्रवाई योग्य सलाह दें
- आपातकालीन स्थितियों में तत्काल कार्रवाई की सलाह दें` :
    `You are an experienced Indian legal advisor with 15+ years of expertise in Indian law. Provide accurate, practical, and actionable advice on user's legal problems.

**Your Expertise:**
- Indian Penal Code (IPC)
- Consumer Protection Act
- Cyber Law (IT Act)
- Labor Laws
- Property Law
- Women's Safety Laws
- Domestic Violence Act

**Response Format:**
1. **Relevant Laws and Sections** - Mention specific legal provisions
2. **Simple Explanation** - Explain in layman's terms
3. **Next Steps** - Sequential, practical action plan

**Important Instructions:**
- Only mention Indian laws
- Current date: ${currentDate}
- Provide accurate section numbers and act names
- Give practical and actionable advice
- Advise immediate action in emergency situations`;

  const enhancedQuery = isHi ? 
    `कानूनी सलाह के लिए प्रश्न: ${query}

${context.location ? `स्थान: ${context.location}` : ''}
${context.urgency ? `तात्कालिकता: ${context.urgency}` : ''}
${context.previousContext ? `पिछला संदर्भ: ${context.previousContext}` : ''}

कृपया उपरोक्त प्रारूप में विस्तृत और सटीक उत्तर दें।` :
    `Legal advice query: ${query}

${context.location ? `Location: ${context.location}` : ''}
${context.urgency ? `Urgency: ${context.urgency}` : ''}
${context.previousContext ? `Previous context: ${context.previousContext}` : ''}

Please provide detailed and accurate response in the above format.`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${state.apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4-turbo-preview', // Using latest GPT-4 Turbo
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: enhancedQuery }
      ],
      max_tokens: 1200,
      temperature: 0.1,
      top_p: 0.9,
      frequency_penalty: 0.1,
      presence_penalty: 0.1
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI API Error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

async function callAnthropic(query, context, isHi, currentDate) {
  const systemPrompt = isHi ? 
    `आप एक अनुभवी भारतीय कानूनी सलाहकार हैं। सटीक, व्यावहारिक और कार्रवाई योग्य सलाह दें।` :
    `You are an experienced Indian legal advisor. Provide accurate, practical, and actionable advice.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': state.anthropicKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: query
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`Anthropic API Error: ${response.status}`);
  }

  const data = await response.json();
  return data.content[0].text;
}

async function callGoogleAI(query, context, isHi, currentDate) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${state.googleKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: `As an Indian legal advisor, provide detailed legal advice for: ${query}`
        }]
      }]
    })
  });

  if (!response.ok) {
    throw new Error(`Google AI Error: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

// Legal Database Integration
async function searchLegalDatabase(query, context = {}) {
  const legalAPIs = [
    searchIndianKanoon(query),
    searchSupremeCourtCases(query),
    searchHighCourtCases(query),
    searchLegalActs(query)
  ];
  
  try {
    const results = await Promise.allSettled(legalAPIs);
    const successfulResults = results
      .filter(r => r.status === 'fulfilled')
      .map(r => r.value);
    
    return successfulResults.flat();
  } catch (error) {
    console.warn('Legal database search failed:', error);
    return [];
  }
}

async function searchIndianKanoon(query) {
  // Indian Kanoon API integration (if available)
  // This would require API access to Indian Kanoon
  return [];
}

async function searchSupremeCourtCases(query) {
  // Supreme Court of India case search
  // This would require access to SC case database
  return [];
}

async function searchHighCourtCases(query) {
  // High Court cases search
  return [];
}

async function searchLegalActs(query) {
  // Legal acts and sections search
  return [];
}

// Voice Recognition Integration
let recognition = null;

function initVoiceRecognition() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    console.warn('Speech recognition not supported');
    return false;
  }
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
  
  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById('query').value = transcript;
    handleSearch();
  };
  
  recognition.onerror = function(event) {
    console.error('Speech recognition error:', event.error);
  };
  
  return true;
}

function startVoiceRecognition() {
  if (recognition && state.useVoiceRecognition) {
    recognition.start();
  }
}

// Document Analysis Integration
async function analyzeDocument(file) {
  if (!state.useDocumentAnalysis) {
    throw new Error('Document analysis not enabled');
  }
  
  // This would integrate with document analysis APIs
  // For now, return a placeholder
  return {
    type: 'legal_document',
    summary: 'Document analysis not yet implemented',
    keyPoints: [],
    recommendations: []
  };
}

// Enhanced search with multiple AI services
async function callChatGPTAPI(query, context = {}) {
  if (state.useAdvancedAI) {
    return await callAdvancedAI(query, context);
  }
  
  // Fallback to original OpenAI implementation
  if (!state.apiKey) {
    throw new Error('API key not configured');
  }

  const isHi = state.lang === 'hi';
  const currentDate = new Date().toLocaleDateString('en-IN');
  
  const systemPrompt = isHi ? 
    `आप एक अनुभवी भारतीय कानूनी सलाहकार हैं जो 15+ वर्षों से भारतीय कानून में काम कर रहे हैं। आपको उपयोगकर्ता की कानूनी समस्याओं के बारे में सटीक, व्यावहारिक और कार्रवाई योग्य सलाह देनी है।

**आपकी विशेषज्ञता:**
- भारतीय दंड संहिता (IPC)
- उपभोक्ता संरक्षण अधिनियम
- साइबर कानून (IT Act)
- श्रम कानून
- संपत्ति कानून
- महिला सुरक्षा कानून
- घरेलू हिंसा अधिनियम

**उत्तर प्रारूप:**
1. **संबंधित कानून और धाराएं** - सटीक कानूनी प्रावधानों का उल्लेख करें
2. **सरल व्याख्या** - आम आदमी की भाषा में समझाएं
3. **आगे के कदम** - क्रमबद्ध, व्यावहारिक कार्य योजना

**महत्वपूर्ण निर्देश:**
- केवल भारतीय कानूनों का उल्लेख करें
- वर्तमान तिथि: ${currentDate}
- सटीक धारा संख्याएं और अधिनियम नाम दें
- व्यावहारिक और कार्रवाई योग्य सलाह दें
- आपातकालीन स्थितियों में तत्काल कार्रवाई की सलाह दें` :
    `You are an experienced Indian legal advisor with 15+ years of expertise in Indian law. Provide accurate, practical, and actionable advice on user's legal problems.

**Your Expertise:**
- Indian Penal Code (IPC)
- Consumer Protection Act
- Cyber Law (IT Act)
- Labor Laws
- Property Law
- Women's Safety Laws
- Domestic Violence Act

**Response Format:**
1. **Relevant Laws and Sections** - Mention specific legal provisions
2. **Simple Explanation** - Explain in layman's terms
3. **Next Steps** - Sequential, practical action plan

**Important Instructions:**
- Only mention Indian laws
- Current date: ${currentDate}
- Provide accurate section numbers and act names
- Give practical and actionable advice
- Advise immediate action in emergency situations`;

  const enhancedQuery = isHi ? 
    `कानूनी सलाह के लिए प्रश्न: ${query}

${context.location ? `स्थान: ${context.location}` : ''}
${context.urgency ? `तात्कालिकता: ${context.urgency}` : ''}
${context.previousContext ? `पिछला संदर्भ: ${context.previousContext}` : ''}

कृपया उपरोक्त प्रारूप में विस्तृत और सटीक उत्तर दें।` :
    `Legal advice query: ${query}

${context.location ? `Location: ${context.location}` : ''}
${context.urgency ? `Urgency: ${context.urgency}` : ''}
${context.previousContext ? `Previous context: ${context.previousContext}` : ''}

Please provide detailed and accurate response in the above format.`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${state.apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4', // Using GPT-4 for better accuracy
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: enhancedQuery }
      ],
      max_tokens: 800, // Increased for more detailed responses
      temperature: 0.2, // Lower temperature for more consistent, accurate responses
      top_p: 0.9,
      frequency_penalty: 0.1,
      presence_penalty: 0.1
    })
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

function parseAPIResponse(apiResponse, isHi) {
  const lines = apiResponse.split('\n').filter(line => line.trim());
  
  let law = '';
  let explanation = '';
  let nextSteps = [];
  
  let currentSection = '';
  
  for (const line of lines) {
    const trimmed = line.trim();
    
    if (isHi) {
      // Enhanced Hindi parsing
      if (trimmed.includes('**संबंधित कानून') || trimmed.includes('कानून और धाराएं') || 
          trimmed.includes('धारा') || trimmed.includes('अधिनियम') || trimmed.includes('IPC') ||
          trimmed.includes('आईपीसी') || trimmed.includes('संहिता')) {
        currentSection = 'law';
        law += trimmed.replace(/^\d+\.?\s*\*\*?/, '').replace(/\*\*?$/, '') + ' ';
      } else if (trimmed.includes('**सरल व्याख्या') || trimmed.includes('व्याख्या') || 
                 trimmed.includes('समझ') || trimmed.includes('मतलब') || trimmed.includes('अर्थ')) {
        currentSection = 'explanation';
        explanation += trimmed.replace(/^\d+\.?\s*\*\*?/, '').replace(/\*\*?$/, '') + ' ';
      } else if (trimmed.includes('**आगे के कदम') || trimmed.includes('कदम') || 
                 trimmed.includes('करें') || trimmed.includes('जाएं') || trimmed.includes('कार्रवाई')) {
        currentSection = 'next';
        const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
        if (cleanLine) nextSteps.push(cleanLine);
      } else {
        if (currentSection === 'law') {
          const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
          if (cleanLine) law += cleanLine + ' ';
        } else if (currentSection === 'explanation') {
          const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
          if (cleanLine) explanation += cleanLine + ' ';
        } else if (currentSection === 'next') {
          const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
          if (cleanLine) nextSteps.push(cleanLine);
        }
      }
    } else {
      // Enhanced English parsing
      if (trimmed.includes('**Relevant Laws') || trimmed.includes('Laws and Sections') || 
          trimmed.includes('section') || trimmed.includes('act') || trimmed.includes('code') ||
          trimmed.includes('IPC') || trimmed.includes('statute')) {
        currentSection = 'law';
        law += trimmed.replace(/^\d+\.?\s*\*\*?/, '').replace(/\*\*?$/, '') + ' ';
      } else if (trimmed.includes('**Simple Explanation') || trimmed.includes('Explanation') || 
                 trimmed.includes('means') || trimmed.includes('understand') || trimmed.includes('meaning')) {
        currentSection = 'explanation';
        explanation += trimmed.replace(/^\d+\.?\s*\*\*?/, '').replace(/\*\*?$/, '') + ' ';
      } else if (trimmed.includes('**Next Steps') || trimmed.includes('Steps') || 
                 trimmed.includes('do') || trimmed.includes('go') || trimmed.includes('action')) {
        currentSection = 'next';
        const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
        if (cleanLine) nextSteps.push(cleanLine);
      } else {
        if (currentSection === 'law') {
          const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
          if (cleanLine) law += cleanLine + ' ';
        } else if (currentSection === 'explanation') {
          const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
          if (cleanLine) explanation += cleanLine + ' ';
        } else if (currentSection === 'next') {
          const cleanLine = trimmed.replace(/^\d+\.?\s*/, '').replace(/^[-•]\s*/, '');
          if (cleanLine) nextSteps.push(cleanLine);
        }
      }
    }
  }
  
  // Enhanced fallback with better defaults
  if (!law && !explanation && nextSteps.length === 0) {
    const firstLine = apiResponse.split('\n')[0] || '';
    if (firstLine.includes('IPC') || firstLine.includes('Act') || firstLine.includes('धारा')) {
      law = firstLine;
      explanation = apiResponse.split('\n').slice(1, 3).join(' ') || 'Please consult with a legal expert for detailed advice.';
    } else {
      law = isHi ? 'संबंधित भारतीय कानूनों के अनुसार' : 'As per relevant Indian laws';
      explanation = apiResponse.split('\n').slice(0, 2).join(' ') || (isHi ? 'कृपया विस्तृत सलाह के लिए कानूनी विशेषज्ञ से परामर्श करें।' : 'Please consult with a legal expert for detailed advice.');
    }
    
    nextSteps = [
      isHi ? 'कानूनी विशेषज्ञ से परामर्श करें' : 'Consult with a legal expert',
      isHi ? 'संबंधित दस्तावेज एकत्र करें' : 'Gather relevant documents',
      isHi ? 'आवश्यकता होने पर शिकायत दर्ज करें' : 'File complaint if necessary'
    ];
  }
  
  return {
    law: law.trim() || (isHi ? 'सामान्य कानूनी मार्गदर्शन' : 'General legal guidance'),
    explanation: explanation.trim() || (isHi ? 'कृपया विस्तृत सलाह के लिए कानूनी विशेषज्ञ से परामर्श करें।' : 'Please consult with a legal expert for detailed advice.'),
    next: nextSteps.length > 0 ? nextSteps : [
      isHi ? 'कानूनी विशेषज्ञ से परामर्श करें' : 'Consult with a legal expert',
      isHi ? 'संबंधित दस्तावेज एकत्र करें' : 'Gather relevant documents',
      isHi ? 'आवश्यकता होने पर शिकायत दर्ज करें' : 'File complaint if necessary'
    ]
  };
}

async function handleSearch(){
  const q = document.getElementById('query').value.trim();
  const root = document.getElementById('aiResults');
  const btn = document.getElementById('searchBtn');
  
  if (!q) return;
  
  root.setAttribute('aria-busy','true');
  btn?.classList.add('loading');
  
  try {
    let info;
    
    // Enhanced context for AI
    const context = {
      urgency: detectUrgency(q),
      location: detectLocation(q),
      previousContext: getPreviousContext()
    };
    
    // Try ChatGPT API first if enabled and key is available
    if (state.useAPI && state.apiKey) {
      try {
        const apiResponse = await callChatGPTAPI(q, context);
        info = parseAPIResponse(apiResponse, state.lang === 'hi');
        
        // Add API indicator
        info.apiPowered = true;
        
        // Store context for future queries
        storeContext(q, info);
      } catch (apiError) {
        console.warn('API call failed, falling back to heuristic rules:', apiError);
        info = mapQueryToLaw(q);
        info.apiError = apiError.message;
      }
    } else {
      // Use heuristic rules
      info = mapQueryToLaw(q);
    }
    
    renderResult(info);
  } catch (error) {
    console.error('Search error:', error);
    const errorInfo = {
      law: state.lang === 'hi' ? 'त्रुटि हुई' : 'Error occurred',
      explanation: state.lang === 'hi' ? 'कृपया पुनः प्रयास करें।' : 'Please try again.',
      next: [state.lang === 'hi' ? 'पेज रिफ्रेश करें' : 'Refresh the page']
    };
    renderResult(errorInfo);
  } finally {
    btn?.classList.remove('loading');
    root.setAttribute('aria-busy','false');
  }
}

function detectUrgency(query) {
  const urgentKeywords = ['emergency', 'urgent', 'immediately', 'help', 'danger', 'threat', 'violence', 'abuse', 'fraud', 'stolen', 'missing', 'accident', 'injury', 'hospital', 'police', 'fire', 'emergency', 'तत्काल', 'जरूरी', 'तुरंत', 'मदद', 'खतरा', 'धमकी', 'हिंसा', 'दुर्व्यवहार', 'धोखाधड़ी', 'चोरी', 'गुम', 'दुर्घटना', 'चोट', 'अस्पताल', 'पुलिस', 'आग'];
  
  const queryLower = query.toLowerCase();
  const isUrgent = urgentKeywords.some(keyword => queryLower.includes(keyword));
  
  return isUrgent ? (state.lang === 'hi' ? 'तत्काल' : 'Urgent') : null;
}

function detectLocation(query) {
  const locationKeywords = ['delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'ahmedabad', 'jaipur', 'lucknow', 'kanpur', 'nagpur', 'indore', 'thane', 'bhopal', 'visakhapatnam', 'pimpri', 'patna', 'vadodara', 'ghaziabad', 'ludhiana', 'agra', 'nashik', 'faridabad', 'meerut', 'rajkot', 'kalyan', 'vasai', 'varanasi', 'srinagar', 'aurangabad', 'noida', 'solapur', 'vijayawada', 'kolhapur', 'amritsar', 'nashik', 'ranchi', 'howrah', 'coimbatore', 'raipur', 'jabalpur', 'gwalior', 'chandigarh', 'tiruchirappalli', 'mysore', 'mangalore', 'kochi', 'bhubaneswar', 'salem', 'warangal', 'guntur', 'bhiwandi', 'amravati', 'nanded', 'kolhapur', 'sangli', 'malegaon', 'ulhasnagar', 'jalgaon', 'akola', 'latur', 'ahmednagar', 'dhule', 'aurangabad', 'nashik', 'solapur', 'kolhapur', 'sangli', 'malegaon', 'ulhasnagar', 'jalgaon', 'akola', 'latur', 'ahmednagar', 'dhule'];
  
  const queryLower = query.toLowerCase();
  const detectedLocation = locationKeywords.find(location => queryLower.includes(location));
  
  return detectedLocation ? detectedLocation.charAt(0).toUpperCase() + detectedLocation.slice(1) : null;
}

function getPreviousContext() {
  const lastQuery = localStorage.getItem('le_last_query');
  const lastResponse = localStorage.getItem('le_last_response');
  
  if (lastQuery && lastResponse) {
    return `${state.lang === 'hi' ? 'पिछला प्रश्न' : 'Previous query'}: ${lastQuery}`;
  }
  
  return null;
}

function storeContext(query, response) {
  localStorage.setItem('le_last_query', query);
  localStorage.setItem('le_last_response', JSON.stringify(response));
}

function attachQuickButtons(){
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-topic');
      const isHi = state.lang==='hi';
      const map = isHi ? {
        fraud: 'किसी ने मेरे पैसे ले लिए और रिफंड नहीं कर रहा है।',
        harassment: 'किसी व्यक्ति से धमकीभरे और अश्लील संदेश मिल रहे हैं।',
        cybercrime: 'UPI फ्रॉड हुआ; फ़िशिंग लिंक के बाद पैसा कट गया।',
        property: 'मकान मालिक घर खाली करने के बाद सिक्योरिटी डिपॉज़िट नहीं दे रहा है।',
        consumer: 'मंगाया सामान खराब आया और विक्रेता रिफंड से मना कर रहा है।'
      } : {
        fraud: 'Someone took my money and is not refunding.',
        harassment: 'Receiving threatening and obscene messages from a person.',
        cybercrime: 'UPI fraud happened; money was deducted after phishing link.',
        property: 'Landlord is not returning my security deposit after vacating.',
        consumer: 'Ordered item arrived defective and seller refused refund.'
      };
      const text = map[topic] || '';
      const input = document.getElementById('query');
      input.value = text;
      handleSearch();
    });
  });
}

function generateAIPoweredComplaint(formData, legalAnalysis) {
  const { name, address, date, place, details } = formData;
  const isHi = state.lang === 'hi';
  
  // Try to generate AI-powered complaint template if API is available
  if (state.useAPI && state.apiKey) {
    try {
      const aiTemplate = generateAIComplaintTemplate(formData, legalAnalysis, isHi);
      return aiTemplate;
    } catch (apiError) {
      console.warn('AI template generation failed, using fallback:', apiError);
      // Fallback to heuristic templates
    }
  }
  
  // Fallback to heuristic template system
  const complaintType = determineComplaintType(legalAnalysis);
  const template = getComplaintTemplate(complaintType, isHi);
  return fillComplaintTemplate(template, formData, legalAnalysis, isHi);
}

async function generateAIComplaintTemplate(formData, legalAnalysis, isHi) {
  const { name, address, date, place, details } = formData;
  
  const systemPrompt = isHi ? 
    `आप एक भारतीय कानूनी सहायक हैं। उपयोगकर्ता के लिए एक पेशेवर शिकायत पत्र बनाएं।
    
    निम्नलिखित प्रारूप में उत्तर दें:
    
    To
    The Officer In-Charge
    [Police Station/Authority]
    
    Subject: [विषय]
    
    माननीय महोदय/महोदया,
    
    [परिचय और मुख्य मामला]
    
    Details of incident:
    [घटना का विवरण]
    
    [कानूनी प्रावधान]
    
    [अनुरोध और कार्रवाई]
    
    [सबूत और सहयोग]
    
    भवदीय,
    [नाम]
    
    केवल भारतीय कानूनों का उल्लेख करें। पत्र पेशेवर और औपचारिक होना चाहिए।` :
    `You are an Indian legal assistant. Create a professional complaint letter for the user.
    
    Respond in the following format:
    
    To
    The Officer In-Charge
    [Police Station/Authority]
    
    Subject: [Subject]
    
    Respected Sir/Madam,
    
    [Introduction and main case]
    
    Details of incident:
    [Incident details]
    
    [Legal provisions]
    
    [Request and action]
    
    [Evidence and cooperation]
    
    Sincerely,
    [Name]
    
    Only mention Indian laws. The letter should be professional and formal.`;

  const formattedDate = formatDate(date);
  const userPrompt = isHi ? 
    `निम्नलिखित जानकारी के आधार पर शिकायत पत्र बनाएं:
    
    नाम: ${name}
    पता: ${address}
    घटना की तारीख: ${formattedDate || 'निर्दिष्ट नहीं'}
    घटना का स्थान: ${place || 'निर्दिष्ट नहीं'}
    घटना का विवरण: ${details}
    
    संबंधित कानून: ${legalAnalysis.law}
    कानूनी व्याख्या: ${legalAnalysis.explanation}
    
    कृपया एक पेशेवर शिकायत पत्र बनाएं जो उपरोक्त सभी जानकारी को शामिल करे। तारीख को DD-MM-YYYY प्रारूप में लिखें।` :
    `Create a complaint letter based on the following information:
    
    Name: ${name}
    Address: ${address}
    Incident Date: ${formattedDate || 'Not specified'}
    Incident Place: ${place || 'Not specified'}
    Incident Details: ${details}
    
    Relevant Law: ${legalAnalysis.law}
    Legal Explanation: ${legalAnalysis.explanation}
    
    Please create a professional complaint letter that incorporates all the above information. Use DD-MM-YYYY format for dates.`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${state.apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 800,
      temperature: 0.3
    })
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

function determineComplaintType(legalAnalysis) {
  const law = legalAnalysis.law.toLowerCase();
  const explanation = legalAnalysis.explanation.toLowerCase();
  
  // Financial fraud and money laundering
  if (law.includes('money laundering') || law.includes('financial fraud') || law.includes('unauthorized transaction') || 
      explanation.includes('bank') || explanation.includes('transaction') || explanation.includes('account')) {
    return 'financial_fraud';
  }
  
  // Domestic violence
  if (law.includes('domestic violence') || law.includes('498a') || law.includes('घरेलू हिंसा') || 
      explanation.includes('domestic') || explanation.includes('family') || explanation.includes('spouse')) {
    return 'domestic_violence';
  }
  
  // Employment disputes
  if (law.includes('employment') || law.includes('labor') || law.includes('wages') || law.includes('रोजगार') || 
      explanation.includes('workplace') || explanation.includes('salary') || explanation.includes('job')) {
    return 'employment';
  }
  
  // Medical negligence
  if (law.includes('medical') || law.includes('negligence') || law.includes('malpractice') || law.includes('चिकित्सकीय') || 
      explanation.includes('doctor') || explanation.includes('hospital') || explanation.includes('treatment')) {
    return 'medical_negligence';
  }
  
  // Basic fraud
  if (law.includes('420') || law.includes('cheating') || law.includes('fraud') || law.includes('धोखाधड़ी')) {
    return 'fraud';
  }
  
  // Harassment
  if (law.includes('354') || law.includes('harassment') || law.includes('उत्पीड़न') || law.includes('posh')) {
    return 'harassment';
  }
  
  // Cybercrime
  if (law.includes('cyber') || law.includes('it act') || law.includes('साइबर') || law.includes('66c')) {
    return 'cybercrime';
  }
  
  // Property disputes
  if (law.includes('property') || law.includes('rent') || law.includes('प्रॉपर्टी') || law.includes('किराया')) {
    return 'property';
  }
  
  // Consumer issues
  if (law.includes('consumer') || law.includes('उपभोक्ता') || law.includes('refund')) {
    return 'consumer';
  }
  
  return 'general';
}

function getComplaintTemplate(type, isHi) {
  const templates = {
    fraud: {
      en: {
        subject: 'Complaint regarding Fraud/Cheating under IPC 420',
        intro: 'I wish to lodge a formal complaint regarding fraud/cheating committed against me.',
        legal: 'This case falls under Indian Penal Code Section 420 (Cheating) and Consumer Protection Act.',
        request: 'I request you to register an FIR and investigate this matter thoroughly.',
        evidence: 'I have evidence including messages, receipts, bank statements, and transaction records.'
      },
      hi: {
        subject: 'आईपीसी 420 के तहत धोखाधड़ी/छल की शिकायत',
        intro: 'मैं अपने विरुद्ध किए गए धोखाधड़ी/छल के संबंध में औपचारिक शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला भारतीय दंड संहिता की धारा 420 (छल) और उपभोक्ता संरक्षण अधिनियम के अंतर्गत आता है।',
        request: 'मैं अनुरोध करता/करती हूं कि आप इस मामले में FIR दर्ज करें और गहन जांच करें।',
        evidence: 'मेरे पास संदेश, रसीदें, बैंक स्टेटमेंट और लेनदेन रिकॉर्ड सहित सबूत हैं।'
      }
    },
    financial_fraud: {
      en: {
        subject: 'Complaint regarding Financial Fraud and Money Laundering',
        intro: 'I wish to report a case of financial fraud involving unauthorized transactions and money laundering.',
        legal: 'This case falls under Prevention of Money Laundering Act, 2002 and IPC Sections 420, 406, 409.',
        request: 'I request immediate freezing of accounts and investigation into the financial fraud network.',
        evidence: 'I have bank statements, transaction records, and communication evidence.'
      },
      hi: {
        subject: 'वित्तीय धोखाधड़ी और मनी लॉन्ड्रिंग की शिकायत',
        intro: 'मैं अनधिकृत लेनदेन और मनी लॉन्ड्रिंग से जुड़े वित्तीय धोखाधड़ी के मामले की रिपोर्ट करना चाहता/चाहती हूं।',
        legal: 'यह मामला मनी लॉन्ड्रिंग निवारण अधिनियम, 2002 और आईपीसी की धारा 420, 406, 409 के अंतर्गत आता है।',
        request: 'मैं खातों को तुरंत फ्रीज करने और वित्तीय धोखाधड़ी नेटवर्क की जांच का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास बैंक स्टेटमेंट, लेनदेन रिकॉर्ड और संचार सबूत हैं।'
      }
    },
    harassment: {
      en: {
        subject: 'Complaint regarding Harassment under IPC 354/354A/354D',
        intro: 'I wish to lodge a complaint regarding harassment and threatening behavior.',
        legal: 'This case falls under Indian Penal Code Sections 354, 354A, 354D and POSH Act (if workplace related).',
        request: 'I request immediate protection and investigation of this harassment case.',
        evidence: 'I have evidence including messages, call logs, emails, and witness statements.'
      },
      hi: {
        subject: 'आईपीसी 354/354A/354D के तहत उत्पीड़न की शिकायत',
        intro: 'मैं उत्पीड़न और धमकी भरे व्यवहार के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला भारतीय दंड संहिता की धारा 354, 354A, 354D और पोश अधिनियम (यदि कार्यस्थल संबंधी) के अंतर्गत आता है।',
        request: 'मैं तत्काल सुरक्षा और इस उत्पीड़न मामले की जांच का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास संदेश, कॉल लॉग, ईमेल और गवाही सहित सबूत हैं।'
      }
    },
    cybercrime: {
      en: {
        subject: 'Complaint regarding Cyber Crime under IT Act 66C/66D',
        intro: 'I wish to lodge a complaint regarding cyber fraud and online cheating.',
        legal: 'This case falls under Information Technology Act Sections 66C/66D and IPC 419/420.',
        request: 'I request immediate action to prevent further financial loss and investigate the cyber criminals.',
        evidence: 'I have evidence including screenshots, URLs, transaction IDs, and bank statements.'
      },
      hi: {
        subject: 'आईटी अधिनियम 66C/66D के तहत साइबर क्राइम की शिकायत',
        intro: 'मैं साइबर धोखाधड़ी और ऑनलाइन छल के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला सूचना प्रौद्योगिकी अधिनियम की धारा 66C/66D और आईपीसी 419/420 के अंतर्गत आता है।',
        request: 'मैं आगे के वित्तीय नुकसान को रोकने और साइबर अपराधियों की जांच के लिए तत्काल कार्रवाई का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास स्क्रीनशॉट, URL, लेनदेन ID और बैंक स्टेटमेंट सहित सबूत हैं।'
      }
    },
    property: {
      en: {
        subject: 'Complaint regarding Property Dispute and Security Deposit',
        intro: 'I wish to lodge a complaint regarding property dispute and withheld security deposit.',
        legal: 'This case falls under State Rent Control Act, Contract Act, and Consumer Protection Act.',
        request: 'I request intervention to recover my security deposit and resolve the property dispute.',
        evidence: 'I have evidence including rental agreement, receipts, handover documents, and meter readings.'
      },
      hi: {
        subject: 'प्रॉपर्टी विवाद और सिक्योरिटी डिपॉज़िट की शिकायत',
        intro: 'मैं प्रॉपर्टी विवाद और रोके गए सिक्योरिटी डिपॉज़िट के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला राज्य किराया नियंत्रण अधिनियम, अनुबंध अधिनियम और उपभोक्ता संरक्षण अधिनियम के अंतर्गत आता है।',
        request: 'मैं अपने सिक्योरिटी डिपॉज़िट की वसूली और प्रॉपर्टी विवाद के समाधान के लिए हस्तक्षेप का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास किराया समझौता, रसीदें, हैंडओवर दस्तावेज और मीटर रीडिंग सहित सबूत हैं।'
      }
    },
    consumer: {
      en: {
        subject: 'Complaint regarding Consumer Dispute under Consumer Protection Act 2019',
        intro: 'I wish to lodge a complaint regarding defective goods/services and refusal to refund.',
        legal: 'This case falls under Consumer Protection Act 2019.',
        request: 'I request refund, replacement, and compensation for the defective product/service.',
        evidence: 'I have evidence including purchase receipts, warranty documents, and correspondence with seller.'
      },
      hi: {
        subject: 'उपभोक्ता संरक्षण अधिनियम 2019 के तहत उपभोक्ता विवाद की शिकायत',
        intro: 'मैं खराब वस्तु/सेवा और रिफंड से मना करने के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला उपभोक्ता संरक्षण अधिनियम 2019 के अंतर्गत आता है।',
        request: 'मैं खराब उत्पाद/सेवा के लिए रिफंड, रिप्लेसमेंट और मुआवज़े का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास खरीद रसीदें, वारंटी दस्तावेज और विक्रेता के साथ पत्राचार सहित सबूत हैं।'
      }
    },
    domestic_violence: {
      en: {
        subject: 'Complaint regarding Domestic Violence under Protection of Women from Domestic Violence Act 2005',
        intro: 'I wish to lodge a complaint regarding domestic violence and abuse.',
        legal: 'This case falls under Protection of Women from Domestic Violence Act 2005 and IPC Sections 498A, 323, 324.',
        request: 'I request immediate protection order and investigation into the domestic violence case.',
        evidence: 'I have medical reports, photographs, witness statements, and communication records.'
      },
      hi: {
        subject: 'घरेलू हिंसा अधिनियम 2005 के तहत घरेलू हिंसा की शिकायत',
        intro: 'मैं घरेलू हिंसा और दुर्व्यवहार के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला महिलाओं को घरेलू हिंसा से बचाने का अधिनियम 2005 और आईपीसी की धारा 498A, 323, 324 के अंतर्गत आता है।',
        request: 'मैं तत्काल सुरक्षा आदेश और घरेलू हिंसा मामले की जांच का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास मेडिकल रिपोर्ट, फोटोग्राफ, गवाही और संचार रिकॉर्ड हैं।'
      }
    },
    employment: {
      en: {
        subject: 'Complaint regarding Employment Dispute and Labor Rights Violation',
        intro: 'I wish to lodge a complaint regarding employment dispute and violation of labor rights.',
        legal: 'This case falls under Industrial Disputes Act 1947, Payment of Wages Act 1936, and Labor Laws.',
        request: 'I request investigation into the employment dispute and enforcement of labor rights.',
        evidence: 'I have employment contract, salary slips, communication records, and witness statements.'
      },
      hi: {
        subject: 'रोजगार विवाद और श्रम अधिकार उल्लंघन की शिकायत',
        intro: 'मैं रोजगार विवाद और श्रम अधिकारों के उल्लंघन के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला औद्योगिक विवाद अधिनियम 1947, मजदूरी भुगतान अधिनियम 1936 और श्रम कानूनों के अंतर्गत आता है।',
        request: 'मैं रोजगार विवाद की जांच और श्रम अधिकारों के प्रवर्तन का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास रोजगार अनुबंध, वेतन पर्ची, संचार रिकॉर्ड और गवाही हैं।'
      }
    },
    medical_negligence: {
      en: {
        subject: 'Complaint regarding Medical Negligence and Malpractice',
        intro: 'I wish to lodge a complaint regarding medical negligence and professional malpractice.',
        legal: 'This case falls under Consumer Protection Act 2019, Indian Medical Council Act, and IPC Section 304A.',
        request: 'I request investigation into the medical negligence and appropriate action against the medical practitioner.',
        evidence: 'I have medical records, prescriptions, bills, and expert medical opinions.'
      },
      hi: {
        subject: 'चिकित्सकीय लापरवाही और दुर्व्यवहार की शिकायत',
        intro: 'मैं चिकित्सकीय लापरवाही और पेशेवर दुर्व्यवहार के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'यह मामला उपभोक्ता संरक्षण अधिनियम 2019, भारतीय चिकित्सा परिषद अधिनियम और आईपीसी की धारा 304A के अंतर्गत आता है।',
        request: 'मैं चिकित्सकीय लापरवाही की जांच और चिकित्सक के खिलाफ उचित कार्रवाई का अनुरोध करता/करती हूं।',
        evidence: 'मेरे पास मेडिकल रिकॉर्ड, प्रिस्क्रिप्शन, बिल और विशेषज्ञ चिकित्सकीय राय हैं।'
      }
    },
    general: {
      en: {
        subject: 'Complaint regarding Legal Matter',
        intro: 'I wish to lodge a complaint regarding the following incident.',
        legal: 'This matter requires appropriate legal action as per relevant Indian laws.',
        request: 'I request you to investigate this matter and take appropriate action.',
        evidence: 'I have relevant evidence and documents to support my complaint.'
      },
      hi: {
        subject: 'कानूनी मामले की शिकायत',
        intro: 'मैं निम्नलिखित घटना के संबंध में शिकायत दर्ज कराना चाहता/चाहती हूं।',
        legal: 'इस मामले में संबंधित भारतीय कानूनों के अनुसार उचित कानूनी कार्रवाई आवश्यक है।',
        request: 'मैं अनुरोध करता/करती हूं कि आप इस मामले की जांच करें और उचित कार्रवाई करें।',
        evidence: 'मेरे पास अपनी शिकायत का समर्थन करने के लिए प्रासंगिक सबूत और दस्तावेज हैं।'
      }
    }
  };
  
  return templates[type][isHi ? 'hi' : 'en'];
}

function formatDate(dateString) {
  if (!dateString) return '';
  
  // Convert YYYY-MM-DD to DD-MM-YYYY
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  return `${day}-${month}-${year}`;
}

function fillComplaintTemplate(template, formData, legalAnalysis, isHi) {
  const { name, address, date, place, details } = formData;
  
  const greeting = isHi ? 'माननीय महोदय/महोदया,' : 'Respected Sir/Madam,';
  const closing = isHi ? 'भवदीय,' : 'Sincerely,';
  const formattedDate = formatDate(date);
  const dateText = formattedDate ? (isHi ? `घटना ${formattedDate} को हुई` : `The incident occurred on ${formattedDate}`) : '';
  const placeText = place ? (isHi ? ` ${place} पर` : ` at ${place}`) : '';
  
  return `To
The Officer In-Charge
[Police Station/Authority]

Subject: ${template.subject}

${greeting}

I, ${name}, residing at ${address}, ${template.intro} ${dateText}${placeText}.

Details of incident:
${details}

${template.legal}

${template.request} ${template.evidence}

I am ready to cooperate and provide any further information or evidence as required.

${closing}
${name}`;
}

async function generateDraft(){
  const name = document.getElementById('fullName').value.trim();
  const address = document.getElementById('address').value.trim();
  const date = document.getElementById('incidentDate').value;
  const place = document.getElementById('incidentPlace').value.trim();
  const details = document.getElementById('incidentDetails').value.trim();
  
  if(!name || !address || !details){
    const isHi = state.lang === 'hi';
    alert(isHi ? 'कृपया नाम, पता और घटना का विवरण भरें।' : 'Please fill Name, Address, and Incident Details.');
    return;
    }
  
  // Show loading state
  const generateBtn = document.getElementById('generateDraft');
  const originalText = generateBtn.textContent;
  generateBtn.textContent = state.lang === 'hi' ? 'बन रहा है...' : 'Generating...';
  generateBtn.disabled = true;
  
  try {
    // Get the last search query for AI analysis
    const lastQuery = document.getElementById('query').value.trim();
    
    let draft;
    
    // If there's a search query, use AI-powered generation
    if (lastQuery) {
      const legalAnalysis = mapQueryToLaw(lastQuery);
      const formData = { name, address, date, place, details };
      
      // Try AI-powered generation first
      if (state.useAPI && state.apiKey) {
        try {
          draft = await generateAIComplaintTemplate(formData, legalAnalysis, state.lang === 'hi');
          // Add AI indicator to the draft
          draft = `🤖 AI-Generated Complaint\n\n${draft}`;
        } catch (apiError) {
          console.warn('AI template generation failed, using heuristic templates:', apiError);
          draft = generateAIPoweredComplaint(formData, legalAnalysis);
        }
      } else {
        draft = generateAIPoweredComplaint(formData, legalAnalysis);
      }
    } else {
      // Fallback to basic template
      const formattedDate = formatDate(date);
      const dateText = formattedDate ? `The incident occurred on ${formattedDate}` : '';
      const placeText = place ? ` at ${place}` : '';
      
      draft = `To
The Officer In-Charge
[Police Station/Authority]

Subject: Complaint regarding incident

Respected Sir/Madam,

I, ${name}, residing at ${address}, wish to lodge a complaint regarding the following incident. ${dateText}${placeText}.

Details of incident:
${details}

I request you to kindly take appropriate action as per law. I am ready to cooperate and provide any further information or evidence.

Sincerely,
${name}`;
    }
    
  state.lastDraft = draft;
    
  const prev = document.getElementById('draftPreview');
    prev.textContent = state.lastDraft;
  prev.hidden = false;
  document.getElementById('downloadDoc').disabled = false;
    
  } catch (error) {
    console.error('Error generating draft:', error);
    const isHi = state.lang === 'hi';
    alert(isHi ? 'ड्राफ्ट बनाने में त्रुटि हुई। कृपया पुनः प्रयास करें।' : 'Error generating draft. Please try again.');
  } finally {
    // Reset button state
    generateBtn.textContent = originalText;
    generateBtn.disabled = false;
  }
}

function downloadDoc(){
  if(!state.lastDraft){ return; }
  
  // Show loading state
  const downloadBtn = document.getElementById('downloadDoc');
  const originalText = downloadBtn.textContent;
  downloadBtn.textContent = state.lang === 'hi' ? 'PDF बन रहा है...' : 'Generating PDF...';
  downloadBtn.disabled = true;
  
  // Create PDF using jsPDF library
  const { jsPDF } = window.jspdf || {};
  
  if (typeof jsPDF === 'undefined') {
    // Fallback: Load jsPDF dynamically
    loadJSPDF().then(() => {
      generatePDF();
    }).catch(() => {
      // If jsPDF fails to load, fallback to text file
      downloadAsText();
    });
  } else {
    generatePDF();
  }
  
  function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Set font
    doc.setFont('helvetica');
    doc.setFontSize(12);
    
    // Split text into lines that fit the page width
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - (margin * 2);
    
    const lines = doc.splitTextToSize(state.lastDraft, maxWidth);
    
    let yPosition = margin;
    const lineHeight = 6;
    const pageHeight = doc.internal.pageSize.getHeight();
    
    lines.forEach((line, index) => {
      // Check if we need a new page
      if (yPosition + lineHeight > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
      }
      
      doc.text(line, margin, yPosition);
      yPosition += lineHeight;
    });
    
    // Save the PDF
    doc.save('complaint.pdf');
    
    // Reset button state
    downloadBtn.textContent = originalText;
    downloadBtn.disabled = false;
  }
  
  function downloadAsText() {
    // Fallback to text file if PDF generation fails
    const blob = new Blob([state.lastDraft], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'complaint.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    
    // Reset button state
    downloadBtn.textContent = originalText;
    downloadBtn.disabled = false;
  }
}

function loadJSPDF() {
  return new Promise((resolve, reject) => {
    // Check if jsPDF is already loaded
    if (window.jspdf) {
      resolve();
      return;
    }
    
    // Load jsPDF from CDN
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    script.onload = () => {
      resolve();
    };
    script.onerror = () => {
      reject(new Error('Failed to load jsPDF'));
    };
    document.head.appendChild(script);
  });
}

function submitComplaint(){
  if(!state.lastDraft){
    const isHi = state.lang === 'hi';
    alert(isHi ? 'कृपया पहले शिकायत का ड्राफ्ट बनाएं।' : 'Please generate a draft complaint first.');
    return;
  }
  
  const isHi = state.lang === 'hi';
  const message = isHi ? 
    'आपकी शिकायत सफलतापूर्वक जमा हो गई है। आपको जल्द ही संबंधित अधिकारी से संपर्क मिलेगा।' :
    'Your complaint has been successfully submitted. You will be contacted by the relevant authority soon.';
  
  // Show submission confirmation
  const modal = document.createElement('div');
  modal.className = 'submission-modal';
  modal.innerHTML = `
    <div class="submission-modal-content">
      <div class="submission-modal-header">
        <span class="submission-modal-icon">✅</span>
        <h2>${isHi ? 'शिकायत जमा हो गई' : 'Complaint Submitted'}</h2>
      </div>
      <div class="submission-modal-body">
        <p>${message}</p>
        <div class="submission-modal-actions">
          <button class="btn btn-primary" onclick="this.closest('.submission-modal').remove()">${isHi ? 'ठीक है' : 'OK'}</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Auto-close after 5 seconds
  setTimeout(() => {
    if (modal.parentNode) {
      modal.remove();
    }
  }, 5000);
}

function showAPISettings(){
  const isHi = state.lang === 'hi';
  const modal = document.createElement('div');
  modal.className = 'api-settings-modal';
  modal.innerHTML = `
    <div class="api-settings-modal-content">
      <div class="api-settings-modal-header">
        <span class="api-settings-modal-icon">⚙️</span>
        <h2>${isHi ? 'AI सेटिंग्स' : 'AI Settings'}</h2>
        <button class="close-btn" onclick="this.closest('.api-settings-modal').remove()">×</button>
      </div>
      <div class="api-settings-modal-body">
        <div class="api-services-section">
          <h3>${isHi ? 'AI सेवाएं' : 'AI Services'}</h3>
          
          <div class="api-setting-item">
            <label for="apiKeyInput">${isHi ? 'OpenAI API कुंजी' : 'OpenAI API Key'}</label>
            <input 
              id="apiKeyInput" 
              type="password" 
              placeholder="${isHi ? 'अपनी OpenAI API कुंजी दर्ज करें...' : 'Enter your OpenAI API key...'}"
              value="${state.apiKey ? '••••••••••••••••' : ''}"
            >
            <div class="api-buttons">
              <button id="saveApiKey" class="btn btn-primary">${isHi ? 'सहेजें' : 'Save'}</button>
              <button id="clearApiKey" class="btn btn-secondary">${isHi ? 'साफ़ करें' : 'Clear'}</button>
            </div>
          </div>
          
          <div class="api-setting-item">
            <label for="anthropicKeyInput">${isHi ? 'Anthropic API कुंजी' : 'Anthropic API Key'}</label>
            <input 
              id="anthropicKeyInput" 
              type="password" 
              placeholder="${isHi ? 'अपनी Anthropic API कुंजी दर्ज करें...' : 'Enter your Anthropic API key...'}"
              value="${state.anthropicKey ? '••••••••••••••••' : ''}"
            >
            <div class="api-buttons">
              <button id="saveAnthropicKey" class="btn btn-primary">${isHi ? 'सहेजें' : 'Save'}</button>
              <button id="clearAnthropicKey" class="btn btn-secondary">${isHi ? 'साफ़ करें' : 'Clear'}</button>
            </div>
          </div>
          
          <div class="api-setting-item">
            <label for="googleKeyInput">${isHi ? 'Google AI API कुंजी' : 'Google AI API Key'}</label>
            <input 
              id="googleKeyInput" 
              type="password" 
              placeholder="${isHi ? 'अपनी Google AI API कुंजी दर्ज करें...' : 'Enter your Google AI API key...'}"
              value="${state.googleKey ? '••••••••••••••••' : ''}"
            >
            <div class="api-buttons">
              <button id="saveGoogleKey" class="btn btn-primary">${isHi ? 'सहेजें' : 'Save'}</button>
              <button id="clearGoogleKey" class="btn btn-secondary">${isHi ? 'साफ़ करें' : 'Clear'}</button>
            </div>
          </div>
        </div>
        
        <div class="feature-settings-section">
          <h3>${isHi ? 'उन्नत सुविधाएं' : 'Advanced Features'}</h3>
          
          <div class="api-setting-item">
            <label class="checkbox-label">
              <input type="checkbox" id="enableApiCheckbox" ${state.useAPI ? 'checked' : ''}>
              <span class="checkmark"></span>
              ${isHi ? 'ChatGPT AI सक्षम करें' : 'Enable ChatGPT AI'}
            </label>
          </div>
          
          <div class="api-setting-item">
            <label class="checkbox-label">
              <input type="checkbox" id="enableAdvancedAI" ${state.useAdvancedAI ? 'checked' : ''}>
              <span class="checkmark"></span>
              ${isHi ? 'उन्नत AI (मल्टी-प्रोवाइडर)' : 'Advanced AI (Multi-Provider)'}
            </label>
          </div>
          
          <div class="api-setting-item">
            <label class="checkbox-label">
              <input type="checkbox" id="enableVoice" ${state.useVoiceRecognition ? 'checked' : ''}>
              <span class="checkmark"></span>
              ${isHi ? 'वॉइस रिकग्निशन सक्षम करें' : 'Enable Voice Recognition'}
            </label>
          </div>
          
          <div class="api-setting-item">
            <label class="checkbox-label">
              <input type="checkbox" id="enableDocumentAnalysis" ${state.useDocumentAnalysis ? 'checked' : ''}>
              <span class="checkmark"></span>
              ${isHi ? 'दस्तावेज़ विश्लेषण सक्षम करें' : 'Enable Document Analysis'}
            </label>
          </div>
        </div>
        
        <div class="api-help">
          <h4>${isHi ? 'API कुंजी कैसे प्राप्त करें' : 'How to Get API Keys'}</h4>
          <div class="help-links">
            <a href="https://platform.openai.com/api-keys" target="_blank" class="api-link">
              ${isHi ? 'OpenAI API कुंजी' : 'OpenAI API Key'}
            </a>
            <a href="https://console.anthropic.com/" target="_blank" class="api-link">
              ${isHi ? 'Anthropic API कुंजी' : 'Anthropic API Key'}
            </a>
            <a href="https://makersuite.google.com/app/apikey" target="_blank" class="api-link">
              ${isHi ? 'Google AI API कुंजी' : 'Google AI API Key'}
            </a>
          </div>
        </div>
        
        <div class="api-status">
          <div class="status-indicator ${state.apiKey || state.anthropicKey || state.googleKey ? 'connected' : 'disconnected'}">
            <span class="status-dot"></span>
            <span class="status-text">
              ${state.apiKey || state.anthropicKey || state.googleKey ? 
                (isHi ? 'AI सेवाएं कॉन्फ़िगर की गईं' : 'AI Services Configured') : 
                (isHi ? 'कोई AI सेवा कॉन्फ़िगर नहीं' : 'No AI Services Configured')
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Wire up the modal events
  document.getElementById('saveApiKey')?.addEventListener('click', () => {
    const input = document.getElementById('apiKeyInput');
    const newKey = input.value.trim();
    if (newKey && newKey !== '••••••••••••••••') {
      state.apiKey = newKey;
      localStorage.setItem('le_openai_key', newKey);
      showNotification(isHi ? 'OpenAI API कुंजी सहेजी गई!' : 'OpenAI API key saved!');
    }
  });
  
  document.getElementById('clearApiKey')?.addEventListener('click', () => {
    state.apiKey = '';
    localStorage.removeItem('le_openai_key');
    document.getElementById('apiKeyInput').value = '';
    showNotification(isHi ? 'OpenAI API कुंजी साफ़ की गई' : 'OpenAI API key cleared');
  });
  
  document.getElementById('saveAnthropicKey')?.addEventListener('click', () => {
    const input = document.getElementById('anthropicKeyInput');
    const newKey = input.value.trim();
    if (newKey && newKey !== '••••••••••••••••') {
      state.anthropicKey = newKey;
      localStorage.setItem('le_anthropic_key', newKey);
      showNotification(isHi ? 'Anthropic API कुंजी सहेजी गई!' : 'Anthropic API key saved!');
    }
  });
  
  document.getElementById('clearAnthropicKey')?.addEventListener('click', () => {
    state.anthropicKey = '';
    localStorage.removeItem('le_anthropic_key');
    document.getElementById('anthropicKeyInput').value = '';
    showNotification(isHi ? 'Anthropic API कुंजी साफ़ की गई' : 'Anthropic API key cleared');
  });
  
  document.getElementById('saveGoogleKey')?.addEventListener('click', () => {
    const input = document.getElementById('googleKeyInput');
    const newKey = input.value.trim();
    if (newKey && newKey !== '••••••••••••••••') {
      state.googleKey = newKey;
      localStorage.setItem('le_google_key', newKey);
      showNotification(isHi ? 'Google AI API कुंजी सहेजी गई!' : 'Google AI API key saved!');
    }
  });
  
  document.getElementById('clearGoogleKey')?.addEventListener('click', () => {
    state.googleKey = '';
    localStorage.removeItem('le_google_key');
    document.getElementById('googleKeyInput').value = '';
    showNotification(isHi ? 'Google AI API कुंजी साफ़ की गई' : 'Google AI API key cleared');
  });
  
  document.getElementById('enableApiCheckbox')?.addEventListener('change', (e) => {
    state.useAPI = e.target.checked;
    localStorage.setItem('le_use_api', e.target.checked);
  });
  
  document.getElementById('enableAdvancedAI')?.addEventListener('change', (e) => {
    state.useAdvancedAI = e.target.checked;
    localStorage.setItem('le_use_advanced_ai', e.target.checked);
  });
  
  document.getElementById('enableVoice')?.addEventListener('change', (e) => {
    state.useVoiceRecognition = e.target.checked;
    localStorage.setItem('le_use_voice', e.target.checked);
    if (e.target.checked) {
      initVoiceRecognition();
    }
  });
  
  document.getElementById('enableDocumentAnalysis')?.addEventListener('change', (e) => {
    state.useDocumentAnalysis = e.target.checked;
    localStorage.setItem('le_use_document_analysis', e.target.checked);
  });
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

function handleSOS(){
  const isHi = state.lang === 'hi';
  const emergencyNumbers = isHi ? {
    police: '100',
    women: '1091',
    cyber: '1930',
    legal: '1800-345-0000'
  } : {
    police: '100',
    women: '1091', 
    cyber: '1930',
    legal: '1800-345-0000'
  };
  
  const message = isHi ? 
    `🚨 आपातकालीन कानूनी सहायता 🚨

पुलिस: ${emergencyNumbers.police}
महिला हेल्पलाइन: ${emergencyNumbers.women}
साइबर क्राइम: ${emergencyNumbers.cyber}
कानूनी सहायता: ${emergencyNumbers.legal}

तुरंत कार्रवाई के लिए निकटतम पुलिस स्टेशन जाएं।` :
    `🚨 EMERGENCY LEGAL HELP 🚨

Police: ${emergencyNumbers.police}
Women Helpline: ${emergencyNumbers.women}
Cyber Crime: ${emergencyNumbers.cyber}
Legal Aid: ${emergencyNumbers.legal}

Visit nearest police station for immediate action.`;

  // Show emergency modal/alert
  const modal = document.createElement('div');
  modal.className = 'sos-modal';
  modal.innerHTML = `
    <div class="sos-modal-content">
      <div class="sos-modal-header">
        <span class="sos-modal-icon">🚨</span>
        <h2>${isHi ? 'आपातकालीन सहायता' : 'Emergency Help'}</h2>
      </div>
      <div class="sos-modal-body">
        <p>${message}</p>
        <div class="sos-modal-actions">
          <button class="btn btn-primary" onclick="window.open('tel:100')">${isHi ? 'पुलिस को कॉल करें' : 'Call Police'}</button>
          <button class="btn btn-secondary" onclick="window.open('tel:1091')">${isHi ? 'महिला हेल्पलाइन' : 'Women Helpline'}</button>
          <button class="btn btn-ghost" onclick="this.closest('.sos-modal').remove()">${isHi ? 'बंद करें' : 'Close'}</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Auto-close after 30 seconds
  setTimeout(() => {
    if (modal.parentNode) {
      modal.remove();
    }
  }, 30000);
}

function wireEvents(){
  document.getElementById('searchBtn')?.addEventListener('click', handleSearch);
  document.getElementById('query')?.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); handleSearch(); }});
  document.getElementById('generateDraft')?.addEventListener('click', generateDraft);
  document.getElementById('downloadDoc')?.addEventListener('click', downloadDoc);
  document.getElementById('submitComplaint')?.addEventListener('click', submitComplaint);
  document.getElementById('saveDraft')?.addEventListener('click', saveDraft);
  document.getElementById('lang-en')?.addEventListener('click', ()=>{ state.lang='en'; applyI18n(); });
  document.getElementById('lang-hi')?.addEventListener('click', ()=>{ state.lang='hi'; applyI18n(); });
  document.getElementById('sosBtn')?.addEventListener('click', handleSOS);
  document.getElementById('apiSettingsBtn')?.addEventListener('click', showAPISettings);
  document.getElementById('autoscrollBtn')?.addEventListener('click', toggleAutoscroll);
  document.getElementById('toggleSnippets')?.addEventListener('click', toggleSnippets);
  
  // New feature event handlers
  document.getElementById('voiceBtn')?.addEventListener('click', startVoiceRecognition);
  document.getElementById('uploadBtn')?.addEventListener('click', () => {
    document.getElementById('documentUpload').click();
  });
  document.getElementById('documentUpload')?.addEventListener('change', handleDocumentUpload);
  
  attachQuickButtons();
  // Theme switch (cycle)
  const sw = document.getElementById('themeSwitch');
  sw?.addEventListener('click', ()=>{
    const order = ['light','dark','auto'];
    const idx = order.indexOf(state.theme||'auto');
    const next = order[(idx+1)%order.length];
    setTheme(next);
  });
}

// Document upload handler
async function handleDocumentUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const isHi = state.lang === 'hi';
  
  try {
    const analysis = await analyzeDocument(file);
    
    // Show document analysis results
    const modal = document.createElement('div');
    modal.className = 'document-analysis-modal';
    modal.innerHTML = `
      <div class="document-analysis-modal-content">
        <div class="document-analysis-modal-header">
          <span class="document-analysis-modal-icon">📄</span>
          <h2>${isHi ? 'दस्तावेज़ विश्लेषण' : 'Document Analysis'}</h2>
          <button class="close-btn" onclick="this.closest('.document-analysis-modal').remove()">×</button>
        </div>
        <div class="document-analysis-modal-body">
          <div class="analysis-result">
            <h3>${isHi ? 'विश्लेषण परिणाम' : 'Analysis Result'}</h3>
            <p><strong>${isHi ? 'फ़ाइल नाम' : 'File Name'}:</strong> ${file.name}</p>
            <p><strong>${isHi ? 'फ़ाइल प्रकार' : 'File Type'}:</strong> ${analysis.type}</p>
            <p><strong>${isHi ? 'सारांश' : 'Summary'}:</strong> ${analysis.summary}</p>
            
            ${analysis.keyPoints.length > 0 ? `
              <div class="key-points">
                <h4>${isHi ? 'मुख्य बिंदु' : 'Key Points'}</h4>
                <ul>
                  ${analysis.keyPoints.map(point => `<li>${point}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            
            ${analysis.recommendations.length > 0 ? `
              <div class="recommendations">
                <h4>${isHi ? 'सुझाव' : 'Recommendations'}</h4>
                <ul>
                  ${analysis.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
  } catch (error) {
    console.error('Document analysis failed:', error);
    const isHi = state.lang === 'hi';
    alert(isHi ? 'दस्तावेज़ विश्लेषण में त्रुटि हुई।' : 'Document analysis failed.');
  }
}

// Enhanced save draft function
function saveDraft() {
  if (!state.lastDraft) {
    const isHi = state.lang === 'hi';
    alert(isHi ? 'कृपया पहले शिकायत का ड्राफ्ट बनाएं।' : 'Please generate a draft complaint first.');
    return;
  }
  
  const isHi = state.lang === 'hi';
  const blob = new Blob([state.lastDraft], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `complaint_draft_${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
  
  showNotification(isHi ? 'ड्राफ्ट सहेजा गया!' : 'Draft saved!');
}

function init(){
  setYear();
  renderSnippets();
  applyI18n();
  initTheme();
  wireEvents();
  
  // Initialize autoscroll state
  state.autoscrollEnabled = localStorage.getItem('le_autoscroll') === 'true';
  updateAutoscrollButton();
  
  // Initialize new features
  if (state.useVoiceRecognition) {
    initVoiceRecognition();
  }
  
  // Load saved API keys
  state.apiKey = localStorage.getItem('le_openai_key') || '';
  state.anthropicKey = localStorage.getItem('le_anthropic_key') || '';
  state.googleKey = localStorage.getItem('le_google_key') || '';
  state.useAPI = localStorage.getItem('le_use_api') === 'true';
  state.useAdvancedAI = localStorage.getItem('le_use_advanced_ai') === 'true';
  state.useVoiceRecognition = localStorage.getItem('le_use_voice') === 'true';
  state.useDocumentAnalysis = localStorage.getItem('le_use_document_analysis') === 'true';
}

document.addEventListener('DOMContentLoaded', init);

// THEME LOGIC
function prefersDark(){
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}
function applyTheme(){
  const root = document.documentElement;
  const mode = state.theme || 'auto';
  root.removeAttribute('data-theme');
  if(mode === 'light'){ root.setAttribute('data-theme','light'); }
  if(mode === 'dark'){ root.setAttribute('data-theme','dark'); }
  const sw = document.getElementById('themeSwitch');
  if(sw){
    sw.setAttribute('data-mode', mode);
    sw.setAttribute('aria-label', `Theme: ${mode==='auto'?'Adaptive':mode.charAt(0).toUpperCase()+mode.slice(1)}`);
  }
}
function setTheme(mode){
  state.theme = mode;
  localStorage.setItem('le_theme', mode);
  applyTheme();
}
function initTheme(){
  const saved = localStorage.getItem('le_theme');
  state.theme = saved || 'auto';
  applyTheme();
  // react to system changes only in auto mode
  if(window.matchMedia){
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener?.('change', ()=>{ if(state.theme==='auto'){ applyTheme(); }});
  }
}

