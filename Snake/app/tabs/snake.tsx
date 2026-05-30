import { View, Text, Pressable } from 'react-native';
import { useEffect, useState } from 'react';
import { gameSettings } from './settings';

export default function Snake() {
  const [gridSize, setGridSize] = useState(gameSettings.grid);
  const CELL_SIZE = Math.floor(250 / gridSize);

  const createSnake = () => {
    let arr = [];
    for (let i = 0; i < gameSettings.startLength; i++) {
      arr.push({ x: Math.floor(gridSize / 2) - i, y: Math.floor(gridSize / 2) });
    }
    return arr;
  };

  const [snake, setSnake] = useState(createSnake());
  const [food, setFood] = useState({
    x: Math.floor(gridSize / 2) + 2,
    y: Math.floor(gridSize / 2),
  });

  const [dir, setDir] = useState({ x: 0, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const resetGame = () => {
    setGridSize(gameSettings.grid);
    setSnake(createSnake());
    setDir({ x: 0, y: 0 });
    setFood({
      x: Math.floor(gameSettings.grid / 2) + 2,
      y: Math.floor(gameSettings.grid / 2),
    });
    setScore(0);
    setGameOver(false);
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      if (gameOver) return;

      if (dir.x === 0 && dir.y === 0) return;

      setSnake(prev => {
        const head = { ...prev[0] };
        head.x += dir.x;
        head.y += dir.y;

        if (head.x < 0) head.x = gridSize - 1;
        if (head.y < 0) head.y = gridSize - 1;
        if (head.x >= gridSize) head.x = 0;
        if (head.y >= gridSize) head.y = 0;

        if (prev.some(p => p.x === head.x && p.y === head.y)) {
          setGameOver(true);
          setIsRunning(false);
          return prev;
        }

        let newSnake = [head, ...prev];

        if (head.x === food.x && head.y === food.y) {
          setScore(s => s + 1);
          setFood({
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize),
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, gameSettings.speed);

    return () => clearInterval(interval);
  }, [dir, gameOver, gridSize, gameSettings.speed, isRunning]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#111',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: 'white', fontSize: 22 }}>Score: {score}</Text>

      {!isRunning && !gameOver && (
        <Pressable
          onPress={() => setIsRunning(true)}
          style={{
            backgroundColor: 'green',
            padding: 10,
            borderRadius: 10,
            margin: 10,
          }}
        >
          <Text style={{ color: 'white' }}>START</Text>
        </Pressable>
      )}

      {gameOver && (
        <>
          <Text style={{ color: 'red', fontSize: 30 }}>GAME OVER</Text>
          <Pressable onPress={resetGame}>
            <Text style={{ color: 'white', margin: 10 }}>Restart</Text>
          </Pressable>
        </>
      )}

      <View
        style={{
          width: gridSize * CELL_SIZE,
          height: gridSize * CELL_SIZE,
          backgroundColor: '#222',
          borderWidth: 3,
          borderColor: '#555',
          marginTop: 20,
        }}
      >
        {snake.map((s, i) => (
          <View
            key={i}
            style={{
              position: 'absolute',
              width: CELL_SIZE,
              height: CELL_SIZE,
              left: s.x * CELL_SIZE,
              top: s.y * CELL_SIZE,
              backgroundColor: 'lime',
            }}
          />
        ))}

        <View
          style={{
            position: 'absolute',
            width: CELL_SIZE,
            height: CELL_SIZE,
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            backgroundColor: 'red',
          }}
        />
      </View>

      {isRunning && !gameOver && (
        <View style={{ marginTop: 30, alignItems: 'center' }}>
          <Pressable onPress={() => setDir({ x: 0, y: -1 })} style={btn}>
            <Text style={txt}>▲</Text>
          </Pressable>

          <View style={{ flexDirection: 'row' }}>
            <Pressable onPress={() => setDir({ x: -1, y: 0 })} style={btn}>
              <Text style={txt}>◀</Text>
            </Pressable>

            <Pressable onPress={() => setDir({ x: 0, y: 1 })} style={btn}>
              <Text style={txt}>▼</Text>
            </Pressable>

            <Pressable onPress={() => setDir({ x: 1, y: 0 })} style={btn}>
              <Text style={txt}>▶</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const btn = {
  backgroundColor: '#444',
  padding: 15,
  borderRadius: 10,
  margin: 5,
};

const txt = {
  color: 'white',
};