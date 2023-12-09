import { Button, StatusBar, StyleSheet, View } from "react-native";
import { StatusBarHeight } from "./statusbar";
import { GameEngine } from "react-native-game-engine";
import { Finger } from "./renderers";
import { MoveFinger } from "./systems";
import { useRef, useState } from "react";
import { Block } from "./block";
import { TopBar } from "./topbar";
import { ICONS } from "./icons";
import { getRandomInt } from "./utils";

const balls = [];

const gridStart = [10, 200];

var j = 0;
var k = 0;

balls.push({
  position: [gridStart[0] + 40 * j, gridStart[1] + 40 * k],
  icon: ICONS[getRandomInt(19)],
  renderer: <Block />,
});

j++;

if (j > 8) {
  j = 0;
  k++;
}

balls.push({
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
