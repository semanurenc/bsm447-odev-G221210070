import { View, Text, StyleSheet, Button, Alert } from 'react-native';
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
      <Text>{vehicle.name}</Text>
      <Text>
  Model: {vehicle.model === 'unknown' ? 'Bilinmiyor' : vehicle.model}
</Text>
      <Text>
  Üretici: {vehicle.manufacturer === 'unknown'
    ? 'Bilinmiyor'
    : vehicle.manufacturer}
</Text>
      <Text>Uzunluk: {vehicle.length === 'unknown' ? 'Bilinmiyor' : vehicle.length + ' m'}</Text>

<Text>Personel: {vehicle.crew === 'unknown' ? 'Bilinmiyor' : vehicle.crew}</Text>

<Text>Yolcu kapasitesi: {vehicle.passengers === 'unknown' ? 'Bilinmiyor' : vehicle.passengers}</Text>
      <Text>
  Fiyat: {vehicle.cost_in_credits === 'unknown'
    ? 'Bilinmiyor'
    : vehicle.cost_in_credits + ' kredi'}
</Text>
<Button
  title={isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
  onPress={saveVehicle}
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