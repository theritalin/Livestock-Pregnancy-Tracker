import React, { useContext } from 'react';
import { IconButton } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { RecordsScreen } from '../screens/RecordsScreen';
import { LanguageContext } from '../context/LanguageContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../theme/Theme';

const Tab = createBottomTabNavigator();

export const AppNavigator = () => {
  const { t, locale, toggleLanguage } = useContext(LanguageContext);

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: 'gray',
        headerRight: () => (
          <IconButton
            icon={() => (
              <MaterialCommunityIcons 
                name="translate" 
                size={24} 
                color={theme.colors.onSurface} 
              />
            )}
            onPress={toggleLanguage}
            accessibilityLabel={t('language')}
          />
        ),
      }}
    >
      <Tab.Screen 
        name="Calculator" 
        component={CalculatorScreen} 
        options={{
          tabBarLabel: t('calculator'),
          title: t('calculator'),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="calculator" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen 
        name="Records" 
        component={RecordsScreen} 
        options={{
          tabBarLabel: t('records'),
          title: t('records'),
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="format-list-bulleted" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
