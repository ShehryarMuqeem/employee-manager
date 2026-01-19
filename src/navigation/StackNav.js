import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddEmployeeScreen from '../screens/AddEmployeeScreen';
import EditEmployeeScreen from '../screens/EditEmployeeScreen';
import EmployeeListScreenMain from '../screens/EmployeeListScreenMain';
import colors from '../theme/colors';

const Stack = createNativeStackNavigator();

export default function StackNav() {
	return (
		<Stack.Navigator
			screenOptions={{
				headerStyle: { backgroundColor: colors.card },
				headerShadowVisible: false,
				headerTitleStyle: { fontFamily: 'Poppins_700Bold', color: colors.text },
				headerTintColor: colors.primary,
			}}
		>
			<Stack.Screen name="EmployeeList" component={EmployeeListScreenMain} options={{ title: 'Employees' }} />
			<Stack.Screen name="AddEmployee" component={AddEmployeeScreen} options={{ title: 'Add Employee' }} />
			<Stack.Screen name="EditEmployee" component={EditEmployeeScreen} options={{ title: 'Edit Employee' }} />
		</Stack.Navigator>
	);
}
 

