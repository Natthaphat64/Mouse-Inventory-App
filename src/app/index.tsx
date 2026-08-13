import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const LOGIN_URL =
  'http://119.59.102.161:3016/api/inventory-auth/login';

type LoginResponse = {
  success: boolean;
  message?: string;
  user?: {
    id: number;
    username: string;
    display_name: string;
    role: string;
  };
};

export default function LoginScreen() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const login = async () => {
    const cleanUsername = username.trim();

    if (cleanUsername === '' || password === '') {
      setErrorMessage('Please enter username and password');
      return;
    }

    try {
      setLoading(true);
      setErrorMessage('');

      const response = await fetch(LOGIN_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: cleanUsername,
          password,
        }),
      });

      const result: LoginResponse = await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(
          result.message || 'Invalid username or password',
        );
        return;
      }

      router.replace('/products' as any);
    } catch (error) {
      console.log('Login error:', error);
      setErrorMessage(
        'Cannot connect to Mouse Inventory Cloud Server',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.webBackground}>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#0F172A"
        />

        <View style={styles.content}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🖱️</Text>
          </View>

          <Text style={styles.title}>Mouse Inventory</Text>

          <Text style={styles.subtitle}>
            Cloud Product Management
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Welcome back
            </Text>

            <Text style={styles.cardDescription}>
              Sign in to manage your mouse inventory
            </Text>

            <Text style={styles.label}>Username</Text>

            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="Enter username"
              placeholderTextColor="#64748B"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />

            <Text style={styles.label}>Password</Text>

            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              placeholderTextColor="#64748B"
              secureTextEntry
              autoCapitalize="none"
              editable={!loading}
              onSubmitEditing={() => {
                void login();
              }}
            />

            {errorMessage !== '' && (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>
                  {errorMessage}
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.disabledButton,
              ]}
              onPress={() => {
                void login();
              }}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            <View style={styles.cloudRow}>
              <Text style={styles.cloudDot}>●</Text>
              <Text style={styles.cloudText}>
                Connected to Cloud MySQL
              </Text>
            </View>
          </View>

          <Text style={styles.footer}>
            Mouse Inventory Management System
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  webBackground: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
  },

  container: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#0F172A',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 30,
  },

  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },

  logoEmoji: {
    fontSize: 38,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 28,
  },

  card: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 18,
    padding: 20,
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  cardDescription: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5,
    marginBottom: 20,
  },

  label: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 7,
    marginTop: 8,
  },

  input: {
    height: 48,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    color: '#FFFFFF',
    paddingHorizontal: 14,
    fontSize: 14,
    marginBottom: 10,
  },

  errorBox: {
    backgroundColor: '#450A0A',
    borderWidth: 1,
    borderColor: '#7F1D1D',
    borderRadius: 9,
    padding: 10,
    marginTop: 6,
  },

  errorText: {
    color: '#FCA5A5',
    fontSize: 12,
    textAlign: 'center',
  },

  loginButton: {
    height: 48,
    backgroundColor: '#8B5CF6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },

  disabledButton: {
    opacity: 0.65,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  cloudRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 17,
  },

  cloudDot: {
    color: '#22C55E',
    fontSize: 10,
    marginRight: 6,
  },

  cloudText: {
    color: '#64748B',
    fontSize: 10,
  },

  footer: {
    color: '#475569',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 22,
  },
});

