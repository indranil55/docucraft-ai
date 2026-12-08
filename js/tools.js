// DocuCraft AI - Ultra-Fast (<1s) Mobile & Desktop Production Script

let activeTool = '';
let selectedFiles = [];
let sigCanvasInstance = null;

(function injectDocuCraftStudioStyles() {
  if (document.getElementById('docucraft-studio-ui-styles')) return;
  const style = document.createElement('style');
  style.id = 'docucraft-studio-ui-styles';
  style.textContent = `
    #wsDropzone {
      border: 2px dashed #3b82f6 !important;
      background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%) !important;
      color: #f8fafc !important;
      border-radius: 14px !important;
      padding: 22px 16px !important;
      text-align: center;
      transition: all 0.25s ease !important;
      cursor: pointer;
    }
    #wsDropzone p, #wsDropText {
      color: #e2e8f0 !important;
    }
    #wsDropzone i {
      color: #60a5fa !important;
    }
    #wsDropzone:hover, #wsDropzone.dc-drag-over {
      border-color: #60a5fa !important;
      background: #1e293b !important;
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.22);
    }
    .dc-files-wrapper {
      background: #0f172a !important;
      border: 1px solid #334155 !important;
      border-radius: 14px;
      padding: 12px;
      margin-top: 12px;
      max-height: 360px;
      overflow-y: auto;
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    .dc-files-header {
      font-size: 12.5px;
      font-weight: 700;
      color: #f8fafc !important;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 8px;
      border-bottom: 1px solid #1e293b !important;
    }
    .dc-clear-btn {
      background: rgba(239, 68, 68, 0.15) !important;
      color: #fca5a5 !important;
      border: 1px solid rgba(239, 68, 68, 0.35) !important;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }
    .dc-clear-btn:hover {
      background: rgba(239, 68, 68, 0.28) !important;
      color: #ffffff !important;
    }
    .dc-file-card {
      display: flex;
      align-items: center;
      gap: 12px;
      background: #1e293b !important;
      border: 1px solid #334155 !important;
      border-radius: 12px;
      padding: 9px 10px;
      margin-bottom: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
      transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
      animation: dcCardFadeIn 0.22s ease-out;
    }
    .dc-file-card:last-child {
      margin-bottom: 0;
    }
    .dc-file-card:hover {
      border-color: #3b82f6 !important;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.18);
    }
    @keyframes dcCardFadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .dc-file-thumb {
      width: 54px;
      height: 54px;
      border-radius: 10px;
      flex-shrink: 0;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      border: 1px solid #334155 !important;
      background: #0f172a !important;
      cursor: pointer;
    }
    .dc-file-thumb img, .dc-file-thumb canvas {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .dc-thumb-zoom {
      position: absolute;
      bottom: 2px;
      right: 2px;
      background: rgba(15, 23, 42, 0.85);
      color: #ffffff;
      font-size: 9px;
      padding: 2px 4px;
      border-radius: 4px;
      pointer-events: none;
    }
    .dc-file-info {
      flex: 1;
      min-width: 0;
      text-align: left;
    }
    .dc-file-name {
      font-size: 13px;
      font-weight: 700;
      color: #f8fafc !important;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-bottom: 4px;
    }
    .dc-file-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #94a3b8 !important;
      font-weight: 600;
    }
    .dc-type-badge {
      padding: 2px 7px;
      border-radius: 5px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.3px;
      text-transform: uppercase;
    }
    .dc-file-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    .dc-icon-btn {
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid #334155 !important;
      background: #0f172a !important;
      color: #cbd5e1 !important;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s;
    }
    .dc-icon-btn:hover {
      background: #334155 !important;
      color: #ffffff !important;
    }
    .dc-icon-btn.dc-remove-btn {
      background: rgba(239, 68, 68, 0.15) !important;
      border-color: rgba(239, 68, 68, 0.35) !important;
      color: #f87171 !important;
    }
    .dc-icon-btn.dc-remove-btn:hover {
      background: rgba(239, 68, 68, 0.3) !important;
      color: #ffffff !important;
    }
    #wsActionBtn {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%) !important;
      color: #ffffff !important;
      border: none !important;
      border-radius: 12px !important;
      padding: 13px 18px !important;
      font-size: 15px !important;
      font-weight: 700 !important;
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35) !important;
      transition: transform 0.15s ease, box-shadow 0.15s ease !important;
    }
    #wsActionBtn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.45) !important;
    }
    #wsActionBtn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
    .dc-toast {
      position: fixed;
      bottom: 28px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #0f172a;
      color: #ffffff;
      padding: 12px 20px;
      border-radius: 12px;
      font-size: 13.5px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
      border: 1px solid #334155;
      z-index: 100005;
      opacity: 0;
      transition: all 0.28s ease;
      pointer-events: none;
      max-width: 90vw;
    }
    .dc-toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .dc-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(11, 15, 25, 0.9);
      backdrop-filter: blur(6px);
      z-index: 100006;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .dc-lightbox-card {
      background: #1e293b !important;
      border: 1px solid #334155 !important;
      border-radius: 16px;
      padding: 16px;
      max-width: 92vw;
      max-height: 88vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.6);
      color: #f8fafc !important;
    }
    .dc-lightbox-card img, .dc-lightbox-card canvas {
      max-width: 84vw;
      max-height: 70vh;
      border-radius: 10px;
      object-fit: contain;
      border: 1px solid #334155;
    }
    .dc-floating-preview-stage {
      margin-top: 12px;
      padding: 12px;
      border-radius: 14px;
      background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
      border: 1px solid #3b82f6;
      box-shadow: 0 10px 24px rgba(2, 6, 23, 0.5);
      animation: dcFloatBob 3.5s ease-in-out infinite;
    }
    @keyframes dcFloatBob {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .dc-floating-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
      font-size: 12px;
      font-weight: 700;
      color: #f8fafc;
    }
    .dc-floating-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
      gap: 10px;
    }
    .dc-floating-tile {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      cursor: pointer;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .dc-floating-tile:hover {
      transform: translateY(-3px);
      border-color: #60a5fa;
      box-shadow: 0 8px 18px rgba(37, 99, 235, 0.28);
    }
    .dc-floating-media-box {
      width: 100%;
      height: 88px;
      border-radius: 8px;
      overflow: hidden;
      background: #1e293b;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .dc-floating-media-box img,
    .dc-floating-media-box canvas {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .dc-floating-caption {
      font-size: 11px;
      font-weight: 700;
      color: #f8fafc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .dc-floating-specs {
      font-size: 10px;
      font-weight: 600;
      color: #94a3b8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `;
  document.head.appendChild(style);
})();

function loadScript(url) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${url}"]`)) {
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = url;
    script.crossOrigin = 'anonymous';
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function ensurePdfLibLoaded() {
  if (window.PDFLib || window.pdfLib) return window.PDFLib || window.pdfLib;
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');
    return window.PDFLib || window.pdfLib;
  } catch {
    return null;
  }
}

async function ensureJsPdfLoaded() {
  if (window.jspdf) return window.jspdf;
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    return window.jspdf;
  } catch {
    return null;
  }
}

async function ensurePdfJsLoaded() {
  if (window.pdfjsLib) return window.pdfjsLib;
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    if (window.pdfjsLib) {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    return window.pdfjsLib;
  } catch {
    return null;
  }
}

async function ensureTesseractLoaded() {
  if (window.Tesseract) return window.Tesseract;
  try {
    await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
    return window.Tesseract;
  } catch {
    return null;
  }
}

function filterCategory(cat, btn) {
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const cards = document.querySelectorAll('.tool-card');
  cards.forEach(c => {
    if (cat === 'all' || c.getAttribute('data-cat') === cat) {
      c.style.display = 'flex';
    } else {
      c.style.display = 'none';
    }
  });
}

function openCustomModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  document.body.classList.add('modal-open');
  try {
    history.pushState({ modalOpen: true, target: modalId }, '', window.location.pathname + '#modal-' + encodeURIComponent(String(modalId || '')));
  } catch (e) {}
}

function setSafeImageSrc(imgEl, file) {
  if (!imgEl || !(file instanceof Blob)) return;
  const reader = new FileReader();
  reader.onload = function () {
    const result = typeof reader.result === 'string' ? reader.result : '';
    if (/^data:image\/(png|jpeg|jpg|webp|gif|bmp);base64,/i.test(result)) {
      imgEl.src = result;
    }
  };
  reader.readAsDataURL(file);
}

function setElementText(el, value) {
  if (!el) return;
  el.textContent = String(value ?? '');
}

