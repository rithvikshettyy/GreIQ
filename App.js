import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import GroupSelection from './GroupSelection';
import Deck from './Deck';
import ProfileScreen from './ProfileScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#808080" />
      <Stack.Navigator 
        initialRouteName="Groups"
        screenOptions={({ navigation }) => ({ // Add navigation prop
          headerStyle: {
            backgroundColor: '#121212',
            elevation: 0, // for Android
            shadowOpacity: 0, // for iOS
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerBackTitleVisible: false, // Hides the back button text
          headerShadowVisible: false, // Removes the bottom border/shadow
          headerRight: () => ( // Add headerRight button
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Ionicons name="person-circle-outline" size={28} color="white" style={{ marginRight: 15 }} />
            </TouchableOpacity>
          ),
        })}
      >
        <Stack.Screen 
          name="Groups" 
          component={GroupSelection}
          options={{
            title: '',
          }}
        />
        <Stack.Screen 
          name="Flashcards" 
          component={Deck}
          options={{
            title: 'Flashcards',
            headerBackVisible: true,
            headerRight: null, // Hide profile button on this screen
          }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{
            title: 'Profile',
            headerRight: null, // Hide profile button on this screen
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}