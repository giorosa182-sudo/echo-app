
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MultiSelect } from 'react-native-element-dropdown';

const interestsData = [
  { label: 'Sports', value: 'sports' },
  { label: 'Music', value: 'music' },
  { label: 'Art', value: 'art' },
  { label: 'Travel', value: 'travel' },
  { label: 'Food', value: 'food' },
];

export default function Interests() {
  const [selected, setSelected] = useState([]);
  const router = useRouter();

  const handleNext = () => {
    // Save the interests and navigate to the next onboarding screen
    router.push('/onboarding/photos');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My interests</Text>
      <MultiSelect
        style={styles.dropdown}
        data={interestsData}
        labelField="label"
        valueField="value"
        placeholder="Select your interests"
        value={selected}
        onChange={item => {
          setSelected(item);
        }}
      />
      <Button title="Next" onPress={handleNext} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  dropdown: {
    width: '100%',
    marginBottom: 20,
  },
});
