/* =========================================================
   DocuCraft AI - Fixed Multilingual Voice & Smart Assistant
   Creator & Developer: Indranil Ruidas
   ========================================================= */

let availableVoices = [];
let isVoiceOutputEnabled = true;
let globalRecognition = null;
let isListening = false;
let currentUtterance = null;
let autoRedirectTimer = null;
let isAssistantSpeaking = false;

// 1. System Voices Loader
function loadSystemVoices() {
  if ('speechSynthesis' in window) {
    availableVoices = window.speechSynthesis.getVoices();
  }
}
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = loadSystemVoices;
  loadSystemVoices();
}

// 2. Fix Mic Layout Jitter & Auto-Inject 'AI' Badge
function initMicAndAiBadge() {
  const micBtn = document.getElementById('voiceSearchBtn') ||
                 document.querySelector('button[onclick*="startVoice"], button[onclick*="toggleVoice"]');
  if (micBtn) {
    micBtn.style.display = 'inline-flex';
    micBtn.style.alignItems = 'center';
    micBtn.style.justifyContent = 'center';
    micBtn.style.flexShrink = '0';
    micBtn.style.minWidth = '38px';
    micBtn.style.height = '38px';
    micBtn.style.position = 'relative';

    if (!document.getElementById('docucraft-ai-badge')) {
      const aiBadge = document.createElement('span');
      aiBadge.id = 'docucraft-ai-badge';
      aiBadge.innerText = 'AI';
      aiBadge.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;letter-spacing:0.5px;color:#fff;background:linear-gradient(135deg,#3b82f6,#8b5cf6);padding:2px 6px;border-radius:6px;margin-left:6px;box-shadow:0 0 10px rgba(59,130,246,0.4);user-select:none;pointer-events:none;';
      micBtn.parentNode.insertBefore(aiBadge, micBtn.nextSibling);
    }
  }

  const statusElem = document.getElementById('voice-status');
  if (statusElem) {
    statusElem.style.display = 'inline-block';
    statusElem.style.minHeight = '18px';
    statusElem.style.lineHeight = '18px';
    statusElem.style.verticalAlign = 'middle';
  }
}

// 3. Center Floating AI Card UI
function showCenterAICard(userQuery, aiReply, toolName = '') {
  let modal = document.getElementById('aiCenterModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'aiCenterModal';
    modal.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) scale(0.9);z-index:999999;background:rgba(15,23,42,0.95);backdrop-filter:blur(16px);border:1.5px solid rgba(59,130,246,0.4);border-radius:24px;padding:24px 28px;box-shadow:0 25px 60px -15px rgba(0,0,0,0.7),0 0 35px rgba(59,130,246,0.35);width:90%;max-width:460px;text-align:center;color:#fff;font-family:system-ui,-apple-system,sans-serif;opacity:0;transition:all 0.3s cubic-bezier(0.16,1,0.3,1);pointer-events:auto;';

    modal.innerHTML = `
      <button onclick="hideCenterAICard()" style="position:absolute;top:12px;right:16px;background:none;border:none;color:#94a3b8;font-size:22px;cursor:pointer;">&times;</button>
      <div style="display:flex;justify-content:center;margin-bottom:12px;">
        <div id="aiOrb" style="width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6,#ec4899);box-shadow:0 0 20px rgba(59,130,246,0.6);animation:aiPulse 1.8s infinite ease-in-out;"></div>
      </div>
      <div id="aiUserText" style="font-size:13px;color:#94a3b8;margin-bottom:6px;font-style:italic;"></div>
      <div id="aiToolHeader" style="font-size:18px;font-weight:700;color:#38bdf8;margin-bottom:8px;"></div>
      <div id="aiReplyText" style="font-size:14.5px;line-height:1.5;color:#f1f5f9;"></div>
    `;

    const style = document.createElement('style');
    style.innerHTML = `@keyframes aiPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }`;
    document.head.appendChild(style);
    document.body.appendChild(modal);
  }

  document.getElementById('aiUserText').innerText = userQuery ? `“${userQuery}”` : '';
  document.getElementById('aiToolHeader').innerText = toolName || 'DocuCraft AI';
  document.getElementById('aiReplyText').innerText = aiReply;

  modal.style.opacity = '1';
  modal.style.transform = 'translate(-50%,-50%) scale(1)';
}

