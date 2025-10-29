import { Text, Image, Button, TouchableOpacity, Alert, TouchableHighlight, TouchableWithoutFeedback, View, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/Dashboard';

//defining screeen types

export type RootStackParamList = {
  Home: undefined;
  Details: { username?: string } | undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>();
const App = () => {


  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen

          name='Home'
          component={HomeScreen}
          options={{
            title: '🏠 Home',
            headerStyle: { backgroundColor: 'skyblue' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}

        />

        <Stack.Screen

          name='Details'
          component={DetailsScreen}
          options={{
            title: '📄 Details',
            headerStyle: { backgroundColor: 'orange' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' },
          }}

        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App

