/**
 * Google Apps Script para contador 100% global en Google Sheets ("EVEA Contador de Visitas DB").
 * 1. En tu hoja de cálculo, creá una pestaña llamada "Visitas" con encabezados:
 *    Columna A: clave | Columna B: visitas | Columna C: ultima_visita
 * 2. Pegá este código en Extensiones > Apps Script.
 * 3. Implementá como Aplicación web:
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 * 4. Copiá la URL /exec y pegala en DRIVE_COUNTER_API_URL dentro de js/app.js.
 */
function doGet(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const params = (e && e.parameter) || {};
    const clave = String(params.clave || 'evea-control-carga').trim() || 'evea-control-carga';
    const action = String(params.action || 'hit').trim().toLowerCase();

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Visitas');
    if (!sheet) {
      sheet = ss.insertSheet('Visitas');
      sheet.appendRow(['clave', 'visitas', 'ultima_visita']);
    }

    const lastRow = sheet.getLastRow();
    let targetRow = -1;
    let currentVisits = 0;

    if (lastRow >= 2) {
      const keys = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < keys.length; i++) {
        if (String(keys[i][0]).trim() === clave) {
          targetRow = i + 2;
          currentVisits = Number(sheet.getRange(targetRow, 2).getValue()) || 0;
          break;
        }
      }
    }

    const nextVisits = action === 'read' ? currentVisits : currentVisits + 1;
    const now = new Date();

    if (targetRow === -1) {
      sheet.appendRow([clave, nextVisits, now]);
    } else if (action !== 'read') {
      sheet.getRange(targetRow, 2).setValue(nextVisits);
      sheet.getRange(targetRow, 3).setValue(now);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, clave: clave, visitas: nextVisits, count: nextVisits }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
