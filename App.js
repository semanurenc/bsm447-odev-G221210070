import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Button, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';
import { Ionicons } from '@expo/vector-icons';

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


<View
  pointerEvents="none"
  style={StyleSheet.absoluteFill}
>
  {[
    ['8%', '12%', 2],
    ['14%', '78%', 3],
    ['22%', '35%', 2],
    ['28%', '90%', 2],
    ['36%', '18%', 3],
    ['43%', '65%', 2],
    ['51%', '8%', 2],
    ['58%', '85%', 3],
    ['66%', '42%', 2],
    ['73%', '15%', 2],
    ['81%', '72%', 3],
    ['89%', '30%', 2],
    ['95%', '92%', 2],
  ].map((star, index) => (
    <View
      key={index}
      style={{
        position: 'absolute',
        top: star[0],
        left: star[1],
        width: star[2],
        height: star[2],
        borderRadius: 5,
        backgroundColor: '#FFFFFF',
        opacity: 0.7,
      }}
    />
  ))}
</View>


      
<View style={{ alignItems: 'center', marginBottom: 18 }}>
  <Text style={{
    color: '#94A3B8',
    fontSize: 10,
    letterSpacing: 4,
    marginBottom: 8,
  }}>
    GALAKTİK VERİ TABANI
  </Text>

  <Text style={{
    color: '#FFE81F',
    fontSize: 27,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  }}>
    STAR WARS
  </Text>

  <Text style={{
    color: '#E2E8F0',
    fontSize: 12,
    letterSpacing: 2,
    marginTop: 5,
  }}>
    ARAÇ ANSİKLOPEDİSİ
  </Text>
</View>



<TextInput
  placeholder="Araç ara..."
  placeholderTextColor="#94A3B8"
  value={search}
  onChangeText={setSearch}
  style={styles.searchInput}
/>



<TouchableOpacity
  onPress={() => setSortAscending(!sortAscending)}
  style={{
  alignSelf: 'center',
  backgroundColor: '#FFE81F',
  paddingVertical: 10,
  paddingHorizontal: 24,
  borderRadius: 8,
  marginBottom: 12,
}}
>
  <Text style={{
    color: '#101827',
    fontSize: 15,
    fontWeight: 'bold',
  }}>
    {sortAscending ? 'A → Z' : 'Z → A'}
  </Text>
</TouchableOpacity>



<FlatList
style={{ width: '100%' }}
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
  nextPage ? (
    <TouchableOpacity
      onPress={loadMore}
      style={{
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: '#FFE81F',
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 24,
        marginVertical: 20,
      }}
    >
      <Text style={{ color: '#FFE81F', fontSize: 15 }}>
        DAHA FAZLA YÜKLE
      </Text>
    </TouchableOpacity>
  ) : null
}

  keyExtractor={(item) => item.url}
  
renderItem={({ item, index }) => (
  <TouchableOpacity
    style={styles.vehicleCard}
    onPress={() => navigation.navigate('Detail', { vehicle: item })}
  >
    <View style={{ flex: 1 }}>
      <Text style={{
        color: '#FFE81F',
        fontSize: 10,
        letterSpacing: 2,
        marginBottom: 7,
      }}>
        ARAÇ / {String(index + 1).padStart(2, '0')}
      </Text>

      <Text style={{
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
      }}>
        {item.name}
      </Text>
    </View>

    <Ionicons
      name="chevron-forward"
      size={20}
      color="#FFE81F"
    />
  </TouchableOpacity>
)}

/>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101827',
    
    paddingTop: 15,
  },

  searchInput: {
  width: '90%',
  alignSelf: 'center',
  backgroundColor: '#1E293B',
  color: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#475569',
  borderRadius: 10,
  padding: 12,
  marginVertical: 15,
},


vehicleCard: {
  width: '94%',
  alignSelf: 'center',
  backgroundColor: '#1E293B',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: 18,
  marginVertical: 6,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#475569',
  borderLeftWidth: 3,
  borderLeftColor: '#FFE81F',
},


});



function TabScreens() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#101827',
        },
        headerTintColor: '#FFE81F',
        tabBarStyle: {
          backgroundColor: '#101827',
          borderTopColor: '#334155',
        },
        tabBarActiveTintColor: '#FFE81F',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === 'Liste' ? 'list' : 'bookmark'}
            size={size}
            color={color}
          />
        ),
      })}
    >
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
          options={({ navigation }) => ({
            title: 'Araç Detayı',
            headerStyle: {
              backgroundColor: '#101827',
            },
            headerTintColor: '#FFE81F',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            
headerLeft: ({ canGoBack }) =>
  canGoBack ? (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      style={{ padding: 8 }}
    >
      <Ionicons name="chevron-back" size={28} color="#FFE81F" />
    </TouchableOpacity>
  ) : null,

            
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
