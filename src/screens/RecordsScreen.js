import React, { useState, useCallback, useContext } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, Card, IconButton, ProgressBar, useTheme } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { format, differenceInDays } from 'date-fns';
import { LanguageContext } from '../context/LanguageContext';
import { RECORDS_STORAGE_KEY, GESTATION_PERIODS } from '../utils/constants';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export const RecordsScreen = () => {
  const theme = useTheme();
  const { t } = useContext(LanguageContext);
  const [records, setRecords] = useState([]);

  const loadRecords = async () => {
    try {
      const data = await AsyncStorage.getItem(RECORDS_STORAGE_KEY);
      if (data) {
        setRecords(JSON.parse(data));
      } else {
        setRecords([]);
      }
    } catch (e) {
      console.error('Failed to load records', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecords();
    }, [])
  );

  const deleteRecord = async (id) => {
    try {
      const updatedRecords = records.filter(record => record.id !== id);
      await AsyncStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(updatedRecords));
      setRecords(updatedRecords);
    } catch (error) {
      console.error('Failed to delete record', error);
    }
  };

  const confirmDelete = (id) => {
    // In a real app we might use standard React Native Alert, but keeping it simple
    deleteRecord(id);
  };

  const renderItem = ({ item }) => {
    const dueDate = new Date(item.dueDate);
    const insemDate = new Date(item.inseminationDate);
    const today = new Date();
    
    const totalDays = GESTATION_PERIODS[item.animalType];
    const daysPassed = differenceInDays(today, insemDate);
    let progress = daysPassed / totalDays;
    
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;
    
    // Remaining days
    const remaining = differenceInDays(dueDate, today);

    return (
      <Card style={styles.card}>
        <Card.Title 
          title={item.tag} 
          subtitle={`${t(item.animalType.toLowerCase())} - ${format(insemDate, 'dd/MM/yyyy')}`}
          left={(props) => <MaterialCommunityIcons {...props} name="cow" size={24} color={theme.colors.primary} />}
          right={(props) => (
             <IconButton
               {...props}
               icon="delete"
               iconColor={theme.colors.error}
               onPress={() => confirmDelete(item.id)}
             />
          )}
        />
        <Card.Content>
          <View style={styles.row}>
             <Text variant="bodyMedium">{t('estimatedDueDate')}:</Text>
             <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{format(dueDate, 'dd/MM/yyyy')}</Text>
          </View>
          <View style={styles.row}>
             <Text variant="bodyMedium">{t('daysRemaining')}:</Text>
             <Text variant="titleMedium" style={{ fontWeight: 'bold', color: theme.colors.secondary }}>
                {Math.max(0, remaining)}
             </Text>
          </View>
          
          <View style={styles.progressContainer}>
             <ProgressBar progress={progress} color={theme.colors.primary} style={styles.progressBar} />
             <View style={styles.progressTextRow}>
                <Text variant="labelSmall">{t('daysPassed')}: {Math.max(0, daysPassed)}</Text>
                <Text variant="labelSmall">{t('totalDays')}: {totalDays}</Text>
             </View>
          </View>
        </Card.Content>
      </Card>
    );
  };

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons name="clipboard-text-outline" size={64} color="#ccc" />
      <Text style={styles.emptyText}>{t('noRecords')}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={records.sort((a,b) => new Date(a.dueDate) - new Date(b.dueDate))}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={records.length === 0 ? styles.emptyList : styles.listList}
        ListEmptyComponent={renderEmptyComponent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listList: {
    padding: 16,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressContainer: {
    marginTop: 12,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 16,
    color: '#888',
    fontSize: 16,
  }
});
