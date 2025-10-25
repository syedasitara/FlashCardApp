import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { styles } from '../styles/styles';

const CardModal = ({
  editingCard,
  question,
  answer,
  setQuestion,
  setAnswer,
  onSave,
  onCancel
}) => {
  const handleSave = () => {
    if (!question.trim() || !answer.trim()) {
      Alert.alert('⚠️ Missing Information', 'Please enter both question and answer to continue.');
      return;
    }
    onSave();
  };

  return (
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>
          {editingCard ? '✏️ Edit Flashcard' : '✨ Create New Flashcard'}
        </Text>
        
        <TextInput
          style={styles.input}
          placeholder="💭 Enter your question here..."
          placeholderTextColor="#a0aec0"
          value={question}
          onChangeText={setQuestion}
          multiline
          autoFocus
        />
        
        <TextInput
          style={[styles.input, styles.answerInput]}
          placeholder="🎯 Enter the answer here..."
          placeholderTextColor="#a0aec0"
          value={answer}
          onChangeText={setAnswer}
          multiline
        />
        
        <View style={styles.modalButtons}>
          <TouchableOpacity 
            style={[styles.modalButton, styles.cancelButton]} 
            onPress={onCancel}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.modalButton, styles.saveButton]} 
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>
              {editingCard ? 'Update' : 'Create'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CardModal;