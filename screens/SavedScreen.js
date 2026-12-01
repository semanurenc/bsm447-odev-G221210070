import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SavedScreen({ navigation }) {
    const [savedVehicles, setSavedVehicles] = useState([]);

useFocusEffect(
  useCallback(() => {
    const loadSavedVehicles = async () => {
      try {
        const stored = await AsyncStorage.getItem('savedVehicles');
        setSavedVehicles(stored ? JSON.parse(stored) : []);
      } catch (error) {
        console.log('Kayıtları okuma hatası:', error);
      }
    };

    loadSavedVehicles();
  }, [])
);
  return (
    <View style={styles.container}>
      <Text>Kaydedilen Araçlar</Text>
      <FlatList
  data={savedVehicles}
  keyExtractor={(item) => item.url}
  renderItem={({ item }) => (
  <TouchableOpacity
    onPress={() => navigation.navigate('Detail', { vehicle: item })}
  >
    <Text>{item.name}</Text>
  </TouchableOpacity>
)}
  ListEmptyComponent={
    <Text>Henüz kaydedilen araç yok.</Text>
  }
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
});