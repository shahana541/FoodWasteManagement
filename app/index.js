// app/index.js (Home Screen)
import { useRouter, Stack } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Animated } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

        {/* Header Section */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' }}
            style={styles.logo}
          />
          <Text style={styles.title}>FoodSave</Text>
          <Text style={styles.subtitle}>Connecting Restaurants & NGOs to Combat Food Waste</Text>
        </Animated.View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Ionicons name="restaurant" size={24} color="#4CAF50" />
            <Text style={styles.statNumber}>127</Text>
            <Text style={styles.statLabel}>Active Restaurants</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="heart" size={24} color="#FF6B6B" />
            <Text style={styles.statNumber}>42</Text>
            <Text style={styles.statLabel}>Partner NGOs</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="fast-food" size={24} color="#FFA726" />
            <Text style={styles.statNumber}>1,258</Text>
            <Text style={styles.statLabel}>Meals Saved Today</Text>
          </View>
        </View>

        {/* Features Section */}
        <View style={styles.featuresContainer}>
          <Text style={styles.sectionTitle}>How It Works</Text>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="alert-circle" size={24} color="#4CAF50" />
            </View>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Report Surplus Food</Text>
              <Text style={styles.featureDescription}>Restaurants report excess food before it goes to waste</Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="notifications" size={24} color="#2196F3" />
            </View>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Instant Notifications</Text>
              <Text style={styles.featureDescription}>NGOs receive real-time alerts about available food</Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Ionicons name="car" size={24} color="#FF9800" />
            </View>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Efficient Distribution</Text>
              <Text style={styles.featureDescription}>Coordinated pickup and delivery to those in need</Text>
            </View>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaContainer}>
          <Text style={styles.ctaTitle}>Join the Movement Against Food Waste</Text>
          <Text style={styles.ctaSubtitle}>Be part of the solution today</Text>

          {/* Only "Create Account" kept */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push('/register')}
          >
            <Ionicons name="person-add" size={20} color="#4CAF50" />
            <Text style={styles.secondaryButtonText}>Create Account</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollContainer: { padding: 24, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 40 },
  logo: { width: 120, height: 120, borderRadius: 60, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#2E7D32', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', lineHeight: 22 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 },
  statCard: {
    alignItems: 'center',
    flex: 1,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    elevation: 2
  },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#333', marginVertical: 4 },
  statLabel: { fontSize: 12, color: '#666', textAlign: 'center' },
  featuresContainer: { marginBottom: 40 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  featureText: { flex: 1 },
  featureTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 4 },
  featureDescription: { fontSize: 14, color: '#666', lineHeight: 18 },
  ctaContainer: { alignItems: 'center' },
  ctaTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 8 },
  ctaSubtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 24 },

  // Only one button remains
  secondaryButton: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: '#4CAF50'
  },
  secondaryButtonText: { color: '#4CAF50', fontSize: 16, fontWeight: '600', marginLeft: 8 },
});
