import { StatusBar, StyleSheet } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { GameEngine } from "react-native-game-engine";
import { Finger } from "./renderers";
import { MoveFinger } from "./systems"

export default function App() {

  return (
    <GameEngine
      style={styles.container}
      systems={[MoveFinger]}
      entities={{
        1: { position: [40, 200], renderer: <Finger /> }, //-- Notice that each entity has a unique id (required)
        2: { position: [100, 200], renderer: <Finger /> }, //-- and a renderer property (optional). If no renderer
        3: { position: [160, 200], renderer: <Finger /> }, //-- is supplied with the entity - it won't get displayed.
        4: { position: [220, 200], renderer: <Finger /> },
        5: { position: [280, 200], renderer: <Finger /> }
      }}>

      <StatusBar hidden={true} />

    </GameEngine>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "pink"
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