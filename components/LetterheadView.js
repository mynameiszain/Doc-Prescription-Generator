import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const val = (v) => (v && v.toString().trim() ? v.toString() : '');

function DashField({ label, value, flex = 1 }) {
  return (
    <View style={[styles.dashField, { flex }]}>
      <Text style={styles.dashLabel}>{label}</Text>
      <View style={styles.underlineBox}>
        {val(value) ? (
          <Text style={styles.dashValue} numberOfLines={1}>{value}</Text>
        ) : null}
      </View>
    </View>
  );
}

function LeftItem({ label, value }) {
  return (
    <View style={styles.leftItem}>
      <Text style={styles.leftLabel}>
        {label}
        {val(value) ? `: ${value}` : ''}
      </Text>
    </View>
  );
}

const freqLabel = { 1: 'Once a day', 2: 'Twice a day', 3: 'Thrice a day' };
const timingLabel = { before: 'Before meal', after: 'After meal' };

export default function LetterheadView({ patient, selectedMeds }) {
  return (
    <View style={styles.page} collapsable={false}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.clinicName}>Ahmad Clinic</Text>
          <Text style={styles.smallText}>Address: Muslim Road, Qila Gujar Singh. Lahore.</Text>
          <Text style={styles.smallText}>PMDC No: 28566</Text>
          <Text style={styles.smallText}>SPHC No: R 71555</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.doctorName}>Raees Ahmad</Text>
          <Text style={styles.smallText}>MBBS.RMP</Text>
        </View>
      </View>

      {/* Red divider */}
      <View style={styles.redBar} />

      {/* Grey patient info box */}
      <View style={styles.greyBox}>
        <View style={styles.dashRow}>
          <DashField label="Patient Name" value={patient.patientName} flex={1.4} />
          <DashField label="S/o,D/o,W/o" value={patient.sdw} flex={1} />
        </View>
        <View style={styles.dashRow}>
          <DashField label="No. of Visit" value={patient.visitNo} flex={1.4} />
          <DashField label="Time" value={patient.time} flex={0.6} />
          <DashField label="Date/s" value={patient.date} flex={0.6} />
        </View>
        <View style={styles.dashRow}>
          <DashField label="Address" value={patient.address} flex={1.4} />
          <DashField label="Contact No." value={patient.contact} flex={1} />
        </View>
      </View>

      {/* Two column body */}
      <View style={styles.bodyRow}>
        <View style={styles.leftCol}>
          <LeftItem label="B.P" value={patient.bp} />
          <LeftItem label="Pulse" value={patient.pulse} />
          <LeftItem label="Temperature" value={patient.temperature} />
          <LeftItem label="RR" value={patient.rr} />
          <LeftItem label="Allergies" value={patient.allergies} />
          <LeftItem label="Presenting Complaints" value={patient.complaints} />
          <LeftItem label="History" value={patient.history} />
          <LeftItem label="Findings" value={patient.findings} />
          <LeftItem label="Investigations" value={patient.investigations} />
        </View>

        <View style={styles.divider} />

        <View style={styles.rightCol}>
          <View style={styles.dashRow}>
            <DashField label="Age" value={patient.age} flex={0.6} />
            <DashField label="Gender" value={patient.gender} flex={0.6} />
            <DashField label="Weight (kg)" value={patient.weight} flex={1} />
          </View>
          <View style={[styles.dashRow, { marginTop: 8 }]}>
            <DashField label="Provisional/Diagnosis" value={patient.diagnosis} flex={1} />
          </View>

          <Text style={styles.rxHeading}>Rx</Text>

          {selectedMeds.map((m, idx) => (
            <View key={m.id} style={styles.medLine}>
              <Text style={styles.medText}>
                {idx + 1}. {m.name} — {timingLabel[m.timing]} — {freqLabel[m.frequency]}
                {val(m.duration) ? ` — ${m.duration} day(s)` : ''}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.signatureRow}>
        <Text style={styles.signatureText}>(Signature &amp; Stamp)</Text>
      </View>
    </View>
  );
}

const PAGE_WIDTH = 380;

const styles = StyleSheet.create({
  page: {
    width: PAGE_WIDTH,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 10,
  },
  clinicName: { fontSize: 28, fontWeight: '800', color: '#111', letterSpacing: -0.5 },
  doctorName: { fontSize: 14, fontWeight: '700', color: '#111' },
  smallText: { fontSize: 9, color: '#222', marginTop: 1 },
  redBar: { height: 5, backgroundColor: '#E5352B', width: '100%' },
  greyBox: {
    backgroundColor: '#E2E2E2',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dashRow: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 6 },
  dashField: { flexDirection: 'row', alignItems: 'flex-end', marginRight: 6 },
  dashLabel: { fontSize: 9, color: '#111' },
  underlineBox: {
    flex: 1,
    borderBottomWidth: 1,
    borderStyle: 'dotted',
    borderColor: '#555',
    marginHorizontal: 3,
    paddingBottom: 1,
    minHeight: 12,
  },
  dashValue: { fontSize: 9, color: '#111' },
  bodyRow: { flexDirection: 'row', paddingHorizontal: 14, paddingTop: 12 },
  leftCol: { width: 100 },
  divider: { width: 1, backgroundColor: '#444', marginHorizontal: 10 },
  rightCol: { flex: 1 },
  leftItem: { marginBottom: 16 },
  leftLabel: { fontSize: 9, fontWeight: '600', color: '#111' },
  rxHeading: { fontSize: 22, color: '#A6A6A6', fontStyle: 'italic', marginTop: 12, marginBottom: 8 },
  medLine: { marginBottom: 6 },
  medText: { fontSize: 10, color: '#111' },
  signatureRow: { alignItems: 'flex-end', paddingHorizontal: 14, marginTop: 24 },
  signatureText: { fontSize: 11, fontWeight: '700', color: '#111' },
});