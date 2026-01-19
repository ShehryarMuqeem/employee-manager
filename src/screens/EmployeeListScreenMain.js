import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import EmployeeCard from '../Components/EmployeeCard';
import { addEmployee, deleteEmployee, getEmployees } from '../services/employeeService';
import colors from '../theme/colors';

export default function EmployeeListScreenMain() {
	const [employees, setEmployees] = useState([]);
	const navigation = useNavigation();
	const [showAddModal, setShowAddModal] = useState(false);
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [contact, setContact] = useState('');
	const [designation, setDesignation] = useState('');
	const [salary, setSalary] = useState('50000');

	const load = useCallback(async () => {
		const data = await getEmployees();
		setEmployees(data);
	}, []);

	useEffect(() => {
		load();
	}, [load]);

	useFocusEffect(
		useCallback(() => {
			load();
		}, [load])
	);

	const handleDelete = async (id) => {
		await deleteEmployee(id);
		load();
	};

	const handleAddEmployee = async () => {
		if (!name.trim()) return Alert.alert('Validation', 'Name is required');
		if (!email.trim()) return Alert.alert('Validation', 'Email is required');
		if (!contact.trim()) return Alert.alert('Validation', 'Contact is required');
		if (!designation.trim()) return Alert.alert('Validation', 'Designation is required');
		const salaryNum = Number(salary);
		if (isNaN(salaryNum) || salaryNum < 0) return Alert.alert('Validation', 'Salary must be a valid number');
		
		try {
			const emp = { name: name.trim(), email: email.trim(), contact: contact.trim(), designation: designation.trim(), salary: salaryNum, profilePic: null };
			await addEmployee(emp);
			setName('');
			setEmail('');
			setContact('');
			setDesignation('');
			setSalary('50000');
			setShowAddModal(false);
			load();
			Alert.alert('Success', 'Employee added successfully');
		} catch (err) {
			Alert.alert('Error', 'Failed to add employee: ' + err.message);
		}
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.title}>Employees</Text>
				<TouchableOpacity style={styles.addBtn} onPress={() => setShowAddModal(true)}>
					<Text style={styles.addBtnText}>Add</Text>
				</TouchableOpacity>
			</View>
			<FlatList
				data={employees}
				keyExtractor={(item) => String(item.id)}
				renderItem={({ item }) => (
					<EmployeeCard
						employee={item}
						onEdit={() => navigation.navigate('EditEmployee', { employee: item })}
						onDelete={() => handleDelete(item.id)}
					/>
				)}
				contentContainerStyle={{ paddingVertical: 8 }}
				ListEmptyComponent={<Text style={styles.empty}>No employees yet.</Text>}
			/>

			<Modal visible={showAddModal} transparent animationType="slide">
				<View style={styles.modalContainer}>
					<ScrollView contentContainerStyle={styles.modalContent}>
						<View style={styles.modalHeader}>
							<Text style={styles.modalTitle}>Add Employee</Text>
							<TouchableOpacity onPress={() => setShowAddModal(false)}>
								<Text style={styles.closeBtn}>✕</Text>
							</TouchableOpacity>
						</View>
						
						<TextInput 
							style={styles.input} 
							placeholder="Name" 
							placeholderTextColor="#94A3B8"
							value={name} 
							onChangeText={setName} 
						/>
						<TextInput 
							style={styles.input} 
							placeholder="Email" 
							placeholderTextColor="#94A3B8"
							value={email} 
							onChangeText={setEmail} 
							keyboardType="email-address" 
						/>
						<TextInput 
							style={styles.input} 
							placeholder="Contact" 
							placeholderTextColor="#94A3B8"
							value={contact} 
							onChangeText={setContact} 
							keyboardType="phone-pad" 
						/>
						<TextInput 
							style={styles.input} 
							placeholder="Designation" 
							placeholderTextColor="#94A3B8"
							value={designation} 
							onChangeText={setDesignation} 
						/>
						<TextInput 
							style={styles.input} 
							placeholder="Salary (Base: 50000)" 
							placeholderTextColor="#94A3B8"
							value={salary} 
							onChangeText={setSalary} 
							keyboardType="numeric" 
						/>
						
						<TouchableOpacity style={styles.saveBtn} onPress={handleAddEmployee}>
							<Text style={styles.saveText}>Save</Text>
						</TouchableOpacity>
						<TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddModal(false)}>
							<Text style={styles.cancelText}>Cancel</Text>
						</TouchableOpacity>
					</ScrollView>
				</View>
			</Modal>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16, backgroundColor: colors.background },
	header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
	title: { fontSize: 22, fontFamily: 'Poppins-Bold', color: colors.text },
	addBtn: { backgroundColor: colors.primary, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
	addBtnText: { color: 'white', fontFamily: 'Poppins-Bold' },
	empty: { textAlign: 'center', color: '#64748B', marginTop: 24, fontFamily: 'Poppins-Regular' },
	modalContainer: { flex: 1, backgroundColor: colors.background, justifyContent: 'flex-end' },
	modalContent: { backgroundColor: colors.card, borderTopLeftRadius: 16, borderTopRightRadius: 16, padding: 20 },
	modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
	modalTitle: { fontSize: 18, fontFamily: 'Poppins-Bold', color: colors.text },
	closeBtn: { fontSize: 24, color: colors.text },
	input: { backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0', color: colors.text },
	saveBtn: { backgroundColor: colors.primary, paddingVertical: 12, borderRadius: 8, marginBottom: 8 },
	saveText: { textAlign: 'center', color: 'white', fontFamily: 'Poppins-Bold' },
	cancelBtn: { backgroundColor: 'rgba(255,255,255,0.1)', paddingVertical: 12, borderRadius: 8 },
	cancelText: { textAlign: 'center', color: colors.text, fontFamily: 'Poppins-Bold' },
});

