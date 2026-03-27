import React, { useCallback, useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { storage } from '../utils/storage';
import { colors } from '../styles/colors';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  const checkAuthStatus = async () => {
    try {
      const user = await storage.getUser();
      const seen = await storage.hasSeenOnboarding();

      setIsAuthenticated(user !== null);
      setHasSeenOnboarding(seen);
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    storage.setOnAuthChange(() => {
      checkAuthStatus();
    });
    checkAuthStatus();
  }, []);

  // ⏳ Loading
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.pink[50],
        }}
      >
        <ActivityIndicator size="large" color={colors.pink[500]} />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      key={isAuthenticated ? 'app' : 'auth'} // força re-render
    >
      {isAuthenticated ? (
        <Stack.Screen name="AppNavigator" component={AppNavigator} />
      ) : (
        <Stack.Screen
          name="AuthNavigator"
          component={AuthNavigator}
          initialParams={{ hasSeenOnboarding }}
        />
      )}
    </Stack.Navigator>
  );
}

export type RootStackParamList = {
  AuthNavigator: { hasSeenOnboarding: boolean } | undefined;
  AppNavigator: undefined;
};