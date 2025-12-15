import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { getHealth } from './src/config/api';

export default function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async (): Promise<void> => {
      try {
        const data = await getHealth();
        // The backend currently responds with: {"message":"Welcome to Droply Backend API"}
        setMessage(data.message ?? JSON.stringify(data));
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to reach backend';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <Text style={styles.title}>Droply</Text>
        <Text style={styles.subtitle}>Connected to backend</Text>

        {loading && (
          <View style={styles.stateContainer}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.stateText}>Contacting Droply backend...</Text>
          </View>
        )}

        {!loading && !!message && (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Backend response</Text>
            <Text style={styles.cardMessage}>{message}</Text>
          </View>
        )}

        {!loading && !!error && (
          <View style={[styles.card, styles.errorCard]}>
            <Text style={[styles.cardLabel, styles.errorLabel]}>Error</Text>
            <Text style={[styles.cardMessage, styles.errorMessage]}>{error}</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
    backgroundColor: '#f9fafb',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 16,
    color: '#6b7280',
  },
  stateContainer: {
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  stateText: {
    marginTop: 12,
    fontSize: 15,
    color: '#4b5563',
  },
  card: {
    marginTop: 32,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#9ca3af',
    marginBottom: 8,
  },
  cardMessage: {
    fontSize: 16,
    color: '#111827',
  },
  errorCard: {
    backgroundColor: '#fef2f2',
  },
  errorLabel: {
    color: '#b91c1c',
  },
  errorMessage: {
    color: '#991b1b',
  },
});

