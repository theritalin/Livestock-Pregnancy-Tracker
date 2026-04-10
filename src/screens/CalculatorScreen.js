import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { Text, TextInput, Button, SegmentedButtons, Card, useTheme, Snackbar } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { addDays, format, differenceInDays } from 'date-fns';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LanguageContext } from '../context/LanguageContext';
import { GESTATION_PERIODS, ANIMAL_OPTIONS, RECORDS_STORAGE_KEY } from '../utils/constants';

export const CalculatorScreen = () => {
  const theme = useTheme();
  const { t } = useContext(LanguageContext);
  
  const [animal, setAnimal] = useState('Cow');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [tag, setTag] = useState('');
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Calculate Due Date
  const gestationDays = GESTATION_PERIODS[animal];
  const dueDate = addDays(date, gestationDays);
  const daysRemaining = differenceInDays(dueDate, new Date());

  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios');
    
    if (currentDate > new Date()) {
        setSnackbarMessage(t('validationError'));
        setSnackbarVisible(true);
        return;
    }
    setDate(currentDate);
  };

  const showDatepicker = () => {
    setShowDatePicker(true);
  };

  const handleSave = async () => {
    try {
      const existingRecordsData = await AsyncStorage.getItem(RECORDS_STORAGE_KEY);
      let records = existingRecordsData ? JSON.parse(existingRecordsData) : [];
      
      const newRecord = {
        id: Math.random().toString(36).substring(7), // Simple ID generation
        animalType: animal,
        inseminationDate: date.toISOString(),
        dueDate: dueDate.toISOString(),
        tag: tag || t(animal.toLowerCase()), // fallback to animal name if no tag
        createdAt: new Date().toISOString()
      };

      records.push(newRecord);
      await AsyncStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
      
      setTag('');
      setSnackbarMessage(t('successSave'));
      setSnackbarVisible(true);
    } catch (error) {
      setSnackbarMessage(t('errorSave'));
      setSnackbarVisible(true);
    }
  };

  const segmentedButtonsArray = ANIMAL_OPTIONS.map(opt => ({
    value: opt.value,
    label: t(opt.translationKey),
  }));

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.label}>{t('animalSelector')}</Text>
          <SegmentedButtons
            value={animal}
            onValueChange={setAnimal}
            buttons={segmentedButtonsArray}
            style={styles.segmentedButtons}
          />

          <Text variant="titleMedium" style={styles.label}>{t('matingDate')}</Text>
          <Button mode="outlined" onPress={showDatepicker} style={styles.dateBtn}>
            {format(date, 'dd/MM/yyyy')}
          </Button>

          {showDatePicker && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="date"
              display="default"
              maximumDate={new Date()} // Prevent future dates
              onChange={onChangeDate}
            />
          )}

          <View style={styles.resultsContainer}>
            <View style={styles.resultBox}>
              <Text variant="labelLarge" style={{ color: theme.colors.secondary }}>{t('estimatedDueDate')}</Text>
              <Text variant="headlineSmall" style={{ fontWeight: 'bold' }}>{format(dueDate, 'dd/MM/yyyy')}</Text>
            </View>
            <View style={styles.resultBox}>
              <Text variant="labelLarge" style={{ color: theme.colors.secondary }}>{t('daysRemaining')}</Text>
              <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>
                 {Math.max(0, daysRemaining)}
              </Text>
            </View>
          </View>

          <TextInput
            label={t('customTag')}
            value={tag}
            onChangeText={setTag}
            placeholder={t('tagPlaceholder')}
            mode="outlined"
            style={styles.input}
          />

          <Button mode="contained" onPress={handleSave} style={styles.saveBtn} icon="content-save">
            {t('saveRecord')}
          </Button>
        </Card.Content>
      </Card>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 4,
  },
  label: {
    marginTop: 12,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  segmentedButtons: {
    marginBottom: 16,
  },
  dateBtn: {
    marginBottom: 24,
    borderColor: '#ccc',
  },
  resultsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  resultBox: {
    alignItems: 'center',
    flex: 1,
  },
  input: {
    marginBottom: 16,
  },
  saveBtn: {
    paddingVertical: 6,
  }
});
