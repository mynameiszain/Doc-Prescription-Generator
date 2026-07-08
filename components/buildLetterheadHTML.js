const freqLabel = { 1: 'Once a day', 2: 'Twice a day', 3: 'Thrice a day' };
const timingLabel = { before: 'Before meal', after: 'After meal' };

const esc = (v) =>
  (v || '').toString().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildLetterheadHTML(patient, selectedMeds) {
  const medsHTML =
    selectedMeds.length === 0
      ? ''
      : selectedMeds
          .map((m, idx) => {
            const durationPart = m.duration && m.duration.trim() ? ` — ${esc(m.duration)} day(s)` : '';
            return `<div class="medLine">${idx + 1}. ${esc(m.name)} — ${timingLabel[m.timing]} — ${freqLabel[m.frequency]}${durationPart}</div>`;
          })
          .join('');

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; }
  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    margin: 0; padding: 0; color: #111;
  }
  .page { width: 100%; padding: 26px 30px 30px 30px; }

  /* Header */
  .headerRow { display: flex; justify-content: space-between; align-items: flex-start; }
  .clinicName { font-size: 44px; font-weight: 800; margin: 0; letter-spacing: -1px; }
  .doctorBlock { text-align: right; padding-top: 8px; }
  .doctorName { font-size: 18px; font-weight: 700; margin: 0; }
  .doctorQual { font-size: 12px; margin: 2px 0 0 0; }
  .clinicMeta { font-size: 12px; margin: 6px 0 0 0; line-height: 1.5; }

  /* Red divider */
  .redBar { height: 7px; background: #E5352B; width: 100%; margin: 14px 0 0 0; }

  /* Grey info box */
  .greyBox { background: #E2E2E2; padding: 10px 16px 12px 16px; }
  .dashRow { display: flex; align-items: baseline; font-size: 12px; margin-top: 6px; }
  .dashRow:first-child { margin-top: 4px; }
  .lbl { white-space: nowrap; margin-right: 4px; }
  .dots {
    flex: 1;
    border-bottom: 1.5px dotted #333;
    margin: 0 6px;
    height: 1px;
    transform: translateY(-4px);
  }
  .dotsShort { flex: 0 0 90px; }
  .val { font-size: 12px; white-space: nowrap; margin-right: 10px; }

  /* Two-column body */
  .bodyRow { display: flex; padding-top: 18px; min-height: 640px; }
  .leftCol { width: 130px; padding-right: 12px; border-right: 1.3px solid #444; }
  .rightCol { flex: 1; padding-left: 16px; }

  .leftItem { font-size: 12px; font-weight: 500; margin-bottom: 30px; }

  .topRow { display: flex; align-items: baseline; font-size: 12px; margin-bottom: 10px; }

  .rxHeading {
    font-family: 'Brush Script MT', 'Segoe Script', cursive;
    font-size: 34px; color: #A6A6A6; margin: 14px 0 10px 0; font-style: italic;
  }
  .medLine { font-size: 13px; margin-bottom: 10px; line-height: 1.4; }

  .signatureRow { text-align: right; margin-top: 30px; }
  .signatureText { font-size: 14px; font-weight: 700; }
</style>
</head>
<body>
  <div class="page">
    <div class="headerRow">
      <div>
        <p class="clinicName">Ahmad Clinic</p>
        <p class="clinicMeta">
          Address: Muslim Road, Qila Gujar Singh. Lahore.<br/>
          PMDC No: 28566<br/>
          SPHC No: R 71555
        </p>
      </div>
      <div class="doctorBlock">
        <p class="doctorName">Raees Ahmad</p>
        <p class="doctorQual">MBBS.RMP</p>
      </div>
    </div>

    <div class="redBar"></div>

    <div class="greyBox">
      <div class="dashRow">
        <span class="lbl">Patient Name</span><span class="dots"></span><span class="val">${esc(patient.patientName)}</span>
        <span class="lbl">S/o,D/o,W/o</span><span class="dots"></span><span class="val">${esc(patient.sdw)}</span>
      </div>
      <div class="dashRow">
        <span class="lbl">No. of Visit</span><span class="dots"></span><span class="val">${esc(patient.visitNo)}</span>
        <span class="lbl">Time</span><span class="dots dotsShort"></span><span class="val">${esc(patient.time)}</span>
        <span class="lbl">Date/s</span><span class="dots dotsShort"></span><span class="val">${esc(patient.date)}</span>
      </div>
      <div class="dashRow">
        <span class="lbl">Address</span><span class="dots"></span><span class="val">${esc(patient.address)}</span>
        <span class="lbl">Contact No.</span><span class="dots"></span><span class="val">${esc(patient.contact)}</span>
      </div>
    </div>

    <div class="bodyRow">
      <div class="leftCol">
        <div class="leftItem">B.P${patient.bp ? `: ${esc(patient.bp)}` : ''}</div>
        <div class="leftItem">Pulse${patient.pulse ? `: ${esc(patient.pulse)}` : ''}</div>
        <div class="leftItem">Temperature${patient.temperature ? `: ${esc(patient.temperature)}` : ''}</div>
        <div class="leftItem">RR${patient.rr ? `: ${esc(patient.rr)}` : ''}</div>
        <div class="leftItem">Allergies${patient.allergies ? `: ${esc(patient.allergies)}` : ''}</div>
        <div class="leftItem">Presenting Complaints${patient.complaints ? `: ${esc(patient.complaints)}` : ''}</div>
        <div class="leftItem">History${patient.history ? `: ${esc(patient.history)}` : ''}</div>
        <div class="leftItem">Findings${patient.findings ? `: ${esc(patient.findings)}` : ''}</div>
        <div class="leftItem">Investigations${patient.investigations ? `: ${esc(patient.investigations)}` : ''}</div>
      </div>

      <div class="rightCol">
        <div class="topRow">
          <span class="lbl">Age</span><span class="dots dotsShort"></span><span class="val">${esc(patient.age)}</span>
          <span class="lbl">Gender</span><span class="dots dotsShort"></span><span class="val">${esc(patient.gender)}</span>
          <span class="lbl">Weight (kg)</span><span class="dots"></span><span class="val">${esc(patient.weight)}</span>
        </div>
        <div class="topRow">
          <span class="lbl">Provisional/Diagnosis</span><span class="dots"></span><span class="val">${esc(patient.diagnosis)}</span>
        </div>
        <div class="topRow">
          <span class="lbl">Provisional/Diagnosis</span><span class="dots"></span>
        </div>
        <div style="font-size:11px; margin:-6px 0 6px 0;">${esc(patient.diagnosis)}</div>

        <p class="rxHeading">Rx</p>
        ${medsHTML}
      </div>
    </div>

    <div class="signatureRow">
      <p class="signatureText">(Signature &amp; Stamp)</p>
    </div>
  </div>
</body>
</html>
`;
}