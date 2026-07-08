import React, { useState } from 'react';
import { StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MedicineSelectScreen from './screens/MedicineSelectScreen';
import PatientDetailsScreen from './screens/PatientDetailsScreen';
import PreviewScreen from './screens/PreviewScreen';

const emptyPatient = {
  patientName: '',
  sdw: '',
  visitNo: '',
  time: '',
  date: '',
  address: '',
  contact: '',
  age: '',
  gender: '',
  weight: '',
  diagnosis: '',
  bp: '',
  pulse: '',
  temperature: '',
  rr: '',
  allergies: '',
  complaints: '',
  history: '',
  findings: '',
  investigations: '',
};

export default function App() {
  const [step, setStep] = useState(1); // 1 = meds, 2 = patient, 3 = preview
  const [selectedMeds, setSelectedMeds] = useState([]);
  const [patient, setPatient] = useState(emptyPatient);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />
        {step === 1 && (
          <MedicineSelectScreen
            selectedMeds={selectedMeds}
            setSelectedMeds={setSelectedMeds}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <PatientDetailsScreen
            patient={patient}
            setPatient={setPatient}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}
        {step === 3 && (
          <PreviewScreen
            patient={patient}
            selectedMeds={selectedMeds}
            onBack={() => setStep(2)}
            onEditMeds={() => setStep(1)}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});