import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView, Text, Button, StyleSheet, View, Pressable } from "react-native";


type Props = NativeStackScreenProps<RootStackParamList, "ScrollBarSection">;

const ScrollBarSection: React.FC<Props> = ({ navigation, route }) => {
    const { scrollName } = route.params || {};

    return (
        <SafeAreaView style={styles.safeArea}>

            <ScrollView contentContainerStyle={styles.scrollContainer}>

                <Text style={styles.title}>This is {scrollName} Screen</Text>

                <Text style={styles.subtitle}>Scroll down to see more content</Text>
                <Pressable style={styles.goBackButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.goBackText}>Go Back</Text>
                </Pressable>

                {[...Array(10)].map((_, index) => (

                    <View key={index} style={styles.buttonContainer}>

                        <Text style={styles.heading}>Section {index + 1}</Text>

                        <Button
                            title={`Click Me ${index + 1}`}
                            onPress={() => console.log(`Button ${index + 1} pressed`)}
                        />

                    </View>
                ))}


            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f2f2f2",
    },
    scrollContainer: {
        padding: 20,
        alignItems: "center",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 20,
    },
    buttonContainer: {
        marginBottom: 20,
        width: "100%",
        alignItems: "center",
    },
    heading: {
        fontSize: 20,
        marginBottom: 10,
    },
    goBackButton: {
        backgroundColor: "#4CAF50",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: "#388E3C",
    },
    goBackText: {
        color: "#fff",
        fontWeight: "600",
    },
});

export default ScrollBarSection;
