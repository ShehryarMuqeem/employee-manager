import TabNav from '../navigation/TabNav';
import { View, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <TabNav />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: colors.background } });
