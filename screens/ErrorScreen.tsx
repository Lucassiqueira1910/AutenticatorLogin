import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/routes';

type Props = NativeStackScreenProps<RootStackParamList, 'Error'>;

export default function ErrorScreen({ navigation, route }: Props) {
  const { message } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ocorreu um erro:</Text>
      <Text style={[styles.text, { color: 'red' }]}>{message}</Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  text: { fontSize: 16, marginBottom: 16, textAlign: 'center' },
});