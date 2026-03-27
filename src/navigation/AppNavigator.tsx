import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/colors';

// Screens
import { HomeScreen } from '../screens/main/HomeScreen';
import { RouteScreen } from '../screens/main/RouteScreen';
import { MapScreen } from '../screens/main/MapScreen';
import { ContactsScreen } from '../screens/main/ContactsScreen';
import { DateScreen } from '../screens/main/DateScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();

export type AppTabParamList = {
  Home: undefined;
  Route: undefined;
  Map: undefined;
  Contacts: undefined;
  Date: undefined;
};

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';

          if (route.name === 'Home') {
            iconName = focused ? 'shield' : 'shield-outline';
          } else if (route.name === 'Route') {
            iconName = focused ? 'navigate' : 'navigate-outline';
          } else if (route.name === 'Map') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Contacts') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Date') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.pink[600],
        tabBarInactiveTintColor: colors.gray[500],
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.pink[100],
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: colors.pink[500],
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '700',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          title: 'Início',
          headerTitle: 'SafeHer',
        }}
      />
      <Tab.Screen 
        name="Route" 
        component={RouteScreen}
        options={{
          title: 'Trajeto',
          headerTitle: 'Rastreamento',
        }}
      />
      <Tab.Screen 
        name="Map" 
        component={MapScreen}
        options={{
          title: 'Mapa',
          headerTitle: 'Mapa de Segurança',
        }}
      />
      <Tab.Screen 
        name="Contacts" 
        component={ContactsScreen}
        options={{
          title: 'Contatos',
          headerTitle: 'Contatos de Emergência',
        }}
      />
      <Tab.Screen 
        name="Date" 
        component={DateScreen}
        options={{
          title: 'Encontro',
          headerTitle: 'Modo Encontro',
        }}
      />
    </Tab.Navigator>
  );
}