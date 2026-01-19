import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';
import { getEmployees } from '../services/employeeService';

export default function AnalyticsScreen() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await getEmployees();
      setEmployees(res || []);
    })();
  }, []);

  const avgRating = () => {
    if (!employees.length) return 0;
    const sum = employees.reduce((s, e) => s + (e.rating ?? 0), 0);
    return (sum / employees.length).toFixed(2);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Total Headcount</Text>
        <Text style={styles.value}>{employees.length}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Average Performance</Text>
        <Text style={styles.value}>{avgRating()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: colors.background },
  card: { backgroundColor: colors.card, padding: 16, borderRadius: 8, marginBottom: 12 },
  label: { color: '#64748B' },
  value: { fontSize: 22, fontFamily: 'Poppins_700Bold', color: colors.text },
});
