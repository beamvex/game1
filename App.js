import { StatusBar } from 'expo-status-bar';
import { Button, Animated, StyleSheet, Text, View } from 'react-native';

export default function App() {

  //const windowWidth = Dimensions.get('window').width;
  /*
  const initPosition = {
    x: parseInt(windowWidth / 2) - 50,
    y: 200,
  };

  const position = useRef(new Animated.ValueXY(initPosition)).current;

  const animate = () => {
    Animated.spring(position, {
      toValue: { x: initPosition.x, y: 350 },
      speed: 4,
      useNativeDriver: false,
    }).start(() => {
      position.setValue(initPosition);
    });
  };
*/
  //animate();
  /* onPress={animate} */
  // [position.getLayout(), styles.ball]
  return (
    <View style={styles.container}>
      <View style={styles.mybutton}>
        <Button title="test really why is it doing anything?" />
      </View>
      <Text >wut </Text>
      <Animated.View style={styles.ball} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ball: {
    width: 20,
    height: 20,
    borderRadius: 20,
    backgroundColor: 'yellow',
  },
  mybutton: {
    marginTop: 50,
    backgroundColor: "blue",
    borderColor: "black"
  }
});