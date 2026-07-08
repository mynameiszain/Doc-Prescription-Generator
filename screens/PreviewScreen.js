import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import ViewShot from 'react-native-view-shot';
import LetterheadView from '../components/LetterheadView';
import { buildLetterheadHTML } from '../components/buildLetterheadHTML';

export default function PreviewScreen({ patient, selectedMeds, onBack, onEditMeds }) {
  const viewShotRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const exportAndSharePDF = async () => {
    try {
      setBusy(true);
      const html = buildLetterheadHTML(patient, selectedMeds);
      const { uri } = await Print.printToFileAsync({ html, base64: false });

      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Sharing not available', 'Sharing is not available on this device.');
        return;
      }
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Share Prescription (PDF)',
        UTI: 'com.adobe.pdf',
      });
    } catch (err) {
      Alert.alert('Error generating PDF', err?.message || String(err));
    } finally {
      setBusy(false);
    }
  };

  const exportAndShareJPG = async () => {
    try {
      setBusy(true);
      const uri = await viewShotRef.current.capture();

      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Sharing not available', 'Sharing is not available on this device.');
        return;
      }
      await Sharing.shareAsync(uri, {
        mimeType: 'image/jpeg',
        dialogTitle: 'Share Prescription (JPG)',
        UTI: 'public.jpeg',
      });
    } catch (err) {
      Alert.alert('Error generating JPG', err?.message || String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Preview</Text>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.previewScroll}
        horizontal={false}
      >
        <ViewShot
          ref={viewShotRef}
          options={{ format: 'jpg', quality: 0.95, result: 'tmpfile' }}
        >
          <LetterheadView patient={patient} selectedMeds={selectedMeds} />
        </ViewShot>
      </ScrollView>

      <View style={styles.editRow}>
        <TouchableOpacity style={styles.editButton} onPress={onEditMeds}>
          <Text style={styles.editButtonText}>Edit Medicines</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editButton} onPress={onBack}>
          <Text style={styles.editButtonText}>Edit Patient Info</Text>
        </TouchableOpacity>
      </View>

      {busy ? (
        <View style={styles.busyRow}>
          <ActivityIndicator color="#111" />
          <Text style={styles.busyText}>Preparing file…</Text>
        </View>
      ) : (
        <View style={styles.exportRow}>
          <TouchableOpacity style={styles.exportButton} onPress={exportAndSharePDF}>
            <Text style={styles.exportButtonText}>Share as PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.exportButton, styles.exportButtonAlt]} onPress={exportAndShareJPG}>
            <Text style={styles.exportButtonText}>Share as JPG</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 10 },
  previewScroll: { alignItems: 'center', paddingBottom: 20 },
  editRow: { flexDirection: 'row', marginTop: 8 },
  editButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#111',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  editButtonText: { color: '#111', fontSize: 13, fontWeight: '600' },
  exportRow: { flexDirection: 'row', marginTop: 10, marginBottom: 14 },
  exportButton: {
    flex: 1,
    backgroundColor: '#E63329',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  exportButtonAlt: { backgroundColor: '#111' },
  exportButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  busyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16 },
  busyText: { marginLeft: 10, fontSize: 14, color: '#333' },
});
