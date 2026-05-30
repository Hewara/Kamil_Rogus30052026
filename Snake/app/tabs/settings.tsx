import { View, Text, TextInput } from 'react-native';
import { useState } from 'react';

export let gameSettings = {
  speed: 150,
  grid: 25,
  startLength: 3,
};

export default function Settings() {
  const [speed, setSpeed] = useState('150');
  const [grid, setGrid] = useState('25');
  const [length, setLength] = useState('3');

  const updateSettings = () => {
    gameSettings.speed = parseInt(speed);
    gameSettings.grid = parseInt(grid);
    gameSettings.startLength = parseInt(length);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Szybkosc (ms):</Text>
      <TextInput
        value={speed}
        onChangeText={setSpeed}
        onBlur={updateSettings}
        style={{ borderWidth: 1, marginBottom: 20 }}
      />

      <Text>Rozmiar planszy:</Text>
      <TextInput
        value={grid}
        onChangeText={setGrid}
        onBlur={updateSettings}
        style={{ borderWidth: 1, marginBottom: 20 }}
      />

      <Text>Dlugosc startowa:</Text>
      <TextInput
        value={length}
        onChangeText={setLength}
        onBlur={updateSettings}
        style={{ borderWidth: 1 }}
      />
    </View>
  );
}

