
import { ImageBackground, StyleSheet, View } from 'react-native';
import { Button } from 'react-native-elements';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <ImageBackground
      source={{ uri: 'https://your-background-image-url.com' }} // Replace with your image URL
      style={styles.background}
    >
      <View style={styles.container}>
        <Button
          title="Registration"
          buttonStyle={styles.button}
          onPress={() => router.push('/registration')}
        />
        <Button
          title="Login"
          buttonStyle={styles.button}
          onPress={() => router.push('/login')}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 5,
    padding: 15,
    marginBottom: 10,
  },
});
