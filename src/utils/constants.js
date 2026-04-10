export const GESTATION_PERIODS = {
  Cow: 283,
  Sheep: 150,
  Goat: 150,
  Mare: 336
};

// Also export an array representation for easily iterating over available options
export const ANIMAL_OPTIONS = [
  { value: 'Cow', translationKey: 'cow' },
  { value: 'Sheep', translationKey: 'sheep' },
  { value: 'Goat', translationKey: 'goat' },
  { value: 'Mare', translationKey: 'mare' }
];

export const RECORDS_STORAGE_KEY = '@pregnancy_records';
