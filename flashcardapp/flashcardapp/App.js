import React, { useState, useEffect } from 'react';
import { View, Modal, StatusBar } from 'react-native';
import { loadCards, saveCards } from './utils/storage';
import Header from './components/Header';
import Flashcard from './components/Flashcard';
import Controls from './components/Controls';
import FabButtons from './components/FabButtons';
import EmptyState from './components/EmptyState';
import CardModal from './components/CardModal';
import { styles } from './styles/styles';

export default function App() {
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  useEffect(() => {
    initializeCards();
  }, []);

  const initializeCards = async () => {
    const savedCards = await loadCards();
    setCards(savedCards);
  };

  const handleSaveCards = async (newCards) => {
    await saveCards(newCards);
    setCards(newCards);
  };

  const addCard = () => {
    setEditingCard(null);
    setQuestion('');
    setAnswer('');
    setModalVisible(true);
  };

  const editCard = (card) => {
    setEditingCard(card);
    setQuestion(card.question);
    setAnswer(card.answer);
    setModalVisible(true);
  };

  const deleteCard = () => {
    if (cards.length === 0) return;
    
    const newCards = cards.filter((_, index) => index !== currentIndex);
    handleSaveCards(newCards);
    
    if (currentIndex >= newCards.length && newCards.length > 0) {
      setCurrentIndex(newCards.length - 1);
    } else if (newCards.length === 0) {
      setCurrentIndex(0);
    }
    setShowAnswer(false);
  };

  const handleSaveCard = () => {
    if (!question.trim() || !answer.trim()) return;

    let newCards;
    if (editingCard) {
      newCards = cards.map(card => 
        card === editingCard ? { question: question.trim(), answer: answer.trim() } : card
      );
    } else {
      newCards = [...cards, { question: question.trim(), answer: answer.trim() }];
    }

    handleSaveCards(newCards);
    setModalVisible(false);
    
    if (!editingCard) {
      setCurrentIndex(newCards.length - 1);
    }
  };

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  };

  const flipCard = () => {
    setShowAnswer(!showAnswer);
  };

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#667eea" 
        translucent 
      />
      
      <Header cards={cards} currentIndex={currentIndex} />
      
      <View style={styles.content}>
        {cards.length === 0 ? (
          <EmptyState onAddCard={addCard} />
        ) : (
          <>
            <Flashcard 
              card={cards[currentIndex]} 
              showAnswer={showAnswer} 
              onFlip={flipCard} 
            />
            <Controls
              onPrev={prevCard}
              onNext={nextCard}
              onFlip={flipCard}
              showAnswer={showAnswer}
              currentIndex={currentIndex}
              cardsLength={cards.length}
            />
          </>
        )}
      </View>

      {cards.length > 0 && (
        <FabButtons 
          onAdd={addCard}
          onEdit={() => editCard(cards[currentIndex])}
          onDelete={deleteCard}
        />
      )}

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <CardModal
          editingCard={editingCard}
          question={question}
          answer={answer}
          setQuestion={setQuestion}
          setAnswer={setAnswer}
          onSave={handleSaveCard}
          onCancel={() => setModalVisible(false)}
        />
      </Modal>
    </View>
  );
}