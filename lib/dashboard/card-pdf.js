// Two-page CR80 PDF (85.6 × 54 mm) from the card faces already on the page.
// modern-screenshot and jsPDF load only when Download PDF is pressed, so the
// card view itself stays a light page. The capture uses the browser's own
// renderer, so the PDF matches the card on screen.

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForCard(root) {
  const started = Date.now();
  while (Date.now() - started < 4000) {
    const imgs = Array.from(root.querySelectorAll('img'));
    const pending = root.querySelector('.ih-qr-missing');
    const fontsReady = !document.fonts || document.fonts.status === 'loaded';
    const ready = fontsReady && !pending && imgs.every((img) => img.complete && img.naturalWidth > 0);
    if (ready) return;
    await sleep(40);
  }
}

export async function downloadCardPdf(root, filename) {
  if (!root) throw new Error('Card is not on the page.');
  const faces = Array.from(root.querySelectorAll('.idcard-haris'));
  if (!faces.length) throw new Error('Card is not on the page.');
  await waitForCard(root);
  const [{ domToPng }, { jsPDF }] = await Promise.all([
    import('modern-screenshot'),
    import('jspdf'),
  ]);
  // The title uses Roboto Condensed. Pass only that face so the capture
  // draws the same letters as the screen, without fetching every stylesheet.
  let fontCss = '';
  try {
    const res = await fetch('/fonts/roboto-condensed-900.woff2');
    const bytes = new Uint8Array(await res.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    fontCss = '@font-face{font-family:"Roboto Condensed";font-style:normal;font-weight:900;src:url(data:font/woff2;base64,' + btoa(binary) + ') format("woff2");}';
  } catch { /* the capture still uses whatever face the browser already has */ }
  // jsPDF treats a custom format as portrait and swaps it when orientation
  // is landscape, which is what makes the page 85.6 mm wide by 54 mm tall.
  const pdf = new jsPDF({ unit: 'mm', format: [85.6, 54], orientation: 'landscape' });
  for (let i = 0; i < faces.length; i += 1) {
    const face = faces[i];
    const ratio = Math.min(7, Math.max(3, 2024 / (face.offsetWidth || 324)));
    const url = await domToPng(face, {
      scale: ratio,
      backgroundColor: '#ffffff',
      font: fontCss ? { cssText: fontCss } : false,
    });
    if (i > 0) pdf.addPage([85.6, 54], 'landscape');
    pdf.addImage(url, 'PNG', 0, 0, 85.6, 54, 'card-face-' + i, 'FAST');
  }
  pdf.save(filename || 'gti-operator-card.pdf');
}
