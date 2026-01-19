import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import EmployeeListScreenMain from '../screens/EmployeeListScreenMain';
import PerformanceScreen from '../screens/PerformanceScreen';
import SalarySlipScreen from '../screens/SalarySlipScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();

export default function TabNav() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text,
        tabBarStyle: { backgroundColor: colors.card },
        tabBarIcon: ({ color, size }) => {
          let name = 'list';
          if (route.name === 'EmployeeList') name = 'people-outline';
          if (route.name === 'Performance') name = 'analytics-outline';
          if (route.name === 'SalarySlip') name = 'document-text-outline';
          if (route.name === 'Analytics') name = 'stats-chart-outline';
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="EmployeeList" component={EmployeeListScreenMain} options={{ title: 'Employees' }} />
      <Tab.Screen name="Performance" component={PerformanceScreen} options={{ title: 'Performance' }} />
      <Tab.Screen name="SalarySlip" component={SalarySlipScreen} options={{ title: 'Salary Slip' }} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} options={{ title: 'Analytics' }} />
    </Tab.Navigator>
  );
}


