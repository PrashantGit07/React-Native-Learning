import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, "Details">

const DetailsScreen: React.FC<Props> = ({ navigation, route }) => {
    const { username } = route.params || {};

    return (
        <View style={styles.container}>

            <Text style={styles.text}>This is Details Page</Text>

            {username && <Text style={styles.subText}>Hello this is {username}</Text>}

            <Button

                title="Go to Home"
                onPress={() => navigation.goBack()}
            ></Button>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    text: { fontSize: 20, marginBottom: 10, fontWeight: '600' },
    subText: { fontSize: 16, color: 'gray', marginBottom: 20 },
});


export default DetailsScreen