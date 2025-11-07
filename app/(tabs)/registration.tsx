
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Platform } from 'react-native';
import { auth } from '../../firebase'; // Adjust the path as needed
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { useRouter } from 'expo-router';

export default function Registration() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [confirm, setConfirm] = useState(null);
  const router = useRouter();

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: 'YOUR_WEB_CLIENT_ID', // Get this from your google-services.json
    });
  }, []);

  const signInWithPhoneNumber = async () => {
    try {
      const confirmation = await auth.signInWithPhoneNumber(phoneNumber);
      setConfirm(confirmation);
    } catch (error) {
      console.log('Error sending code: ', error);
    }
  };

  const confirmCode = async () => {
    try {
      await confirm.confirm(code);
      console.log('Phone number authenticated!');
      router.push('/onboarding/name');
    } catch (error) {
      console.log('Invalid code.', error);
    }
  };

  const signInWithGoogle = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      await auth.signInWithCredential(googleCredential);
      console.log('Signed in with Google!');
      router.push('/onboarding/name');
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
      } else {
        // some other error happened
      }
    }
  };


  if (!confirm) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Create an account</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., +1 555-555-5555"
          onChangeText={setPhoneNumber}
          value={phoneNumber}
        />
        <Button title="Send Code" onPress={signInWithPhoneNumber} />

        <View style={styles.separator} />

        <Button
          title="Sign in with Google"
          onPress={signInWithGoogle}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter the code</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter verification code"
        onChangeText={setCode}
        value={code}
      />
      <Button title="Confirm Code" onPress={confirmCode} />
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
  separator: {
    marginVertical: 10,
    borderBottomColor: '#737373',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
