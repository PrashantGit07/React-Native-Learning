import React, { useState, useEffect } from "react";
import {
    Button,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
    Platform,
    StatusBar,
    Appearance,
    ScrollView,
    ColorSchemeName,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "LayoutPractice">;

const LayoutPractice: React.FC<Props> = ({ navigation, route }) => {
    // Extract the passed param safely
    const { layoutPracticeTitle } = route.params ?? {};

    // 👇 Flex Direction toggle (explicit union type)
    const [flexDirection, setFlexDirection] = useState<"row" | "column">("row");

    // 👇 Responsive Design
    const { width, height } = useWindowDimensions();

    // 👇 Theming (explicit type from Appearance)
    const [theme, setTheme] = useState<"light" | "dark">(
        (Appearance.getColorScheme() as "light" | "dark") || "light"
    );

    useEffect(() => {
        const listener = Appearance.addChangeListener(({ colorScheme }: { colorScheme: ColorSchemeName }) => {
            if (colorScheme === "light" || colorScheme === "dark") {
                setTheme(colorScheme);
            }
        });
        return () => listener.remove();
    }, []);

    const isDark: boolean = theme === "dark";

    // Create dynamic styles
    const styles = createStyle(flexDirection, isDark);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar
                barStyle={isDark ? "light-content" : "dark-content"}
                backgroundColor={isDark ? "#121212" : "#f2f2f2"}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                <Button title="Go to Home" onPress={() => navigation.goBack()} />
                {/* HEADER */}
                <Text style={styles.headerText}>
                    {layoutPracticeTitle || "Layout Practice"} Screen
                </Text>

                {/* 1️⃣ FLEXBOX PRACTICE */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>1️⃣ Flexbox Layout</Text>
                    <Button
                        title={`Switch to ${flexDirection === "row" ? "column" : "row"}`}
                        onPress={() =>
                            setFlexDirection(flexDirection === "row" ? "column" : "row")
                        }
                    />

                    <View style={styles.flexContainer}>
                        <View style={[styles.flexItem, { backgroundColor: "#FF6B6B" }]}>
                            <Text style={styles.boxText}>Box 1</Text>
                        </View>
                        <View style={[styles.flexItem, { backgroundColor: "#4ECDC4" }]}>
                            <Text style={styles.boxText}>Box 2</Text>
                        </View>
                        <View style={[styles.flexItem, { backgroundColor: "#1A535C" }]}>
                            <Text style={styles.boxText}>Box 3</Text>
                        </View>
                    </View>
                </View>

                {/* 2️⃣ RESPONSIVE DESIGN */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>2️⃣ Responsive Design</Text>
                    <Text style={styles.infoText}>
                        Screen width: {width.toFixed(0)} px | height: {height.toFixed(0)} px
                    </Text>

                    <View style={styles.responsiveBox}>
                        <Text style={styles.boxText}>50% Width Box</Text>
                    </View>
                </View>

                {/* 3️⃣ PLATFORM SPECIFIC */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>3️⃣ Platform Specific Styling</Text>
                    <Text style={styles.infoText}>
                        Platform: {Platform.OS.toUpperCase()}
                    </Text>

                    <View
                        style={[
                            styles.platformBox,
                            {
                                backgroundColor: Platform.OS === "ios" ? "#FFD166" : "#118AB2",
                            },
                        ]}
                    >
                        <Text style={styles.boxText}>
                            {Platform.OS === "ios" ? "🍎 iOS Style Box" : "🤖 Android Style Box"}
                        </Text>
                    </View>
                </View>

                {/* 4️⃣ THEME / DARK MODE */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>4️⃣ Dark Mode / Theming</Text>
                    <Text style={styles.infoText}>
                        Current theme: {isDark ? "🌙 Dark" : "☀️ Light"}
                    </Text>

                    <View
                        style={[
                            styles.themeBox,
                            { backgroundColor: isDark ? "#333" : "#ddd" },
                        ]}
                    >
                        <Text
                            style={[
                                styles.boxText,
                                { color: isDark ? "#fff" : "#000" },
                            ]}
                        >
                            This box adapts to theme!
                        </Text>
                    </View>
                </View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default LayoutPractice;

/* 🎨 Dynamic Style Creator */
const createStyle = (flexDirection: "row" | "column", isDark: boolean) =>
    StyleSheet.create({
        safeArea: {
            flex: 1,
            backgroundColor: isDark ? "#121212" : "#f2f2f2",
        },
        scrollContainer: {
            padding: 20,
            alignItems: "center",
        },
        headerText: {
            fontSize: 22,
            fontWeight: "700",
            color: isDark ? "#fff" : "#000",
            marginBottom: 20,
        },
        section: {
            width: "100%",
            backgroundColor: isDark ? "#1e1e1e" : "#fff",
            padding: 15,
            borderRadius: 10,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 3,
        },
        sectionTitle: {
            fontSize: 18,
            fontWeight: "600",
            color: isDark ? "#fff" : "#000",
            marginBottom: 10,
        },
        flexContainer: {
            flexDirection,
            justifyContent: "space-around",
            alignItems: "center",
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
            marginBottom: 10,
        },
        boxText: {
            color: "#fff",
            fontWeight: "600",
        },
        infoText: {
            textAlign: "center",
            color: isDark ? "#bbb" : "#333",
            marginBottom: 10,
        },
        responsiveBox: {
            width: "50%",
            aspectRatio: 1.5,
            backgroundColor: "#6a4c93",
            justifyContent: "center",
            alignItems: "center",
            alignSelf: "center",
            borderRadius: 8,
        },
        platformBox: {
            padding: 15,
            borderRadius: 10,
            alignItems: "center",
        },
        themeBox: {
            padding: 20,
            borderRadius: 10,
            alignItems: "center",
        },
    });
