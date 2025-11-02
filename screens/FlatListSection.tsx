import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { FlatList } from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, "FlatListSection">


export const FlatListSection: React.FC<Props> = ({ navigation, route }) => {

    const { FlatListSection } = route.params || {};

    return (

        <SafeAreaView>
            <Text style={{ marginTop: 10, fontWeight: "bold", marginLeft: 10, fontSize: 25 }}>This is {FlatListSection} Screen</Text>
            <Button

                title="Go to Home"
                onPress={() => navigation.goBack()}
            ></Button>

            <FlatList
                data={DATA}
                keyExtractor={(item) => item.id}

                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <Text style={styles.cardTitle}>{item.title}</Text>
                    </View>
                )}

                // numColumns={2}
                // columnWrapperStyle={{ gap: 10 }}
                ItemSeparatorComponent={() => <View style={styles.separator} />}//to provide space between items which are rendered


            />
            {/* data={DATA}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <Text style={styles.cardTitle}>{item.title}</Text>
                    </View>
                )}
                ItemSeparatorComponent={() => <View style={styles.separator} />}//to provide space between items which are rendered
                contentContainerStyle={styles.listContent} */}
        </SafeAreaView>
    )
}


const DATA = [
    {
        id: "1",
        title: "Mountain View",
        image: "https://plus.unsplash.com/premium_photo-1666899295694-aae1fc9623bb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bW91bnRpYW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    },
    {
        id: "2",
        title: "Beach Sunset",
        image: "https://plus.unsplash.com/premium_photo-1669748157617-a3a83cc8ea23?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmVhY2glMjBzdW5zZXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    },
    {
        id: "3",
        title: "Forest Trail",
        image: "https://plus.unsplash.com/premium_photo-1665311552973-53cdaeaa52c3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9yZXN0JTIwdHJhaWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    },
    {
        id: "4",
        title: "City Lights",
        image: "https://images.unsplash.com/photo-1498036882173-b41c28a8ba34?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2l0eSUyMGxpZ2h0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900",
    },
    {
        id: "5",
        title: "Desert Dunes",
        image: "https://images.unsplash.com/photo-1724301417769-b9d3c6b902f5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGVzZXJ0JTIwZHVtZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
    },
];

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f0f8ff",
    },
    header: {
        padding: 20,
        backgroundColor: "#e0ffff",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 10,
    },
    listContent: {
        padding: 10,
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 10,
        overflow: "hidden",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        marginBottom: 10,
    },
    image: {
        width: Dimensions.get("window").width - 20,
        height: 200,
        resizeMode: "cover",
    },
    cardTitle: {
        padding: 10,
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
    },
    separator: {
        height: 10,
    },
});