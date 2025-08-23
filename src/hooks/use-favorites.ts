"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Favorites, FavoriteItemType } from '@/lib/types';

const initialFavorites: Favorites = {
  poojas: [],
  mantras: [],
  festivals: [],
  temples: [],
};

const FAVORITES_KEY = 'pujaconnect_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorites>(initialFavorites);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error('Failed to parse favorites from localStorage', error);
      setFavorites(initialFavorites);
    }
    setIsLoaded(true);
  }, []);

  const updateFavorites = (newFavorites: Favorites) => {
    setFavorites(newFavorites);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  };

  const toggleFavorite = useCallback((id: string, type: FavoriteItemType) => {
    setFavorites(prev => {
      const currentList = prev[type] || [];
      const isFavorited = currentList.includes(id);
      const newList = isFavorited
        ? currentList.filter(itemId => itemId !== id)
        : [...currentList, id];
      
      const newFavorites = { ...prev, [type]: newList };
      
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      } catch (error) {
        console.error('Failed to save favorites to localStorage', error);
      }

      return newFavorites;
    });
  }, []);

  const isFavorite = (id: string, type: FavoriteItemType): boolean => {
    return !!favorites[type]?.includes(id);
  };

  return { favorites, toggleFavorite, isFavorite, isLoaded };
}
