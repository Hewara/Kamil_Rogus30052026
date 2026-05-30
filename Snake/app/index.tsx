import { View, Text, TextInput, Button } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function Index() {
  const [name, setName] = useState('');
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 30, marginBottom: 20 }}>Snake Game</Text>

      <TextInput
        placeholder="Podaj nick"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      <Button title="Start" onPress={() => router.push('/tabs/snake')} />
    </View>
  );
}