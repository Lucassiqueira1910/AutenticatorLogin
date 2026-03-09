import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/routes';

type Props = NativeStackScreenProps<RootStackParamList, 'Success'>;

export default function SuccessScreen({ navigation, route }: Props) {
  const { email } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Operação realizada com sucesso!!!!</Text>
      <Text style={styles.text}>Usuário: {email}</Text>
      <Button title="Voltar para Login" onPress={() => navigation.navigate('Login')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  text: { fontSize: 16, marginBottom: 16 },
});