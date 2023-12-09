import React, { useState } from "react";
import { Text, StyleSheet, View } from "react-native";
import { StatusBarHeight } from './statusbar';

const Loader = (props) => {

    return (
        <View style={styles.loder}>
            <Text>Loding</Text>
        </View>
    );

}

const styles = StyleSheet.create({
    loder: {
        backgroundColor: "white",
        x: 0,
        Y: 0,
        width: "100%",
        height: "100%",
        position: "absolute"
    }
}
);

export { Loader };