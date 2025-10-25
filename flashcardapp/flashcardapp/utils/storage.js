import AsyncStorage from '@react-native-async-storage/async-storage';

export const loadCards = async () => {
  try {
    const savedCards = await AsyncStorage.getItem('flashcards');
    return savedCards ? JSON.parse(savedCards) : [];
  } catch (error) {
    console.error('Error loading cards:', error);
    return [];
  }
};

export const saveCards = async (cards) => {
  try {
    await AsyncStorage.setItem('flashcards', JSON.stringify(cards));
  } catch (error) {
    console.error('Error saving cards:', error);
  }
};