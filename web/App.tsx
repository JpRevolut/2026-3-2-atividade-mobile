import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JP</Text>
        </View>

        <Text style={styles.eyebrow}>DESENVOLVEDOR EM FORMACAO</Text>
        <Text style={styles.title}>Joao Pedro</Text>
        <Text style={styles.name}>Nascimento da Silva</Text>

        <View style={styles.divider} />

        <Text style={styles.course}>Infoweb - IFRN Natal Central</Text>
        <Text style={styles.subject}>Programacao Orientada a Servicos</Text>
      </View>

      <Text style={styles.footer}>Atividade avaliativa - React Native / Expo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#15593b',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    paddingVertical: 40,
    paddingHorizontal: 28,
    alignItems: 'center',
    shadowColor: '#08251a',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.24,
    shadowRadius: 24,
    elevation: 10,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#1d6f4d',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
  },
  eyebrow: {
    color: '#1d6f4d',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  title: {
    color: '#17231d',
    fontSize: 32,
    fontWeight: '800',
  },
  name: {
    color: '#17231d',
    fontSize: 22,
    fontWeight: '600',
  },
  divider: {
    width: 64,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#e6a700',
    marginVertical: 24,
  },
  course: {
    color: '#526159',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  subject: {
    color: '#526159',
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center',
  },
  footer: {
    color: '#d9eee3',
    fontSize: 12,
    marginTop: 24,
    textAlign: 'center',
  },
});
