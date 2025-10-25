import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../styles/styles';

const EmptyState = ({ onAddCard }) => {
  return (
    <View style={styles.emptyState}>
      <Icon 
        name="cards-outline" 
        size={90} 
        color="#667eea" 
        style={styles.emptyIcon}
      />
      <Text style={styles.emptyTitle}>🌟 Create Your First Flashcard!</Text>
      <Text style={styles.emptySubtitle}>
        Start your learning journey by adding flashcards with questions and answers. 
        Flip them to test your knowledge and master any subject!
      </Text>
      <TouchableOpacity style={styles.addFirstButton} onPress={onAddCard}>
        <Icon name="plus-circle" size={24} color="#FFF" />
        <Text style={styles.addFirstButtonText}>Create Flashcard</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EmptyState;