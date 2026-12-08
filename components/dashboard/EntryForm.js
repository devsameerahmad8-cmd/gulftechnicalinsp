'use client';
import { useEffect, useRef, useState } from 'react';
import { loadCompanies, loadInspectors, addCompany, addInspector } from '../../lib/dashboard/store';
import { getSession } from '../../lib/dashboard/session';
import { CardView, CardBackView } from './Outputs';

const CITIES = ['Dammam', 'Riyadh', 'Jeddah', 'Jubail', 'Neom', 'Jizan', 'RedSea'];

// Trade / operator options researched from the reference system's
// Neom employee records (40 distinct types) plus its training headings.
// 'Welding' is included because Sameer asked to change Bulldozer to Welding.
const TRADES = [
  'Asphalt Paver Operator', 'Backhoe Loader Operator', 'Boom Truck Operator',
  'Bulldozer Operator', 'Confined Space Attendant', 'Confined Space Blaster',
  'Confined Space Fire Watcher', 'Confined Space Gas Tester',
  'Confined Space Rescue and SCBA', 'Cutting Machine Operator',
  'Defensive Driving', 'Drilling Rig Machine Operator', 'Dump Truck Operator',
  'Excavator Operator', 'Fire Watcher', 'First Aider', 'Flagman',
  'Grader Operator', 'GRC Spray Applicator', 'Health & Safety Courses',
  'Lifting Training', 'Liquid Spraying Operator', 'Manlift Operator',
  'MEWP Operator', 'Mixer Operator', 'Mobile Crane Operator',
  'NDT Training', 'Operator Training & Certification', 'Personal Certifications',
  'Pneumatic Tyre Roller Operator', 'QHSE Training', 'Rigger Level III',
  'Rigging Training', 'Roller Compactor Operator',
  'Scaffolding Erector and Dismantler', 'Scaffolding Supervisor',
  'Ship Crane and Mobile Crane Operator', 'Skid Loader Operator',
  'Thread Machine Operator', 'Trailer Driver', 'Train the Trainer',
  'Truck Operator', 'Water Tanker Operator', 'Welder', 'Welding',
  'Welding Qualifications', 'Wheel Loader Operator', 'Work at Height',
  'Work Permit Coordinator', 'Work Permit Receiver',
];

/**
 * Shared entry form for New Entry and Edit.
 * Company and Examiner are dropdowns with an inline "add new" option,
 * exactly like the reference system's Company dropdown (+ Add Company).
 */
