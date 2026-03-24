import { useEffect, useState } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';

export default function PomodoroScreen() {
  const [digits, setDigits] = useState('0025'); // HHMM
  const [time, setTime] = useState(1500);

  const [isRunning, setIsRunning] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  // формат HH:MM
  const formatDisplay = () => {
    const h = digits.slice(0, 2);
    const m = digits.slice(2, 4);
    return `${h}:${m}`;
  };

  // перевод в секунды
  const parseTime = () => {
    let h = Math.min(parseInt(digits.slice(0, 2)) || 0, 99);
    let m = Math.min(parseInt(digits.slice(2, 4)) || 0, 59);
    return h * 3600 + m * 60;
  };

  // ввод цифры (как калькулятор)
  const addDigit = (num) => {
    if (isLocked) return;

    let newDigits = (digits + num).slice(-4);

    // ограничения
    let h = Math.min(parseInt(newDigits.slice(0, 2)) || 0, 99);
    let m = Math.min(parseInt(newDigits.slice(2, 4)) || 0, 59);

    const fixed =
      h.toString().padStart(2, '0') +
      m.toString().padStart(2, '0');

    setDigits(fixed);
    setTime(parseTime());
  };

  // удалить последнюю цифру
  const removeDigit = () => {
    if (isLocked) return;

    let newDigits = ('0' + digits).slice(0, 4);
    setDigits(newDigits);
    setTime(parseTime());
  };

  const handleStart = () => {
    setTime(parseTime());
    setIsLocked(true);
    setIsRunning(true);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsLocked(false);
    setDigits('0025');
    setTime(1500);
  };

  const formatTime = () => {
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    return `${h.toString().padStart(2, '0')}:${m
      .toString()
      .padStart(2, '0')}`;
  };

  return (
    <View style={{ padding: 20, alignItems: 'center' }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Pomodoro Timer
      </Text>

      {/* ⏱ Таймер */}
      <Text style={{ fontSize: 48, marginBottom: 20 }}>
        {isLocked ? formatTime() : formatDisplay()}
      </Text>

      {/* 🔢 Клавиатура */}
      {!isLocked && (
        <View style={{ width: 220 }}>
          {[['1','2','3'], ['4','5','6'], ['7','8','9'], ['⌫','0','OK']].map((row, i) => (
            <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              {row.map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => {
                    if (item === '⌫') return removeDigit();
                    if (item === 'OK') return setIsLocked(true);
                    addDigit(item);
                  }}
                  style={{
                    width: 60,
                    height: 60,
                    borderWidth: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10
                  }}
                >
                  <Text style={{ fontSize: 20 }}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      )}

      {/* 🎮 Управление */}
      <View style={{ marginTop: 20, width: 200 }}>
        <Button title="Старт" onPress={handleStart} />
        <Button title="Стоп" onPress={() => setIsRunning(false)} />
        <Button title="Сброс" onPress={handleReset} />
      </View>
    </View>
  );
}