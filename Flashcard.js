import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useSpring, animated } from '@react-spring/native';
import { AntDesign } from '@expo/vector-icons';

const AnimatedView = animated(View);

const Flashcard = ({ word, meaning, isFlipped, onFlip, onCorrect, onIncorrect, status }) => {
  const { frontRotation, backRotation } = useSpring({
    frontRotation: isFlipped ? 180 : 0,
    backRotation: isFlipped ? 0 : 180,
    config: { mass: 5, tension: 500, friction: 80 },
  });

  return (
    <TouchableOpacity 
      onPress={onFlip}
      style={styles.touchable}
      activeOpacity={0.9}
    >
      <View style={styles.container}>
        <AnimatedView
          style={[
            styles.card,
            {
              transform: [
                {
                  rotateY: frontRotation.to(r => `${r}deg`),
                },
              ],
            },
          ]}
        >
          <Text style={styles.text}>{word}</Text>
        </AnimatedView>
        <AnimatedView
          style={[
            styles.card,
            {
              transform: [
                {
                  rotateY: backRotation.to(r => `${r}deg`),
                },
              ],
            },
          ]}
        >
          <Text style={styles.text}>{meaning}</Text>
        </AnimatedView>
      </View>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={styles.button} 
          onPress={onIncorrect}
          activeOpacity={0.7}
        >
          <AntDesign name="close" size={22} color="white" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => {}}
          activeOpacity={0.7}
        >
          <AntDesign name="sound" size={22} color="white" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => {}}
          activeOpacity={0.7}
        >
          <AntDesign name="arrowleft" size={22} color="white" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.button} 
          onPress={onCorrect}
          activeOpacity={0.7}
        >
          <AntDesign name="check" size={22} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    width: '100%',
    height: '100%',
  },
  container: {
    width: '100%',
    height: '100%',
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    borderRadius: 20,
    padding: 20,
  },
  text: {
    fontSize: 50,
    textAlign: 'center',
    color: 'white',
    fontWeight: '300',
  },
  buttonsContainer: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 30,
  },
  button: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    width: 24,
    height: 24,
    tintColor: 'white',
  }
});

export default Flashcard;
