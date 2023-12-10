import React from "react";
import { Image, StyleSheet, View } from "react-native";


const Block = (props) => {

    const x = props.position[0];
    const y = props.position[1];
    return (
        <Image style={[styles.block, { left: x, top: y }]} source={props.icon} />
    );

}

const styles = StyleSheet.create({
    block: {
        width: 42,
        height: 42,
        position: "absolute"
    }
});

export { Block };