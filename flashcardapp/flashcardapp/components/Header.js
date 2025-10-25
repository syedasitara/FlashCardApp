import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/styles';
import { colors } from '../constants/colors';

const Header = ({ cards, currentIndex }) => {
  const progress = cards.length > 0 ? (currentIndex + 1) / cards.length : 0;

  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>🎯 Flashcard Master</Text>
      <Text style={styles.headerSubtitle}>
        {cards.length > 0 ? 
          `Card ${currentIndex + 1} of ${cards.length}` : 
          'Ready to learn something new?'
        }
      </Text>
      
      {cards.length > 0 && (
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${progress * 100}%` }
            ]} 
          />
        </View>
      )}
    </View>
  );
};

export default Header;