import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Button } from 'react-native';

export default function App() {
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
    <Text>{item.name}</Text>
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