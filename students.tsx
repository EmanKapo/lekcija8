import React from "react";
import {StyleSheet, Text, View } from "react-native"

const StudentsScreen: React.FC = () => {
    return (
        <View>
            <Text style={styles.text}>Students Screen</Text>
        </View>
    )
};

export default StudentsScreen;

const styles = StyleSheet.create({
    text: {
        textAlign: "center",
        fontSize: 20,
        marginVertical: 20,
    }
});