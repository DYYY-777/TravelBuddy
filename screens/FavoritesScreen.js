
import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView
} from 'react-native';

import DestinationCard from '../components/DestinationCard';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useFavorites();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Favorites ♥</Text>

        <Text style={styles.subtitle}>
          {favorites.length} destinasi tersimpan
        </Text>
      </View>

      <FlatList
        data={favorites}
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
            Belum ada destinasi favorit.
            {'\n'}
            Tambahkan destinasi melalui halaman Detail.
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
    color: '#2D3436'
  },
  subtitle: {
    color: '#636E72',
    marginTop: 7
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 25
  },
  empty: {
    textAlign: 'center',
    color: '#636E72',
    marginTop: 50,
    lineHeight: 25
  }
});