function hideCenterAICard() {
  const modal = document.getElementById('aiCenterModal');
  if (modal) {
    modal.style.opacity = '0';
    modal.style.transform = 'translate(-50%,-50%) scale(0.9)';
  }
}

// 4. Safe Speech Output with Timeout Fallback (Never blocks UI!)
function speakVoice(text, langCode = 'bn-IN', callback = null) {
  let called = false;
  const done = () => {
    if (called) return;
    called = true;
    isAssistantSpeaking = false;
    if (callback) callback();
  };

  if (!isVoiceOutputEnabled || !('speechSynthesis' in window)) {
    done();
    return;
  }

  try {
    isAssistantSpeaking = true;
    window.speechSynthesis.cancel();

    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.rate = 1.0;
    currentUtterance.pitch = 1.0;
    currentUtterance.lang = langCode;

    const voices = availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();
    const prefix = langCode.slice(0, 2).toLowerCase();
    const matched = voices.find(v => v.lang.toLowerCase().startsWith(prefix));
    if (matched) currentUtterance.voice = matched;

    currentUtterance.onend = () => setTimeout(done, 150);
    currentUtterance.onerror = done;

    window.speechSynthesis.speak(currentUtterance);

    // Safety fallback: if browser blocks TTS callback, continue after 2.2s
    setTimeout(done, 2200);
  } catch (e) {
    done();
  }
}

function speakAndOpen(userQuery, text, langCode, toolName, actionFn) {
  if (autoRedirectTimer) clearTimeout(autoRedirectTimer);
  showCenterAICard(userQuery, text, toolName);

  speakVoice(text, langCode, () => {
    autoRedirectTimer = setTimeout(() => {
      hideCenterAICard();
      if (typeof actionFn === 'function') actionFn();
    }, 350);
  });
}

// 5. Language Detection
function detectLanguage(text) {
  if (/[\u0980-\u09FF]/.test(text)) return 'bn-IN';
  if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
  return 'en-US';
}

