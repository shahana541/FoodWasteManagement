// app/add-food.js (Enhanced Add Food Screen)
import { useRouter, Stack } from 'expo-router';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function AddFoodScreen() {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    description: '',
    category: '',
    expiryDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    pickupTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
  });
  const [showExpiryPicker, setShowExpiryPicker] = useState(false);
  const [showPickupPicker, setShowPickupPicker] = useState(false);
  const router = useRouter();

  const categories = ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Bakery', 'Beverages', 'Desserts'];

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.quantity || !formData.category) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }

    // Simulate API call
    Alert.alert(
      'Food Posted Successfully!',
      `${formData.quantity} of ${formData.name} has been listed for donation.`,
      [
        {
          text: 'View Dashboard',
          onPress: () => router.replace('/restaurant-dashboard'),
        },
        {
          text: 'Add More',
          onPress: () => setFormData({
            name: '',
            quantity: '',
            description: '',
            category: '',
            expiryDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            pickupTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
          }),
        }
      ]
    );
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Stack.Screen options={{ 
        title: 'Add Food Donation',
        headerStyle: { backgroundColor: '#F8F9FA' },
        headerTintColor: '#2E7D32',
      }} />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Ionicons name="fast-food" size={48} color="#4CAF50" />
          <Text style={styles.title}>Donate Surplus Food</Text>
          <Text style={styles.subtitle}>Help reduce food waste by sharing excess food with those in need</Text>
        </View>

        <View style={styles.formContainer}>
          {/* Food Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Food Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Vegetable Biryani, Fresh Salad"
              value={formData.name}
              onChangeText={(value) => updateFormData('name', value)}
            />
          </View>

          {/* Quantity */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Quantity *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 5 servings, 2 kg, 10 boxes"
              value={formData.quantity}
              onChangeText={(value) => updateFormData('quantity', value)}
            />
          </View>

          {/* Category */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Food Category *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  style={[
                    styles.categoryButton,
                    formData.category === category && styles.categoryButtonActive
                  ]}
                  onPress={() => updateFormData('category', category)}
                >
                  <Text style={[
                    styles.categoryText,
                    formData.category === category && styles.categoryTextActive
                  ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe the food items, ingredients, packaging..."
              value={formData.description}
              onChangeText={(value) => updateFormData('description', value)}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Expiry Date */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Best Before</Text>
            <TouchableOpacity 
              style={styles.dateButton}
              onPress={() => setShowExpiryPicker(true)}
            >
              <Ionicons name="calendar" size={20} color="#666" />
              <Text style={styles.dateText}>{formatDate(formData.expiryDate)}</Text>
            </TouchableOpacity>
            {showExpiryPicker && (
              <DateTimePicker
                value={formData.expiryDate}
                mode="date"
                display="default"
                onChange={(event, date) => {
                  setShowExpiryPicker(false);
                  if (date) updateFormData('expiryDate', date);
                }}
                minimumDate={new Date()}
              />
            )}
          </View>

          {/* Pickup Time */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Preferred Pickup Time</Text>
            <TouchableOpacity 
              style={styles.dateButton}
              onPress={() => setShowPickupPicker(true)}
            >
              <Ionicons name="time" size={20} color="#666" />
              <Text style={styles.dateText}>{formatTime(formData.pickupTime)} today</Text>
            </TouchableOpacity>
            {showPickupPicker && (
              <DateTimePicker
                value={formData.pickupTime}
                mode="time"
                display="default"
                onChange={(event, date) => {
                  setShowPickupPicker(false);
                  if (date) updateFormData('pickupTime', date);
                }}
              />
            )}
          </View>

          {/* Action Buttons */}
          <TouchableOpacity 
            style={[
              styles.submitButton,
              (!formData.name || !formData.quantity || !formData.category) && styles.submitButtonDisabled
            ]}
            onPress={handleSubmit}
            disabled={!formData.name || !formData.quantity || !formData.category}
          >
            <Ionicons name="cloud-upload" size={20} color="#FFF" />
            <Text style={styles.submitButtonText}>Post Food Donation</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="#666" />
            <Text style={styles.backButtonText}>Back to Dashboard</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollContainer: { flexGrow: 1 },
  header: { alignItems: 'center', padding: 24, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2E7D32', marginTop: 12, marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', lineHeight: 20 },
  formContainer: { padding: 24 },
  inputGroup: { marginBottom: 24 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: { 
    backgroundColor: '#FFF', 
    borderRadius: 12, 
    padding: 16, 
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textArea: { 
    height: 80, 
    textAlignVertical: 'top',
  },
  categoryContainer: { flexDirection: 'row', marginTop: 8 },
  categoryButton: { 
    paddingHorizontal: 16, 
    paddingVertical: 8, 
    borderRadius: 20, 
    backgroundColor: '#F5F5F5', 
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryButtonActive: { 
    backgroundColor: '#4CAF50', 
    borderColor: '#4CAF50',
  },
  categoryText: { 
    fontSize: 14, 
    color: '#666', 
    fontWeight: '500',
  },
  categoryTextActive: { 
    color: '#FFF',
  },
  dateButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    borderRadius: 12, 
    padding: 16, 
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dateText: { 
    marginLeft: 12, 
    fontSize: 16, 
    color: '#333',
  },
  submitButton: { 
    flexDirection: 'row', 
    backgroundColor: '#4CAF50', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 12,
    elevation: 2,
  },
  submitButtonDisabled: { 
    backgroundColor: '#A5D6A7',
  },
  submitButtonText: { 
    color: '#FFF', 
    fontSize: 16, 
    fontWeight: '600', 
    marginLeft: 8,
  },
  backButton: { 
    flexDirection: 'row', 
    padding: 16, 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  backButtonText: { 
    color: '#666', 
    fontSize: 14, 
    marginLeft: 8,
  },
});