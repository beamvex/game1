import { Button, StatusBar, StyleSheet, View } from "react-native";
import { StatusBarHeight } from "./statusbar";
import { GameEngine } from "react-native-game-engine";
import { Finger } from "./renderers";
import { MoveFinger } from "./systems";
import { useRef, useState } from "react";
import { Block } from "./block";
import { TopBar } from "./topbar";
import { ICONS } from "./icons";
import { getGridPoint, getRandomInt } from "./utils";
import { Loader } from "./loader";

const balls = [];

balls.push({
  isTopBar: true,
  renderer: <TopBar />,
});

export default function App() {
  const engine = useRef("engine");

  balls[balls.length - 1].engine = engine;

  return (
    <View style={styles.container}>
      <GameEngine ref={engine} entities={balls} systems={[MoveFinger]}>
        <StatusBar hidden={false} />
      </GameEngine>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
});
