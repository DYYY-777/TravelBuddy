
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';

import { useFavorites } from '../context/FavoritesContext';

export default function DetailScreen({ route, navigation }) {
  const { destination } = route.params;

  const { toggleFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(destination.id);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: destination.image }}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.name}>
            {destination.name}
          </Text>

          <Text style={styles.location}>
            📍 {destination.location}
          </Text>

          <Text style={styles.price}>
            {destination.price}
          </Text>

          <Text style={styles.heading}>
            About Destination
          </Text>

          <Text style={styles.description}>
            {destination.description}
          </Text>

          <TouchableOpacity
            style={[
              styles.favoriteButton,
              favorite && styles.activeFavorite
            ]}
            onPress={() => toggleFavorite(destination)}
          >
            <Text style={styles.buttonText}>
              {favorite
                ? '♥ Remove from Favorites'
                : '♡ Add to Favorites'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>
              Back to Destinations
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  image: {
    width: '100%',
    height: 300
  },
  content: {
    padding: 22
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3436'
  },
  location: {
    color: '#636E72',
    marginTop: 10,
    fontSize: 14
  },
  price: {
    color: '#00B894',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 28,
    color: '#2D3436'
  },
  description: {
    fontSize: 15,
    color: '#636E72',
    lineHeight: 25,
    marginTop: 12
  },
  favoriteButton: {
    backgroundColor: '#00B894',
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center'
  },
  activeFavorite: {
    backgroundColor: '#E17055'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  },
  backButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 10
  },
  backText: {
    color: '#00B894',
    fontWeight: 'bold'
  }
});
