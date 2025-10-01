import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Dimensions, StatusBar, TouchableOpacity } from 'react-native';
import { useSpring, animated } from '@react-spring/native';
import { useDrag } from 'react-use-gesture';
import { AntDesign } from '@expo/vector-icons';
import Flashcard from './Flashcard';
import { allGroups as wordGroups } from './data/gre_words';

const { width, height } = Dimensions.get('window');

const AnimatedView = animated(View);

const Deck = ({ route }) => {
  const groupIndex = route.params?.groupIndex ?? 0;
  const groupWords = wordGroups[groupIndex] || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [wordStatuses, setWordStatuses] = useState(Array(groupWords.length).fill('default'));

  // If there are no words in this group, show a message
  if (!groupWords.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>No words available in this group.</Text>
      </View>
    );
  }
  
  const getBackgroundColor = (status) => {
    if (status === 'correct') return '#4CAF50';
    if (status === 'incorrect') return '#FF4444';
    return '#808080';
  };

  const [{ x, rot, scale, bgColor }, api] = useSpring(() => ({
    x: 0,
    rot: 0,
    scale: 1,
    bgColor: getBackgroundColor(wordStatuses[currentIndex]),
    config: { tension: 500, friction: 30 }
  }));

  useEffect(() => {
    api.start({ bgColor: getBackgroundColor(wordStatuses[currentIndex]) });
  }, [currentIndex, wordStatuses, api]);

  const bind = useDrag(({ down, movement: [mx], velocity }) => {
    const trigger = velocity > 0.2;
    
    if (!down && trigger) {
      const direction = mx < 0 ? 1 : -1;
      const newIndex = currentIndex + direction;
      
      if (newIndex >= 0 && newIndex < groupWords.length) {
        setCurrentIndex(newIndex);
        setFlipped(false);
        api.start({ x: 0, rot: 0, scale: 1 });
      }
    } else {
      api.start({
        x: down ? mx : 0,
        rot: down ? mx / 20 : 0,
        scale: down ? 1.1 : 1,
        immediate: down
      });
    }
  });

  const handleResponse = (isCorrect) => {
    const newStatus = isCorrect ? 'correct' : 'incorrect';
    const newStatuses = [...wordStatuses];

    if (newStatuses[currentIndex] === newStatus) {
      newStatuses[currentIndex] = 'default';
    } else {
      newStatuses[currentIndex] = newStatus;
    }

    setWordStatuses(newStatuses);
  };

  return (
    <View style={styles.container}>
      <AnimatedView
        {...bind()}
        style={[
          styles.deck,
          {
            transform: [
              { translateX: x },
              { scale: scale },
              { rotateZ: rot.to(r => `${r}deg`) }
            ],
            backgroundColor: bgColor
          },
        ]}
      >
        <Flashcard 
          word={groupWords[currentIndex].word} 
          meaning={groupWords[currentIndex].meaning}
          isFlipped={flipped}
          onFlip={() => setFlipped(!flipped)}
          onCorrect={() => handleResponse(true)}
          onIncorrect={() => handleResponse(false)}
          status={wordStatuses[currentIndex]}
        />
      </AnimatedView>
      <View style={styles.progress}>
        <TouchableOpacity 
          style={styles.arrowButton}
          onPress={() => {
            if (currentIndex > 0) {
              setCurrentIndex(currentIndex - 1);
              setFlipped(false);
            }
          }}
          disabled={currentIndex === 0}
        >
          <AntDesign 
            name="left" 
            size={24} 
            color={currentIndex === 0 ? '#ccc' : '#666'} 
          />
        </TouchableOpacity>
        <Text style={styles.progressText}>
          {currentIndex + 1} / {groupWords.length}
        </Text>
        <TouchableOpacity 
          style={styles.arrowButton}
          onPress={() => {
            if (currentIndex < groupWords.length - 1) {
              setCurrentIndex(currentIndex + 1);
              setFlipped(false);
            }
          }}
          disabled={currentIndex === groupWords.length - 1}
        >
          <AntDesign 
            name="right" 
            size={24} 
            color={currentIndex === groupWords.length - 1 ? '#ccc' : '#666'} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121212',
  },
  message: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    padding: 20,
  },
  deck: {
    position: 'absolute',
    width: width - 40,
    height: height * 0.6,
    top: height * 0.08, // Moved up from 0.15 to 0.08 (closer to the top)
    left: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  progress: {
    position: 'absolute',
    bottom: 40,
    zIndex: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
    marginHorizontal: 15,
  },
  arrowButton: {
    padding: 8,
  },
});

export default Deck;
