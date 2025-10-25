import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../styles/styles';

const Flashcard = ({ card, showAnswer, onFlip }) => {
  const flipAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(flipAnim, {
      toValue: showAnswer ? 1 : 0,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showAnswer]);

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  if (!card) {
    return (
      <View style={styles.cardContainer}>
        <View style={[styles.card, styles.cardFront]}>
          <Text style={[styles.cardText, styles.cardFrontText]}>
            No card available
          </Text>
        </View>
      </View>
    );
  }

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onFlip}>
      <View style={styles.cardContainer}>
        <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
          <Icon name="help-circle-outline" size={50} color="rgba(255, 255, 255, 0.9)" />
          <Text style={[styles.cardText, styles.cardFrontText]}>
            {card.question}
          </Text>
          <Text style={[styles.tapHint, styles.frontTapHint]}>
            Tap to reveal answer
          </Text>
        </Animated.View>
        
        <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle]}>
          <Icon name="lightbulb-on-outline" size={50} color="rgba(255, 255, 255, 0.9)" />
          <Text style={[styles.cardText, styles.cardBackText]}>
            {card.answer}
          </Text>
          <Text style={[styles.tapHint, styles.backTapHint]}>
            Tap to see question
          </Text>
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

export default Flashcard;