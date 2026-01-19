import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Rating from '../Components/Rating';
import { getEmployees, updateEmployee } from '../services/employeeService';
import colors from '../theme/colors';
import { ratingToBonusPercent } from '../utils/salary';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December',
];

export default function SalarySlipScreen() {
  const [employees, setEmployees] = useState([]);

  const [selectedId, setSelectedId] = useState(null);
  const [rating, setRating] = useState(0);
  const [daysPresent, setDaysPresent] = useState('');
  const [monthIndex, setMonthIndex] = useState(new Date().getMonth());
  const [showMonthModal, setShowMonthModal] = useState(false);
  const [slip, setSlip] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await getEmployees();
      setEmployees(res || []);
    })();
  }, []);

  useFocusEffect(
    useCallback(() => {
      // Reset form when tab is focused
      return () => {
        setSelectedId(null);
        setRating(0);
        setDaysPresent('');
        setMonthIndex(new Date().getMonth());
        setSlip(null);
      };
    }, [])
  );

  const selected = useMemo(() => employees.find((e) => String(e.id) === String(selectedId)), [employees, selectedId]);

  const daysInSelectedMonth = useMemo(() => {
    const year = new Date().getFullYear();
    return new Date(year, monthIndex + 1, 0).getDate();
  }, [monthIndex]);

  function computeAdjustedBonus(empSalary, ratingVal, presentDays) {
    const percent = ratingToBonusPercent(ratingVal);
    const baseBonus = empSalary ? empSalary * percent : 0;
    const presentNum = Number(presentDays);
    const attendanceFactor = Number.isFinite(presentNum) && daysInSelectedMonth > 0 ? Math.max(0, Math.min(1, presentNum / daysInSelectedMonth)) : 1;
    return Math.round(baseBonus * attendanceFactor);
  }

  function handleGenerate() {
    if (!selected) return Alert.alert('Validation', 'Please select an employee');
    if (rating < 1 || rating > 5) return Alert.alert('Validation', 'Please provide performance rating (1-5)');
    const present = Number(daysPresent);
    if (isNaN(present) || present < 0 || present > daysInSelectedMonth) return Alert.alert('Validation', 'Enter valid days present');
    const base = Number(selected.salary) || 0;
    const bonus = computeAdjustedBonus(base, rating, present);
    const total = base + bonus;
    const newSlip = { employee: selected, month: MONTHS[monthIndex], daysPresent: present, base, rating, bonus, total };
    setSlip(newSlip);
    // Persist rating to DB/service and update local list
    (async () => {
      try {
        await updateEmployee(selected.id, { ...selected, rating });
        setEmployees((prev) => prev.map((e) => (String(e.id) === String(selected.id) ? { ...e, rating } : e)));
      } catch (err) {
        console.warn('Failed to persist rating', err);
      }
    })();
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.label}>Select Employee</Text>
        <View style={styles.selectList}>
          {employees.map((e) => (
            <TouchableOpacity key={e.id} style={[styles.selectItem, selectedId == e.id && styles.selectItemActive]} onPress={() => setSelectedId(e.id)}>
              <Text style={styles.selectText}>{e.name}</Text>
              <Text style={styles.selectSub}>₨{e.salary ?? 0}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Performance (stars)</Text>
        <Rating value={rating} onChange={setRating} />

        <Text style={styles.label}>Days Present ({daysInSelectedMonth} days)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={daysPresent} onChangeText={setDaysPresent} placeholder="Days present" />

        <Text style={styles.label}>Month</Text>
        <TouchableOpacity style={styles.monthBtn} onPress={() => setShowMonthModal(true)}>
          <Text style={styles.monthText}>{MONTHS[monthIndex]}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.generateBtn} onPress={handleGenerate}>
          <Text style={styles.generateText}>Generate Salary Slip</Text>
        </TouchableOpacity>
      </View>

      {slip && (
        <View style={styles.card}>
          <Text style={styles.name}>{slip.employee.name} — {slip.month}</Text>
          <Text style={styles.row}>Base Salary: ₨{slip.base}</Text>
          <Text style={styles.row}>Performance Rating: {slip.rating} / 5</Text>
          <Text style={styles.row}>Days Present: {slip.daysPresent} / {daysInSelectedMonth}</Text>
          <Text style={styles.row}>Bonus: ₨{slip.bonus}</Text>
          <Text style={styles.total}>Total Payable: ₨{slip.total}</Text>
        </View>
      )}

      <Modal visible={showMonthModal} transparent animationType="slide">
        <View style={styles.modalWrap}>
          <View style={styles.modalCard}>
            {MONTHS.map((m, idx) => (
              <TouchableOpacity key={m} style={styles.modalItem} onPress={() => { setMonthIndex(idx); setShowMonthModal(false); }}>
                <Text style={styles.modalText}>{m}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={[styles.modalItem, styles.modalClose]} onPress={() => setShowMonthModal(false)}>
              <Text style={styles.modalText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, backgroundColor: colors.background },
  card: { backgroundColor: colors.card, padding: 12, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.04)' },
  formCard: { backgroundColor: colors.card, padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.04)' },
  name: { fontFamily: 'Poppins_700Bold', color: colors.text, marginBottom: 8 },
  row: { color: colors.text, marginBottom: 6 },
  total: { marginTop: 8, fontFamily: 'Poppins_700Bold', color: colors.primary },
  label: { color: '#94A3B8', marginBottom: 8, fontFamily: 'Poppins_400Regular' },
  selectList: { flexDirection: 'column', marginBottom: 12 },
  selectItem: { padding: 12, borderRadius: 10, backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255,255,255,0.03)', marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between' },
  selectItemActive: { backgroundColor: 'rgba(124,58,237,0.12)' },
  selectText: { color: colors.text, fontFamily: 'Poppins_400Regular' },
  selectSub: { color: '#94A3B8', fontFamily: 'Poppins_400Regular' },
  input: { backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 10, color: colors.text, marginBottom: 12 },
  monthBtn: { padding: 12, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.03)', marginBottom: 12 },
  monthText: { color: colors.text, fontFamily: 'Poppins_400Regular' },
  generateBtn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
  generateText: { color: 'white', fontFamily: 'Poppins_700Bold' },
  modalWrap: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalCard: { backgroundColor: colors.card, padding: 12, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  modalItem: { padding: 12 },
  modalText: { color: colors.text },
  modalClose: { marginTop: 8, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 8 },
});
