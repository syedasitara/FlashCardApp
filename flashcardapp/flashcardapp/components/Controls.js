import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../styles/styles';

const { width } = Dimensions.get('window');

const Controls = ({ 
  onPrev, 
  onNext, 
  onFlip, 
  showAnswer, 
  currentIndex, 
  cardsLength 
}) => {
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < cardsLength - 1;
  const isSmallScreen = width < 400;

  if (isSmallScreen) {
    // Mobile layout - vertical
    return (
      <View style={[styles.controls, styles.column, { gap: 15 }]}>
        {/* Show Answer Button - Top */}
        <TouchableOpacity 
          style={styles.showAnswerButton} 
          onPress={onFlip}
        >
          <Icon name="autorenew" size={20} color="#2D3748" />
          <Text style={styles.showAnswerButtonText}>
            {showAnswer ? 'Show Question' : 'Show Answer'}
          </Text>
        </TouchableOpacity>

        {/* Navigation Buttons - Bottom */}
        <View style={[styles.row, { justifyContent: 'space-between', width: '100%', gap: 10 }]}>
          <TouchableOpacity 
            style={[
              styles.navButton, 
              !canGoPrev && styles.navButtonDisabled,
              { flex: 1 }
            ]} 
            onPress={onPrev}
            disabled={!canGoPrev}
          >
            <Icon 
              name="chevron-left" 
              size={24} 
              color={canGoPrev ? "#667EEA" : "#CBD5E0"} 
            />
            <Text style={[
              styles.navButtonText, 
              canGoPrev ? styles.navButtonTextActive : styles.navButtonTextDisabled
            ]}>
              Prev
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.navButton, 
              !canGoNext && styles.navButtonDisabled,
              { flex: 1 }
            ]} 
            onPress={onNext}
            disabled={!canGoNext}
          >
            <Text style={[
              styles.navButtonText, 
              canGoNext ? styles.navButtonTextActive : styles.navButtonTextDisabled
            ]}>
              Next
            </Text>
            <Icon 
              name="chevron-right" 
              size={24} 
              color={canGoNext ? "#667EEA" : "#CBD5E0"} 
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Tablet/Desktop layout - horizontal
  return (
    <View style={[styles.controls, styles.row, { justifyContent: 'space-between' }]}>
      <TouchableOpacity 
        style={[
          styles.navButton, 
          !canGoPrev && styles.navButtonDisabled
        ]} 
        onPress={onPrev}
        disabled={!canGoPrev}
      >
        <Icon 
          name="chevron-left" 
          size={24} 
          color={canGoPrev ? "#667EEA" : "#CBD5E0"} 
        />
        <Text style={[
          styles.navButtonText, 
          canGoPrev ? styles.navButtonTextActive : styles.navButtonTextDisabled
        ]}>
          Previous
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.showAnswerButton} 
        onPress={onFlip}
      >
        <Icon name="autorenew" size={20} color="#2D3748" />
        <Text style={styles.showAnswerButtonText}>
          {showAnswer ? 'Show Question' : 'Show Answer'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[
          styles.navButton, 
          !canGoNext && styles.navButtonDisabled
        ]} 
        onPress={onNext}
        disabled={!canGoNext}
      >
        <Text style={[
          styles.navButtonText, 
          canGoNext ? styles.navButtonTextActive : styles.navButtonTextDisabled
        ]}>
          Next
        </Text>
        <Icon 
          name="chevron-right" 
          size={24} 
          color={canGoNext ? "#667EEA" : "#CBD5E0"} 
        />
      </TouchableOpacity>
    </View>
  );
};

export default Controls;