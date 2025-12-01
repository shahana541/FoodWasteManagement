import React from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image 
        source={{uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836'}}
        style={styles.logo}
      />
      <Text style={styles.title}>Welcome to Food Waste Manager</Text>
      <Text style={styles.subtitle}>Connecting restaurants with NGOs to reduce food waste.</Text>

      <View style={styles.buttonContainer}>
        <Button title="Login" onPress={() => navigation.navigate('Login')} color="#4CAF50" />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Register" onPress={() => navigation.navigate('Register')} color="#4CAF50" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4CAF50',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginVertical: 8,
  },
});
