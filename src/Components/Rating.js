import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Rating({ value = 0, onChange = () => {}, size = 20, color = '#F59E0B' }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <View style={{ flexDirection: 'row' }}>
      {stars.map((s) => (
        <TouchableOpacity key={s} onPress={() => onChange(s)} accessibilityLabel={`rate-${s}`}>
          <Ionicons name={s <= value ? 'star' : 'star-outline'} size={size} color={color} style={{ marginHorizontal: 2 }} />
        </TouchableOpacity>
      ))}
    </View>
  );
}
