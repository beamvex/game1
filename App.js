import { StatusBar, Button, Animated, StyleSheet, Text, View, Dimensions, Image, ImageBackground } from 'react-native';
import { StatusBarHeight } from './statusbar';
import { useRef } from 'react';

export default function App() {

  const windowWidth = Dimensions.get('window').width;

  const genBalls = (count) => {
    const balls = []

    for (var i = 0; i < count; i++) {
      balls.push({
        x: 10 + (i * 25),
        y: 120,
      });
    }

    return balls;
  }

  const initPosition = genBalls(10);

  console.log("balls", initPosition)

  const createXY = (idx) => {
    return useRef(new Animated.ValueXY(initPosition[idx])).current
  }

  const position = initPosition.map((loc, i) => { return createXY(i) });

  const createAnim = (idx) => {
    return Animated.loop(
      Animated.timing(position[idx], {
        toValue: { x: initPosition[idx].x, y: 350 },
        duration: 2000,
        useNativeDriver: false
      }));
  }

  const animations = initPosition.map((loc, i) => { return createAnim(i) });

  const animateIdx = (idx) => {
    position[idx].setValue(initPosition[idx]);

    animations[idx].start();

    //.start(() => {

    //

    //console.log('doing it', position[idx])
    //});

    console.log('animating')

  };

  const animate = () => {
    position.map((pos, i) => {
      animateIdx(i);
    });
  };

  return (
    <ImageBackground style={styles.container} source={require('./assets/splash.png')}>
      <StatusBar />
      <View style={styles.mybutton}>
        <Button title="bounce" onPress={animate} />
      </View>
      {position.map((pos, i) => {
        return <Animated.View key={i} style={[styles.ball, pos.getLayout()]} />;
      })}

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