import React from "react";
import { Image, StyleSheet, View } from "react-native";
import SvgUri from 'react-native-svg';

const Block = (props) => {

    const x = props.position[0];
    const y = props.position[1];

    // source={props.icon}

    return (
        <View style={[styles.block, { left: x, top: y }]} >
            <View style={styles.img} >
                <SvgUri uri="./assets/icons/svg/icons8-trash-can.svg" width={50} height={50} />
            </View>
        </View >
    );

}

const styles = StyleSheet.create({
    block: {
        width: 42,
        height: 42,
        position: "absolute",
        backgroundColor: "white"
    },
    img: {
        left: 2,
        top: 2,
        position: "absolute",
    }
});

export { Block };