import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { MEDICINES, FREQUENCIES, TIMINGS } from '../data/medicines';

export default function MedicineSelectScreen({ selectedMeds, setSelectedMeds, onNext }) {
  const [search, setSearch] = useState('');
  // Custom medicines the doctor typed in himself (not in the hardcoded list).
  // Kept for this session only, so once added they behave exactly like any
  // other medicine — searchable, selectable, editable.
  const [customMeds, setCustomMeds] = useState([]);

  const allMeds = useMemo(() => [...MEDICINES, ...customMeds], [customMeds]);

  const isSelected = (id) => selectedMeds.some((m) => m.id === id);
  const getEntry = (id) => selectedMeds.find((m) => m.id === id);

  const toggleMed = (med) => {
    if (isSelected(med.id)) {
      setSelectedMeds(selectedMeds.filter((m) => m.id !== med.id));
    } else {
      setSelectedMeds([
        ...selectedMeds,
        { id: med.id, name: med.name, timing: 'after', frequency: 1, duration: '' },
      ]);
    }
  };

  const updateEntry = (id, patch) => {
    setSelectedMeds(selectedMeds.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const query = search.trim().toLowerCase();

  const filteredMeds = query
    ? allMeds.filter((m) => m.name.toLowerCase().includes(query))
    : allMeds;

  // Only offer "add as new" if nothing in the list already matches exactly
  // (case-insensitive), so the doctor isn't tempted to create a duplicate.
  const exactMatchExists = allMeds.some((m) => m.name.toLowerCase() === query);
  const showAddCustom = query.length > 0 && !exactMatchExists;

  const addCustomMedicine = () => {
    const name = search.trim();
    if (!name) return;
    const newMed = { id: `custom-${Date.now()}`, name };
    setCustomMeds([...customMeds, newMed]);
    setSelectedMeds([
      ...selectedMeds,
      { id: newMed.id, name: newMed.name, timing: 'after', frequency: 1, duration: '' },
    ]);
    setSearch('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Select Medicines</Text>
      <Text style={styles.subHeader}>{selectedMeds.length} selected</Text>

      <View style={styles.searchBox}>
        <TextInput
            style={styles.searchInput}
            placeholder="Search medicine, or type a new one…"
            placeholderTextColor="#999999"
            value={search}
            onChangeText={setSearch}
            autoCorrect={false}
          />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')} style={styles.clearBtn}>
            <Text style={styles.clearBtnText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 20 }}>
        {showAddCustom && (
          <TouchableOpacity style={styles.addCustomCard} onPress={addCustomMedicine}>
            <Text style={styles.addCustomIcon}>＋</Text>
            <Text style={styles.addCustomText}>
              Add "<Text style={{ fontWeight: '700' }}>{search.trim()}</Text>" as a new medicine
            </Text>
          </TouchableOpacity>
        )}

        {filteredMeds.length === 0 && !showAddCustom && (
          <Text style={styles.noResults}>No medicines found</Text>
        )}

        {filteredMeds.map((med) => {
          const selected = isSelected(med.id);
          const entry = getEntry(med.id);
          return (
            <View key={med.id} style={styles.medCard}>
              <TouchableOpacity style={styles.medRow} onPress={() => toggleMed(med)}>
                <View style={[styles.checkbox, selected && styles.checkboxChecked]}>
                  {selected && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.medName}>{med.name}</Text>
              </TouchableOpacity>

              {selected && (
                <View style={styles.optionsBox}>
                  <Text style={styles.optionLabel}>Timing</Text>
                  <View style={styles.optionRow}>
                    {TIMINGS.map((t) => (
                      <TouchableOpacity
                        key={t.key}
                        style={[
                          styles.pill,
                          entry.timing === t.key && styles.pillActive,
                        ]}
                        onPress={() => updateEntry(med.id, { timing: t.key })}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            entry.timing === t.key && styles.pillTextActive,
                          ]}
                        >
                          {t.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <Text style={styles.optionLabel}>Frequency</Text>
                  <View style={styles.optionRow}>
                    {FREQUENCIES.map((f) => (
                      <TouchableOpacity
                        key={f.key}
                        style={[
                          styles.pill,
                          entry.frequency === f.key && styles.pillActive,
                        ]}
                        onPress={() => updateEntry(med.id, { frequency: f.key })}
                      >
                        <Text
                          style={[
                            styles.pillText,
                            entry.frequency === f.key && styles.pillTextActive,
                          ]}
                        >
                          {f.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <Text style={styles.optionLabel}>Duration (e.g. 5 days)</Text>
                    <TextInput
                      style={styles.durationInput}
                      placeholder="Duration"
                      placeholderTextColor="#999999"
                      value={entry.duration}
                      onChangeText={(text) => updateEntry(med.id, { duration: text })}
                    />
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>

      <TouchableOpacity style={styles.nextButton} onPress={onNext}>
        <Text style={styles.nextButtonText}>Next: Patient Details</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: { fontSize: 22, fontWeight: '700', color: '#111' },
  subHeader: { fontSize: 13, color: '#888', marginBottom: 10, marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#FAFAFA',
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 14, color: '#111' },
  clearBtn: { paddingLeft: 8, paddingVertical: 6 },
  clearBtnText: { fontSize: 14, color: '#888' },
  addCustomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E63329',
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#FFF5F4',
  },
  addCustomIcon: { fontSize: 18, color: '#E63329', marginRight: 8, fontWeight: '700' },
  addCustomText: { fontSize: 14, color: '#333', flex: 1 },
  noResults: { fontSize: 13, color: '#999', textAlign: 'center', marginTop: 20 },
  medCard: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    marginBottom: 10,
    padding: 12,
    backgroundColor: '#FAFAFA',
  },
  medRow: { flexDirection: 'row', alignItems: 'center' },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#999',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: { backgroundColor: '#E63329', borderColor: '#E63329' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  medName: { fontSize: 15, fontWeight: '500', color: '#222' },
  optionsBox: { marginTop: 10, paddingLeft: 4 },
  optionLabel: { fontSize: 12, color: '#666', marginTop: 8, marginBottom: 4 },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap' },
  pill: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 6,
    backgroundColor: '#fff',
  },
  pillActive: { backgroundColor: '#E63329', borderColor: '#E63329' },
  pillText: { fontSize: 12, color: '#333' },
  pillTextActive: { color: '#fff', fontWeight: '600' },
durationInput: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: '#000000',
    backgroundColor: '#fff',
  },
  nextButton: {
    backgroundColor: '#111',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});