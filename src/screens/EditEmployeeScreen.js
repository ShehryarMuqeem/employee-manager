import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { deleteEmployee, updateEmployee } from '../services/employeeService';
import colors from '../theme/colors';

export default function EditEmployeeScreen() {
	const navigation = useNavigation();
	const route = useRoute();
	const { employee } = route.params || {};

	const [name, setName] = useState(employee?.name || '');
	const [email, setEmail] = useState(employee?.email || '');
	const [contact, setContact] = useState(employee?.contact || '');
	const [designation, setDesignation] = useState(employee?.designation || '');

	const save = async () => {
		const updated = { name, email, contact, designation, profilePic: employee?.profilePic || null };
		await updateEmployee(employee.id, updated);
		navigation.goBack();
	};

	const remove = async () => {
		await deleteEmployee(employee.id);
		navigation.goBack();
	};

	return (
		<ScrollView contentContainerStyle={styles.container}>
			<TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
			<TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
			<TextInput style={styles.input} placeholder="Contact" value={contact} onChangeText={setContact} keyboardType="phone-pad" />
			<TextInput style={styles.input} placeholder="Designation" value={designation} onChangeText={setDesignation} />
			<View style={styles.actions}>
				<TouchableOpacity style={[styles.btn, styles.saveBtn]} onPress={save}>
					<Text style={styles.btnText}>Save</Text>
				</TouchableOpacity>
				<TouchableOpacity style={[styles.btn, styles.deleteBtn]} onPress={remove}>
					<Text style={styles.btnText}>Delete</Text>
				</TouchableOpacity>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: { padding: 16, backgroundColor: colors.background },
	input: { backgroundColor: colors.card, borderRadius: 8, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0', color: colors.text },
	actions: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
	btn: { flex: 1, paddingVertical: 12, borderRadius: 8 },
	saveBtn: { backgroundColor: colors.primary },
	deleteBtn: { backgroundColor: '#EF4444' },
	btnText: { textAlign: 'center', color: 'white', fontFamily: 'Poppins-Bold' },
});

