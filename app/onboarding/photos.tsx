
import React, { useState } from 'react';
import { View, Text, Button, Image, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { launchImageLibrary } from 'react-native-image-picker';

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const router = useRouter();

  const handleChoosePhoto = () => {
    const options = {
      noData: true,
    };
    launchImageLibrary(options, (response) => {
      if (response.uri) {
        setPhotos([...photos, response]);
      }
    });
  };

  const handleNext = () => {
    // Save the photos and navigate to the next onboarding screen
    router.push('/onboarding/location');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My photos</Text>

      <View style={styles.photosContainer}>
        {photos.map((photo, index) => (
          <Image key={index} source={{ uri: photo.uri }} style={styles.photo} />
        ))}
      </View>

      <Button title="Choose Photo" onPress={handleChoosePhoto} />
      <Button title="Next" onPress={handleNext} />
    </View>
  );
}

// Remember to add the following to your Info.plist for iOS:
// <key>NSPhotoLibraryUsageDescription</key>
// <string>Your message to the user about why you need to access their photos</string>
//
// And to your AndroidManifest.xml:
// <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />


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
  photosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  photo: {
    width: 100,
    height: 100,
    margin: 5,
  },
});
