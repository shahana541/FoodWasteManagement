import { Stack } from 'expo-router';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Generate 22 history items
const historyData = Array.from({ length: 22 }).map((_, index) => {
  const foods = [
    'Vegetable Biryani', 'Fruit Salad Bowls', 'Creamy Pasta', 'Veg Sandwich Pack',
    'Rice & Dal Combo', 'Fresh Rotis', 'Paneer Curry', 'Mixed Veg Curry', 
    'Boiled Rice Bucket', 'Soup Packets', 'Idli Boxes', 'Paratha Packs',
    'Dosa Batter', 'Curd Cups', 'Fruit Boxes', 'Khichdi Box', 'Upma Bowl',
    'Pasta Tray', 'Tea Flask', 'Bread Loaves', 'Snacks Packets', 'Veg Pulao'
  ];

  const actions = ['Requested', 'Collected', 'Received', 'Delivered'];
  const statuses = ['Approved', 'Completed', 'Pending', 'Rejected'];

  return {
    id: 'h' + (index + 1),
    food: foods[index],
    date: `2025-10-${String((index % 28) + 1).padStart(2, '0')}`,
    action: actions[index % actions.length],
    status: statuses[index % statuses.length],
  };
});

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>History</Text>

      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.food}>{item.food}</Text>
            <Text style={styles.details}>Date: {item.date}</Text>
            <Text style={styles.details}>Action: {item.action}</Text>

            {/* Status Badge */}
            <View style={[styles.statusBadge, getStatusBackground(item.status)]}>
              <Text style={[styles.statusText, getStatusStyle(item.status)]}>
                {item.status}
              </Text>
            </View>
          </View>
        )}
      />

      <Stack.Screen options={{ title: 'History' }} />
    </View>
  );
}

function getStatusStyle(status) {
  switch (status) {
    case 'Approved': return { color: '#2E7D32' };
    case 'Completed': return { color: '#1B5E20' };
    case 'Pending': return { color: '#FF8F00' };
    case 'Rejected': return { color: '#D32F2F' };
    default: return { color: '#555' };
  }
}

function getStatusBackground(status) {
  switch (status) {
    case 'Approved': return { backgroundColor: '#C8E6C9' };
    case 'Completed': return { backgroundColor: '#A5D6A7' };
    case 'Pending': return { backgroundColor: '#FFE082' };
    case 'Rejected': return { backgroundColor: '#FFCDD2' };
    default: return { backgroundColor: '#EEE' };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9F5',
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 14,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    width: width * 0.92,
    alignSelf: 'center',

    // shadow for Android + iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },

  food: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 8,
  },

  details: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },

  statusBadge: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },

  statusText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