export default function EntryForm({ initial, submitLabel, onSubmit }) {
  const defaults = {
    name: '', iqama: '', employeeNo: 'NA', company: '', companyShort: '', trade: '',
    certNo: '', stickerNo: '', referenceId: '',
    issueDate: '', expiryDate: '', examiner: 'Mehtab Ur Rahman', city: 'Dammam',
    modelLevel: '', photo: null, examinerSignature: '', createdBy: '',
  };
  const [form, setForm] = useState(() => {
    const remembered = typeof window !== 'undefined' ? (window.localStorage.getItem('gti-created-by') || '') : '';
    return { ...defaults, ...(initial || {}), createdBy: ((initial || {}).createdBy || remembered) };
  });
  const [companies, setCompanies] = useState([]);
  const [inspectors, setInspectors] = useState([]);
  const [newCompany, setNewCompany] = useState('');
  const [newInspector, setNewInspector] = useState('');
  const [showCompany, setShowCompany] = useState(false);
  const [showInspector, setShowInspector] = useState(false);
  const [photoMsg, setPhotoMsg] = useState('');
  const [sigMsg, setSigMsg] = useState('');
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState('');
  const cardRef = useRef(null);
  // Double-click guard: while a save is in flight the button is disabled,
  // so one entry can never be saved twice (that made a duplicate card).
  const [saving, setSaving] = useState(false);
  // An employee is signed in under their own login name: "Created by" is
  // locked to that name, so their cards always land under them in the CEO
  // dashboard. The CEO still types the name by hand.
  const [lockedBy, setLockedBy] = useState(null);

  useEffect(() => {
    getSession().then((s) => {
      if (s && s.role === 'employee') {
        setLockedBy(s.name);
        setForm((f) => ({ ...f, createdBy: s.name }));
      }
    });
  }, []);
  // A trade that is not in the list (e.g. typed before the dropdown
  // existed) opens with the custom-trade box shown, so it is never lost.
  const [showTrade, setShowTrade] = useState(() => {
    const t = (initial || {}).trade || '';
    return t !== '' && !TRADES.includes(t);
  });

  useEffect(() => {
    loadCompanies().then(setCompanies);
    loadInspectors().then(setInspectors);
  }, []);

  function set(key, v) { setForm((f) => ({ ...f, [key]: v })); }

  // Operator photo: small files are stored as-is; larger ones are
  // downscaled in the browser to max 300px wide (JPEG) so the data URL
  // stays small enough to fit in the Firestore record.
  function onPhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setPhotoMsg('Please choose an image file.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      if (file.size <= 200 * 1024) { set('photo', dataUrl); setPhotoMsg(''); return; }
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 300 / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        set('photo', canvas.toDataURL('image/jpeg', 0.85));
        setPhotoMsg('Photo resized to fit the card.');
      };
      img.onerror = () => setPhotoMsg('Could not read that image.');
      img.src = dataUrl;
    };
    reader.onerror = () => setPhotoMsg('Could not read that image.');
    reader.readAsDataURL(file);
  }

  function onSignature(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setSigMsg('Please choose an image file.'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 480 / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        set('examinerSignature', canvas.toDataURL('image/png'));
        setSigMsg(scale < 1 ? 'Signature resized to fit the card.' : '');
      };
      img.onerror = () => setSigMsg('Could not read that image.');
      img.src = dataUrl;
    };
    reader.onerror = () => setSigMsg('Could not read that image.');
    reader.readAsDataURL(file);
  }

  const previewRec = { ...form, employeeNo: form.employeeNo || 'NA' };

  async function downloadPdf() {
    if (pdfBusy) return;
    setPdfBusy(true);
    setPdfMsg('');
    try {
      const { downloadCardPdf } = await import('../../lib/dashboard/card-pdf');
      const code = (form.certNo || 'card').replace(/[^\w.-]+/g, '');
      await downloadCardPdf(cardRef.current, 'gti-card-' + code + '.pdf');
      setPdfMsg('PDF downloaded — front, then back.');
    } catch (err) {
      setPdfMsg('Could not build the PDF. ' + ((err && err.message) || 'Use Print on the saved card if this keeps happening.'));
    }
    setPdfBusy(false);
  }

  function submit(e) {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    const payload = lockedBy ? { ...form, createdBy: lockedBy } : form;
    try { window.localStorage.setItem('gti-created-by', (payload.createdBy || '').trim()); } catch { /* ignore */ }
    try {
      const r = onSubmit(payload);
      if (r && typeof r.then === 'function') r.catch(() => setSaving(false));
    } catch { setSaving(false); }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Full Name *
        <input type="text" required value={form.name} onChange={(e) => set('name', e.target.value)} />
      </label>
      <label>Iqama / Passport / ID No. *
        <input type="text" required value={form.iqama} onChange={(e) => set('iqama', e.target.value)} />
      </label>
      <label>Employee No.
        <input type="text" value={form.employeeNo} onChange={(e) => set('employeeNo', e.target.value)} />
      </label>
      <label>Operator / Trade *
        <select required value={TRADES.includes(form.trade) ? form.trade : (form.trade ? '__custom__' : '')} onChange={(e) => {
          if (e.target.value === '__add__' || e.target.value === '__custom__') { setShowTrade(true); return; }
          setShowTrade(false); set('trade', e.target.value);
        }}>
          <option value="">— Select trade —</option>
          {TRADES.map((t) => <option key={t} value={t}>{t}</option>)}
          <option value="__custom__">Other (typed below)…</option>
          <option value="__add__">+ Add new trade…</option>
        </select>
      </label>
      {(showTrade || (form.trade !== '' && !TRADES.includes(form.trade))) && (
        <label>Trade (custom)
          <input type="text" required value={form.trade} placeholder="Type trade, e.g. Welding" onChange={(e) => set('trade', e.target.value)} />
        </label>
      )}
      <label className="full">Operator photo (optional)
        <span style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          {form.photo && <img src={form.photo} alt="Operator photo preview" style={{ width: 72, height: 90, objectFit: 'cover', borderRadius: 8, border: '1px solid #cbd5e1' }} />}
          <input type="file" accept="image/*" onChange={onPhoto} style={{ border: 0, padding: 0 }} />
          {form.photo && <button type="button" className="btn ghost" onClick={() => { set('photo', null); setPhotoMsg(''); }}>Remove photo</button>}
        </span>
        {photoMsg && <span style={{ fontWeight: 400, color: '#667085' }}>{photoMsg}</span>}
        {!form.photo && <span style={{ fontWeight: 400, color: '#667085' }}>If no photo is added, the card shows the silhouette placeholder.</span>}
      </label>
      <label>Certificate / IRC No. *
        <input type="text" required value={form.certNo} onChange={(e) => set('certNo', e.target.value)} />
      </label>
      <label>Sticker Number *
        <input type="text" required value={form.stickerNo} placeholder="e.g. STK-2633456" onChange={(e) => set('stickerNo', e.target.value)} />
      </label>
      <label>Reference ID *
        <input type="text" required value={form.referenceId} placeholder="e.g. IRC2633456" onChange={(e) => set('referenceId', e.target.value)} />
      </label>
      <label>Date of Issue *
        <input type="date" required value={form.issueDate} onChange={(e) => set('issueDate', e.target.value)} />
      </label>
      <label>Expiry Date *
        <input type="date" required value={form.expiryDate} onChange={(e) => set('expiryDate', e.target.value)} />
      </label>
      <label>City
        <select value={form.city} onChange={(e) => set('city', e.target.value)}>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>

      <label>Company Name *
        <select required value={form.company} onChange={(e) => {
          if (e.target.value === '__add__') { setShowCompany(true); return; }
          setShowCompany(false); set('company', e.target.value);
        }}>
          <option value="">— Select company —</option>
          {companies.map((c) => <option key={c} value={c}>{c}</option>)}
          <option value="__add__">+ Add new company…</option>
        </select>
      </label>
      <label>Company short name
        <input type="text" value={form.companyShort || ''} placeholder="Optional, e.g. EPTC" onChange={(e) => set('companyShort', e.target.value)} />
        <span style={{ fontWeight: 400, color: '#667085' }}>Shown on the card only when the full company name is too long for one line.</span>
      </label>
      {showCompany && (
        <label>Add new company
          <span className="inline-add">
            <input type="text" value={newCompany} placeholder="Company name" onChange={(e) => setNewCompany(e.target.value)} />
            <button type="button" className="btn ghost" onClick={() => {
              if (!newCompany.trim()) return;
              addCompany(newCompany).then((list) => { setCompanies(list); }); set('company', newCompany.trim());
              setNewCompany(''); setShowCompany(false);
            }}>Add</button>
          </span>
        </label>
      )}

      <label>Examiner / Inspector Name *
        <select required value={form.examiner} onChange={(e) => {
          if (e.target.value === '__add__') { setShowInspector(true); return; }
          setShowInspector(false); set('examiner', e.target.value);
        }}>
          <option value="">— Select inspector —</option>
          {inspectors.map((n) => <option key={n} value={n}>{n}</option>)}
          <option value="__add__">+ Add new inspector…</option>
        </select>
      </label>
      {showInspector && (
        <label>Add new inspector
          <span className="inline-add">
            <input type="text" value={newInspector} placeholder="Inspector name" onChange={(e) => setNewInspector(e.target.value)} />
            <button type="button" className="btn ghost" onClick={() => {
              if (!newInspector.trim()) return;
              addInspector(newInspector).then((list) => { setInspectors(list); }); set('examiner', newInspector.trim());
              setNewInspector(''); setShowInspector(false);
            }}>Add</button>
          </span>
        </label>
      )}

      <label className="full">Examiner signature (optional)
        <span style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          {form.examinerSignature
            ? <img src={form.examinerSignature} alt="Examiner signature preview" style={{ height: 42, width: 'auto', maxWidth: 160, objectFit: 'contain' }} />
            : null}
          <input type="file" accept="image/*" onChange={onSignature} style={{ border: 0, padding: 0 }} />
          {form.examinerSignature && <button type="button" className="btn ghost" onClick={() => { set('examinerSignature', ''); setSigMsg(''); }}>Remove signature</button>}
        </span>
        {sigMsg && <span style={{ fontWeight: 400, color: '#667085' }}>{sigMsg}</span>}
        {!form.examinerSignature && <span style={{ fontWeight: 400, color: '#667085' }}>If you leave this empty, Mehtab Ur Rahman and Ziad keep their saved signatures. Any other name is written in script.</span>}
      </label>

      <label>Created by (your name)
        <input type="text" value={form.createdBy} placeholder="e.g. Mehtab" disabled={!!lockedBy} onChange={(e) => set('createdBy', e.target.value)} />
        {lockedBy
          ? <span style={{ fontWeight: 400, color: '#667085' }}>Signed in as {lockedBy} — new cards are saved under your name.</span>
          : <span style={{ fontWeight: 400, color: '#667085' }}>So the dashboard can show how many cards and certificates you created.</span>}
      </label>

      <div className="full card-live">
        <h2>Card</h2>
        <p className="card-live-note">Front and back fill in from the fields above. Download PDF saves both sides at card size (85.6 × 54 mm).</p>
        <div className="btn-row" style={{ marginBottom: 0 }}>
          <button className="btn" type="button" disabled={pdfBusy} onClick={downloadPdf}>{pdfBusy ? 'Preparing PDF…' : 'Download PDF'}</button>
        </div>
        {pdfMsg && <p className="card-live-note">{pdfMsg}</p>}
        <div className="card-live-faces" ref={cardRef}>
          <CardView rec={previewRec} uid="form" />
          <CardBackView rec={previewRec} uid="formb" />
        </div>
      </div>

      <div className="full"><button className="btn" type="submit" disabled={saving}>{saving ? 'Saving\u2026' : (submitLabel || 'Save')}</button></div>
    </form>
  );
}
