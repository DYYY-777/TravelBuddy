
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem('favorites');

      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (error) {
      console.log('Gagal mengambil favorites:', error);
    }
  };

  const toggleFavorite = async (destination) => {
    const exists = favorites.some(
      item => item.id === destination.id
    );

    const updated = exists
      ? favorites.filter(item => item.id !== destination.id)
      : [...favorites, destination];

    setFavorites(updated);

    try {
      await AsyncStorage.setItem(
        'favorites',
        JSON.stringify(updated)
      );
    } catch (error) {
      console.log('Gagal menyimpan favorites:', error);
    }
  };

  const isFavorite = (id) => {
    return favorites.some(item => item.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
