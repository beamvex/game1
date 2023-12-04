import { StatusBar, StyleSheet } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { GameEngine } from "react-native-game-engine";
import { Finger } from "./renderers";
import { MoveFinger } from "./systems"

export default function App() {

  const balls = {};

  for (var i = 0; i < 100; i++) {
    balls[i] = { position: [200, 100 + (8 * i)], renderer: <Finger /> }
  }

  return (
    <GameEngine
      style={styles.container}
      systems={[MoveFinger]}
      entities={balls}>

      <StatusBar hidden={false} />

    </GameEngine>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black"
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