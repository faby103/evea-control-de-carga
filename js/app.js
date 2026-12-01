 async function extractTextFromPdfWithPdfJs(file, onStatus) {
  const pdfjsLib = window.pdfjsLib || (typeof pdfjsLib !== 'undefined' ? pdfjsLib : null);
  if (!pdfjsLib || typeof pdfjsLib.getDocument !== 'function') {
    return { text: '', canvases: [] };
  }

  if (pdfjsLib.GlobalWorkerOptions && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;
  const maxPages = Math.min(pdfDoc.numPages || 1, 5);
  const pageTexts = [];
  const canvases = [];

  for (let p = 1; p <= maxPages; p++) {
    if (onStatus) onStatus(`Leyendo PDF (página ${p} de ${maxPages})...`);
    const page = await pdfDoc.getPage(p);
    const textContent = await page.getTextContent();
    const items = Array.isArray(textContent.items) ? textContent.items : [];

    const linesMap = new Map();
    items.forEach(item => {
      const str = String(item.str || '').trim();
      if (!str) return;
      const tr = item.transform || [1, 0, 0, 1, 0, 0];
      const yKey = Math.round(tr[5] / 4) * 4;
      if (!linesMap.has(yKey)) linesMap.set(yKey, []);
      linesMap.get(yKey).push({ x: tr[4], str });
    });

    const sortedY = [...linesMap.keys()].sort((a, b) => b - a);
    const pageLines = sortedY.map(y =>
      linesMap.get(y)
        .sort((a, b) => a.x - b.x)
        .map(part => part.str)
        .join(' ')
    );
    pageTexts.push(pageLines.join('\n'));

    const viewport = page.getViewport({ scale: 1.8 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      await page.render({ canvasContext: ctx, viewport }).promise;
      canvases.push(canvas);
    }
  }

  return {
    text: pageTexts.join('\n').trim(),
    canvases
  };
}

async function runOcrOnSource(source, onStatus) {
  if (typeof Tesseract === 'undefined') {
    throw new Error('No se pudo cargar Tesseract.js en el navegador.');
  }

  const worker = await Tesseract.createWorker('spa', 1, {
    logger: m => {
      if (m.status === 'recognizing text' && typeof m.progress === 'number' && onStatus) {
        onStatus(`Analizando factura con OCR... ${Math.round(m.progress * 100)}%`);
      }
    }
  });

  try {
    const { data } = await worker.recognize(source);
    return (data && data.text) || '';
  } finally {
    await worker.terminate();
  }
}

function renderBillCandidates(found, statusEl, candidatesEl, rawEl, extractedText) {
  if (rawEl) rawEl.textContent = extractedText.trim() || '(Sin texto legible)';
  candidatesEl.innerHTML = '';

  if (!found.length) {
    statusEl.textContent = 'No se detectó un valor claro por kWh. Revisá el texto detectado o cargá el importe manualmente.';
    return;
  }

  const best = found[0];
  applyDetectedKwhPrice(best.value);
  statusEl.textContent = `Detectado: $ ${best.value.toLocaleString('es-AR')} / kWh (${best.label}). Verificá el importe antes de calcular.`;

  found.slice(0, 5).forEach((cand, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `bill-cand-btn${idx === 0 ? ' is-active' : ''}`;
    btn.dataset.val = String(cand.value);
    btn.textContent = `$ ${cand.value.toLocaleString('es-AR')} / kWh`;
    btn.title = cand.label;
    btn.addEventListener('click', () => {
      applyDetectedKwhPrice(cand.value);
      statusEl.textContent = `Seleccionado: $ ${cand.value.toLocaleString('es-AR')} / kWh (${cand.label}).`;
    });
    candidatesEl.appendChild(btn);
  });
}

function initBillScanner() {
  const scanBtn = document.getElementById('scanBillBtn');
  const pdfBtn = document.getElementById('scanBillPdfBtn');
  const fileInput = document.getElementById('billFileInput');
  const pdfInput = document.getElementById('billPdfInput');
  const panel = document.getElementById('billScanPanel');
  const statusEl = document.getElementById('billScanStatus');
  const candidatesEl = document.getElementById('billScanCandidates');
  const rawEl = document.getElementById('billOcrRaw');

  if (!scanBtn || !fileInput || !panel || !statusEl || !candidatesEl) return;

  const setButtonsDisabled = disabled => {
    scanBtn.disabled = disabled;
    if (pdfBtn) pdfBtn.disabled = disabled;
  };

  scanBtn.addEventListener('click', () => {
    fileInput.value = '';
    fileInput.click();
  });

  if (pdfBtn && pdfInput) {
    pdfBtn.addEventListener('click', () => {
      pdfInput.value = '';
      pdfInput.click();
    });
  }

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;

    panel.hidden = false;
    candidatesEl.innerHTML = '';
    if (rawEl) rawEl.textContent = '';
    setButtonsDisabled(true);
    statusEl.textContent = 'Leyendo foto de factura con OCR (español)...';

    try {
      const ocrText = await runOcrOnSource(file, msg => {
        statusEl.textContent = msg;
      });
      const found = extractKwhCandidatesFromBillText(ocrText);
      renderBillCandidates(found, statusEl, candidatesEl, rawEl, ocrText);
    } catch (err) {
      statusEl.textContent = `Error al leer la factura: ${err && err.message ? err.message : 'intentá de nuevo'}.`;
    } finally {
      setButtonsDisabled(false);
    }
  });

  if (pdfInput) {
    pdfInput.addEventListener('change', async () => {
      const file = pdfInput.files && pdfInput.files[0];
      if (!file) return;

      panel.hidden = false;
      candidatesEl.innerHTML = '';
      if (rawEl) rawEl.textContent = '';
      setButtonsDisabled(true);
      statusEl.textContent = 'Extrayendo texto de factura PDF...';

      try {
        const pdfData = await extractTextFromPdfWithPdfJs(file, msg => {
          statusEl.textContent = msg;
        });

        let textUsed = pdfData.text || '';
        let found = extractKwhCandidatesFromBillText(textUsed);

        if ((!textUsed || textUsed.length < 25 || !found.length) && pdfData.canvases.length > 0) {
          const ocrParts = [];
          for (let i = 0; i < pdfData.canvases.length; i++) {
            const pageOcr = await runOcrOnSource(pdfData.canvases[i], msg => {
              statusEl.textContent = `${msg} (pág. ${i + 1}/${pdfData.canvases.length})`;
            });
            if (pageOcr.trim()) ocrParts.push(pageOcr.trim());
          }
          const combinedOcr = ocrParts.join('\n\n');
          const ocrFound = extractKwhCandidatesFromBillText(combinedOcr);
          if (ocrFound.length || !textUsed) {
            textUsed = combinedOcr || textUsed;
            found = ocrFound.length ? ocrFound : found;
          }
        }

        renderBillCandidates(found, statusEl, candidatesEl, rawEl, textUsed);
      } catch (err) {
        statusEl.textContent = `Error al leer el PDF: ${err && err.message ? err.message : 'intentá de nuevo'}.`;
      } finally {
        setButtonsDisabled(false);
      }
    });
  }
}
