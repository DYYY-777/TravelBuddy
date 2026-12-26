
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

export default function DestinationCard({ item, onPress }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.location}>
          📍 {item.location}
        </Text>

        <Text style={styles.price}>
          {item.price}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 3
  },
  image: {
    width: '100%',
    height: 180
  },
  content: {
    padding: 15
  },
  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2D3436'
  },
  location: {
    fontSize: 13,
    color: '#636E72',
    marginTop: 6
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#00B894',
    marginTop: 10
  }
});
