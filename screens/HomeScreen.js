
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView
} from 'react-native';

import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subtitle}>EXPLORE THE WORLD</Text>
        <Text style={styles.title}>Destinations</Text>
        <Text style={styles.description}>
          Temukan destinasi liburan impianmu.
        </Text>
      </View>

      <FlatList
        data={destinations}
        keyExtractor={(item) => item.id}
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
        showsVerticalScrollIndicator={false}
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
    padding: 20,
    paddingTop: 15
  },
  subtitle: {
    color: '#00B894',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2D3436',
    marginTop: 5
  },
  description: {
    color: '#636E72',
    fontSize: 14,
    marginTop: 5
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 25
  }
});