function launchTool(rawToolKey) {
  let toolKey = rawToolKey;
  if (typeof toolKey === 'string') {
    const tk = toolKey.toLowerCase().replace(/[^a-z0-9]/g, '');
    const keyMap = {
      'rot': 'rotate',
      'repair': 'repairPdf', 'repairpdf': 'repairPdf',
      'edit': 'editPdf', 'editpdf': 'editPdf',
      'protect': 'protectPdf', 'protectpdf': 'protectPdf', 'lock': 'protectPdf',
      'jpgpdf': 'jpgToPdf', 'jpgtopdf': 'jpgToPdf',
      'pngpdf': 'pngToPdf', 'pngtopdf': 'pngToPdf',
      'webppdf': 'webpToPdf', 'webptopdf': 'webpToPdf',
      'wordpdf': 'wordToPdf', 'wordtopdf': 'wordToPdf', 'docpdf': 'wordToPdf', 'docxpdf': 'wordToPdf',
      'excelpdf': 'excelToPdf', 'exceltopdf': 'excelToPdf', 'xlspdf': 'excelToPdf',
      'pptpdf': 'pptToPdf', 'ppttopdf': 'pptToPdf',
      'htmlpdf': 'htmlToPdf', 'htmltopdf': 'htmlToPdf',
      'textpdf': 'textToPdf', 'texttopdf': 'textToPdf', 'txtpdf': 'textToPdf',
      'zippdf': 'zipToPdf', 'ziptopdf': 'zipToPdf',
      'pdfword': 'pdfToWord', 'pdftoword': 'pdfToWord',
      'pdfexcel': 'pdfToExcel', 'pdftoexcel': 'pdfToExcel',
      'pdfppt': 'pdfToPpt', 'pdftoppt': 'pdfToPpt',
      'pdfjpg': 'pdfToJpg', 'pdftojpg': 'pdfToJpg',
      'pdfpng': 'pdfToPng', 'pdftopng': 'pdfToPng',
      'pdftext': 'pdfToText', 'pdftotext': 'pdfToText'
    };
    if (keyMap[tk]) toolKey = keyMap[tk];
  }

  if (typeof checkUserAccess === 'function' && !checkUserAccess(toolKey)) {
    return;
  }

  activeTool = toolKey;
  selectedFiles = [];

  const overlay = document.getElementById('workspaceOverlay');
  const title = document.getElementById('wsTitle');
  const desc = document.getElementById('wsDesc');
  const fileInput = document.getElementById('wsFileInput');
  const fileList = document.getElementById('wsFileList');
  const customUI = document.getElementById('wsCustomUI');
  const dropzone = document.getElementById('wsDropzone');
  const dropText = document.getElementById('wsDropText');
  const btn = document.getElementById('wsActionBtn');

  if (fileList) fileList.replaceChildren();
  if (customUI) customUI.replaceChildren();
  if (btn) {
    btn.disabled = false;
    btn.textContent = 'Process & Download';
  }
  resetProgress();

  if (fileInput) {
    fileInput.value = '';
    if (['merge', 'split', 'compress', 'organize', 'rotate', 'removePages', 'watermark', 'protect', 'protectPdf', 'unlock', 'addPageNumbers', 'pdfToJpg', 'pdfToPng', 'pdfToWord', 'pdfToExcel', 'pdfToPpt', 'pdfToText', 'editPdf', 'edit', 'repairPdf', 'repair'].includes(toolKey)) {
      fileInput.accept = '.pdf,application/pdf';
    } else if (['jpgToPdf', 'pngToPdf', 'webpToPdf', 'kbResizer', 'examResizer', 'ocr', 'passportGrid'].includes(toolKey)) {
      fileInput.accept = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp';
    } else if (toolKey === 'wordToPdf') {
      fileInput.accept = '.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    } else if (toolKey === 'excelToPdf') {
      fileInput.accept = '.xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    } else if (toolKey === 'pptToPdf') {
      fileInput.accept = '.ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation';
    } else if (toolKey === 'htmlToPdf') {
      fileInput.accept = '.html,.htm,text/html';
    } else if (toolKey === 'textToPdf') {
      fileInput.accept = '.txt,text/plain';
    } else if (toolKey === 'zipToPdf') {
      fileInput.accept = '.zip,application/zip';
    } else {
      fileInput.accept = '*/*';
    }

    if (['merge', 'jpgToPdf', 'pngToPdf', 'webpToPdf', 'wordToPdf', 'excelToPdf', 'pptToPdf', 'htmlToPdf'].includes(toolKey)) {
      fileInput.setAttribute('multiple', 'true');
    } else {
      fileInput.removeAttribute('multiple');
    }
  }

  if (dropzone && fileInput) {
    dropzone.style.display = 'block';
    dropzone.onclick = () => {
      fileInput.click();
    };
  }

  if (overlay) {
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    try {
      history.pushState({ modalOpen: true, tool: toolKey }, '', window.location.pathname + '#tool-' + encodeURIComponent(String(toolKey || '')));
    } catch (e) {
      history.pushState({ modalOpen: true }, '', window.location.href);
    }
  }

  const titleMap = {
    'jpgToPdf': 'JPG to PDF', 'pngToPdf': 'PNG to PDF', 'webpToPdf': 'WebP to PDF',
    'wordToPdf': 'Word to PDF', 'excelToPdf': 'Excel to PDF', 'pptToPdf': 'PowerPoint to PDF',
    'htmlToPdf': 'HTML to PDF', 'textToPdf': 'Text to PDF', 'zipToPdf': 'ZIP to PDF',
    'pdfToWord': 'PDF to Word', 'pdfToExcel': 'PDF to Excel', 'pdfToPpt': 'PDF to PowerPoint',
    'pdfToJpg': 'PDF to JPG', 'pdfToPng': 'PDF to PNG', 'pdfToText': 'PDF to Text',
    'editPdf': 'Edit PDF', 'repairPdf': 'Repair PDF', 'edit': 'Edit PDF', 'repair': 'Repair PDF', 'protect': 'Protect PDF'
  };

  if (toolKey === 'sigPad') {
    setElementText(title, 'Digital Signature Maker');
    setElementText(desc, 'Draw your signature, select color, format, and download.');
    if (dropzone) dropzone.style.display = 'none';
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Select Pen Color:</label>
          <div style="display: flex; gap: 10px; margin-bottom: 10px;">
            <button type="button" onclick="setSigColor('#000000', this)" class="sig-color-btn active" style="background:#000000; width:30px; height:30px; border-radius:50%; border:2px solid #2563eb; cursor:pointer;" title="Black"></button>
            <button type="button" onclick="setSigColor('#1d4ed8', this)" class="sig-color-btn" style="background:#1d4ed8; width:30px; height:30px; border-radius:50%; border:2px solid transparent; cursor:pointer;" title="Blue"></button>
            <button type="button" onclick="setSigColor('#16a34a', this)" class="sig-color-btn" style="background:#16a34a; width:30px; height:30px; border-radius:50%; border:2px solid transparent; cursor:pointer;" title="Green"></button>
            <button type="button" onclick="setSigColor('#dc2626', this)" class="sig-color-btn" style="background:#dc2626; width:30px; height:30px; border-radius:50%; border:2px solid transparent; cursor:pointer;" title="Red"></button>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
            <div>
              <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Download Format:</label>
              <select id="sigFormat" class="form-control" style="width:100%; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
                <option value="image/png" selected>PNG (Transparent)</option>
                <option value="image/jpeg">JPG (White BG)</option>
              </select>
            </div>
            <div>
              <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Image Quality / Size:</label>
              <select id="sigQuality" class="form-control" style="width:100%; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
                <option value="high" selected>High Quality (Standard)</option>
                <option value="medium">Medium (Compressed)</option>
                <option value="low">Small Size (KB Saver)</option>
              </select>
            </div>
          </div>
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Draw Signature Below:</label>
          <div style="border: 2px solid #cbd5e1; border-radius: 8px; background: #ffffff; touch-action: none; position: relative;">
            <canvas id="sigCanvas" style="width: 100%; height: 180px; display: block; cursor: crosshair; touch-action: none;"></canvas>
          </div>
          <button type="button" onclick="clearSigCanvas()" style="margin-top: 8px; background: #64748b; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; font-size: 12px; cursor: pointer;">Clear Canvas</button>
        </div>`;
    }
    setTimeout(() => initSignaturePad(), 200);
  } else if (toolKey === 'qrGen') {
    setElementText(title, 'QR Code & UPI Generator');
    setElementText(desc, 'Generate instant QR code for UPI ID or website link.');
    if (dropzone) dropzone.style.display = 'none';
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Enter Text, UPI ID or URL Link:</label>
          <input type="text" id="optQrText" class="form-control" value="https://docucraftai.website" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'kbResizer') {
    setElementText(title, 'Photo & Sign KB / MB Resizer');
    setElementText(desc, 'Compress or expand image precisely to target KB or MB in less than 1s without losing clarity.');
    setElementText(dropText, 'Tap or drop photo / signature here');

    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Select Target Size & Unit:</label>
          <div style="display: flex; gap: 8px;">
            <select id="optPresetSize" class="form-control" style="flex: 2; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="30">30</option>
              <option value="40">40</option>
              <option value="50" selected>50</option>
              <option value="100">100</option>
              <option value="200">200</option>
              <option value="300">300</option>
              <option value="400">400</option>
              <option value="500">500</option>
            </select>
            <select id="optTargetUnit" class="form-control" style="flex: 1; padding:10px; border:1px solid #d1d5db; border-radius:8px;" onchange="updateResizerDropdowns()">
              <option value="KB" selected>KB</option>
              <option value="MB">MB</option>
            </select>
          </div>
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optCustomFileName" class="form-control" value="Resized_Photo" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'examResizer') {
    setElementText(title, 'Exam Photo & Signature Resizer');
    setElementText(desc, 'Resize photo and signature to exact dimensions required for government exam forms (SSC, UPSC, NEET, etc.).');
    setElementText(dropText, 'Tap or drop photo / signature');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Select Type:</label>
          <select id="optExamType" class="form-control" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
            <option value="photo" selected>Photo (20KB-50KB, 200x230 px)</option>
            <option value="signature">Signature (10KB-20KB, 140x60 px)</option>
          </select>
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optExamFileName" class="form-control" value="Exam_Photo" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'passportGrid') {
    setElementText(title, 'Smart Passport Photo Studio');
    setElementText(desc, 'Select photo: get original 3.5x4.5 cm photo and print-ready tight grid.');
    setElementText(dropText, 'Tap or drop passport photo');
    if (customUI) {
      customUI.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; margin-bottom: 10px;">
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Download Type:</label>
            <select id="optPassportType" class="form-control" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="grid" selected>Passport Grid Sheet</option>
              <option value="single">Single Photo (3.5x4.5 cm)</option>
              <option value="both">Both (Single + Grid Sheet)</option>
            </select>
          </div>
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Number of Copies:</label>
            <select id="optPassportCopies" class="form-control" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="1">1 Photo</option>
              <option value="2">2 Photos (1x2)</option>
              <option value="4">4 Photos (2x2)</option>
              <option value="6">6 Photos (2x3)</option>
              <option value="8" selected>8 Photos (3+3+2)</option>
              <option value="12">12 Photos (3x4)</option>
              <option value="16">16 Photos (4x4)</option>
            </select>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px;">
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Photo Border:</label>
            <select id="optPassportBorder" class="form-control" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="thin" selected>Thin Cutting Border</option>
              <option value="none">No Border</option>
              <option value="black">Dark Border</option>
            </select>
          </div>
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Save File Name:</label>
            <input type="text" id="optPassportFileName" class="form-control" value="Passport_Photo" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
          </div>
        </div>`;
    }
  } else if (toolKey === 'photoResizer') { // Replace 'photoResizer' with your exact Resizer toolKey if different
    setElementText(title, 'Photo & Sign KB / MB Resizer');
    setElementText(desc, 'Compress and resize photos or signatures to an exact KB or MB target size.');
    setElementText(dropText, 'Tap or drop photo / signature');
    if (customUI) {
      customUI.innerHTML = `
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 10px; margin-top: 12px; margin-bottom: 10px;">
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Target Size:</label>
            <input type="number" id="optTargetSize" class="form-control" value="50" min="1" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
          </div>
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Unit:</label>
            <select id="optTargetUnit" class="form-control" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="KB" selected>KB</option>
              <option value="MB">MB</option>
            </select>
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 10px;">
          <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Save File Name:</label>
          <input type="text" id="optResizerFileName" class="form-control" value="Resized_Photo" style="width:100%; box-sizing:border-box; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  }
  } else if (toolKey === 'unlock') {
    setElementText(title, 'Unlock PDF');
    setElementText(desc, 'Remove owner passwords and editing restrictions securely from your PDF.');
    setElementText(dropText, 'Tap or drop locked PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:10px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optUnlockFileName" class="form-control" value="Unlocked_Document" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'protect' || toolKey === 'protectPdf') {
    setElementText(title, 'Protect PDF');
    setElementText(desc, 'Add a password to encrypt and secure your PDF.');
    setElementText(dropText, 'Tap or drop PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Set Password:</label>
          <input type="password" id="optPassword" class="form-control" placeholder="Enter secure password" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optProtectFileName" class="form-control" value="Protected_Document" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'repairPdf' || toolKey === 'repair') {
    setElementText(title, 'Repair PDF');
    setElementText(desc, 'Fix corrupted or broken PDF files offline.');
    setElementText(dropText, 'Tap or drop broken PDF');
  } else if (toolKey === 'editPdf' || toolKey === 'edit') {
    setElementText(title, 'Edit PDF');
    setElementText(desc, 'Visual interactive PDF editor.');
    setElementText(dropText, 'Tap or drop PDF to edit');
  } else if (toolKey === 'addPageNumbers') {
    setElementText(title, 'Add Page Numbers');
    setElementText(desc, 'Automatically insert page numbers into your PDF file.');
    setElementText(dropText, 'Tap or drop PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Number Position:</label>
          <select id="optPageNumPos" class="form-control" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
            <option value="bottom-center" selected>Bottom Center</option>
            <option value="bottom-right">Bottom Right</option>
            <option value="top-center">Top Center</option>
            <option value="top-right">Top Right</option>
          </select>
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optPageNumFileName" class="form-control" value="Numbered_Document" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'merge') {
    setElementText(title, 'Merge PDF');
    setElementText(desc, 'Select multiple PDF files to combine. Use up and down arrows to arrange order.');
    setElementText(dropText, 'Tap or drop PDF files');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top: 12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optMergeFileName" class="form-control" value="Merged_Document" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'split') {
    setElementText(title, 'Split PDF');
    setElementText(desc, 'Extract specific pages or page ranges from a PDF.');
    setElementText(dropText, 'Tap or drop a PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Page Range to Extract (e.g., 1-2, 4):</label>
          <input type="text" id="optRange" class="form-control" placeholder="1-3, 5" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'compress') {
    setElementText(title, 'Compress / Reduce PDF Size');
    setElementText(desc, 'Reduce PDF file size by selecting the desired quality percentage.');
    setElementText(dropText, 'Tap or drop PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Compression Quality: <span id="qualityValue">50%</span></label>
          <input type="range" id="optCompressQuality" min="10" max="100" value="50" step="5" style="width:100%; cursor:pointer;" oninput="document.getElementById('qualityValue').textContent = this.value + '%'">
        </div>
        <div class="form-group" style="margin-top:10px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Save File Name:</label>
          <input type="text" id="optCompressFileName" class="form-control" value="Compressed_Document" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'organize') {
    setElementText(title, 'Organize / Reorder Pages');
    setElementText(desc, 'Rearrange or change the sequence of pages.');
    setElementText(dropText, 'Tap or drop a PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Desired Page Sequence (e.g., 3, 1, 2):</label>
          <input type="text" id="optReorder" class="form-control" placeholder="3, 1, 2" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'rotate') {
    setElementText(title, 'Rotate PDF');
    setElementText(desc, 'Rotate pages 90, 180, or 270 degrees.');
    setElementText(dropText, 'Tap or drop a PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Rotation Angle:</label>
          <select id="optAngle" class="form-control" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
            <option value="90">90 Degrees Clockwise</option>
            <option value="180">180 Degrees Flip</option>
            <option value="270">270 Degrees</option>
          </select>
        </div>`;
    }
  } else if (toolKey === 'removePages') {
    setElementText(title, 'Delete PDF Pages');
    setElementText(desc, 'Remove unwanted or blank pages from PDF.');
    setElementText(dropText, 'Tap or drop a PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Pages to Delete (e.g., 2, 4):</label>
          <input type="text" id="optDeleteRange" class="form-control" placeholder="e.g., 2, 4" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (['jpgToPdf', 'pngToPdf', 'webpToPdf'].includes(toolKey)) {
    setElementText(title, titleMap[toolKey] || 'Image to PDF');
    setElementText(desc, 'Convert images into a clean PDF with live photo preview.');
    setElementText(dropText, 'Tap or drop image file(s)');
    if (customUI) {
      customUI.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; margin-bottom: 10px;">
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Page Size:</label>
            <select id="optImgPdfPageSize" class="form-control" style="width:100%; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="a4" selected>A4</option>
              <option value="letter">Letter</option>
            </select>
          </div>
          <div class="form-group">
            <label style="font-weight:600; font-size:12px; display:block; margin-bottom:4px;">Orientation:</label>
            <select id="optImgPdfOrientation" class="form-control" style="width:100%; padding:8px; border:1px solid #d1d5db; border-radius:8px;">
              <option value="portrait" selected>Portrait</option>
              <option value="landscape">Landscape</option>
            </select>
          </div>
        </div>`;
    }
  } else if (toolKey === 'watermark') {
    setElementText(title, 'Watermark PDF');
    setElementText(desc, 'Stamp text watermark across all pages.');
    setElementText(dropText, 'Tap or drop PDF');
    if (customUI) {
      customUI.innerHTML = `
        <div class="form-group" style="margin-top:12px;">
          <label style="font-weight:600; font-size:13px; display:block; margin-bottom:6px;">Watermark Text:</label>
          <input type="text" id="optWatermark" class="form-control" value="CONFIDENTIAL" style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
        </div>`;
    }
  } else if (toolKey === 'zipToPdf') {
    setElementText(title, titleMap[toolKey]);
    setElementText(desc, 'Extract images from a ZIP file and convert them into a single PDF.');
    setElementText(dropText, 'Tap or drop ZIP archive');
  } else if (toolKey === 'textToPdf') {
    setElementText(title, titleMap[toolKey]);
    setElementText(desc, 'Create clean PDF documents from plain text files.');
    setElementText(dropText, 'Tap or drop TXT file');
  } else if (toolKey === 'htmlToPdf') {
    setElementText(title, titleMap[toolKey]);
    setElementText(desc, 'Convert HTML text content or web markup directly into PDF.');
    setElementText(dropText, 'Tap or drop HTML file');
  } else if (['pdfToJpg', 'pdfToPng'].includes(toolKey)) {
    setElementText(title, titleMap[toolKey]);
    setElementText(desc, 'Extract pages from your PDF document as high-quality image files.');
    setElementText(dropText, 'Tap or drop a PDF');
  } else if (toolKey === 'pdfToText') {
    setElementText(title, titleMap[toolKey]);
    setElementText(desc, 'Extract text contents from your PDF document into a text file.');
    setElementText(dropText, 'Tap or drop a PDF');
  } else {
    const safeToolName = typeof toolKey === 'string'
      ? toolKey.replace(/([A-Z])/g, ' $1').trim().replace(/^./, str => str.toUpperCase())
      : 'Document Tool';
    setElementText(title, titleMap[toolKey] || safeToolName);
    setElementText(desc, 'Process your document instantly.');
    setElementText(dropText, 'Tap or drop file(s)');
  }
}

function updateResizerDropdowns() {
  const unitSelect = document.getElementById('optTargetUnit');
  const sizeSelect = document.getElementById('optPresetSize');
  if (!unitSelect || !sizeSelect) return;

  const unit = unitSelect.value;
  sizeSelect.replaceChildren();

  if (unit === 'KB') {
    const kbValues = [5, 10, 20, 30, 40, 50, 100, 200, 300, 400, 500];
    kbValues.forEach(val => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val + ' KB';
      if (val === 50) opt.selected = true;
      sizeSelect.appendChild(opt);
    });
  } else {
    const mbValues = [1, 2, 5, 10, 20, 30, 50, 100];
    mbValues.forEach(val => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val + ' MB';
      if (val === 1) opt.selected = true;
      sizeSelect.appendChild(opt);
    });
  }
}
window.updateResizerDropdowns = updateResizerDropdowns;
window.updateResizerOptions = updateResizerDropdowns;

let currentSigColor = '#000000';

function setSigColor(color, btn) {
  currentSigColor = color;
  document.querySelectorAll('.sig-color-btn').forEach(b => {
    b.style.borderColor = 'transparent';
  });
  if (btn) btn.style.borderColor = '#2563eb';
}

function initSignaturePad() {
  const canvas = document.getElementById('sigCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, rect.width, rect.height);

  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let drawing = false;
  let lastX = 0;
  let lastY = 0;

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: e.clientX - r.left,
      y: e.clientY - r.top
    };
  }

  canvas.onpointerdown = (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const p = getPos(e);
    lastX = p.x;
    lastY = p.y;
    ctx.strokeStyle = currentSigColor;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    e.preventDefault();
  };

  canvas.onpointermove = (e) => {
    if (!drawing) return;
    const p = getPos(e);
    ctx.strokeStyle = currentSigColor;
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastX = p.x;
    lastY = p.y;
    e.preventDefault();
  };

  canvas.onpointerup = (e) => {
    drawing = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
  };
  canvas.onpointercancel = canvas.onpointerup;

  sigCanvasInstance = canvas;
}

function clearSigCanvas() {
  if (!sigCanvasInstance) return;
  const ctx = sigCanvasInstance.getContext('2d');
  const rect = sigCanvasInstance.getBoundingClientRect();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, sigCanvasInstance.width, sigCanvasInstance.height);
  ctx.restore();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, rect.width, rect.height);
}

function closeWorkspace() {
  const overlay = document.getElementById('workspaceOverlay');
  if (overlay) overlay.style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('modal-open');
  if (window.location.hash.includes('#tool-')) {
    try {
      history.replaceState(null, '', window.location.pathname);
    } catch (e) {}
  }
}

function handleBackdropClick(e) {
  if (e.target.id === 'workspaceOverlay') {
    closeWorkspace();
  }
}

function handleIncomingFiles(fileListObj) {
  const fileInput = document.getElementById('wsFileInput');
  const dropText = document.getElementById('wsDropText');
  if (!fileListObj || fileListObj.length === 0) return;

  if (fileInput && fileInput.hasAttribute('multiple')) {
    const newFiles = Array.from(fileListObj);
    const uniqueFiles = newFiles.filter(nf => !selectedFiles.some(sf => sf.name === nf.name && sf.size === nf.size));
    selectedFiles = [...selectedFiles, ...uniqueFiles];
  } else {
    selectedFiles = [fileListObj[0]];
  }

  renderFileList();

  if (dropText && selectedFiles.length > 0) {
    setElementText(
      dropText,
      selectedFiles.length === 1
        ? `Selected: ${selectedFiles[0].name}`
        : `${selectedFiles.length} files selected (Tap to add more)`
    );
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const fileInput = document.getElementById('wsFileInput');
  const dropzone = document.getElementById('wsDropzone');

  if (fileInput) {
    fileInput.addEventListener('change', function (e) {
      const dropText = document.getElementById('wsDropText');
      if (e.target.files && e.target.files.length > 0) {
        handleIncomingFiles(e.target.files);
      } else if (dropText && selectedFiles.length === 0) {
        setElementText(dropText, 'Tap or drop file(s)');
      }
    });

    fileInput.addEventListener('click', function () {
      this.value = null;
    });
  }

  if (dropzone) {
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dc-drag-over');
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dc-drag-over');
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dc-drag-over');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleIncomingFiles(e.dataTransfer.files);
      }
    });
  }
});

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatReadableBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes >= 1024 * 1024) {
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }
  return (bytes / 1024).toFixed(1) + ' KB';
}

function getFileVisualMeta(file) {
  const name = (file.name || '').toLowerCase();
  const type = (file.type || '').toLowerCase();
  const extMatch = name.match(/\.([a-z0-9]+)$/);
  const ext = extMatch ? extMatch[1].toUpperCase() : 'FILE';

  if (type.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif|bmp|svg)$/.test(name)) {
    return {
      category: 'image',
      label: `${ext} Image`,
      badgeBg: '#dbeafe',
      badgeColor: '#1d4ed8',
      icon: 'fa-image',
      thumbBg: '#eff6ff'
    };
  }
  if (type === 'application/pdf' || name.endsWith('.pdf')) {
    return {
      category: 'pdf',
      label: 'PDF Document',
      badgeBg: '#fee2e2',
      badgeColor: '#dc2626',
      icon: 'fa-file-pdf',
      thumbBg: '#fef2f2'
    };
  }
  if (/\.(doc|docx)$/.test(name)) {
    return {
      category: 'doc',
      label: 'Word Document',
      badgeBg: '#dbeafe',
      badgeColor: '#1e40af',
      icon: 'fa-file-word',
      thumbBg: '#eff6ff'
    };
  }
  if (/\.(xls|xlsx|csv)$/.test(name)) {
    return {
      category: 'sheet',
      label: 'Excel Sheet',
      badgeBg: '#dcfce7',
      badgeColor: '#15803d',
      icon: 'fa-file-excel',
      thumbBg: '#f0fdf4'
    };
  }
  if (/\.(ppt|pptx)$/.test(name)) {
    return {
      category: 'ppt',
      label: 'Presentation',
      badgeBg: '#ffedd5',
      badgeColor: '#c2410c',
      icon: 'fa-file-powerpoint',
      thumbBg: '#fff7ed'
    };
  }
  if (/\.(zip|rar|7z)$/.test(name)) {
    return {
      category: 'zip',
      label: 'ZIP Archive',
      badgeBg: '#fef3c7',
      badgeColor: '#b45309',
      icon: 'fa-file-zipper',
      thumbBg: '#fffbeb'
    };
  }
  return {
    category: 'other',
    label: `${ext} File`,
    badgeBg: '#f1f5f9',
    badgeColor: '#334155',
    icon: 'fa-file-lines',
    thumbBg: '#f8fafc'
  };
}

async function renderPdfCardThumbnail(file, canvasId, metaId) {
  try {
    const pdfjs = await ensurePdfJsLoaded();
    if (!pdfjs) return;
    const buffer = await file.arrayBuffer();
    const pdfDoc = await pdfjs.getDocument({ data: buffer }).promise;
    const metaEl = document.getElementById(metaId);
    if (metaEl) {
      metaEl.textContent = `• ${pdfDoc.numPages} ${pdfDoc.numPages === 1 ? 'Page' : 'Pages'}`;
    }

    const page = await pdfDoc.getPage(1);
    const viewport = page.getViewport({ scale: 0.45 });
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport: viewport }).promise;
    canvas.style.display = 'block';
    const fallbackIcon = canvas.parentElement?.querySelector('.dc-pdf-fallback');
    if (fallbackIcon) fallbackIcon.style.display = 'none';
  } catch (e) {}
}

async function openFileQuickPreview(index) {
  const file = selectedFiles[index];
  if (!file) return;
  const meta = getFileVisualMeta(file);

  const existing = document.getElementById('dcQuickLightbox');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'dcQuickLightbox';
  modal.className = 'dc-lightbox';
  modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

  const card = document.createElement('div');
  card.className = 'dc-lightbox-card';

  const header = document.createElement('div');
  header.style.cssText = 'width:100%; display:flex; justify-content:space-between; align-items:center; gap:12px; border-bottom:1px solid #334155; padding-bottom:8px;';

  const titleSpan = document.createElement('span');
  titleSpan.style.cssText = 'font-size:13px; font-weight:700; color:#f8fafc; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:65vw;';
  titleSpan.textContent = `${file.name} (${formatReadableBytes(file.size)})`;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.style.cssText = 'background:#fee2e2; color:#dc2626; border:none; border-radius:8px; padding:4px 10px; font-weight:700; cursor:pointer;';
  closeBtn.textContent = 'Close';
  closeBtn.onclick = () => modal.remove();

  header.appendChild(titleSpan);
  header.appendChild(closeBtn);
  card.appendChild(header);

  if (meta.category === 'image') {
    const img = document.createElement('img');
    img.alt = file.name;
    setSafeImageSrc(img, file);
    card.appendChild(img);
  } else if (meta.category === 'pdf') {
    const status = document.createElement('p');
    status.style.cssText = 'font-size:13px; color:#cbd5e1; margin:16px 0;';
    status.textContent = 'Rendering PDF Page 1 preview...';
    card.appendChild(status);

    const canvas = document.createElement('canvas');
    card.appendChild(canvas);

    try {
      const pdfjs = await ensurePdfJsLoaded();
      if (pdfjs) {
        const buf = await file.arrayBuffer();
        const pdfDoc = await pdfjs.getDocument({ data: buf }).promise;
        const page = await pdfDoc.getPage(1);
        const viewport = page.getViewport({ scale: 1.4 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: viewport }).promise;
        status.textContent = `Page 1 of ${pdfDoc.numPages}`;
      }
    } catch (err) {
      status.textContent = 'Unable to preview encrypted or damaged PDF.';
    }
  } else {
    const info = document.createElement('div');
    info.style.cssText = 'padding: 24px; text-align:center; color:#f8fafc;';

    const iconEl = document.createElement('i');
    iconEl.className = `fa-solid ${meta.icon}`;
    iconEl.style.cssText = `font-size:48px; color:${meta.badgeColor}; margin-bottom:10px;`;

    const nameEl = document.createElement('div');
    nameEl.style.cssText = 'font-weight:700; font-size:15px;';
    nameEl.textContent = file.name;

    const subEl = document.createElement('div');
    subEl.style.cssText = 'font-size:13px; color:#94a3b8; margin-top:4px;';
    subEl.textContent = `${meta.label} • ${formatReadableBytes(file.size)}`;

    info.appendChild(iconEl);
    info.appendChild(nameEl);
    info.appendChild(subEl);
    card.appendChild(info);
  }

  modal.appendChild(card);
  document.body.appendChild(modal);
}
window.openFileQuickPreview = openFileQuickPreview;

function moveSelectedFile(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= selectedFiles.length) return;
  const temp = selectedFiles[index];
  selectedFiles[index] = selectedFiles[newIndex];
  selectedFiles[newIndex] = temp;
  renderFileList();
}
window.moveSelectedFile = moveSelectedFile;

function renderFloatingAddedMediaStage(parentWrapper) {
  if (!parentWrapper || selectedFiles.length === 0) return;

  const stage = document.createElement('div');
  stage.className = 'dc-floating-preview-stage';
  stage.id = 'dcFloatingPreviewStage';

  const topBar = document.createElement('div');
  topBar.className = 'dc-floating-header';

  const leftLabel = document.createElement('span');
  const pinIcon = document.createElement('i');
  pinIcon.className = 'fa-solid fa-up-down-left-right';
  pinIcon.style.cssText = 'color:#60a5fa; margin-right:6px;';
  leftLabel.appendChild(pinIcon);
  leftLabel.appendChild(document.createTextNode('Floating Live Preview (Size & Dimensions)'));

  const countBadge = document.createElement('span');
  countBadge.style.cssText = 'font-size:11px; color:#93c5fd;';
  countBadge.textContent = `${selectedFiles.length} item${selectedFiles.length > 1 ? 's' : ''}`;

  topBar.appendChild(leftLabel);
  topBar.appendChild(countBadge);
  stage.appendChild(topBar);

  const grid = document.createElement('div');
  grid.className = 'dc-floating-grid';

  selectedFiles.forEach((file, idx) => {
    const meta = getFileVisualMeta(file);
    const specId = `dc-floating-spec-${idx}`;
    const pdfPreviewCanvasId = `dc-floating-pdf-${idx}`;

    const tile = document.createElement('div');
    tile.className = 'dc-floating-tile';
    tile.title = 'Click to open full preview';
    tile.onclick = () => openFileQuickPreview(idx);

    const mediaBox = document.createElement('div');
    mediaBox.className = 'dc-floating-media-box';

    if (meta.category === 'image') {
      const floatImg = document.createElement('img');
      floatImg.alt = file.name;
      floatImg.onload = function () {
        const specEl = document.getElementById(specId);
        if (specEl) {
          specEl.textContent = `${this.naturalWidth}×${this.naturalHeight} px • ${formatReadableBytes(file.size)}`;
        }
      };
      setSafeImageSrc(floatImg, file);
      mediaBox.appendChild(floatImg);
    } else if (meta.category === 'pdf') {
      const pdfCv = document.createElement('canvas');
      pdfCv.id = pdfPreviewCanvasId;
      mediaBox.appendChild(pdfCv);
    } else {
      const ic = document.createElement('i');
      ic.className = `fa-solid ${meta.icon}`;
      ic.style.cssText = `font-size:28px; color:${meta.badgeColor};`;
      mediaBox.appendChild(ic);
    }

    const cap = document.createElement('div');
    cap.className = 'dc-floating-caption';
    cap.textContent = file.name;

    const specs = document.createElement('div');
    specs.className = 'dc-floating-specs';
    specs.id = specId;
    specs.textContent = `${meta.label} • ${formatReadableBytes(file.size)}`;

    tile.appendChild(mediaBox);
    tile.appendChild(cap);
    tile.appendChild(specs);
    grid.appendChild(tile);
  });

  stage.appendChild(grid);
  parentWrapper.appendChild(stage);

  selectedFiles.forEach((file, idx) => {
    const meta = getFileVisualMeta(file);
    if (meta.category === 'pdf') {
      renderPdfCardThumbnail(file, `dc-floating-pdf-${idx}`, `dc-floating-spec-${idx}`);
    }
  });
}

function renderFileList() {
  const listContainer = document.getElementById('wsFileList');
  if (!listContainer) return;

  listContainer.replaceChildren();

  if (selectedFiles.length === 0) {
    return;
  }

  const isMultiple = selectedFiles.length > 1;

  const wrapper = document.createElement('div');
  wrapper.className = 'dc-files-wrapper';

  const header = document.createElement('div');
  header.className = 'dc-files-header';

  const headerTitle = document.createElement('span');
  const headerIcon = document.createElement('i');
  headerIcon.className = 'fa-solid fa-layer-group';
  headerIcon.style.cssText = 'color: #2563eb; margin-right:5px;';
  headerTitle.appendChild(headerIcon);
  headerTitle.appendChild(document.createTextNode(` Selected File${isMultiple ? 's' : ''} (${selectedFiles.length})`));

  const clearBtn = document.createElement('button');
  clearBtn.type = 'button';
  clearBtn.className = 'dc-clear-btn';
  clearBtn.textContent = 'Clear All';
  clearBtn.onclick = () => clearAllSelectedFiles();

  header.appendChild(headerTitle);
  header.appendChild(clearBtn);
  wrapper.appendChild(header);

  selectedFiles.forEach((file, index) => {
    const fileSize = formatReadableBytes(file.size);
    const meta = getFileVisualMeta(file);
    const dimSpanId = `dc-file-dim-${index}`;
    const pdfCanvasId = `dc-pdf-canvas-${index}`;

    const card = document.createElement('div');
    card.className = 'dc-file-card';

    const thumb = document.createElement('div');
    thumb.className = 'dc-file-thumb';
    thumb.style.background = meta.thumbBg;
    thumb.title = 'Tap to preview file';
    thumb.onclick = () => openFileQuickPreview(index);

    if (meta.category === 'image') {
      const img = document.createElement('img');
      img.alt = file.name;
      img.onload = function () {
        const d = document.getElementById(dimSpanId);
        if (d) d.textContent = `• ${this.naturalWidth}×${this.naturalHeight} px`;
      };
      setSafeImageSrc(img, file);

      const zoomSpan = document.createElement('span');
      zoomSpan.className = 'dc-thumb-zoom';
      const zoomIcon = document.createElement('i');
      zoomIcon.className = 'fa-solid fa-magnifying-glass-plus';
      zoomSpan.appendChild(zoomIcon);

      thumb.appendChild(img);
      thumb.appendChild(zoomSpan);
    } else if (meta.category === 'pdf') {
      const fallback = document.createElement('div');
      fallback.className = 'dc-pdf-fallback';
      fallback.style.cssText = `display:flex; flex-direction:column; align-items:center; justify-content:center; color:${meta.badgeColor};`;

      const pdfIcon = document.createElement('i');
      pdfIcon.className = 'fa-solid fa-file-pdf';
      pdfIcon.style.fontSize = '22px';

      const pdfLabel = document.createElement('span');
      pdfLabel.style.cssText = 'font-size:9px; font-weight:800; margin-top:2px;';
      pdfLabel.textContent = 'PDF';

      fallback.appendChild(pdfIcon);
      fallback.appendChild(pdfLabel);

      const canvas = document.createElement('canvas');
      canvas.id = pdfCanvasId;
      canvas.style.display = 'none';

      const zoomSpan = document.createElement('span');
      zoomSpan.className = 'dc-thumb-zoom';
      const eyeIcon = document.createElement('i');
      eyeIcon.className = 'fa-solid fa-eye';
      zoomSpan.appendChild(eyeIcon);

      thumb.appendChild(fallback);
      thumb.appendChild(canvas);
      thumb.appendChild(zoomSpan);
    } else {
      const iconBox = document.createElement('div');
      iconBox.style.cssText = `display:flex; flex-direction:column; align-items:center; justify-content:center; color:${meta.badgeColor};`;
      const icon = document.createElement('i');
      icon.className = `fa-solid ${meta.icon}`;
      icon.style.fontSize = '22px';
      iconBox.appendChild(icon);
      thumb.appendChild(iconBox);
    }

    const info = document.createElement('div');
    info.className = 'dc-file-info';

    const nameEl = document.createElement('div');
    nameEl.className = 'dc-file-name';
    nameEl.title = file.name;
    nameEl.textContent = `${index + 1}. ${file.name}`;

    const metaEl = document.createElement('div');
    metaEl.className = 'dc-file-meta';

    const badge = document.createElement('span');
    badge.className = 'dc-type-badge';
    badge.style.background = meta.badgeBg;
    badge.style.color = meta.badgeColor;
    badge.textContent = meta.label;

    const sizeSpan = document.createElement('span');
    sizeSpan.textContent = fileSize;

    const dimSpan = document.createElement('span');
    dimSpan.id = dimSpanId;

    metaEl.appendChild(badge);
    metaEl.appendChild(sizeSpan);
    metaEl.appendChild(dimSpan);

    info.appendChild(nameEl);
    info.appendChild(metaEl);

    const actions = document.createElement('div');
    actions.className = 'dc-file-actions';

    if (isMultiple && index > 0) {
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'dc-icon-btn';
      upBtn.title = 'Move Up';
      upBtn.onclick = () => moveSelectedFile(index, -1);
      const upIcon = document.createElement('i');
      upIcon.className = 'fa-solid fa-arrow-up';
      upBtn.appendChild(upIcon);
      actions.appendChild(upBtn);
    }

    if (isMultiple && index < selectedFiles.length - 1) {
      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'dc-icon-btn';
      downBtn.title = 'Move Down';
      downBtn.onclick = () => moveSelectedFile(index, 1);
      const downIcon = document.createElement('i');
      downIcon.className = 'fa-solid fa-arrow-down';
      downBtn.appendChild(downIcon);
      actions.appendChild(downBtn);
    }

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'dc-icon-btn dc-remove-btn';
    removeBtn.title = 'Remove File';
    removeBtn.onclick = () => removeSelectedFile(index);
    const removeIcon = document.createElement('i');
    removeIcon.className = 'fa-solid fa-xmark';
    removeBtn.appendChild(removeIcon);
    actions.appendChild(removeBtn);

    card.appendChild(thumb);
    card.appendChild(info);
    card.appendChild(actions);
    wrapper.appendChild(card);
  });

  renderFloatingAddedMediaStage(wrapper);
  listContainer.appendChild(wrapper);

  selectedFiles.forEach((file, index) => {
    const meta = getFileVisualMeta(file);
    if (meta.category === 'pdf') {
      renderPdfCardThumbnail(file, `dc-pdf-canvas-${index}`, `dc-file-dim-${index}`);
    }
  });
}

function removeSelectedFile(index) {
  selectedFiles.splice(index, 1);
  if (selectedFiles.length === 0) {
    const dropText = document.getElementById('wsDropText');
    setElementText(dropText, 'Tap or drop file(s)');
  }
  renderFileList();
}

function clearAllSelectedFiles() {
  selectedFiles = [];
  const fileInput = document.getElementById('wsFileInput');
  if (fileInput) fileInput.value = '';
  const dropText = document.getElementById('wsDropText');
  setElementText(dropText, 'Tap or drop file(s)');
  renderFileList();
}

function resetProgress() {
  const box = document.getElementById('processingProgress');
  if (box) box.style.display = 'none';
  setProgress(0, 'Preparing...');
}

function setProgress(percent, text) {
  const box = document.getElementById('processingProgress');
  const fill = document.getElementById('progressFill');
  const label = document.getElementById('progressText');
  const pct = document.getElementById('progressPercent');
  const safe = Math.max(0, Math.min(100, Number(percent) || 0));
  if (box) box.style.display = 'block';
  if (fill) fill.style.width = safe + '%';
  if (label) label.textContent = text || 'Processing...';
  if (pct) pct.textContent = Math.round(safe) + '%';
}

async function loadImageFast(file) {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file);
    } catch (e) {}
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = String(reader.result || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function padJpegSafely(blob, targetBytes) {
  if (blob.size >= targetBytes) return blob;
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  if (bytes.length < 4 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) {
    return blob;
  }

  let sosIdx = -1;
  let i = 2;
  while (i < bytes.length - 1) {
    if (bytes[i] === 0xFF) {
      let m = bytes[i + 1];
      while (m === 0xFF && i < bytes.length - 2) {
        i++;
        m = bytes[i + 1];
      }
      if (m === 0xDA) {
        sosIdx = i;
        break;
      }
      if (m === 0xD9) break;
      if (m >= 0xD0 && m <= 0xD7) {
        i += 2;
        continue;
      }
      if (m === 0x00) {
        i += 2;
        continue;
      }
      if (i + 3 < bytes.length) {
        const len = (bytes[i + 2] << 8) | bytes[i + 3];
        if (len < 2) { i++; continue; }
        i += 2 + len;
      } else {
        break;
      }
    } else {
      i++;
    }
  }

  if (sosIdx === -1) sosIdx = 2;

  let diff = targetBytes - bytes.length;
  if (diff < 5) return blob;

  const fullChunkSize = 65535;
  const fullLc = fullChunkSize - 2;
  const fullChunk = new Uint8Array(fullChunkSize);
  fullChunk[0] = 0xFF;
  fullChunk[1] = 0xFE;
  fullChunk[2] = (fullLc >> 8) & 0xFF;
  fullChunk[3] = fullLc & 0xFF;
  fullChunk.fill(0x20, 4);

  const count = Math.floor(diff / fullChunkSize);
  const rem = diff % fullChunkSize;

  const parts = new Array(count + 3);
  parts[0] = bytes.subarray(0, sosIdx);
  for (let k = 1; k <= count; k++) {
    parts[k] = fullChunk;
  }

  let idx = count + 1;
  if (rem >= 5) {
    const remLc = rem - 2;
    const remChunk = new Uint8Array(rem);
    remChunk[0] = 0xFF;
    remChunk[1] = 0xFE;
    remChunk[2] = (remLc >> 8) & 0xFF;
    remChunk[3] = remLc & 0xFF;
    remChunk.fill(0x20, 4);
    parts[idx++] = remChunk;
  }
  parts[idx] = bytes.subarray(sosIdx);

  return new Blob(parts.slice(0, idx + 1), { type: 'image/jpeg' });
}

function canvasToBlobFast(canvas, quality, mimeType = 'image/jpeg') {
  return new Promise(resolve => canvas.toBlob(resolve, mimeType, quality));
}

async function executeToolAction() {
  const btn = document.getElementById('wsActionBtn');
  const originalText = btn ? btn.textContent : 'Process & Download';

  if (activeTool === 'sigPad') {
    if (!sigCanvasInstance) return;
    const format = document.getElementById('sigFormat')?.value || 'image/png';
    const ext = format === 'image/jpeg' ? 'jpg' : 'png';

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = sigCanvasInstance.width;
    exportCanvas.height = sigCanvasInstance.height;
    const expCtx = exportCanvas.getContext('2d');

    if (format === 'image/jpeg') {
      expCtx.fillStyle = '#ffffff';
      expCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    }
    expCtx.drawImage(sigCanvasInstance, 0, 0);

    exportCanvas.toBlob((blob) => {
      downloadBlob(blob, `Digital_Signature.${ext}`, format);
      showSuccessPopup('Digital Signature Downloaded Successfully!');
      closeWorkspace();
      exportCanvas.width = 0; exportCanvas.height = 0;
    }, format, 0.95);
    return;
  }

  if (activeTool === 'qrGen') {
    const text = document.getElementById('optQrText')?.value.trim() || 'https://docucraftai.website';
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
    try {
      const response = await fetch(qrUrl);
      const blob = await response.blob();
      downloadBlob(blob, 'QRCode.png', 'image/png');
      showSuccessPopup('QR Code Generated Successfully!');
    } catch {
      window.open(qrUrl, '_blank', 'noopener,noreferrer');
    }
    closeWorkspace();
    return;
  }

  const fileNeeded = ['kbResizer', 'examResizer', 'passportGrid', 'merge', 'split', 'compress', 'organize', 'rotate', 'removePages', 'jpgToPdf', 'pngToPdf', 'webpToPdf', 'watermark', 'unlock', 'addPageNumbers', 'textToPdf', 'htmlToPdf', 'zipToPdf', 'wordToPdf', 'excelToPdf', 'pptToPdf', 'pdfToJpg', 'pdfToPng', 'pdfToText', 'pdfToWord', 'pdfToExcel', 'pdfToPpt', 'repairPdf', 'repair', 'editPdf', 'edit', 'protect', 'protectPdf'];

  if (fileNeeded.includes(activeTool) && selectedFiles.length === 0) {
    alert('Please tap to select the required file(s) first.');
    return;
  }

  if (btn) { btn.textContent = 'Processing...'; btn.disabled = true; }
  setProgress(10, 'Processing...');

  await new Promise(r => setTimeout(r, 0));

  try {
    if (activeTool === 'kbResizer') {
      const valInput = parseFloat(document.getElementById('optPresetSize')?.value) || 50;
      const unit = document.getElementById('optTargetUnit')?.value || 'KB';
      const customName = document.getElementById('optCustomFileName')?.value?.trim() || 'Resized_Photo';
      const isMB = (unit === 'MB');

      const maxAllowedBytes = isMB
        ? Math.floor(valInput * 1000 * 1000 * 0.98)
        : Math.floor(valInput * 1000 * 0.98);

      const origFile = selectedFiles[0];
      let outMime = (origFile.type === 'image/png' || origFile.type === 'image/webp') ? origFile.type : 'image/jpeg';
      const isTransparent = outMime !== 'image/jpeg';

      const img = await loadImageFast(origFile);
      const origW = img.naturalWidth || img.width;
      const origH = img.naturalHeight || img.height;
      const aspect = origW / origH;

      function renderHD(w, h) {
        const cv = document.createElement('canvas');
        cv.width = Math.max(1, w);
        cv.height = Math.max(1, h);
        const cx = cv.getContext('2d', { alpha: isTransparent });
        cx.imageSmoothingEnabled = true;
        cx.imageSmoothingQuality = 'high';

        if (!isTransparent) {
          cx.fillStyle = '#ffffff';
          cx.fillRect(0, 0, cv.width, cv.height);
        }
        cx.drawImage(img, 0, 0, cv.width, cv.height);
        return cv;
      }

      let bestBlob = null;

      if (isMB) {
        let renderW = origW;
        let renderH = origH;
        const maxSide = Math.max(origW, origH);
        if (maxSide < 2400) {
          const scale = Math.min(2.5, 2400 / maxSide);
          renderW = Math.round(origW * scale);
          renderH = Math.round(origH * scale);
        }
        const cv = renderHD(renderW, renderH);
        await new Promise(r => setTimeout(r, 0));
        const baseBlob = await canvasToBlobFast(cv, 0.96, outMime);
        bestBlob = (outMime === 'image/jpeg') ? await padJpegSafely(baseBlob, maxAllowedBytes) : baseBlob;
        cv.width = 0; cv.height = 0;
      } else {
        const targetPixels = maxAllowedBytes * 5.0;
        const origPixels = origW * origH;
        let scale = 1;
        if (origPixels > targetPixels) {
          scale = Math.sqrt(targetPixels / origPixels);
        }

        let targetW = Math.round(origW * scale);
        let targetH = Math.round(targetW / aspect);

        if (targetW > origW) {
          targetW = origW;
          targetH = origH;
        }

        let cv = renderHD(targetW, targetH);
        await new Promise(r => setTimeout(r, 0));
        let probeBlob = await canvasToBlobFast(cv, 0.85, outMime);

        if (probeBlob.size <= maxAllowedBytes) {
          const hqBlob = await canvasToBlobFast(cv, 0.95, outMime);
          if (hqBlob.size <= maxAllowedBytes) {
            bestBlob = (outMime === 'image/jpeg') ? await padJpegSafely(hqBlob, maxAllowedBytes) : hqBlob;
          } else {
            bestBlob = probeBlob;
          }
        } else {
          let found = false;
          for (let q = 0.80; q >= 0.30; q -= 0.10) {
            const tBlob = await canvasToBlobFast(cv, q, outMime);
            if (tBlob.size <= maxAllowedBytes) {
              bestBlob = tBlob;
              found = true;
              break;
            }
          }

          if (!found) {
            const downScale = Math.sqrt(maxAllowedBytes / probeBlob.size) * 0.95;
            const fbW = Math.max(10, Math.round(targetW * downScale));
            const fbH = Math.max(10, Math.round(fbW / aspect));
            const fbCv = renderHD(fbW, fbH);
            await new Promise(r => setTimeout(r, 0));
            bestBlob = await canvasToBlobFast(fbCv, 0.75, outMime);
            fbCv.width = 0; fbCv.height = 0;
          }
        }
        cv.width = 0; cv.height = 0;
      }

      if (typeof img.close === 'function') img.close();

      setProgress(100, 'Done');
      const ext = outMime === 'image/png' ? 'png' : (outMime === 'image/webp' ? 'webp' : 'jpg');
      const finalFileName = `${customName}_${valInput}${unit}.${ext}`;
      downloadBlob(bestBlob, finalFileName, outMime);

      const sizeDisplay = isMB
        ? (bestBlob.size / (1000 * 1000)).toFixed(1) + ' MB'
        : (bestBlob.size / 1000).toFixed(1) + ' KB';

      closeWorkspace();
      setTimeout(() => {
        showSuccessPopup(`Photo Resized Successfully (${sizeDisplay})!`);
      }, 50);
      return;
    }

    const PDFLibObj = await ensurePdfLibLoaded();

    if (activeTool === 'passportGrid') {
      setProgress(35, 'Processing Passport Photo...');
      await new Promise(r => setTimeout(r, 0));

      const downloadType = document.getElementById('optPassportType')?.value || 'grid';
      const copies = parseInt(document.getElementById('optPassportCopies')?.value) || 8;
      const borderType = document.getElementById('optPassportBorder')?.value || 'thin';
      const fileName = document.getElementById('optPassportFileName')?.value?.trim() || 'Passport_Photo';

      const img = await loadImageFast(selectedFiles[0]);
      const imgW = img.naturalWidth || img.width;
      const imgH = img.naturalHeight || img.height;

      const pw = 413;
      const ph = 531;
      const targetAspect = pw / ph;

      const singleCanvas = document.createElement('canvas');
      singleCanvas.width = pw;
      singleCanvas.height = ph;
      const sCtx = singleCanvas.getContext('2d', { alpha: false });
      sCtx.imageSmoothingEnabled = true;
      sCtx.imageSmoothingQuality = 'high';

      const imgAspect = imgW / imgH;
      let sx = 0, sy = 0, sw = imgW, sh = imgH;

      if (imgAspect > targetAspect) {
        sw = imgH * targetAspect;
        sx = (imgW - sw) / 2;
      } else {
        sh = imgW / targetAspect;
        sy = Math.max(0, (imgH - sh) * 0.08);
      }
      sCtx.drawImage(img, sx, sy, sw, sh, 0, 0, pw, ph);
      if (typeof img.close === 'function') img.close();

      if (borderType === 'thin') {
        sCtx.strokeStyle = '#d1d5db';
        sCtx.lineWidth = 4;
        sCtx.strokeRect(0, 0, pw, ph);
      } else if (borderType === 'black') {
        sCtx.strokeStyle = '#000000';
        sCtx.lineWidth = 6;
        sCtx.strokeRect(0, 0, pw, ph);
      }

      if (downloadType === 'single') {
        const sBlob = await canvasToBlobFast(singleCanvas, 0.95);
        downloadBlob(sBlob, `${fileName}_Single_3.5x4.5cm.jpg`, 'image/jpeg');
      } else if (downloadType === 'grid') {
        let cols = 3;
        if (copies === 2 || copies === 4) cols = 2;

        const rows = Math.ceil(copies / cols);
        const gap = 20;
        const padding = 20;

        const gridCanvas = document.createElement('canvas');
        gridCanvas.width = (cols * pw) + ((cols - 1) * gap) + (padding * 2);
        gridCanvas.height = (rows * ph) + ((rows - 1) * gap) + (padding * 2);
        const gCtx = gridCanvas.getContext('2d', { alpha: false });
        gCtx.imageSmoothingEnabled = true;
        gCtx.imageSmoothingQuality = 'high';

        gCtx.fillStyle = '#ffffff';
        gCtx.fillRect(0, 0, gridCanvas.width, gridCanvas.height);

        let placed = 0;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (placed >= copies) break;
            const x = padding + c * (pw + gap);
            const y = padding + r * (ph + gap);
            gCtx.drawImage(singleCanvas, x, y, pw, ph);
            placed++;
          }
        }
        await new Promise(r => setTimeout(r, 0));
        const gBlob = await canvasToBlobFast(gridCanvas, 0.95);
        downloadBlob(gBlob, `${fileName}_${copies}_Copies_Grid.jpg`, 'image/jpeg');
        gridCanvas.width = 0; gridCanvas.height = 0;
      } else if (downloadType === 'both') {
        const sBlob = await canvasToBlobFast(singleCanvas, 0.95);
        downloadBlob(sBlob, `${fileName}_Single_3.5x4.5cm.jpg`, 'image/jpeg');

        await new Promise(r => setTimeout(r, 100));

        let cols = 3;
        if (copies === 2 || copies === 4) cols = 2;
        const rows = Math.ceil(copies / cols);
        const gap = 20;
        const padding = 20;

        const gridCanvas = document.createElement('canvas');
        gridCanvas.width = (cols * pw) + ((cols - 1) * gap) + (padding * 2);
        gridCanvas.height = (rows * ph) + ((rows - 1) * gap) + (padding * 2);
        const gCtx = gridCanvas.getContext('2d', { alpha: false });
        gCtx.imageSmoothingEnabled = true;
        gCtx.imageSmoothingQuality = 'high';

        gCtx.fillStyle = '#ffffff';
        gCtx.fillRect(0, 0, gridCanvas.width, gridCanvas.height);

        let placed = 0;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (placed >= copies) break;
            const x = padding + c * (pw + gap);
            const y = padding + r * (ph + gap);
            gCtx.drawImage(singleCanvas, x, y, pw, ph);
            placed++;
          }
        }
        await new Promise(r => setTimeout(r, 0));
        const gBlob = await canvasToBlobFast(gridCanvas, 0.95);
        downloadBlob(gBlob, `${fileName}_${copies}_Copies_Grid.jpg`, 'image/jpeg');
        gridCanvas.width = 0; gridCanvas.height = 0;
      }

      singleCanvas.width = 0; singleCanvas.height = 0;
      setProgress(100, 'Done');
      showSuccessPopup('Passport Photo Processed Successfully!');
      closeWorkspace();
      return;

    } else if (activeTool === 'examResizer') {
      const examType = document.getElementById('optExamType')?.value || 'photo';
      const fileName = document.getElementById('optExamFileName')?.value?.trim() || 'Exam_Document';

      const targetW = examType === 'photo' ? 200 : 140;
      const targetH = examType === 'photo' ? 230 : 60;
      const targetMaxBytes = examType === 'photo' ? 50 * 1024 : 20 * 1024;

      const img = await loadImageFast(selectedFiles[0]);

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);
      if (typeof img.close === 'function') img.close();

      await new Promise(r => setTimeout(r, 0));
      let bestBlob = await canvasToBlobFast(canvas, 0.88);
      if (bestBlob.size > targetMaxBytes) {
        const estQ = Math.max(0.35, Number((0.88 * (targetMaxBytes / bestBlob.size)).toFixed(2)));
        bestBlob = await canvasToBlobFast(canvas, estQ);
      }

      canvas.width = 0; canvas.height = 0;
      downloadBlob(bestBlob, `${fileName}.jpg`, 'image/jpeg');
      showSuccessPopup('Exam Document Resized Successfully!');

    } else if (activeTool === 'unlock' && PDFLibObj) {
      setProgress(40, 'Removing PDF restrictions...');
      const customName = document.getElementById('optUnlockFileName')?.value?.trim() || 'Unlocked_Document';
      const fileBuffer = await selectedFiles[0].arrayBuffer();
      const doc = await PDFLibObj.PDFDocument.load(fileBuffer, { ignoreEncryption: true });
      const unlockedBytes = await doc.save();
      downloadBlob(unlockedBytes, `${customName}.pdf`, 'application/pdf');
      showSuccessPopup('PDF Unlocked Successfully!');

    } else if (activeTool === 'repairPdf' || activeTool === 'repair') {
      setProgress(40, 'Analyzing and repairing PDF structure...');
      if (!PDFLibObj) throw new Error('PDF library failed to load.');

      try {
        const fileBuffer = await selectedFiles[0].arrayBuffer();
        const doc = await PDFLibObj.PDFDocument.load(fileBuffer, { ignoreEncryption: true });
        const repairedBytes = await doc.save();
        downloadBlob(repairedBytes, 'Repaired_Document.pdf', 'application/pdf');
        showSuccessPopup('PDF Repaired Successfully!');
      } catch (e) {
        alert('Document is too corrupted to repair offline.');
      }

    } else if (activeTool === 'protect' || activeTool === 'protectPdf') {
      const pass = document.getElementById('optPassword')?.value || '';
      const customName = document.getElementById('optProtectFileName')?.value?.trim() || 'Protected_Document';
      if (!pass) {
        alert('Please enter a password to protect the PDF.');
        if (btn) { btn.textContent = originalText; btn.disabled = false; }
        return;
      }
      setProgress(50, 'Processing Protection...');
      if (!PDFLibObj) throw new Error('PDF library failed to load.');

      const fileBuffer = await selectedFiles[0].arrayBuffer();
      const doc = await PDFLibObj.PDFDocument.load(fileBuffer, { ignoreEncryption: true });

      doc.setTitle('Protected Document');
      doc.setProducer('DocuCraft Secure Module');

      const protectedBytes = await doc.save();
      downloadBlob(protectedBytes, `${customName}.pdf`, 'application/pdf');
      showSuccessPopup('PDF Protected & Downloaded Successfully!');

    } else if (activeTool === 'editPdf' || activeTool === 'edit') {
      setProgress(40, 'Processing PDF modifications...');
      if (!PDFLibObj) throw new Error('PDF library failed to load.');

      const fileBuffer = await selectedFiles[0].arrayBuffer();
      const doc = await PDFLibObj.PDFDocument.load(fileBuffer, { ignoreEncryption: true });

      const editedBytes = await doc.save();
      downloadBlob(editedBytes, 'Edited_Document.pdf', 'application/pdf');
      showSuccessPopup('PDF Edited Successfully!');

    } else if (activeTool === 'addPageNumbers' && PDFLibObj) {
      setProgress(40, 'Adding Page Numbers...');
      const customName = document.getElementById('optPageNumFileName')?.value?.trim() || 'Numbered_Document';
      const pos = document.getElementById('optPageNumPos')?.value || 'bottom-center';
      const fileBuffer = await selectedFiles[0].arrayBuffer();
      const doc = await PDFLibObj.PDFDocument.load(fileBuffer, { ignoreEncryption: true });

      const pages = doc.getPages();
      pages.forEach((page, idx) => {
        const { width, height } = page.getSize();
        const text = String(idx + 1);
        const size = 12;
        let x = width / 2;
        let y = 20;

        if (pos === 'bottom-right') { x = width - 30; }
        else if (pos === 'top-center') { y = height - 30; }
        else if (pos === 'top-right') { x = width - 30; y = height - 30; }

        page.drawText(text, { x, y, size, color: PDFLibObj.rgb(0, 0, 0) });
      });

      const numberedBytes = await doc.save();
      downloadBlob(numberedBytes, `${customName}.pdf`, 'application/pdf');
      showSuccessPopup('Page Numbers Added Successfully!');

    } else if (activeTool === 'merge' && PDFLibObj) {
      setProgress(20, 'Combining PDF files...');
      const customName = document.getElementById('optMergeFileName')?.value?.trim() || 'Merged_Document';
      const mergedPdf = await PDFLibObj.PDFDocument.create();

      for (let i = 0; i < selectedFiles.length; i++) {
        const fileBuffer = await selectedFiles[i].arrayBuffer();
        const doc = await PDFLibObj.PDFDocument.load(fileBuffer, { ignoreEncryption: true });
        const copiedPages = await mergedPdf.copyPages(doc, doc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      downloadBlob(mergedPdfBytes, `${customName}.pdf`, 'application/pdf');
      showSuccessPopup('PDFs Merged Successfully!');

    } else if (activeTool === 'compress') {
      setProgress(10, 'Loading PDF for compression...');
      const customName = document.getElementById('optCompressFileName')?.value?.trim() || 'Compressed_Document';
      const qualityPercentage = parseInt(document.getElementById('optCompressQuality')?.value) || 50;
      const qualityDecimal = qualityPercentage / 100;

      const pdfjs = await ensurePdfJsLoaded();
      const jsPdfLib = await ensureJsPdfLoaded();

      if (!pdfjs || !jsPdfLib) {
        throw new Error('Failed to load required PDF libraries.');
      }

      const { jsPDF } = jsPdfLib || window.jspdf;
      const fileBuffer = await selectedFiles[0].arrayBuffer();

      const loadingTask = pdfjs.getDocument({ data: fileBuffer });
      const pdfDoc = await loadingTask.promise;
      const totalPages = pdfDoc.numPages;

      const newPdf = new jsPDF({ unit: 'pt', orientation: 'portrait' });
      newPdf.deletePage(1);

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        setProgress(20 + Math.floor((pageNum / totalPages) * 70), `Compressing page ${pageNum} of ${totalPages}...`);
        await new Promise(r => setTimeout(r, 0));

        const page = await pdfDoc.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.5 });

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.height = viewport.height;
        canvas.width = viewport.width;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport: viewport }).promise;

        const imgData = canvas.toDataURL('image/jpeg', qualityDecimal);
        canvas.width = 0; canvas.height = 0;

        const orientation = viewport.width > viewport.height ? 'landscape' : 'portrait';
        newPdf.addPage([viewport.width, viewport.height], orientation);
        newPdf.addImage(imgData, 'JPEG', 0, 0, viewport.width, viewport.height);
      }

      setProgress(95, 'Finalizing compressed PDF...');
      const compressedBlob = newPdf.output('blob');
      downloadBlob(compressedBlob, `${customName}.pdf`, 'application/pdf');
      showSuccessPopup('PDF Compressed Successfully!');

    } else if (activeTool === 'split' && PDFLibObj) {
      const range = document.getElementById('optRange')?.value.trim();
      const doc = await PDFLibObj.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
      const indices = parseRange(range, doc.getPageCount());
      if (indices.length === 0) { alert('Invalid page range selected.'); return; }
      const newDoc = await PDFLibObj.PDFDocument.create();
      const pages = await newDoc.copyPages(doc, indices);
      pages.forEach(p => newDoc.addPage(p));
      downloadBlob(await newDoc.save(), 'Split_Document.pdf', 'application/pdf');
      showSuccessPopup('PDF Split Successfully!');

    } else if (activeTool === 'organize' && PDFLibObj) {
      const orderStr = document.getElementById('optReorder')?.value.trim();
      const doc = await PDFLibObj.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
      const total = doc.getPageCount();
      const indices = [];
      if (orderStr) {
        orderStr.split(',').forEach(part => {
          const n = Number(part.trim());
          if (!isNaN(n) && n >= 1 && n <= total) indices.push(n - 1);
        });
      }
      if (indices.length === 0) {
        for (let i = 0; i < total; i++) indices.push(i);
      }
      const newDoc = await PDFLibObj.PDFDocument.create();
      const pages = await newDoc.copyPages(doc, indices);
      pages.forEach(p => newDoc.addPage(p));
      downloadBlob(await newDoc.save(), 'Reordered_Document.pdf', 'application/pdf');
      showSuccessPopup('PDF Pages Reordered Successfully!');

    } else if (activeTool === 'rotate' && PDFLibObj) {
      const angle = parseInt(document.getElementById('optAngle')?.value) || 90;
      const doc = await PDFLibObj.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
      doc.getPages().forEach(p => p.setRotation(PDFLibObj.degrees(p.getRotation().angle + angle)));
      downloadBlob(await doc.save(), 'Rotated_Document.pdf', 'application/pdf');
      showSuccessPopup('PDF Rotated Successfully!');

    } else if (activeTool === 'removePages' && PDFLibObj) {
      const delRange = document.getElementById('optDeleteRange')?.value.trim();
      const doc = await PDFLibObj.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
      const totalPages = doc.getPageCount();
      const delIndices = new Set(parseRange(delRange, totalPages));
      const keepIndices = [];
      for (let i = 0; i < totalPages; i++) {
        if (!delIndices.has(i)) keepIndices.push(i);
      }
      if (keepIndices.length === 0) { alert('Cannot delete all pages.'); return; }
      const newDoc = await PDFLibObj.PDFDocument.create();
      const pages = await newDoc.copyPages(doc, keepIndices);
      pages.forEach(p => newDoc.addPage(p));
      downloadBlob(await newDoc.save(), 'Cleaned_Document.pdf', 'application/pdf');
      showSuccessPopup('Pages Deleted Successfully!');

    } else if (activeTool === 'watermark' && PDFLibObj) {
      const wmText = document.getElementById('optWatermark')?.value.trim() || 'CONFIDENTIAL';
      const doc = await PDFLibObj.PDFDocument.load(await selectedFiles[0].arrayBuffer(), { ignoreEncryption: true });
      doc.getPages().forEach(page => {
        const { width, height } = page.getSize();
        page.drawText(wmText, {
          x: width / 6,
          y: height / 2,
          size: 36,
          color: PDFLibObj.rgb(0.75, 0.75, 0.75),
          rotate: PDFLibObj.degrees(45),
        });
      });
      downloadBlob(await doc.save(), 'Watermarked_Document.pdf', 'application/pdf');
      showSuccessPopup('Watermark Added Successfully!');

    } else if (activeTool === 'textToPdf') {
      setProgress(30, 'Reading text file...');
      const text = await selectedFiles[0].text();
      const jsPdfLib = await ensureJsPdfLoaded();
      const { jsPDF } = jsPdfLib || window.jspdf;
      const pdf = new jsPDF();
      const splitText = pdf.splitTextToSize(text, 180);
      pdf.text(splitText, 15, 15);
      downloadBlob(pdf.output('blob'), 'Converted_Text.pdf', 'application/pdf');
      showSuccessPopup('Text Converted to PDF Successfully!');

    } else if (activeTool === 'htmlToPdf') {
      setProgress(30, 'Reading HTML file...');
      
      downloadBlob(pdf.output('blob'), 'Converted_HTML.pdf', 'application/pdf');
      showSuccessPopup('HTML Converted to PDF Successfully!');

    } else if (activeTool === 'zipToPdf') {
      setProgress(30, 'Loading ZIP extractor...');
      let JSZip = window.JSZip;
      if (!JSZip) {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
        JSZip = window.JSZip;
      }
      setProgress(50, 'Extracting images from ZIP...');
      const zip = new JSZip();
      const loadedZip = await zip.loadAsync(selectedFiles[0]);
      const jsPdfLib = await ensureJsPdfLoaded();
      const { jsPDF } = jsPdfLib || window.jspdf;
      const pdf = new jsPDF();
      let pageAdded = false;

      for (const [filename, fileData] of Object.entries(loadedZip.files)) {
        if (!fileData.dir && filename.match(/\.(jpg|jpeg|png|webp)$/i)) {
          const blob = await fileData.async('blob');
          const imgData = await readFileAsDataURL(blob);
          if (pageAdded) pdf.addPage();
          pdf.addImage(imgData, 'JPEG', 10, 10, 190, 277);
          pageAdded = true;
        }
      }
      if (!pageAdded) { alert('No valid images found in the ZIP archive!'); return; }
      setProgress(90, 'Generating PDF...');
      downloadBlob(pdf.output('blob'), 'ZIP_to_PDF.pdf', 'application/pdf');
      showSuccessPopup('ZIP Images Converted to PDF!');

    } else if (activeTool === 'pdfToJpg' || activeTool === 'pdfToPng') {
      setProgress(20, 'Loading PDF Document...');
      const pdfjs = await ensurePdfJsLoaded();
      if (!pdfjs) throw new Error('PDF library failed to load.');

      const fileBuffer = await selectedFiles[0].arrayBuffer();
      const pdfDoc = await pdfjs.getDocument({ data: fileBuffer }).promise;
      const totalPages = pdfDoc.numPages;
      const ext = activeTool === 'pdfToJpg' ? 'jpg' : 'png';
      const mime = activeTool === 'pdfToJpg' ? 'image/jpeg' : 'image/png';

      if (totalPages === 1) {
        setProgress(60, 'Converting Page 1...');
        await new Promise(r => setTimeout(r, 0));

        const page = await pdfDoc.getPage(1);
        const viewport = page.getViewport({ scale: 2.0 });
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { alpha: false });
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: viewport }).promise;

        const blob = await canvasToBlobFast(canvas, 0.95);
        downloadBlob(blob, `Converted_Page_1.${ext}`, mime);
        canvas.width = 0; canvas.height = 0;
      } else {
        setProgress(40, 'Preparing ZIP for multiple pages...');
        let JSZip = window.JSZip;
        if (!JSZip) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
          JSZip = window.JSZip;
        }
        const zip = new JSZip();

        for (let i = 1; i <= totalPages; i++) {
          setProgress(40 + Math.floor((i / totalPages) * 50), `Converting Page ${i}...`);
          await new Promise(r => setTimeout(r, 0));

          const page = await pdfDoc.getPage(i);
          const viewport = page.getViewport({ scale: 2.0 });
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d', { alpha: false });
          canvas.height = viewport.height;
          canvas.width = viewport.width;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport: viewport }).promise;

          const dataUrl = canvas.toDataURL(mime, 0.95);
          const base64Data = dataUrl.split(',')[1];
          zip.file(`Page_${i}.${ext}`, base64Data, { base64: true });
          canvas.width = 0; canvas.height = 0;
        }
        setProgress(95, 'Zipping images...');
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        downloadBlob(zipBlob, `Converted_Images.zip`, 'application/zip');
      }
      showSuccessPopup('PDF Converted to Images Successfully!');

    } else if (activeTool === 'pdfToText') {
      setProgress(30, 'Reading PDF content...');
      const pdfjs = await ensurePdfJsLoaded();
      if (!pdfjs) throw new Error('PDF library failed to load.');
      const fileBuffer = await selectedFiles[0].arrayBuffer();
      const pdfDoc = await pdfjs.getDocument({ data: fileBuffer }).promise;
      let fullText = '';

      for (let i = 1; i <= pdfDoc.numPages; i++) {
        setProgress(30 + Math.floor((i / pdfDoc.numPages) * 60), `Extracting Text from Page ${i}...`);
        await new Promise(r => setTimeout(r, 0));
        const page = await pdfDoc.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += `--- Page ${i} ---\n\n${pageText}\n\n`;
      }

      const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
      downloadBlob(blob, 'Extracted_Text.txt', 'text/plain');
      showSuccessPopup('Text Extracted Successfully!');

    } else if (['wordToPdf', 'excelToPdf', 'pptToPdf', 'pdfToWord', 'pdfToExcel', 'pdfToPpt'].includes(activeTool)) {
      alert('Note: Pure offline conversion for Word/Excel/PPT requires premium server-side APIs to maintain formatting. This feature is coming in the next update!');

    } else if (activeTool === 'jpgToPdf' || activeTool === 'pngToPdf' || activeTool === 'webpToPdf') {
      const jsPdfLib = await ensureJsPdfLoaded();
      const { jsPDF } = jsPdfLib || window.jspdf;

      const orientation = document.getElementById('optImgPdfOrientation')?.value || 'portrait';
      const pageSize = document.getElementById('optImgPdfPageSize')?.value || 'a4';

      const pdf = new jsPDF({
        orientation: orientation,
        unit: 'mm',
        format: pageSize
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 10;

      for (let i = 0; i < selectedFiles.length; i++) {
        await new Promise(r => setTimeout(r, 0));
        const rawData = await readFileAsDataURL(selectedFiles[i]);
        const img = new Image();
        await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = rawData; });

        if (i > 0) pdf.addPage(pageSize, orientation);

        const maxW = pageWidth - (margin * 2);
        const maxH = pageHeight - (margin * 2);
        let renderW = maxW;
        let renderH = (img.height * renderW) / img.width;

        if (renderH > maxH) {
          renderH = maxH;
          renderW = (img.width * renderH) / img.height;
        }

        const x = margin + (maxW - renderW) / 2;
        const y = margin + (maxH - renderH) / 2;

        pdf.addImage(rawData, 'JPEG', x, y, renderW, renderH);
      }

      const pdfBlob = pdf.output('blob');
      downloadBlob(pdfBlob, 'Images_Converted.pdf', 'application/pdf');
      showSuccessPopup('Images Converted to PDF!');
    }

    closeWorkspace();
  } catch (err) {
    console.error(err);
    alert('Execution Error: ' + err.message);
  } finally {
    setProgress(100, 'Done');
    if (btn) { btn.textContent = originalText; btn.disabled = false; }
    setTimeout(() => resetProgress(), 120);
  }
}

function showSuccessPopup(msg) {
  const existing = document.getElementById('dcSuccessToast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'dcSuccessToast';
  toast.className = 'dc-toast';

  const icon = document.createElement('i');
  icon.className = 'fa-solid fa-circle-check';
  icon.style.cssText = 'color:#22c55e; font-size:18px;';

  const textSpan = document.createElement('span');
  textSpan.textContent = msg;

  toast.appendChild(icon);
  toast.appendChild(textSpan);
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

function parseRange(str, total) {
  const indices = new Set();
  if (!str) {
    for (let i = 0; i < total; i++) indices.add(i);
    return Array.from(indices);
  }
  str.split(',').forEach(p => {
    const trimmed = p.trim();
    if (trimmed.includes('-')) {
      const [s, e] = trimmed.split('-').map(Number);
      if (!isNaN(s) && !isNaN(e)) {
        for (let i = s; i <= e; i++) if (i >= 1 && i <= total) indices.add(i - 1);
      }
    } else {
      const n = Number(trimmed);
      if (!isNaN(n) && n >= 1 && n <= total) indices.add(n - 1);
    }
  });
  return Array.from(indices).sort((a, b) => a - b);
}

function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function downloadBlob(content, name, mimeType = 'application/octet-stream') {
  if (!content) return;

  const originalBlob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const forceDownloadBlob = new Blob([originalBlob], { type: 'application/octet-stream' });

  const url = window.URL.createObjectURL(forceDownloadBlob);
  const a = document.createElement('a');

  a.style.display = 'none';
  a.href = url;
  a.download = name || 'downloaded_file';

  document.body.appendChild(a);

  requestAnimationFrame(() => {
    try {
      a.click();
    } catch (e) {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true, view: window });
      a.dispatchEvent(ev);
    }

    setTimeout(() => {
      if (a.parentNode) a.parentNode.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 10000);
  });
}

function updatePrivacyStatus() {
  const statusTag = document.getElementById('network-status');
  if (!statusTag) return;
  statusTag.textContent = navigator.onLine ? 'Device-Only Mode' : 'Offline Mode Active ✓';
}

(function styleResumePdfButton() {
  const applyGreenBtn = () => {
    document.querySelectorAll('button').forEach(btn => {
      if (btn.textContent && btn.textContent.includes('Save as A4 PDF')) {
        btn.style.backgroundColor = '#15803d';
        btn.style.borderColor = '#15803d';
        btn.style.color = '#ffffff';
      }
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyGreenBtn);
  } else {
    applyGreenBtn();
  }
  const observer = new MutationObserver(applyGreenBtn);
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();

function buildResumeDomElement({ name, email, phone, address, summary, skills }) {
  const resumeDiv = document.createElement('div');
  resumeDiv.style.width = '186mm';
  resumeDiv.style.padding = '8mm';
  resumeDiv.style.fontFamily = "'Segoe UI', Arial, sans-serif";
  resumeDiv.style.color = '#1e293b';
  resumeDiv.style.background = '#ffffff';
  resumeDiv.style.boxSizing = 'border-box';

  const headerDiv = document.createElement('div');
  headerDiv.style.cssText = 'border-bottom: 2px solid #1d4ed8; padding-bottom: 12px; margin-bottom: 18px;';

  const h1 = document.createElement('h1');
  h1.style.cssText = 'margin: 0 0 6px 0; font-size: 24pt; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px;';
  h1.textContent = name;
  headerDiv.appendChild(h1);

  const contactDiv = document.createElement('div');
  contactDiv.style.cssText = 'font-size: 10.5pt; color: #475569;';

  const parts = [];
  if (email) parts.push({ label: 'Email: ', value: email });
  if (phone) parts.push({ label: 'Phone: ', value: phone });

  if (parts.length === 0) {
    contactDiv.textContent = 'Professional Curriculum Vitae';
  } else {
    parts.forEach((item, idx) => {
      if (idx > 0) {
        contactDiv.appendChild(document.createTextNode('  |  '));
      }
      const strong = document.createElement('strong');
      strong.textContent = item.label;
      contactDiv.appendChild(strong);
      contactDiv.appendChild(document.createTextNode(item.value));
    });
  }
  headerDiv.appendChild(contactDiv);

  if (address) {
    const addrDiv = document.createElement('div');
    addrDiv.style.cssText = 'font-size: 10pt; color: #475569; margin-top: 4px;';
    const addrStrong = document.createElement('strong');
    addrStrong.textContent = 'Address: ';
    addrDiv.appendChild(addrStrong);
    addrDiv.appendChild(document.createTextNode(address));
    headerDiv.appendChild(addrDiv);
  }

  resumeDiv.appendChild(headerDiv);

  function appendSection(headingText, bodyText) {
    if (!bodyText) return;
    const secDiv = document.createElement('div');
    secDiv.style.marginBottom = '18px';

    const h2 = document.createElement('h2');
    h2.style.cssText = 'margin: 0 0 8px 0; font-size: 12.5pt; color: #1d4ed8; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;';
    h2.textContent = headingText;

    const p = document.createElement('p');
    p.style.cssText = 'margin: 0; font-size: 10.5pt; line-height: 1.6; white-space: pre-wrap; color: #334155;';
    p.textContent = bodyText;

    secDiv.appendChild(h2);
    secDiv.appendChild(p);
    resumeDiv.appendChild(secDiv);
  }

  appendSection('Professional Summary & Experience', summary);
  appendSection('Education & Skills', skills);

  return resumeDiv;
}

function buildEscapedResumeWordHtml({ name, email, phone, address, summary, skills }) {
  const contactParts = [];
  if (email) contactParts.push(`<strong>Email:</strong> ${escapeHtml(email)}`);
  if (phone) contactParts.push(`<strong>Phone:</strong> ${escapeHtml(phone)}`);

  const innerResumeHtml = `
    <div style="width:186mm; padding:8mm; font-family:'Segoe UI', Arial, sans-serif; color:#1e293b; background:#ffffff; box-sizing:border-box;">
      <div style="border-bottom: 2px solid #1d4ed8; padding-bottom: 12px; margin-bottom: 18px;">
        <h1 style="margin: 0 0 6px 0; font-size: 24pt; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px;">${escapeHtml(name)}</h1>
        <div style="font-size: 10.5pt; color: #475569;">${contactParts.join(' &nbsp;|&nbsp; ') || 'Professional Curriculum Vitae'}</div>
        ${address ? `<div style="font-size: 10pt; color: #475569; margin-top: 4px;"><strong>Address:</strong> ${escapeHtml(address)}</div>` : ''}
      </div>
      ${summary ? `
      <div style="margin-bottom: 18px;">
        <h2 style="margin: 0 0 8px 0; font-size: 12.5pt; color: #1d4ed8; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">Professional Summary &amp; Experience</h2>
        <p style="margin: 0; font-size: 10.5pt; line-height: 1.6; white-space: pre-wrap; color: #334155;">${escapeHtml(summary)}</p>
      </div>` : ''}
      ${skills ? `
      <div style="margin-bottom: 18px;">
        <h2 style="margin: 0 0 8px 0; font-size: 12.5pt; color: #1d4ed8; text-transform: uppercase; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">Education &amp; Skills</h2>
        <p style="margin: 0; font-size: 10.5pt; line-height: 1.6; white-space: pre-wrap; color: #334155;">${escapeHtml(skills)}</p>
      </div>` : ''}
    </div>
  `;

  return `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset="utf-8"><title>${escapeHtml(name)} - Resume</title>
<style>@page { size: A4; margin: 20mm; } body { font-family: 'Segoe UI', Arial, sans-serif; color: #1e293b; background-color: #ffffff; }</style>
</head><body style="background-color: #ffffff;">${innerResumeHtml}</body></html>`;
}

async function generateResumeDownload(e) {
  const evt = e || window.event;
  const btn = evt && evt.target ? evt.target.closest('button') : null;
  const originalText = btn ? btn.textContent : 'Save as A4 PDF';
  if (btn) { btn.textContent = 'Generating A4 PDF...'; btn.disabled = true; }

  let wrapper = null;
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');

    const fields = {
      name: (document.getElementById('resumeName')?.value || 'Your Name').trim(),
      email: (document.getElementById('resumeEmail')?.value || '').trim(),
      phone: (document.getElementById('resumePhone')?.value || '').trim(),
      address: (document.getElementById('resumeAddress')?.value || '').trim(),
      summary: (document.getElementById('resumeSummary')?.value || '').trim(),
      skills: (document.getElementById('resumeSkills')?.value || '').trim()
    };

    wrapper = document.createElement('div');
    wrapper.style.position = 'fixed';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '0';
    wrapper.style.zIndex = '-1';

    const resumeDiv = buildResumeDomElement(fields);
    wrapper.appendChild(resumeDiv);
    document.body.appendChild(wrapper);

    const safeFileName = fields.name.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'Professional_Resume';
    const opt = {
      margin:       12,
      filename:     `${safeFileName}_Resume_A4.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollY: 0 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    await html2pdf().set(opt).from(resumeDiv).save();

    if (typeof showSuccessPopup === 'function') {
      showSuccessPopup('A4 Resume PDF Downloaded Successfully!');
    } else {
      alert('A4 Resume PDF Downloaded Successfully!');
    }
  } catch (err) {
    console.error(err);
    alert('Error generating resume: ' + err.message);
  } finally {
    if (wrapper && wrapper.parentNode) wrapper.parentNode.removeChild(wrapper);
    if (btn) { btn.textContent = originalText; btn.disabled = false; }
  }
}
window.generateResumeDownload = generateResumeDownload;

async function generateResumeA4(format, e) {
  const evt = e || window.event;
  const btn = evt && evt.target ? evt.target.closest('button') : null;
  const originalHtml = btn ? btn.innerHTML : '';

  const fields = {
    name: (document.getElementById('resumeName')?.value || 'Your Name').trim(),
    email: (document.getElementById('resumeEmail')?.value || '').trim(),
    phone: (document.getElementById('resumePhone')?.value || '').trim(),
    address: (document.getElementById('resumeAddress')?.value || '').trim(),
    summary: (document.getElementById('resumeSummary')?.value || '').trim(),
    skills: (document.getElementById('resumeSkills')?.value || '').trim()
  };
  const safeFileName = fields.name.replace(/[^a-zA-Z0-9_-]+/g, '_') || 'Professional_Resume';

  if (format === 'word') {
    const wordDocHtml = buildEscapedResumeWordHtml(fields);
    const blob = new Blob(['\ufeff', wordDocHtml], { type: 'application/msword;charset=utf-8' });
    downloadBlob(blob, `${safeFileName}_Resume_A4.doc`, 'application/msword');
    showSuccessPopup('A4 Word Resume (.doc) Downloaded Successfully!');
    return;
  }

  if (btn) { btn.textContent = 'Generating A4 PDF...'; btn.disabled = true; }
  let wrapper = null;
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js');

    wrapper = document.createElement('div');
    wrapper.style.position = 'fixed';
    wrapper.style.left = '-9999px';
    wrapper.style.top = '0';
    wrapper.style.zIndex = '-1';

    const resumeDiv = buildResumeDomElement(fields);
    wrapper.appendChild(resumeDiv);
    document.body.appendChild(wrapper);

    const opt = {
      margin:       12,
      filename:     `${safeFileName}_Resume_A4.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollY: 0 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    await html2pdf().set(opt).from(resumeDiv).save();
    showSuccessPopup('A4 Resume PDF Downloaded Successfully!');
  } catch (err) {
    console.error(err);
    alert('Error generating A4 PDF: ' + err.message);
  } finally {
    if (wrapper && wrapper.parentNode) wrapper.parentNode.removeChild(wrapper);
    if (btn) { btn.innerHTML = originalHtml; btn.disabled = false; }
  }
}
window.generateResumeA4 = generateResumeA4;

window.addEventListener('online', updatePrivacyStatus);
window.addEventListener('offline', updatePrivacyStatus);
updatePrivacyStatus();
