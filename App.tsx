import 'react-native-gesture-handler';

import { Text, Image, Button, TouchableOpacity, Alert, TouchableHighlight, TouchableWithoutFeedback, View, Pressable, StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/Dashboard';
import ScrollBarSection from './screens/ScrollBarSection';
import { FlatListSection } from './screens/FlatListSection';
import UserInputPractices from './screens/UserInputRelated';
import LayoutPractice from './screens/LayoutPractice';
import BottomNavigator from './navigation/BottomNavigation';
import DrawerNavigator from './navigation/DrawerNavigation';
import { AppProvider } from './Context/AppContext';

//defining screeen types

export type RootStackParamList = {
  Home: undefined;
  Details: { username?: string } | undefined
  ScrollBarSection: { scrollName: string | undefined };
  FlatListSection: { FlatListSection: string | undefined };
  UserInputPractices: { UserInputPractices: string | undefined };
  LayoutPractice: { layoutPracticeTitle: string | undefined }
}

const Stack = createNativeStackNavigator<RootStackParamList>();
const App = () => {


  return (
    <AppProvider>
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
              headerShown: false,
              headerStyle: { backgroundColor: 'orange' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}

          />
          <Stack.Screen

            name='ScrollBarSection'
            component={ScrollBarSection}
            options={{
              title: '📄 Details',
              headerShown: false,
              headerStyle: { backgroundColor: 'orange' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          />

          <Stack.Screen
            name='FlatListSection'
            component={FlatListSection}
            options={{
              title: '📄 Details',
              headerShown: false,
              headerStyle: { backgroundColor: 'orange' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          />

          <Stack.Screen
            name='UserInputPractices'
            component={UserInputPractices}
            options={{
              headerShown: false,
              headerStyle: { backgroundColor: 'skyblue' },
              headerTintColor: '#995151ff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          />


          <Stack.Screen
            name='LayoutPractice'
            component={LayoutPractice}
            options={{
              headerShown: false,
              headerStyle: { backgroundColor: 'skyblue' },
              headerTintColor: '#8b1a1aff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          />


        </Stack.Navigator>

        {/* <BottomNavigator /> */}

        {/* <DrawerNavigator /> */}
      </NavigationContainer>
    </AppProvider>

  )
}

export default App

