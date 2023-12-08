import { Button, StatusBar, StyleSheet, View } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { GameEngine } from "react-native-game-engine";
import { Finger } from "./renderers";
import { MoveFinger } from "./systems"
import { useRef, useState } from 'react';
import { Block } from './block';
import { TopBar } from './topbar';

const ICONS = [
  require("./assets/icons/icons_03.png"),
  require("./assets/icons/icons_05.png"),
  require("./assets/icons/icons_08.png"),
  require("./assets/icons/icons_11.png"),
  require("./assets/icons/icons_14.png"),
  require("./assets/icons/icons_21.png"),
  require("./assets/icons/icons_23.png"),
  require("./assets/icons/icons_29.png"),
  require("./assets/icons/icons_31.png"),
  require("./assets/icons/icons_39.png"),
  require("./assets/icons/icons_41.png"),
  require("./assets/icons/icons_43.png"),
  require("./assets/icons/icons_46.png"),
  require("./assets/icons/icons_48.png"),
  require("./assets/icons/icons_55.png"),
  require("./assets/icons/icons_56.png"),
  require("./assets/icons/icons_57.png"),
  require("./assets/icons/icons_58.png"),
  require("./assets/icons/icons_60.png")];

const balls = [];

const gridStart = [10, 50];

var j = 0;
var k = 0;

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}



for (var i = 0; i < 99; i++) {

  balls.push({ position: [gridStart[0] + (40 * j), gridStart[1] + (40 * k)], icon: ICONS[getRandomInt(19)], renderer: <Block /> });

  j++;

  if (j > 8) {
    j = 0
    k++;
  }

}

balls.push({
  renderer: <TopBar />
})


export default function App() {

  const engine = useRef("engine");

  balls[balls.length - 1].engine = engine;

  return (
    <View style={styles.container}>

      <GameEngine ref={engine}
        entities={balls}
        systems={[MoveFinger]}>

        <StatusBar hidden={false} />

      </GameEngine>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black"
  }

});