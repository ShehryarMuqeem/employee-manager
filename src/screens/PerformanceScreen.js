import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';
import { computeBonusAmount, computeTotalSalary } from '../utils/salary';
import { getEmployees, updateEmployee } from '../services/employeeService';
import Rating from '../Components/Rating';

export default function PerformanceScreen() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await getEmployees();
      setEmployees(res || []);
    })();
  }, []);

  const updateRating = async (id, rating) => {
    const r = Number(rating) || 0;
    if (r < 1 || r > 5) return Alert.alert('Validation', 'Rating must be between 1 and 5');
    const emp = employees.find((e) => e.id === id);
    if (!emp) return;
    const updated = { ...emp, rating: r };
    await updateEmployee(id, updated);
    setEmployees((prev) => prev.map((e) => (e.id === id ? updated : e)));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={employees}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.designation}>{item.designation}</Text>
            </View>
            <View style={styles.controls}>
              <Rating value={item.rating ?? 0} onChange={(r) => updateRating(item.id, r)} />
              <Text style={styles.small}>Bonus: {computeBonusAmount(item.salary ?? 0, item.rating ?? 0)}</Text>
              <Text style={styles.small}>Total: {computeTotalSalary(item.salary ?? 0, item.rating ?? 0)}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#E2E8F0' }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 12 },
  row: { flexDirection: 'row', paddingVertical: 12, alignItems: 'center' },
  name: { fontFamily: 'Poppins_700Bold', color: colors.text },
  designation: { color: '#64748B' },
  controls: { alignItems: 'flex-end' },
  input: { width: 48, textAlign: 'center', backgroundColor: colors.card, borderRadius: 6, padding: 6, marginBottom: 6 },
  small: { fontSize: 12, color: colors.text },
});
