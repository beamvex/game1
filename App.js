import { StatusBar, Button, Animated, StyleSheet, Text, View, Dimensions } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { useRef } from 'react';

export default function App() {

  const windowWidth = Dimensions.get('window').width;

  const initPosition = {
    x: parseInt(windowWidth / 2) - 50,
    y: 100,
  };

  const position = useRef(new Animated.ValueXY(initPosition)).current;

  const animate = () => {
    position.setValue(initPosition);

    Animated.spring(position, {
      toValue: { x: initPosition.x, y: 350 },
      speed: 0.0001,
      useNativeDriver: false
    }).start(() => {

      //

      console.log('doing it', position)
    });
  };

  const debugPos = () => {

    const lay = position.getLayout();

    console.log('pos', lay)

    return lay;

  }

  //animate();
  /* onPress={animate} */
  // [position.getLayout(), styles.ball]

  console.log('starting', position)


  return (
    <View style={styles.container}>
      <StatusBar />
      <View style={styles.mybutton}>
        <Button title="test really why is it doing anything?" onPress={animate} />
      </View>
      <Animated.View style={[styles.ball, debugPos()]} />
    </View>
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
    borderColor: "black"
  }
});