import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Button,
    Modal,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../Context/AppContext";

type Props = NativeStackScreenProps<RootStackParamList, "Details">;

const DetailsScreen: React.FC<Props> = ({ navigation, route }) => {
    // const { username } = route.params || {};

    const { user, setUser } = useApp()

    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const showActivityIndicator = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
    };

    const showAlert = () => {
        Alert.alert(
            "Delete Item",
            "Are you sure you want to delete this item?\nPlease confirm.",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Ok", onPress: () => console.log("Deleted") },
            ],
            { cancelable: true }
        );
    };

    const controleRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 3000);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={controleRefresh} />
                }
            >
                <Text style={styles.headerText}>Details Page</Text>
                {/* {username && <Text style={styles.subText}>Hello, {username} 👋</Text>} */}
                <Text style={styles.subText}>Hello, {user ? user.name : "Aman"} 👋</Text>
                <Text style={styles.subText}>Email: {user && user.email} 👋</Text>

                <View style={styles.section}>
                    <Button title="Open Modal" onPress={() => setVisible(true)} />
                </View>

                <View style={styles.section}>
                    <Button title="Show Alert" onPress={showAlert} />
                </View>

                <View style={styles.section}>
                    <Button title="Go to Home" onPress={() => navigation.goBack()} />
                </View>

                <View style={styles.section}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#2c322c" />
                    ) : (
                        <Text style={styles.loadedText}>✅ Data has loaded</Text>
                    )}
                </View>

                <View style={styles.section}>
                    <Button
                        title="Show Activity Indicator Again"
                        onPress={showActivityIndicator}
                    />
                </View>
                <View style={styles.section}>
                    <Button
                        title="Change Username"
                        onPress={() => setUser({ name: "Alex", email: "alex@gmail.com" })}
                    />
                </View>

                <Text style={styles.pullText}>⬇️ Pull down to refresh</Text>
            </ScrollView>

            {/* Modal */}
            <Modal
                visible={visible}
                animationType="slide"
                transparent
                onRequestClose={() => setVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>🎉 This is a modal!</Text>
                        <Button title="Close Modal" onPress={() => setVisible(false)} />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default DetailsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    scrollContainer: {
        padding: 20,
        alignItems: "center",
    },
    headerText: {
        fontSize: 24,
        fontWeight: "700",
        color: "#222",
        marginBottom: 10,
    },
    subText: {
        fontSize: 16,
        color: "#555",
        marginBottom: 20,
    },
    section: {
        width: "90%",
        marginVertical: 10,
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 15,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    loadedText: {
        fontSize: 16,
        color: "green",
        textAlign: "center",
    },
    pullText: {
        marginTop: 30,
        fontSize: 14,
        color: "#666",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: 300,
        padding: 25,
        backgroundColor: "white",
        borderRadius: 15,
        alignItems: "center",
        elevation: 10,
    },
    modalText: {
        fontSize: 18,
        fontWeight: "500",
        marginBottom: 15,
    },
});
