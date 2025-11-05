import { NativeStackScreenProps } from "@react-navigation/native-stack"
import { RootStackParamList } from "../App"
import { View, Button, Text, Image, TouchableOpacity, Alert, TouchableHighlight, TouchableWithoutFeedback, Pressable, StyleSheet, ScrollView } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"


type Props = NativeStackScreenProps<RootStackParamList, 'Home'>

const HomeScreen: React.FC<Props> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Hello World</Text>

                <Image
                    source={{
                        uri: 'https://images.unsplash.com/photo-1761405378282-e819a65cb493?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1364',
                    }}
                    style={styles.image}
                />

                <View style={styles.buttonContainer}>
                    <Button title="Standard Button" color="blue" />
                </View>

                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={[styles.button, styles.touchableOpacity]}
                        onPress={() => Alert.alert('Opacity Pressed')}
                        onLongPress={() => Alert.alert('Long Press')}
                    >
                        <Text style={styles.buttonText}>Opacity</Text>
                    </TouchableOpacity>

                    <TouchableHighlight
                        style={[styles.button, styles.touchableHighlight]}
                        underlayColor="darkgreen"
                        onPress={() => Alert.alert('Highlight Pressed')}
                        onLongPress={() => Alert.alert('Long Press')}
                    >
                        <Text style={styles.buttonText}>Highlight</Text>
                    </TouchableHighlight>
                </View>


                <View style={styles.buttonRow}>
                    <TouchableWithoutFeedback
                        onPress={() => Alert.alert('Without Feedback')}
                        onLongPress={() => console.log('Long pressed')}
                    >
                        <View style={[styles.button, styles.touchableWithoutFeedback]}>
                            <Text style={styles.buttonText}>No Feedback</Text>
                        </View>
                    </TouchableWithoutFeedback>

                    <Pressable
                        onPress={() => Alert.alert('Pressable!')}
                        onPressIn={() => console.log('Press In')}
                        onPressOut={() => console.log('Press Out')}
                        onLongPress={() => Alert.alert('Long Press!')}
                        style={({ pressed }) => [
                            styles.button,
                            styles.pressable,
                            {
                                backgroundColor: pressed ? 'orange' : 'gray',
                            },
                        ]}
                    >
                        <Text style={styles.buttonText}>Pressable</Text>
                    </Pressable>
                </View>

                <Text style={styles.text}>Styled Text (green)</Text>
                <Text style={styles.text1}>Styled Text (orange bg)</Text>


                <View style={styles.navigationButtonContainer}>
                    <Button
                        title="🚀 Go To Dashboard"
                        onPress={() => navigation.navigate('Details', { username: "John Doe" })}
                        color="green"

                    />
                </View>

                <View>

                    <Button
                        title="Go to ScrollBar Section"
                        onPress={() => navigation.navigate("ScrollBarSection", { scrollName: "Scroll Bar" })}
                        color="Black"
                    />
                </View>
                <View>

                    <Button
                        title="Go to FlatList Section"
                        onPress={() => navigation.navigate("FlatListSection", { FlatListSection: "FlatList " })}
                        color="green"
                    />
                </View>

                <View>
                    <Button
                        title="User Inputs & Validation"
                        onPress={() => navigation.navigate("UserInputPractices", { UserInputPractices: "User Input" })}
                        color="dark-pink"
                    />
                </View>
                <View>
                    <Button
                        title="Layout Practice"
                        onPress={() => navigation.navigate("LayoutPractice", { layoutPracticeTitle: "Layout Practice" })}
                        color="voilet"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default HomeScreen


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 10,
        marginBottom: 10,
        textAlign: 'center',
    },
    image: {
        width: '100%',
        height: 180,
        marginVertical: 10,
        borderRadius: 8,
    },
    buttonContainer: {
        marginVertical: 8,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 8,
        gap: 10,
    },
    button: {
        flex: 1,
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    touchableOpacity: {
        backgroundColor: 'skyblue',
    },
    touchableHighlight: {
        backgroundColor: 'green',
    },
    touchableWithoutFeedback: {
        backgroundColor: 'yellow',
    },
    pressable: {
        // backgroundColor set dynamically in component
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
    },
    text: {
        color: 'green',
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 8,
    },
    text1: {
        color: 'darkblue',
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 8,
        backgroundColor: 'orange',
        padding: 8,
        borderRadius: 5,
    },
    navigationButtonContainer: {
        marginTop: 16,
        marginBottom: 20,

    },
});