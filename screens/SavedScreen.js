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
      <View style={{ alignItems: 'center', marginBottom: 25 }}>
  <Text style={{
    color: '#94A3B8',
    fontSize: 11,
    letterSpacing: 3,
    marginBottom: 8,
  }}>
    KİŞİSEL KOLEKSİYON
  </Text>

  <Text style={{
    color: '#FFE81F',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 2,
  }}>
    FİLOM
  </Text>

  <Text style={{
    color: '#E2E8F0',
    fontSize: 13,
    marginTop: 8,
  }}>
    Kaydedilen araç sayısı: {savedVehicles.length}
  </Text>
</View>

      <FlatList
  data={savedVehicles}
  keyExtractor={(item) => item.url}
  
renderItem={({ item, index }) => (
  <TouchableOpacity
    onPress={() => navigation.navigate('Detail', { vehicle: item })}
    style={{
      backgroundColor: '#1E293B',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 18,
      marginBottom: 12,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#475569',
      borderLeftWidth: 3,
      borderLeftColor: '#FFE81F',
    }}
  >
    <View style={{ flex: 1 }}>
      <Text style={{
        color: '#FFE81F',
        fontSize: 10,
        letterSpacing: 2,
        marginBottom: 7,
      }}>
        KAYIT / {String(index + 1).padStart(2, '0')}
      </Text>

      <Text style={{
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
      }}>
        {item.name}
      </Text>
    </View>

    <Text style={{ color: '#FFE81F', fontSize: 24 }}>
      ›
    </Text>
  </TouchableOpacity>
)}


  ListEmptyComponent={
  <View style={{
    alignItems: 'center',
    marginTop: 70,
    paddingHorizontal: 20,
  }}>
    <Text style={{
      color: '#FFE81F',
      fontSize: 20,
      marginBottom: 12,
    }}>
      FİLON HENÜZ BOŞ
    </Text>

    <Text style={{
      color: '#94A3B8',
      fontSize: 14,
      textAlign: 'center',
      lineHeight: 22,
    }}>
      Galaktik veri tabanından araçları keşfet
      ve beğendiklerini filona ekle.
    </Text>
  </View>
}

/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    padding: 20,
  },
});