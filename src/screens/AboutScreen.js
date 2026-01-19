import { ScrollView, StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Employee Management App</Text>
        <Text style={styles.paragraph}>
          This is a fully functional React Native Employee Management Application developed for a semester project. It demonstrates CRUD operations,
          navigation using Drawer, Tabs, and Stack, and integration with SQLite database.
        </Text>
        <Text style={styles.paragraph}>
          Features include adding, editing, deleting employees, picking profile images, and a modern, polished UI for a professional look.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: colors.background },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#E2E8F0', maxWidth: 680 },
  title: { fontSize: 24, marginBottom: 12, color: colors.text, fontFamily: 'Poppins-Bold', textAlign: 'center' },
  paragraph: { fontSize: 16, color: '#475569', fontFamily: 'Poppins-Regular', textAlign: 'center', marginBottom: 10 },
});