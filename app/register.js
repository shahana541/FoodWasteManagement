// app/register.js (Enhanced Register Screen)
import { useRouter, Stack } from 'expo-router';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: '', // 'restaurant' or 'ngo'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegister = () => {
    if (formData.userType === 'restaurant') {
      router.replace('/restaurant-dashboard');
    } else if (formData.userType === 'ngo') {
      router.replace('/ngo-dashboard');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Stack.Screen options={{ 
        title: 'Create Account',
        headerStyle: { backgroundColor: '#F8F9FA' },
        headerTintColor: '#2E7D32',
      }} />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Join FoodSave</Text>
          <Text style={styles.subtitle}>Create your account and start making a difference</Text>
        </View>

        <View style={styles.formContainer}>
          {/* Name Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#999"
              value={formData.name}
              onChangeText={(value) => updateFormData('name', value)}
            />
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor="#999"
              value={formData.email}
              onChangeText={(value) => updateFormData('email', value)}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#999"
              value={formData.password}
              onChangeText={(value) => updateFormData('password', value)}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
              <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#999"
              value={formData.confirmPassword}
              onChangeText={(value) => updateFormData('confirmPassword', value)}
              secureTextEntry={!showConfirmPassword}
            />
            <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)} style={styles.eyeIcon}>
              <Ionicons name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#666" />
            </TouchableOpacity>
          </View>

          {/* User Type Selection */}
          <Text style={styles.userTypeLabel}>I am a:</Text>
          <View style={styles.userTypeContainer}>
            <TouchableOpacity 
              style={[
                styles.userTypeButton, 
                formData.userType === 'restaurant' && styles.userTypeButtonActive
              ]}
              onPress={() => updateFormData('userType', 'restaurant')}
            >
              <Ionicons 
                name="restaurant" 
                size={24} 
                color={formData.userType === 'restaurant' ? '#FFF' : '#4CAF50'} 
              />
              <Text style={[
                styles.userTypeText,
                formData.userType === 'restaurant' && styles.userTypeTextActive
              ]}>Restaurant</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles.userTypeButton, 
                formData.userType === 'ngo' && styles.userTypeButtonActive
              ]}
              onPress={() => updateFormData('userType', 'ngo')}
            >
              <Ionicons 
                name="heart" 
                size={24} 
                color={formData.userType === 'ngo' ? '#FFF' : '#2196F3'} 
              />
              <Text style={[
                styles.userTypeText,
                formData.userType === 'ngo' && styles.userTypeTextActive
              ]}>NGO Partner</Text>
            </TouchableOpacity>
          </View>

          {/* Register Button */}
          <TouchableOpacity 
            style={[
              styles.registerButton, 
              (!formData.name || !formData.email || !formData.password || !formData.userType) && styles.registerButtonDisabled
            ]} 
            onPress={handleRegister}
            disabled={!formData.name || !formData.email || !formData.password || !formData.userType}
          >
            <Text style={styles.registerButtonText}>Create Account</Text>
          </TouchableOpacity>

          {/* Terms */}
          <Text style={styles.termsText}>
            By creating an account, you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>

          {/* Sign In Link */}
          <View style={styles.signinContainer}>
            <Text style={styles.signinText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.signinLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2E7D32', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center' },
  formContainer: { paddingHorizontal: 20 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', borderRadius: 12, marginBottom: 16, paddingHorizontal: 16, height: 56, elevation: 1 },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: '#333' },
  eyeIcon: { padding: 4 },
  userTypeLabel: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 12, marginTop: 8 },
  userTypeContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  userTypeButton: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 16, 
    borderRadius: 12, 
    backgroundColor: '#FFF',
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: '#E0E0E0'
  },
  userTypeButtonActive: { 
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50'
  },
  userTypeText: { marginLeft: 8, fontSize: 14, fontWeight: '500', color: '#666' },
  userTypeTextActive: { color: '#FFF' },
  registerButton: { backgroundColor: '#4CAF50', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  registerButtonDisabled: { backgroundColor: '#A5D6A7' },
  registerButtonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  termsText: { textAlign: 'center', color: '#666', fontSize: 12, lineHeight: 16, marginBottom: 24 },
  termsLink: { color: '#4CAF50', fontWeight: '500' },
  signinContainer: { flexDirection: 'row', justifyContent: 'center' },
  signinText: { color: '#666', fontSize: 14 },
  signinLink: { color: '#4CAF50', fontSize: 14, fontWeight: '600' },
});