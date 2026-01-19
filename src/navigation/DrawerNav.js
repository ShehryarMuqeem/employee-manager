import { createDrawerNavigator } from '@react-navigation/drawer';
import AddEmployeeScreen from '../screens/AddEmployeeScreen';
import colors from '../theme/colors';
import StackNav from './StackNav';
import TabNav from './TabNav';

const Drawer = createDrawerNavigator();

export default function DrawerNav() {
	return (
		<Drawer.Navigator
			screenOptions={{
				drawerActiveTintColor: colors.primary,
				drawerInactiveTintColor: colors.text,
				drawerStyle: { backgroundColor: colors.card },
				headerStyle: { backgroundColor: colors.card },
				headerTitleStyle: { fontFamily: 'Poppins_700Bold', color: colors.text },
				headerTintColor: colors.primary,
			}}
		>
			<Drawer.Screen name="Dashboard" component={TabNav} options={{ title: 'Dashboard' }} />
			<Drawer.Screen name="Employees" component={StackNav} options={{ title: 'Employees' }} />
			<Drawer.Screen name="Add Employee" component={AddEmployeeScreen} options={{ title: 'Add Employee' }} />
		</Drawer.Navigator>
	);
}

