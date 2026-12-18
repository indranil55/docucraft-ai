// DocuCraftAI - Main Core, Access Lock Controller & Tool Handlers

window.addEventListener('offline', () => {
  console.warn('Offline: local tools work; Firebase RTDB sync paused.');
});

function safeFirebaseInit(initFn) {
  if (!navigator.onLine) return;
  try {
    initFn();
  } catch (err) {
    console.warn('Firebase init skipped:', err?.message || err);
  }
}

function closeAllOpenModals() {
  let modalWasClosed = false;

  const selectors = [
    '#workspaceOverlay',
    '#smartAiChatModal',
    '#resumeMakerModal',
    '.calc-modal',
    '.modal',
    '.popup-overlay'
  ];

  document.querySelectorAll(selectors.join(',')).forEach((modal) => {
    if (!modal) return;
    const display = window.getComputedStyle(modal).display;
    if (display === 'flex' || display === 'block' || modal.classList.contains('open')) {
      modal.style.display = 'none';
      modal.classList.remove('open', 'active');
      modalWasClosed = true;
    }
  });

  if (typeof closeWorkspace === 'function') {
    try {
      closeWorkspace();
    } catch (e) {}
  }

  if (modalWasClosed) {
    if (typeof unlockPageScroll === 'function') {
      unlockPageScroll();
    } else {
      document.body.style.overflow = '';
    }
    document.body.classList.remove('modal-open');
  }

  if (window.location.hash || window.location.href.includes('#')) {
    try {
      history.replaceState(null, '', window.location.pathname);
    } catch (e) {}
  }

  return modalWasClosed;
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('DocuCraftAI Main Script Initialized.');
  initCategoryFilter();
  initDropzoneHandlers();

  if (typeof updateHeaderAuthUI === 'function') {
    safeFirebaseInit(() => updateHeaderAuthUI());
  }

  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-modal], .modal-close, .close-modal');
    if (!closeBtn) return;

    const modal = closeBtn.closest(
      '#resumeMakerModal, #smartAiChatModal, #workspaceOverlay, .calc-modal, .modal, .popup-overlay'
    );
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('open', 'active');
      document.body.classList.remove('modal-open');
      document.body.style.overflow = '';
    }
  });

  window.addEventListener('popstate', () => {
    closeAllOpenModals();
  });
});

function initCategoryFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const currentBtn = e.currentTarget || btn;
      buttons.forEach((b) => b.classList.remove('active'));
      currentBtn.classList.add('active');
    });
  });
}

function filterCategory(cat) {
  const cards = document.querySelectorAll('.tool-card');
  cards.forEach((card) => {
    const matches = cat === 'all' || card.getAttribute('data-cat') === cat;
    card.style.display = matches ? 'flex' : 'none';
  });
}

function handleSelectedFiles(fileList, fileInput) {
  if (!checkUserAccess(typeof activeTool !== 'undefined' ? activeTool : '')) return;
  const files = fileList ? Array.from(fileList) : [];
  if (files.length === 0) return;

  window.selectedFiles = Array.isArray(window.selectedFiles) ? window.selectedFiles : [];

  if (fileInput && fileInput.hasAttribute('multiple')) {
    const uniqueFiles = files.filter(
      (nf) => !window.selectedFiles.some((sf) => sf.name === nf.name && sf.size === nf.size)
    );
    window.selectedFiles = [...window.selectedFiles, ...uniqueFiles];
  } else {
    window.selectedFiles = files;
  }

  if (typeof renderFileList === 'function') renderFileList();
  triggerFileSuccessAnimation(`${window.selectedFiles.length} file(s) selected`);
}

function initDropzoneHandlers() {
  const dropzone = document.getElementById('wsDropzone');
  const fileInput = document.getElementById('wsFileInput');
  if (!dropzone || !fileInput) return;

  ['dragenter', 'dragover'].forEach((eventName) => {
    dropzone.addEventListener(
      eventName,
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('dragover');
      },
      false
    );
  });

  ['dragleave', 'drop'].forEach((eventName) => {
    dropzone.addEventListener(
      eventName,
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('dragover');
      },
      false
    );
  });

  dropzone.addEventListener('drop', (e) => {
    handleSelectedFiles(e.dataTransfer?.files, fileInput);
  });

  fileInput.addEventListener('change', (e) => {
    handleSelectedFiles(e.target?.files, fileInput);
  });
}

function triggerFileSuccessAnimation(msg) {
  const dropText = document.getElementById('wsDropText');
  const dropzone = document.getElementById('wsDropzone');

  if (dropzone && dropText) {
    dropzone.classList.add('dropzone-success');
    dropText.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981; margin-right: 6px;"></i> ${msg}`;
    setTimeout(() => {
      dropzone.classList.remove('dropzone-success');
    }, 1500);
  }
}

function checkUserAccess() {
  return true;
}

const originalLaunchTool = window.launchTool;

function handleBackdropClick(event) {
  if (event.target && event.target.id === 'workspaceOverlay') {
    event.stopPropagation();
    event.preventDefault();
    return false;
  }
}

function openSmartAiChat() {
  if (!checkUserAccess('aiChat')) return;
  const modal = document.getElementById('smartAiChatModal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.classList.add('modal-open');
    try {
      const chatStateUrl = `${window.location.pathname}#tool-aiChat`;
      history.pushState({ modalOpen: true }, '', chatStateUrl);
    } catch (e) {}
  }
}

function closeSmartAiChat() {
  const modal = document.getElementById('smartAiChatModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open', 'active');
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    try {
      history.replaceState(null, '', window.location.pathname);
    } catch (e) {}
  }
}

function closeResumeMakerModal() {
  const modal = document.getElementById('resumeMakerModal');
  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('open', 'active');
  }
  document.body.classList.remove('modal-open');
  document.body.style.overflow = '';
}

if (typeof window.openResumeMakerModal !== 'function') {
  window.openResumeMakerModal = function () {
    const modal = document.getElementById('resumeMakerModal');
    if (modal) {
      document.body.classList.add('modal-open');
      if (typeof showModal === 'function') {
        showModal('resumeMakerModal');
      } else {
        modal.style.display = 'flex';
      }
      return;
    }

    if (typeof launchTool === 'function') {
      launchTool('resume-maker');
      return;
    }

    alert('Resume Maker is currently unavailable. Please check the modal setup.');
  };
}
