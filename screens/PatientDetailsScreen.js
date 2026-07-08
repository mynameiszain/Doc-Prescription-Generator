import React from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

// Order matches the letterhead's visual top-to-bottom flow exactly —
// no fields added, none removed, none renamed.
const FIELDS = [
  { key: "patientName", label: "Patient Name" },
  { key: "sdw", label: "S/o,D/o,W/o" },
  { key: "visitNo", label: "No. of Visit" },
  { key: "time", label: "Time" },
  { key: "date", label: "Date/s" },
  { key: "address", label: "Address" },
  { key: "contact", label: "Contact No." },
  { key: "age", label: "Age" },
  { key: "gender", label: "Gender" },
  { key: "weight", label: "Weight (kg)" },
  { key: "diagnosis", label: "Provisional/Diagnosis" },
  { key: "bp", label: "B.P" },
  { key: "pulse", label: "Pulse" },
  { key: "temperature", label: "Temperature" },
  { key: "rr", label: "RR" },
  { key: "allergies", label: "Allergies" },
  { key: "complaints", label: "Presenting Complaints" },
  { key: "history", label: "History" },
  { key: "findings", label: "Findings" },
  { key: "investigations", label: "Investigations" },
];

export default function PatientDetailsScreen({
  patient,
  setPatient,
  onBack,
  onNext,
}) {
  const update = (key, value) => setPatient({ ...patient, [key]: value });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Patient Details</Text>
      <Text style={styles.subHeader}>All fields are optional</Text>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {FIELDS.map((f) => (
          <View key={f.key} style={styles.fieldGroup}>
            <Text style={styles.label}>{f.label}</Text>
            <TextInput
              style={styles.input}
              value={patient[f.key]}
              onChangeText={(text) => update(f.key, text)}
              placeholder={f.label}
              placeholderTextColor="#999999"
              multiline={[
                "address",
                "allergies",
                "complaints",
                "history",
                "findings",
                "investigations",
              ].includes(f.key)}
            />
          </View>
        ))}
      </ScrollView>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.nextButton} onPress={onNext}>
          <Text style={styles.nextButtonText}>Preview Prescription</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: { fontSize: 22, fontWeight: "700", color: "#111" },
  subHeader: { fontSize: 13, color: "#888", marginBottom: 10, marginTop: 2 },
  fieldGroup: { marginBottom: 12 },
  label: { fontSize: 12, color: "#666", marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#000000',
    backgroundColor: '#FAFAFA',
  },
  buttonRow: { flexDirection: "row", marginTop: 4, marginBottom: 12 },
  backButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#111",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginRight: 8,
  },
  backButtonText: { color: "#111", fontSize: 16, fontWeight: "600" },
  nextButton: {
    flex: 2,
    backgroundColor: "#111",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  nextButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
