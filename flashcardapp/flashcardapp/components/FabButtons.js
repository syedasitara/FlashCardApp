import React from 'react';
import { View, TouchableOpacity, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from '../styles/styles';

const FabButtons = ({ onAdd, onEdit, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Delete Card',
      'Are you sure you want to delete this flashcard?',
      [
        { 
          text: 'Cancel', 
          style: 'cancel' 
        },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: onDelete 
        },
      ]
    );
  };

  return (
    <View style={styles.fabContainer}>
      <TouchableOpacity 
        style={[styles.fab, styles.fabDelete]} 
        onPress={handleDelete}
      >
        <Icon name="trash-can-outline" size={24} color="#FFF" />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.fab, styles.fabEdit]} 
        onPress={onEdit}
      >
        <Icon name="pencil-outline" size={24} color="#FFF" />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.fab, styles.fabAdd]} 
        onPress={onAdd}
      >
        <Icon name="plus" size={28} color="#FFF" />
      </TouchableOpacity>
    </View>
  );
};

export default FabButtons;