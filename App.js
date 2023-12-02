import { StatusBar, Button, Animated, StyleSheet, Text, View, Dimensions, Image, ImageBackground } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { useRef } from 'react';

export default function App() {

  const windowWidth = Dimensions.get('window').width;

  const initPosition = [{
    x: parseInt(windowWidth / 2) - 50,
    y: 100,
  },
  {
    x: (parseInt(windowWidth / 2) - 50) + 25,
    y: 100,
  }];

  const position = [useRef(new Animated.ValueXY(initPosition[0])).current, useRef(new Animated.ValueXY(initPosition[1])).current];

  const createAnim = (idx) => {
    return Animated.loop(
      Animated.timing(position[idx], {
        toValue: { x: initPosition[idx].x, y: 350 },
        duration: 2000,
        useNativeDriver: false
      }));
  }

  const animations = [createAnim(0), createAnim(1)]

  const animateIdx = (idx) => {
    position[idx].setValue(initPosition[idx]);

    animations[idx].start();

    //.start(() => {

    //

    //console.log('doing it', position[idx])
    //});

    console.log('animating')

  };

  const animate1 = () => {
    animateIdx(0);
  };

  const animate2 = () => {
    animateIdx(1);
  };

  //animate();
  /* onPress={animate} */
  // [position.getLayout(), styles.ball]

  //console.log('starting', position[0])


  return (
    <ImageBackground style={styles.container} source={require('./assets/splash.png')}>
      <StatusBar />
      <View style={styles.mybutton}>
        <Button title="bounce1" onPress={animate1} />
        <Button title="bounce2" onPress={animate2} />
      </View>
      <Animated.View style={[styles.ball, position[0].getLayout()]} />
      <Animated.View style={[styles.ball, position[1].getLayout()]} />
    </ImageBackground>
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