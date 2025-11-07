
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Name() {
  const [name, setName] = useState('');
  const router = useRouter();

  const handleNext = () => {
    // Save the name and navigate to the next onboarding screen
    router.push('/onboarding/interests');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My name is</Text>
      <TextInput
        style={styles.input}
        placeholder="Your name"
        onChangeText={setName}
        value={name}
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
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    padding: 10,
  },
});
