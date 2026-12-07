import { View, Text, StyleSheet, Button, Alert, TouchableOpacity, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

export default function DetailScreen({ route }) {
  const { vehicle } = route.params;
    const [isSaved, setIsSaved] = useState(false);
  useEffect(() => {
  const checkSaved = async () => {
    try {
      const stored = await AsyncStorage.getItem('savedVehicles');
      const savedVehicles = stored ? JSON.parse(stored) : [];

      const exists = savedVehicles.some(
        item => item.url === vehicle.url
      );

      setIsSaved(exists);
    } catch (error) {
      console.log('Kayıt kontrol hatası:', error);
    }
  };

  checkSaved();
}, [vehicle.url]);
  const saveVehicle = async () => {
  try {
    const stored = await AsyncStorage.getItem('savedVehicles');
    const savedVehicles = stored ? JSON.parse(stored) : [];

    const alreadySaved = savedVehicles.some(
      item => item.url === vehicle.url
    );

    if (!alreadySaved) {
      savedVehicles.push(vehicle);

      await AsyncStorage.setItem(
        'savedVehicles',
        JSON.stringify(savedVehicles)
      );
      setIsSaved(true);
      Alert.alert('Başarılı', 'Araç kaydedildi.');
    }
    else {
  const updatedVehicles = savedVehicles.filter(
    item => item.url !== vehicle.url
  );

  await AsyncStorage.setItem(
    'savedVehicles',
    JSON.stringify(updatedVehicles)
  );
setIsSaved(false);
  Alert.alert('Başarılı', 'Araç kaydedilenlerden çıkarıldı.');
}
    
  } catch (error) {
    console.log('Kaydetme hatası:', error);
  }
};
  return (
    <View style={styles.container}>
    {vehicle.name === 'AT-AT' && (
  <Image
    source={require('../assets/at_at.jpg')}
    style={styles.vehicleImage}
    resizeMode="cover"
  />
)}
      <Text style={styles.title}>{vehicle.name}</Text>
      <View style={styles.infoCard}>
  <Text style={styles.infoText}>
    Model: {vehicle.model === 'unknown' ? 'Bilinmiyor' : vehicle.model}
  </Text>
</View>

      <View style={styles.infoCard}>
  <Text style={styles.infoText}>
    Üretici: {vehicle.manufacturer === 'unknown'
      ? 'Bilinmiyor'
      : vehicle.manufacturer}
  </Text>
</View>

      <View style={styles.infoCard}>
  <Text style={styles.infoText}>
    Uzunluk: {vehicle.length === 'unknown'
      ? 'Bilinmiyor'
      : vehicle.length + ' m'}
  </Text>
</View>


<View style={styles.infoCard}>
  <Text style={styles.infoText}>
    Personel: {vehicle.crew === 'unknown'
      ? 'Bilinmiyor'
      : vehicle.crew}
  </Text>
</View>


<View style={styles.infoCard}>
  <Text style={styles.infoText}>
    Yolcu kapasitesi: {vehicle.passengers === 'unknown'
      ? 'Bilinmiyor'
      : vehicle.passengers}
  </Text>
</View>

      <View style={styles.infoCard}>
  <Text style={styles.infoText}>
    Fiyat: {vehicle.cost_in_credits === 'unknown'
      ? 'Bilinmiyor'
      : vehicle.cost_in_credits + ' kredi'}
  </Text>
</View>

<TouchableOpacity
  style={styles.saveButton}
  onPress={saveVehicle}
>
  <Text style={styles.saveButtonText}>
    {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
  </Text>
</TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    padding: 20,
  },
vehicleImage: {
  width: '100%',
  height: 190,
  borderRadius: 14,
  marginBottom: 18,
  borderWidth: 1,
  borderColor: '#475569',
},
  title: {
    color: '#FFE81F',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  infoCard: {
  backgroundColor: '#1E293B',
  padding: 15,
  marginBottom: 12,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#334155',
},

infoText: {
  color: '#FFFFFF',
  fontSize: 15,
},

saveButton: {
  backgroundColor: '#FFE81F',
  padding: 16,
  borderRadius: 12,
  marginTop: 15,
  alignItems: 'center',
},

saveButtonText: {
  color: '#101827',
  fontSize: 16,
  fontWeight: 'bold',
},

});