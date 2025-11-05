import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, StyleSheet, Text, View } from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, "LayoutPractice">

const LayoutPractice: React.FC<Props> = ({ navigation, route }) => {
    const { layoutPracticeTitle } = route.params || undefined;

    const [flexDirection, setFlexDirection] = useState<"row" | "column">("row")

    const styles = createStyle(flexDirection)
    return (
        <SafeAreaView>
            <Text>This is {layoutPracticeTitle} Screen</Text>

            {/* practicing flexbox */}

            <View>
                <Text>This is FlexBox section </Text>
                <Button title={`Switch to Flex Direction ${flexDirection}`}
                    onPress={() => setFlexDirection(flexDirection === "row" ? "column" : "row")}
                />
                <View style={styles.FlexContainer}>
                    <View style={[styles.flexItem, { backgroundColor: "#FF6B6B" }]}>
                        <Text style={styles.boxText}>This is Box 1</Text>
                    </View>
                    <View style={[styles.flexItem, { backgroundColor: "#4ECDC4" }]}>
                        <Text style={styles.boxText}>This is Box 2</Text>
                    </View>
                    <View style={[styles.flexItem, { backgroundColor: "#1A535C" }]}>
                        <Text style={styles.boxText}>This is Box 3</Text>
                    </View>
                </View>



            </View>



            {/* Plateform specific */}
            <View>
                <Text>Plateform specific Styling</Text>
            </View>
        </SafeAreaView>
    )
}

export default LayoutPractice


const createStyle = (
    flexDirection: "row" | "column"
) => StyleSheet.create({
    FlexContainer: {
        flexDirection,
        justifyContent: "space-around",
        alignItems: "center",
        // borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        height: 150,
    },
    flexItem: {
        width: 70,
        height: 70,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10

    },
    boxText: {
        color: "#fff",
        fontWeight: "600",
        paddingLeft: 10,
    },
})