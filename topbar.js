import React, { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { StatusBarHeight } from './statusbar';



const TopBar = (props) => {

    const [running, setRunning] = useState(true);

    const doit = () => {
        console.log(running)

        if (running) {
            props.engine.current.stop();
        } else {
            props.engine.current.start();
        }

        setRunning(!running);
    }

    return (
        <View style={styles.thebutton}>
            <Button title='Press Here' onPress={doit}></Button>
            <Text>{props.text}</Text>
        </View>
    );

}

const styles = StyleSheet.create({
    thebutton: {
        backgroundColor: "white",
        paddingTop: 150,
        x: 0,
        Y: 0,
        width: "100%",
        position: "absolute",
        flexDirection: "row",
        justifyContent: 'space-evenly'
    },
    mybutton: {
        marginTop: StatusBarHeight,
        backgroundColor: "blue",
        borderColor: "black",
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    }
});

export { TopBar };