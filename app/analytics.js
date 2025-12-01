// app/analytics.js
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function AnalyticsScreen() {
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Analytics",
          headerStyle: { backgroundColor: "#F8F9FA" },
          headerTintColor: "#2E7D32",
        }}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Analytics Overview</Text>

        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <View style={styles.card}>
            <Ionicons name="checkmark-circle" size={28} color="#4CAF50" />
            <Text style={styles.value}>18</Text>
            <Text style={styles.label}>Collected</Text>
          </View>
          <View style={styles.card}>
            <Ionicons name="fast-food" size={28} color="#FFC107" />
            <Text style={styles.value}>24</Text>
            <Text style={styles.label}>Available</Text>
          </View>
          <View style={styles.card}>
            <Ionicons name="people" size={28} color="#2E7D32" />
            <Text style={styles.value}>156</Text>
            <Text style={styles.label}>Meals Served</Text>
          </View>
        </View>

        {/* Summary Box */}
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Monthly Impact Summary</Text>
          <Text style={styles.summaryItem}>• 45 Donations Collected</Text>
          <Text style={styles.summaryItem}>• 380+ Meals Served</Text>
          <Text style={styles.summaryItem}>• 8 Partner Restaurants</Text>
          <Text style={styles.summaryItem}>• 22 Active Volunteers</Text>
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>

        <View style={styles.activityCard}>
          <Ionicons name="fast-food-outline" size={26} color="#4CAF50" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.activityTitle}>Vegetable Biryani Collected</Text>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>
        </View>

        <View style={styles.activityCard}>
          <Ionicons name="fast-food-outline" size={26} color="#FFA726" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.activityTitle}>Fruit Bowls Distributed</Text>
            <Text style={styles.activityTime}>Yesterday</Text>
          </View>
        </View>

        <View style={styles.activityCard}>
          <Ionicons name="fast-food-outline" size={26} color="#666" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.activityTitle}>Croissants Pickup Request</Text>
            <Text style={styles.activityTime}>2 days ago</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA", padding: 16 },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 20,
    textAlign: "center",
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  card: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 5,
    elevation: 3,
  },

  value: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginTop: 6,
  },

  label: {
    color: "#666",
    fontSize: 12,
    marginTop: 4,
  },

  summaryBox: {
    backgroundColor: "#E8F5E9",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 10,
  },

  summaryItem: {
    fontSize: 14,
    color: "#555",
    marginVertical: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },

  activityCard: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },

  activityTitle: { fontSize: 15, fontWeight: "600", color: "#333" },
  activityTime: { fontSize: 12, color: "#777", marginTop: 4 },
});