// 6. Smart Query Handler (Directly opens your existing Modals & Tools)
function handleUserQuery(query) {
  if (!query) return;
  const raw = query.toLowerCase().trim();
  const lang = detectLanguage(raw);

  // Clean common filler words
  const q = raw
    .replace(/(open|show|find|go to|launch|please|tool|kholo|khol|dekhao|chalu karo|চালু করো|খুলুন|খোল|দেখাও|খোলো|দাও|করো|করুন)/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Developer Check
  if (['who made', 'developer', 'creator', 'owner', 'কে বানিয়েছে', 'কে তৈরি করেছে', 'ডেভেলপার'].some(k => raw.includes(k))) {
    const msg = lang === 'hi-IN'
      ? "डॉक्यूक्राफ्ट एआई को इंद्रनील रुईदास ने बनाया है।"
      : lang === 'en-US'
      ? "DocuCraft AI was developed and created by Indranil Ruidas."
      : "ডকুক্র্যাফ্ট এআই তৈরি ও ডেভেলপ করেছেন ইন্দ্রনীল রুইদাস।";
    speakAndOpen(raw, msg, lang, "Indranil Ruidas (Developer)", null);
    return;
  }

  // Helper to run modal or tool safely
  const run = (fnName, fallbackArg) => {
    if (fnName === 'launchTool' && typeof window.launchTool === 'function') {
      window.launchTool(fallbackArg);
    } else if (typeof window[fnName] === 'function') {
      window[fnName]();
    } else {
      // Fallback: match and click card on page
      const cards = Array.from(document.querySelectorAll('.tool-card, .popular-card'));
      const matched = cards.find(c => c.innerText.toLowerCase().includes(q));
      if (matched) {
        matched.scrollIntoView({ behavior: 'smooth', block: 'center' });
        matched.click();
      }
    }
  };

  const reply = (en, bn, hi) => lang === 'hi-IN' ? hi : (lang === 'en-US' ? en : bn);

  // --- PDF Tools ---
  if (q.includes('merge') || q.includes('মার্জ') || q.includes('জোড়া')) {
    speakAndOpen(raw, reply('Opening Merge PDF', 'মার্জ পিডিএফ খুলছি', 'मर्ज पीडीएफ खोल रहा हूँ'), lang, 'Merge PDF', () => run('launchTool', 'merge'));
  } else if (q.includes('split') || q.includes('স্প্লিট') || q.includes('আলাদা')) {
    speakAndOpen(raw, reply('Opening Split PDF', 'স্প্লিট পিডিএফ খুলছি', 'स्प्लिट पीडीएफ खोल रहा हूँ'), lang, 'Split PDF', () => run('launchTool', 'split'));
  } else if (q.includes('compress') || q.includes('কম্প্রেস')) {
    speakAndOpen(raw, reply('Opening Compress PDF', 'কম্প্রেস পিডিএফ খুলছি', 'कंप्रेस पीडीएफ खोल रहा हूँ'), lang, 'Compress PDF', () => run('launchTool', 'compress'));
  } else if (q.includes('jpg to pdf') || q.includes('photo to pdf') || q.includes('ছবি থেকে পিডিএফ')) {
    speakAndOpen(raw, reply('Opening JPG to PDF', 'জেপিজি থেকে পিডিএফ খুলছি', 'फोटो से पीडीएफ खोल रहा हूँ'), lang, 'JPG to PDF', () => run('launchTool', 'jpgToPdf'));
  } else if (q.includes('pdf to jpg') || q.includes('pdf to photo')) {
    speakAndOpen(raw, reply('Opening PDF to JPG', 'পিডিএফ থেকে জেপিজি খুলছি', 'पीडीएफ से फोटो खोल रहा हूँ'), lang, 'PDF to JPG', () => run('launchTool', 'pdfToJpg'));
  } else if (q.includes('scanner') || q.includes('scan') || q.includes('স্ক্যানার')) {
    speakAndOpen(raw, reply('Opening PDF Scanner', 'পিডিএফ স্ক্যানার খুলছি', 'पीडीएफ स्कैनर खोल रहा हूँ'), lang, 'PDF Scanner', () => run('openPdfScannerModal'));

  // --- Photo & Cyber Tools ---
  } else if (q.includes('resize') || q.includes('kb') || q.includes('রিসাইজ')) {
    speakAndOpen(raw, reply('Opening Photo KB Resizer', 'ফটো কেবি রিসাইজার খুলছি', 'फोटो रिसाइजर खोल रहा हूँ'), lang, 'Photo KB Resizer', () => run('launchTool', 'kbResizer'));
  } else if (q.includes('exam')) {
    speakAndOpen(raw, reply('Opening Exam Resizer', 'এক্সাম রিসাইজার খুলছি', 'एग्जाम रिसाइजर खोल रहा हूँ'), lang, 'Exam Resizer', () => run('launchTool', 'examResizer'));
  } else if (q.includes('passport') || q.includes('পাসপোর্ট')) {
    speakAndOpen(raw, reply('Opening Passport Photo Studio', 'পাসপোর্ট ফটো স্টুডিও খুলছি', 'पासपोर्ट फोटो स्टूडियो खोल रहा हूँ'), lang, 'Passport Photo', () => run('launchTool', 'passportGrid'));
  } else if (q.includes('signature') || q.includes('sign') || q.includes('সিগনেচার') || q.includes('সই')) {
    speakAndOpen(raw, reply('Opening Signature Pad', 'সিগনেচার প্যাড খুলছি', 'सिग्नेचर पैड खोल रहा हूँ'), lang, 'Signature Pad', () => run('launchTool', 'sigPad'));
  } else if (q.includes('qr') || q.includes('কিউআর')) {
    speakAndOpen(raw, reply('Opening QR Generator', 'কিউআর জেনারেটর খুলছি', 'क्यूआर जनरेटर खोल रहा हूँ'), lang, 'QR Generator', () => run('launchTool', 'qrGen'));
  } else if (q.includes('barcode') || q.includes('বারকোড')) {
    speakAndOpen(raw, reply('Opening Barcode Generator', 'বারকোড জেনারেটর খুলছি', 'बारकोड जनरेटर खोल रहा हूँ'), lang, 'Barcode Generator', () => run('openBarcodeModal'));
  } else if (q.includes('resume') || q.includes('cv') || q.includes('রিজিউম')) {
    speakAndOpen(raw, reply('Opening Resume Maker', 'রিজিউম মেকার খুলছি', 'रिज्यूमे मेकर खोल रहा हूँ'), lang, 'Resume Maker', () => run('openResumeMakerModal'));
  } else if (q.includes('notepad') || q.includes('note') || q.includes('নোটপ্যাড')) {
    speakAndOpen(raw, reply('Opening Notepad', 'নোটপ্যাড খুলছি', 'नोटपैड खोल रहा हूँ'), lang, 'Notepad', () => run('openNotepadModal'));
  } else if (q.includes('typing') || q.includes('টাইপিং')) {
    speakAndOpen(raw, reply('Opening Typing Speed Test', 'টাইপিং স্পিড টেস্ট খুলছি', 'टाइपिंग टेस्ट खोल रहा हूँ'), lang, 'Typing Test', () => run('openTypingModal'));

  // --- AudioLab & Media Tools ---
  } else if (q.includes('trim') || q.includes('speed') || q.includes('booster')) {
    speakAndOpen(raw, reply('Opening Audio Trim & Booster', 'অডিও ট্রিম ও বুস্টার খুলছি', 'ऑडियो ट्रिम और बूस्टर खोल रहा हूँ'), lang, 'Audio Trim Lab', () => run('openAudioLabEditModal'));
  } else if (q.includes('tone') || q.includes('wave') || q.includes('noise')) {
    speakAndOpen(raw, reply('Opening Tone & Noise Studio', 'টোন ও নয়েজ স্টুডিও খুলছি', 'टोन और नॉइज़ स्टूडियो खोल रहा हूँ'), lang, 'Tone & Noise Studio', () => run('openWaveNoiseGenModal'));
  } else if (q.includes('silence')) {
    speakAndOpen(raw, reply('Opening Silence Remover', 'সাইলেন্স রিমুভার খুলছি', 'साइलेंस रिमूवर खोल रहा हूँ'), lang, 'Silence Remover', () => run('openSilenceRemoverModal'));
  } else if (q.includes('8d') || q.includes('reverse audio')) {
    speakAndOpen(raw, reply('Opening 8D & Reverse Lab', '৮ডি ও রিভার্স ল্যাব খুলছি', '8D और रिवर्स लैब खोल रहा हूँ'), lang, 'Audio Reverse & 8D', () => run('openAudioReverse8dModal'));
  } else if (q.includes('bpm') || q.includes('tempo')) {
    speakAndOpen(raw, reply('Opening BPM Estimator', 'বিপিএম এস্টিমেটর খুলছি', 'बीपीएम एस्टिमेटर खोल रहा हूँ'), lang, 'BPM Estimator', () => run('openKeyBpmFinderModal'));
  } else if (q.includes('video to audio') || q.includes('extract audio')) {
    speakAndOpen(raw, reply('Opening Video to Audio', 'ভিডিও থেকে অডিও খুলছি', 'वीडियो से ऑडियो खोल रहा हूँ'), lang, 'Video to Audio', () => run('openVideoToAudioExtractModal'));
  } else if (q.includes('media info') || q.includes('codec')) {
    speakAndOpen(raw, reply('Opening Media Info', 'মিডিয়া ইনফো খুলছি', 'मीडिया इन्फो खोल रहा हूँ'), lang, 'Media Info', () => run('openMediaCodecInfoModal'));
  } else if (q.includes('batch')) {
    speakAndOpen(raw, reply('Opening Batch Media Queue', 'ব্যাচ মিডিয়া টাস্ক লিস্ট খুলছি', 'बैच मीडिया टास्क लिस्ट खोल रहा हूँ'), lang, 'Batch Queue', () => run('openBatchAudioQueueModal'));

  // --- Smart Card Matcher Fallback ---
  } else {
    const cards = Array.from(document.querySelectorAll('.tool-card, .popular-card'));
    const matchedCard = cards.find(card => card.innerText.toLowerCase().includes(q));
    if (matchedCard) {
      const cardTitle = matchedCard.querySelector('h3, h4')?.innerText?.trim() || 'Tool';
      speakAndOpen(raw, reply(`Opening ${cardTitle}`, `${cardTitle} খুলছি`, `${cardTitle} खोल रहा हूँ`), lang, cardTitle, () => {
        matchedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        matchedCard.style.outline = '3px solid #38bdf8';
        matchedCard.click();
        setTimeout(() => { matchedCard.style.outline = ''; }, 1500);
      });
    } else {
      const searchInput = document.getElementById('toolSearchInput') || document.querySelector('#toolSearch, input[type="search"]');
      if (searchInput) {
        searchInput.value = q;
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      speakAndOpen(raw, reply('No exact match found. Filtering tools...', 'সঠিক মিল পাওয়া যায়নি, সার্চ করছি...', 'सही मिलान नहीं मिला, खोज रहा हूँ...'), lang, 'DocuCraft AI', null);
      setTimeout(hideCenterAICard, 1800);
    }
  }
}

// 7. Microphone Controller
function toggleVoiceInput(inputElementId = 'toolSearchInput') {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    const fallbackQuery = prompt("আমি ইন্দ্রনীল, আপনার কী টুল প্রয়োজন লিখুন:");
    if (fallbackQuery) handleUserQuery(fallbackQuery);
    return;
  }

  const micBtn = document.getElementById('voiceSearchBtn') ||
                 document.querySelector('button[onclick*="startVoice"], button[onclick*="toggleVoice"]');
  const statusElem = document.getElementById('voice-status');

  if (isListening && globalRecognition) {
    globalRecognition.stop();
    isListening = false;
    if (micBtn) micBtn.classList.remove('listening');
    if (statusElem) statusElem.innerText = '';
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    hideCenterAICard();
    return;
  }

  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  hideCenterAICard();

  try {
    globalRecognition = new SpeechRecognition();
    globalRecognition.continuous = false;
    globalRecognition.interimResults = false;
    globalRecognition.lang = 'bn-IN';

    globalRecognition.onstart = () => {
      isListening = true;
      if (micBtn) micBtn.classList.add('listening');
      if (statusElem) statusElem.innerText = 'বলুন, শুনছি...';
    };

    globalRecognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();
      if (transcript) {
        const inputField = document.getElementById(inputElementId) ||
                           document.querySelector('#toolSearchInput, input[type="search"]');
        if (inputField) inputField.value = transcript;
        handleUserQuery(transcript);
      }
    };

    globalRecognition.onerror = () => {
      isListening = false;
      if (micBtn) micBtn.classList.remove('listening');
      if (statusElem) statusElem.innerText = '';
    };

    globalRecognition.onend = () => {
      isListening = false;
      if (micBtn) micBtn.classList.remove('listening');
      if (statusElem) statusElem.innerText = '';
    };

    globalRecognition.start();
  } catch (err) {
    console.error('Voice start error:', err);
    isListening = false;
  }
}

function startVoice() {
  toggleVoiceInput('toolSearchInput');
}

// 8. Safe Init on DOM Load (No Infinite Click Loop!)
document.addEventListener('DOMContentLoaded', () => {
  initMicAndAiBadge();

  const searchInput = document.getElementById('toolSearchInput') ||
                      document.querySelector('#toolSearch, input[type="search"]');
  if (searchInput) {
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        const query = this.value.trim();
        if (query) {
          const allTab = document.querySelector('.filter-btn[onclick*="all"], button[onclick*="all"]');
          if (allTab && !allTab.classList.contains('active')) allTab.click();
          handleUserQuery(query);
        }
      }
    });
  }
});
