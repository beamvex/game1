import React, { useState } from "react";
import { Text, StyleSheet, View } from "react-native";
import { StatusBarHeight } from './statusbar';

const Loader = (props) => {

    const x = props.position[0];
    const y = props.position[1];

    return (
        <View style={[styles.loder, { left: x, top: y }]}>
            <Text>Loding</Text>
        </View>
    );

}

const styles = StyleSheet.create({
    loder: {
        backgroundColor: "white",
        width: "100%",
        height: "100%",
        position: "absolute"
    }
}
);

export { Loader };