import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import colors from '../theme/colors';
import Rating from './Rating';

export default function EmployeeCard({ employee, onEdit, onDelete }) {
	return (
		<View style={styles.card}>
			<View style={styles.topRow}>
				<Text style={styles.name}>{employee.name}</Text>
				<View style={styles.right}>{employee.salary ? <Text style={styles.salary}>₨{employee.salary}</Text> : null}</View>
			</View>
			<Text style={styles.detail}>{employee.designation || '—'}</Text>
			<Text style={styles.detail}>Email: {employee.email || '—'}</Text>
			<Text style={styles.detail}>Contact: {employee.contact || '—'}</Text>
			<View style={styles.rowBottom}>
				<View style={{ flexDirection: 'row', alignItems: 'center' }}>
					<Rating value={employee.rating ?? 0} onChange={() => {}} size={16} />
				</View>
				<View style={styles.actions}>
					<TouchableOpacity style={styles.iconBtn} onPress={onEdit} accessibilityLabel="edit">
						<Ionicons name="pencil" size={18} color="white" />
					</TouchableOpacity>
					<TouchableOpacity style={[styles.iconBtn, styles.delete]} onPress={onDelete} accessibilityLabel="delete">
						<Ionicons name="trash" size={18} color="white" />
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: colors.card,
		borderRadius: 12,
		padding: 16,
		marginVertical: 8,
		borderWidth: 1,
		borderColor: '#E2E8F0',
		shadowColor: '#000',
		shadowOpacity: 0.06,
		shadowRadius: 6,
		elevation: 1,
	},
	topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
	name: { fontSize: 18, fontFamily: 'Poppins_700Bold', color: colors.text },
	right: { alignItems: 'flex-end' },
	salary: { fontFamily: 'Poppins_700Bold', color: colors.primary },
	detail: { fontSize: 14, color: '#475569', marginBottom: 4 },
	rowBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
	actions: { flexDirection: 'row', gap: 8 },
	iconBtn: { backgroundColor: colors.primary, padding: 8, borderRadius: 8, marginLeft: 8 },
	delete: { backgroundColor: '#EF4444' },
});

