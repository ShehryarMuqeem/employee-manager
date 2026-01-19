import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { addEmployee } from '../services/employeeService';
import colors from '../theme/colors';

export default function AddEmployeeScreen() {
	const navigation = useNavigation();
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [contact, setContact] = useState('');
	const [designation, setDesignation] = useState('');

	const save = async () => {
		if (!name.trim()) return Alert.alert('Validation', 'Name is required');
		if (!email.trim()) return Alert.alert('Validation', 'Email is required');
		if (!contact.trim()) return Alert.alert('Validation', 'Contact is required');
		if (!designation.trim()) return Alert.alert('Validation', 'Designation is required');
		
		try {
			const emp = { name: name.trim(), email: email.trim(), contact: contact.trim(), designation: designation.trim(), profilePic: null };
			await addEmployee(emp);
			Alert.alert('Success', 'Employee added successfully', [{ text: 'OK', onPress: () => navigation.goBack() }]);
		} catch (err) {
			Alert.alert('Error', 'Failed to add employee: ' + err.message);
		}
	};

	return (
		<ScrollView contentContainerStyle={styles.container}>
			<TextInput style={styles.input} placeholder="Name" placeholderTextColor="#94A3B8" value={name} onChangeText={setName} />
			<TextInput style={styles.input} placeholder="Email" placeholderTextColor="#94A3B8" value={email} onChangeText={setEmail} keyboardType="email-address" />
			<TextInput style={styles.input} placeholder="Contact" placeholderTextColor="#94A3B8" value={contact} onChangeText={setContact} keyboardType="phone-pad" />
			<TextInput style={styles.input} placeholder="Designation" placeholderTextColor="#94A3B8" value={designation} onChangeText={setDesignation} />
			<TouchableOpacity style={styles.saveBtn} onPress={save}>
				<Text style={styles.saveText}>Save</Text>
			</TouchableOpacity>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: { padding: 16, backgroundColor: colors.background },
	input: { backgroundColor: colors.card, borderRadius: 8, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0', color: colors.text },
	saveBtn: { backgroundColor: colors.primary, paddingVertical: 12, borderRadius: 8 },
	saveText: { textAlign: 'center', color: 'white', fontFamily: 'Poppins-Bold' },
});

