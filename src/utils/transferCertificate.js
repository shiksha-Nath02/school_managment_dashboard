// =============================================================================
// TRANSFER CERTIFICATE GENERATOR
// Builds a printable CBSE-style Transfer Certificate for one student and opens
// it in a new tab for Print / Save as PDF. Print-only (nothing is stored).
//
// Layout follows the school's sample: ~6cm blank top margin (for the pre-printed
// letterhead), centered "TRANSFER CERTIFICATE" title, Serial/Pen/Admission
// numbers, 14 numbered fields, and a three-signature footer.
// =============================================================================

function esc(v) {
  if (v === null || v === undefined) return '';
  return String(v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function fmtDateDMY(d) {
  if (!d) return '';
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return esc(d);
  const dd = String(dt.getDate()).padStart(2, '0');
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${dt.getFullYear()}`;
}

// --- Date → words (e.g. 02/03/2010 → "Two March Two Thousand Ten") -----------
const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen',
  'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December'];

function twoDigitWords(n) {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10), o = n % 10;
  return TENS[t] + (o ? ' ' + ONES[o] : '');
}
function yearWords(y) {
  // 2010 → "Two Thousand Ten"; 1998 → "Nineteen Ninety Eight"
  if (y >= 2000 && y < 2100) {
    const rem = y - 2000;
    return 'Two Thousand' + (rem ? ' ' + twoDigitWords(rem) : '');
  }
  if (y >= 1900 && y < 2000) {
    return 'Nineteen ' + (twoDigitWords(y - 1900) || 'Hundred');
  }
  return String(y);
}
export function dateInWords(d) {
  if (!d) return '';
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return '';
  return `${twoDigitWords(dt.getDate())} ${MONTHS[dt.getMonth()]} ${yearWords(dt.getFullYear())}`;
}

// Fields as they appear on the certificate (8 = board exam, 11 = fee concession
// are intentionally omitted per the school's spec, so these renumber 1..14).
const FIELD_DEFS = [
  { key: 'studentName',   label: "Student's Name" },
  { key: 'motherName',    label: "Mother's Name" },
  { key: 'fatherName',    label: "Father's Name" },
  { key: 'dob',           label: 'Date of birth (according to admission & withdrawal register)', dual: true },
  { key: 'nationality',   label: 'Nationality' },
  { key: 'firstAdmission',label: 'Date of first admission in the school with class' },
  { key: 'lastClass',     label: 'Class in which the pupil last studied' },
  { key: 'promotion',     label: 'Whether qualified for promotion to the higher class' },
  { key: 'duesPaid',      label: 'Month upto which the pupil has paid school dues' },
  { key: 'activities',    label: 'Games played or extra co-curricular activities in which the pupil took part' },
  { key: 'conduct',       label: 'General conduct' },
  { key: 'issueDate',     label: 'Date of issue of the certificate' },
  { key: 'reason',        label: 'Reason for leaving the school' },
  { key: 'remarks',       label: 'Any other remarks' },
];

const STYLES = `
  * { box-sizing: border-box; }
  body { font-family: 'Times New Roman', Georgia, serif; margin: 0; color: #111; background: #f3f4f6; }
  .toolbar { position: sticky; top: 0; background: #5B3A8C; color: #fff; padding: 12px 20px;
             display: flex; gap: 12px; align-items: center; justify-content: space-between; }
  .toolbar button { background: #fff; color: #5B3A8C; border: 0; border-radius: 8px;
             padding: 8px 18px; font-size: 14px; font-weight: 700; cursor: pointer; }
  .toolbar .hint { font-size: 12px; opacity: .9; }
  .sheet { max-width: 210mm; margin: 16px auto; }
  .tc { background: #fff; border: 1px solid #333; width: 210mm; min-height: 297mm;
        padding: 14mm; margin: 0 auto 16px; }
  .letterhead-gap { height: 6cm; }            /* blank space for the pre-printed letterhead */
  .tc-title { text-align: center; font-size: 22pt; font-weight: 700; letter-spacing: 1px;
              text-decoration: underline; margin: 0 0 14px; }
  .nos { display: flex; justify-content: space-between; font-size: 12pt; margin-bottom: 10px; }
  .nos .l div, .nos .r div { margin: 2px 0; }
  .b { font-weight: 700; }
  table.fields { width: 100%; border-collapse: collapse; font-size: 12.5pt; }
  table.fields td { vertical-align: top; padding: 5px 4px; }
  td.sno { width: 26px; }
  td.lbl { width: 56%; }
  td.sub { font-size: 10pt; color: #333; }
  td.colon { width: 14px; text-align: center; }
  td.val { font-weight: 700; }
  .dual-row td { padding-top: 0; }
  .signs { display: flex; justify-content: space-between; margin-top: 60px; }
  .signs .s { width: 30%; text-align: center; font-size: 12pt; }
  .signs .s .line { border-top: 1px solid #333; margin-bottom: 4px; padding-top: 2px; }
  @media print {
    body { background: #fff; }
    .toolbar { display: none; }
    .sheet { margin: 0; max-width: none; }
    .tc { width: 100%; min-height: 272mm; margin: 0; padding: 12mm; border: none;
          page-break-after: always; }
    @page { size: A4; margin: 10mm; }
  }
`;

function row(def, i, data) {
  const v = data[def.key];
  if (def.dual) {
    const words = data.dobWords || dateInWords(data.dobRaw) || '';
    return `
      <tr>
        <td class="sno">${i}.</td>
        <td class="lbl">${esc(def.label)}<div class="sub">(in Figures)</div></td>
        <td class="colon">:</td>
        <td class="val">${esc(v)}</td>
      </tr>
      <tr class="dual-row">
        <td></td><td class="lbl"><div class="sub">(In Words)</div></td>
        <td class="colon">:</td>
        <td class="val">${esc(words)}</td>
      </tr>`;
  }
  return `
    <tr>
      <td class="sno">${i}.</td>
      <td class="lbl">${esc(def.label)}</td>
      <td class="colon">:</td>
      <td class="val">${esc(v)}</td>
    </tr>`;
}

export function buildTransferCertificateHtml(data, meta = {}) {
  const rows = FIELD_DEFS.map((d, idx) => row(d, idx + 1, data)).join('');
  const title = `Transfer Certificate — ${data.studentName || ''}`;
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${esc(title)}</title>
  <style>${STYLES}</style>
</head>
<body>
  <div class="toolbar">
    <span>${esc(title)}</span>
    <span class="hint">Use "Save as PDF" in the print dialog to download.</span>
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="sheet">
    <section class="tc">
      <div class="letterhead-gap"></div>
      <h1 class="tc-title">TRANSFER CERTIFICATE</h1>
      <div class="nos">
        <div class="l">
          <div><span class="b">Serial No.:</span> ${esc(data.serialNo)}</div>
          <div><span class="b">Pen No.:</span> ${esc(data.penNo)}</div>
        </div>
        <div class="r">
          <div><span class="b">Admission No.:</span> ${esc(data.admissionNo)}</div>
        </div>
      </div>
      <table class="fields"><tbody>${rows}</tbody></table>
      <div class="signs">
        <div class="s"><div class="line"></div>Prepared By</div>
        <div class="s"><div class="line"></div>Principal / HM</div>
        <div class="s"><div class="line"></div>Education Officer</div>
      </div>
    </section>
  </div>
</body>
</html>`;
}

export function printTransferCertificate(data, meta = {}) {
  const html = buildTransferCertificateHtml(data, meta);
  const w = window.open('', '_blank');
  if (!w) { alert('Please allow pop-ups to open the certificate.'); return; }
  w.document.open();
  w.document.write(html);
  w.document.close();
  w.focus();
}

export default { buildTransferCertificateHtml, printTransferCertificate, dateInWords, fmtDateDMY };
