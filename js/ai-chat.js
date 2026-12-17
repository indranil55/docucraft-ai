// DocuCraft AI Smart Assistant - AI Chat & Voice Assistant Script

document.addEventListener('DOMContentLoaded', () => {
  initAiChat();
});

let isVoiceActive = true;
let currentChatLang = 'en';

function initAiChat() {
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendUserMessage();
      }
    });
  }
}

function openSmartAiChat() {
  const modal = document.getElementById('smartAiChatModal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.classList.add('modal-open');
    const input = document.getElementById('chatInput');
    if (input) input.focus();
  }
}

function closeSmartAiChat() {
  const modal = document.getElementById('smartAiChatModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.classList.remove('modal-open');
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function changeChatLanguage(lang) {
  currentChatLang = lang || 'en';
  const welcomeMsg = document.getElementById('welcomeMsg');
  if (!welcomeMsg) return;

  if (currentChatLang === 'bn') {
    welcomeMsg.innerText = "হ্যালো! আমি আপনার DocuCraft AI সহকারী। আজ আপনাকে কীভাবে সাহায্য করতে পারি? আপনি যেকোনো টুল বা ফরম্যাটিং সম্পর্কে বাংলা, হিন্দি বা ইংরেজিতে জিজ্ঞেস করতে পারেন।";
  } else if (currentChatLang === 'hi') {
    welcomeMsg.innerText = "नमस्ते! मैं आपका DocuCraft AI सहायक हूँ। आज मैं आपकी किस प्रकार सहायता कर सकता हूँ?";
  } else {
    welcomeMsg.innerText = "Hello! I am your DocuCraft AI Assistant. How can I help you today? You can ask me about any tool or formatting in Bengali, Hindi, or English.";
  }
}

function toggleVoiceOutput() {
  isVoiceActive = !isVoiceActive;
  const btn = document.getElementById('voiceMuteToggle');
  if (btn) {
    if (isVoiceActive) {
      btn.innerHTML = '<i class="fa-solid fa-volume-high"></i> Voice ON';
      btn.style.background = '#1e293b';
      btn.style.color = '#60a5fa';
    } else {
      btn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> Voice OFF';
      btn.style.background = '#64748b';
      btn.style.color = '#ffffff';
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }
}

function sendQuickQuery(queryText) {
  const input = document.getElementById('chatInput');
  if (input) {
    input.value = queryText;
    sendUserMessage();
  }
}

function detectChatLang(text) {
  if (/[\u0980-\u09FF]/.test(text)) return 'bn';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  return currentChatLang || 'en';
}

function sendUserMessage() {
  const input = document.getElementById('chatInput');
  const messagesContainer = document.getElementById('chatMessages');
  if (!input || !messagesContainer) return;

  const text = input.value.trim();
  if (!text) return;

  // ইউজারের মেসেজ চ্যাটবক্সে যোগ করা
  const userDiv = document.createElement('div');
  userDiv.className = 'msg user';
  userDiv.innerText = text;
  messagesContainer.appendChild(userDiv);

  input.value = '';
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  const lang = detectChatLang(text);

  // এআই রেসপন্স জেনারেট করা
  setTimeout(() => {
    const replyText = getAiBotResponse(text, lang);
    const botDiv = document.createElement('div');
    botDiv.className = 'msg bot';
    botDiv.innerText = replyText;
    messagesContainer.appendChild(botDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    if (isVoiceActive && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(replyText);
      utterance.lang = lang === 'bn' ? 'bn-IN' : (lang === 'hi' ? 'hi-IN' : 'en-US');
      window.speechSynthesis.speak(utterance);
    }
  }, 400);
}

function getAiBotResponse(query, lang = 'en') {
  const q = query.toLowerCase();
  const say = (en, bn, hi) => (lang === 'bn' ? bn : (lang === 'hi' ? hi : en));

  if (q.includes('kb') || q.includes('resize') || q.includes('photo') || q.includes('রিসাইজ') || q.includes('ফটো')) {
    return say(
      "To resize a photo or signature to exact KB, open 'Photo & Sign KB / MB Resizer' from the grid, upload your image, enter your target KB size, and click process to download.",
      "ছবি বা সিগনেচার নির্দিষ্ট KB সাইজে করতে হোম গ্রিড থেকে 'Photo & Sign KB / MB Resizer' টুলটি খুলুন, ছবি আপলোড করে টার্গেট KB লিখে ডাউনলোড করুন।",
      "फोटो या सिग्नेचर को सटीक KB साइज में करने के लिए 'Photo & Sign KB / MB Resizer' खोलें, इमेज अपलोड करें और टारगेट KB डालकर डाउनलोड करें।"
    );
  } else if (q.includes('passport') || q.includes('grid') || q.includes('পাসপোর্ট')) {
    return say(
      "Use the 'Passport Photo Sheet' tool. Upload your photo, select the number of copies (e.g., 8 or 16), and generate a print-ready A4 sheet instantly.",
      "'Passport Photo Sheet' টুলটি খুলুন। ছবি আপলোড করে কপি সংখ্যা (যেমন ৮ বা ১৬) সিলেক্ট করলেই প্রিন্ট-রেডি A4 শিট তৈরি হয়ে যাবে।",
      "'Passport Photo Sheet' टूल खोलें। फोटो अपलोड करें, कॉपी की संख्या चुनें और प्रिंट-रेडी A4 शीट तुरंत बनाएं।"
    );
  } else if (q.includes('compress') || q.includes('pdf size') || q.includes('কম্প্রেস')) {
    return say(
      "To reduce your PDF size, select 'Compress PDF', upload your heavy PDF file, and click process to get a lightweight file.",
      "PDF-এর সাইজ কমাতে 'Compress PDF' টুলটি বেছে নিন, ফাইল আপলোড করুন এবং প্রসেস করে হালকা PDF ডাউনলোড করুন।",
      "PDF का साइज कम करने के लिए 'Compress PDF' चुनें, फाइल अपलोड करें और ऑप्टिमाइज़्ड फाइल डाउनलोड करें।"
    );
  } else if (q.includes('merge') || q.includes('split') || q.includes('মার্জ') || q.includes('স্প্লিট')) {
    return say(
      "Use 'Merge PDF' to combine multiple PDFs into one, or 'Split PDF' to extract specific pages locally inside your browser.",
      "একাধিক PDF একসাথে জুড়তে 'Merge PDF' এবং আলাদা করতে 'Split PDF' টুলটি ব্যবহার করুন—সব কাজ ব্রাউজারেই অফলাইনে হবে।",
      "कई PDF जोड़ने के लिए 'Merge PDF' और पेज अलग करने के लिए 'Split PDF' टूल का उपयोग करें।"
    );
  } else if (q.includes('signature') || q.includes('sign') || q.includes('সিগনেচার') || q.includes('সই')) {
    return say(
      "You can use the 'Digital Signature Maker' tool to draw your signature directly on screen and download it as a clean transparent PNG image.",
      "স্ক্রিনে সরাসরি সই আঁকতে 'Digital Signature Maker' টুলটি ব্যবহার করুন এবং স্বচ্ছ PNG হিসেবে ডাউনলোড করে নিন।",
      "स्क्रीन पर हस्ताक्षर बनाने के लिए 'Digital Signature Maker' का उपयोग करें और ट्रांसपेरेंट PNG डाउनलोड करें।"
    );
  } else if (q.includes('audio') || q.includes('trim') || q.includes('tone') || q.includes('bpm') || q.includes('silence') || q.includes('অডিও')) {
    return say(
      "Explore our AudioLab tools in the grid: Audio Trim/Speed/Booster, Tone & Noise Studio, Silence Remover, Audio Reverse & 8D Pan Lab, BPM Estimator, and Video to Audio Extractor.",
      "আমাদের AudioLab সেকশনে পেয়ে যাবেন Audio Trim/Speed/Booster, Tone & Noise Studio, Silence Remover, 8D Pan Lab, BPM Estimator, এবং Video to Audio Extractor।",
      "हमारे AudioLab सेक्शन में Audio Trim/Speed/Booster, Tone & Noise Studio, Silence Remover, 8D Pan Lab और Video to Audio Extractor उपलब्ध हैं।"
    );
  } else if (q.includes('gpa') || q.includes('cgpa') || q.includes('attendance') || q.includes('flashcard') || q.includes('emi') || q.includes('gst')) {
    return say(
      "All financial and academic calculators—like EMI, SIP, GST, GPA/CGPA, Attendance Planner, and Flashcard Maker—are available directly on the home grid.",
      "EMI, SIP, GST, GPA/CGPA, Attendance Planner, এবং Flashcard Maker সহ সব ক্যালকুলেটর ও অ্যাকাডেমিক টুল হোম গ্রিড থেকেই ব্যবহার করতে পারবেন।",
      "EMI, SIP, GST, GPA/CGPA, Attendance Planner और Flashcard Maker जैसे सभी कैलकुलेटर और टूल होम ग्रिड पर उपलब्ध हैं।"
    );
  } else if (q.includes('who made') || q.includes('developer') || q.includes('কে বানিয়েছে') || q.includes('কে তৈরি করেছে')) {
    return say(
      "DocuCraft AI was developed and created by Indranil Ruidas.",
      "DocuCraft AI তৈরি ও ডেভেলপ করেছেন ইন্দ্রনীল রুইদাস।",
      "DocuCraft AI को इंद्रनील रुईदास ने बनाया और विकसित किया है।"
    );
  } else {
    return say(
      "DocuCraft AI is ready to help! You can use all our offline PDF, photo, AudioLab, calculator, and academic tools directly from the home grid.",
      "DocuCraft AI সাহায্যের জন্য প্রস্তুত! হোম গ্রিড থেকে আমাদের সব PDF, ফটো, AudioLab, ক্যালকুলেটর ও পড়াশোনার টুল অফলাইনেই ব্যবহার করতে পারবেন।",
      "DocuCraft AI मदद के लिए तैयार है! आप होम ग्रिड से सभी PDF, फोटो, AudioLab, कैलकुलेटर और स्टडी टूल ऑफ़लाइन उपयोग कर सकते हैं।"
    );
  }
}
