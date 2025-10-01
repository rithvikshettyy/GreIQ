import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { allGroups as wordGroups } from './data/gre_words';

const { width } = Dimensions.get('window');
const COLUMNS = 3;
const SPACING = 10;
const ITEM_WIDTH = (width - (COLUMNS + 1) * SPACING) / COLUMNS;

const GroupSelection = ({ navigation }) => {
  const renderGroupButton = (index) => {
    const groupNumber = index + 1;
    return (
      <TouchableOpacity
        key={index}
        style={styles.groupButton}
        onPress={() => navigation.navigate('Flashcards', { groupIndex: index })}
      >
        <View style={styles.groupContent}>
          <Text style={styles.groupText}>Group {groupNumber}</Text>
          <View style={styles.underline} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>GreIQ</Text>
      <Text style={styles.tagline}>Level up your GRE vocab with GreIQ</Text>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {wordGroups
            .map((group, index) => ({group, index}))
            .filter(({group}) => group && group.length > 0)
            .map(({index}) => renderGroupButton(index))
          }
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: SPACING,
    paddingTop: 30,
  },
  title: {
    fontSize: 44,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: -35,
  },
  tagline: {
    fontSize: 16,
    color: '#8e8e93',
    textAlign: 'center',
    marginBottom: 30,
  },
  scrollView: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: SPACING,
  },
  groupButton: {
    width: ITEM_WIDTH,
    height: 80,
    marginBottom: SPACING,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1e1e1e',
  },
  groupContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  groupText: {
    color: '#4a9eff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  underline: {
    width: '80%',
    height: 1,
    backgroundColor: '#333',
  },
});

export default GroupSelection;