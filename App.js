import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Button, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
function HomeScreen({ navigation }) {
  const [vehicles, setVehicles] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [search, setSearch] = useState('');
  const [sortAscending, setSortAscending] = useState(true);
  useEffect(() => {
  fetch('https://swapi.dev/api/vehicles/')
    .then(response => response.json())
    .then(data => {
  setVehicles(data.results);
  setNextPage(data.next);
});
}, []);
const loadMore = () => {
  if (nextPage) {
    fetch(nextPage)
      .then(response => response.json())
      .then(data => {
        setVehicles(previous => [...previous, ...data.results]);
        setNextPage(data.next);
      });
  }
};
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
  Star Wars Araç Ansiklopedisi
</Text>

<TextInput
  placeholder="Araç ara..."
  value={search}
  onChangeText={setSearch}
  style={styles.searchInput}
/>
<Button
  title={sortAscending ? 'A→Z' : 'Z→A'}
  onPress={() => setSortAscending(!sortAscending)}
/>

<FlatList
  data={vehicles
  .filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) =>
    sortAscending
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  )
}
ListFooterComponent={
  nextPage ? <Button title="Daha fazla" onPress={loadMore} /> : null
}
  keyExtractor={(item) => item.url}
  renderItem={({ item }) => (
  <TouchableOpacity
    onPress={() => navigation.navigate('Detail', { vehicle: item })}
  >
    <Text>{item.name}</Text>
  </TouchableOpacity>
)}
/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },

  searchInput: {
  width: '90%',
  borderWidth: 1,
  borderColor: '#ccc',
  borderRadius: 8,
  padding: 10,
  marginVertical: 15,
},
});
function TabScreens() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={HomeScreen}
        options={{ title: 'Araç Listesi' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
      />
    </Tab.Navigator>
  );
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
  name="Home"
  component={TabScreens}
  options={{ headerShown: false }}
/>
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{ title: 'Araç Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}