import { Button, StatusBar, StyleSheet, View } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { GameEngine } from "react-native-game-engine";
import { Finger } from "./renderers";
import { MoveFinger } from "./systems"
import { useRef, useState } from 'react';

export default function App() {

  const [running, setRunning] = useState(true);

  const engine = useRef("engine");

  const balls = {};

  for (var i = 0; i < 100; i++) {
    balls[i] = { position: [200, 100 + (8 * i)], renderer: <Finger /> }
  }

  const doit = () => {
    console.log(running)

    if (running) {
      engine.current.stop();
    } else {
      engine.current.start();
    }

    setRunning(!running);
  }

  return (
    <View style={styles.container}>
      <View style={styles.thebutton}>
        <Button title='Press Here' onPress={doit}></Button>
      </View>
      <GameEngine ref={engine}
        style={styles.container}
        systems={[MoveFinger]}
        entities={balls}>

        <StatusBar hidden={false} />

      </GameEngine>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black"
  },
  thebutton: {
    backgroundColor: "white",
    marginTop: 50,
  },
  ball: {
    width: 20,
    height: 20,
    borderRadius: 20,
    backgroundColor: 'yellow',
    position: "absolute",
  },
  mybutton: {
    marginTop: StatusBarHeight,
    backgroundColor: "blue",
    borderColor: "black",
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  }
});