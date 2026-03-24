import { useState } from 'react';
import { Button, View } from 'react-native';
import PomodoroScreen from '../screens/PomodoroScreen';
import TodoScreen from '../screens/TodoScreen';

export default function Index() {
  const [screen, setScreen] = useState('todo');

  return (
    <View style={{ flex: 1, marginTop: 50 }}>
      <Button title="TODO" onPress={() => setScreen('todo')} />
      <Button title="Pomodoro" onPress={() => setScreen('pomodoro')} />

      {screen === 'todo' ? <TodoScreen /> : <PomodoroScreen />}
    </View>
  );
}