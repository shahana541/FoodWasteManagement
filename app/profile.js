// app/profile.js (Enhanced Profile Screen)
import { Stack, useRouter } from 'expo-router';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const userInfo = {
  name: 'Sara Thomas',
  role: 'Restaurant Manager',
  email: 'sara@greenleaf.com',
  phone: '+1 (555) 123-4567',
  restaurant: 'GreenLeaf Eatery',
  joinDate: 'January 2024',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786',
  stats: {
    foodsPosted: 24,
    requests: 18,
    approved: 16,
    mealsSaved: 156,
    rating: 4.8,
  },
};

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => router.replace('/')
        },
      ]
    );
  };

  const StatItem = ({ icon, value, label }) => (
    <View style={styles.statItem}>
      <Ionicons name={icon} size={20} color="#4CAF50" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const MenuItem = ({ icon, title, subtitle, onPress, color = '#333' }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <View style={styles.menuText}>
        <Text style={styles.menuTitle}>{title}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ 
        title: 'Profile',
        headerStyle: { backgroundColor: '#F8F9FA' },
        headerTintColor: '#2E7D32',
      }} />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: userInfo.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{userInfo.name}</Text>
          <Text style={styles.role}>{userInfo.role}</Text>
          <Text style={styles.restaurant}>{userInfo.restaurant}</Text>
          
          <View style={styles.rating}>
            <Ionicons name="star" size={16} color="#FFA726" />
            <Text style={styles.ratingText}>{userInfo.stats.rating}</Text>
            <Text style={styles.ratingLabel}>Rating</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatItem icon="fast-food" value={userInfo.stats.foodsPosted} label="Posted" />
          <StatItem icon="checkmark-circle" value={userInfo.stats.approved} label="Approved" />
          <StatItem icon="people" value={userInfo.stats.mealsSaved} label="Meals Saved" />
        </View>

        {/* Profile Information */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          
          <View style={styles.infoItem}>
            <Ionicons name="mail" size={18} color="#666" />
            <Text style={styles.infoText}>{userInfo.email}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Ionicons name="call" size={18} color="#666" />
            <Text style={styles.infoText}>{userInfo.phone}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Ionicons name="calendar" size={18} color="#666" />
            <Text style={styles.infoText}>Member since {userInfo.joinDate}</Text>
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <MenuItem 
            icon="settings" 
            title="Settings" 
            subtitle="App preferences and notifications"
            onPress={() => Alert.alert('Settings', 'Settings screen would open here')}
          />
          
          <MenuItem 
            icon="document-text" 
            title="Donation History" 
            subtitle="View your past donations"
            onPress={() => Alert.alert('History', 'Donation history would open here')}
          />
          
          <MenuItem 
            icon="bar-chart" 
            title="Analytics" 
            subtitle="Your impact and statistics"
            onPress={() => Alert.alert('Analytics', 'Analytics dashboard would open here')}
          />
          
          <MenuItem 
            icon="help-circle" 
            title="Help & Support" 
            subtitle="Get help and contact support"
            onPress={() => Alert.alert('Support', 'Support screen would open here')}
          />
          
          <MenuItem 
            icon="shield-checkmark" 
            title="Privacy & Security" 
            onPress={() => Alert.alert('Privacy', 'Privacy settings would open here')}
          />
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color="#FF6B6B" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  scrollContainer: { flexGrow: 1 },
  profileHeader: { 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    padding: 32, 
    borderBottomWidth: 1, 
    borderBottomColor: '#E0E0E0',
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 16 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  role: { fontSize: 16, color: '#666', marginBottom: 4 },
  restaurant: { fontSize: 14, color: '#4CAF50', fontWeight: '500', marginBottom: 12 },
  rating: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 14, color: '#333', marginLeft: 4, marginRight: 8, fontWeight: '500' },
  ratingLabel: { fontSize: 14, color: '#666' },
  statsGrid: { 
    flexDirection: 'row', 
    backgroundColor: '#FFF', 
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#333', marginVertical: 4 },
  statLabel: { fontSize: 12, color: '#666' },
  infoSection: { backgroundColor: '#FFF', padding: 20, marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  infoItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  infoText: { fontSize: 16, color: '#333', marginLeft: 12 },
  menuSection: { backgroundColor: '#FFF', paddingVertical: 8, marginTop: 8 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuIcon: { width: 40, alignItems: 'center' },
  menuText: { flex: 1, marginLeft: 12 },
  menuTitle: { fontSize: 16, color: '#333', marginBottom: 2 },
  menuSubtitle: { fontSize: 14, color: '#666' },
  logoutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#FFF', 
    marginTop: 8,
    padding: 16,
  },
  logoutText: { 
    color: '#FF6B6B', 
    fontSize: 16, 
    fontWeight: '600', 
    marginLeft: 8,
  },
});