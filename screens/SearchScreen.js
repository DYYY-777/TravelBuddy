
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  SafeAreaView
} from 'react-native';

import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function SearchScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const filteredDestinations = destinations.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Places</Text>

        <TextInput
          style={styles.input}
          placeholder="Cari destinasi wisata..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#999"
        />
      </View>

      <FlatList
        data={filteredDestinations}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            onPress={() =>
              navigation.navigate('Detail', {
                destination: item
              })
            }
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Destinasi tidak ditemukan.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7F6'
  },
  header: {
    padding: 20
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 18
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0'
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 25
  },
  empty: {
    textAlign: 'center',
    color: '#636E72',
    marginTop: 30
  }
});
