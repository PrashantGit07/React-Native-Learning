import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useRef, useState, useEffect } from "react";
import {
    Animated,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    StyleSheet,
    Button,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "UserInputPractices">;

const UserInputPractices: React.FC<Props> = ({ navigation, route }) => {
    const { UserInputPractices } = route.params || {};

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState<FormElementErrors>({});

    // animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(40)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
            Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }),
        ]).start();
    }, []);

    const emailRef = useRef<TextInput>(null);
    const phoneRef = useRef<TextInput>(null);
    const passwordRef = useRef<TextInput>(null);
    const confirmPasswordRef = useRef<TextInput>(null);

    const handleChange = (field: string, value: string) => {
        setFormData({ ...formData, [field]: value });
    };

    const validEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validPassword = (password: string) => password.length >= 6;

    type FormElementErrors = {
        fullName?: string;
        password?: string;
        confirmPassword?: string;
        phone?: string;
        email?: string;
    };

    const validateForm = (): FormElementErrors => {
        const newErrors: FormElementErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (!validPassword(formData.password)) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = "Confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!validEmail(formData.email)) {
            newErrors.email = "Invalid email address";
        }

        return newErrors;
    };

    const handleSubmit = () => {
        Keyboard.dismiss();
        const newErrors = validateForm();
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            console.log("✅ Form submitted successfully!");
            console.log(formData);
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: "",
            });
            setErrors({});
        } else {
            console.log("❌ Fix the errors before submitting.");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
            >
                <ScrollView contentContainerStyle={styles.scroll}
                    keyboardShouldPersistTaps='handled'
                    showsVerticalScrollIndicator={false}
                // bounces={false}
                >
                    <Animated.View
                        style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
                    >
                        <Button title="Go Back" color="dark-green" onPress={() => navigation.goBack()} />
                        <View style={styles.header}>
                            <Text style={styles.title}>{UserInputPractices} Practice</Text>
                            <Text style={styles.subtitle}>Form Validation</Text>
                        </View>

                        <View style={styles.form}>
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Full Name</Text>
                                <TextInput
                                    value={formData.fullName}
                                    onChangeText={(text) => handleChange("fullName", text)}
                                    placeholder="Enter your full name"
                                    placeholderTextColor="#94A3B8"
                                    keyboardType="default"
                                    autoCapitalize="words"
                                    style={[styles.input, errors.fullName && styles.errorInput]}
                                    returnKeyType="next"
                                    onSubmitEditing={() => emailRef.current?.focus()}
                                />
                                {errors.fullName && <Text style={styles.error}>{errors.fullName}</Text>}
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Email Address</Text>
                                <TextInput
                                    ref={emailRef}
                                    value={formData.email}
                                    onChangeText={(text) => handleChange("email", text)}
                                    placeholder="your.email@example.com"
                                    placeholderTextColor="#94A3B8"
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    returnKeyType="next"
                                    style={[styles.input, errors.email && styles.errorInput]}
                                    onSubmitEditing={() => phoneRef.current?.focus()}
                                />
                                {errors.email && <Text style={styles.error}>{errors.email}</Text>}
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Phone Number</Text>
                                <TextInput
                                    ref={phoneRef}
                                    value={formData.phone}
                                    onChangeText={(text) => handleChange("phone", text)}
                                    placeholder="Enter your phone number"
                                    placeholderTextColor="#94A3B8"
                                    keyboardType="phone-pad"
                                    style={[styles.input, errors.phone && styles.errorInput]}
                                    returnKeyType="next"
                                    onSubmitEditing={() => passwordRef.current?.focus()}
                                />
                                {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}
                            </View>

                            {/* <View style={styles.inputContainer}>
                                <Text style={styles.label}>Password</Text>
                                <TextInput
                                    ref={passwordRef}
                                    value={formData.password}
                                    onChangeText={(text) => handleChange("password", text)}
                                    placeholder="At least 6 characters"
                                    placeholderTextColor="#94A3B8"
                                    secureTextEntry
                                    autoComplete="off"

                                    textContentType="oneTimeCode"
                                    style={[styles.input, errors.password && styles.errorInput]}
                                    returnKeyType="next"
                                    onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                                />
                                {errors.password && <Text style={styles.error}>{errors.password}</Text>}
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Confirm Password</Text>
                                <TextInput
                                    ref={confirmPasswordRef}
                                    value={formData.confirmPassword}
                                    onChangeText={(text) => handleChange("confirmPassword", text)}
                                    placeholder="Re-enter your password"
                                    placeholderTextColor="#94A3B8"
                                    secureTextEntry
                                    autoComplete="off"
                                    importantForAutofill="no"

                                    textContentType="oneTimeCode"
                                    returnKeyType="done"
                                    onSubmitEditing={handleSubmit}
                                    style={[styles.input, errors.confirmPassword && styles.errorInput]}
                                />
                                {errors.confirmPassword && (
                                    <Text style={styles.error}>{errors.confirmPassword}</Text>
                                )}
                            </View> */}
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Password</Text>
                                <TextInput
                                    ref={passwordRef}
                                    value={formData.password}
                                    onChangeText={(text) => handleChange("password", text)}
                                    placeholder="At least 6 characters"
                                    placeholderTextColor="#94A3B8"
                                    secureTextEntry
                                    autoComplete="off"
                                    textContentType="none"
                                    keyboardType="default"
                                    autoCorrect={false}
                                    spellCheck={false}
                                    importantForAutofill="no"
                                    style={[styles.input, errors.password && styles.errorInput]}
                                    returnKeyType="next"
                                    onSubmitEditing={() => confirmPasswordRef.current?.focus()}
                                />
                                {errors.password && <Text style={styles.error}>{errors.password}</Text>}
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Confirm Password</Text>
                                <TextInput
                                    ref={confirmPasswordRef}
                                    value={formData.confirmPassword}
                                    onChangeText={(text) => handleChange("confirmPassword", text)}
                                    placeholder="Re-enter your password"
                                    placeholderTextColor="#94A3B8"
                                    secureTextEntry
                                    autoComplete="off"
                                    textContentType="none"
                                    keyboardType="default"
                                    autoCorrect={false}
                                    spellCheck={false}
                                    importantForAutofill="no"
                                    returnKeyType="done"
                                    onSubmitEditing={handleSubmit}
                                    style={[styles.input, errors.confirmPassword && styles.errorInput]}
                                />
                                {errors.confirmPassword && (
                                    <Text style={styles.error}>{errors.confirmPassword}</Text>
                                )}
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.button}
                            onPress={handleSubmit}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.buttonText}>Submit Form</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default UserInputPractices;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F1F5F9",
    },
    scroll: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
        paddingBottom: 40
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 24,
        shadowColor: "#1E293B",
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 16,
        elevation: 8,
    },
    header: {
        marginBottom: 28,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#0F172A",
        textAlign: "center",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        fontWeight: "500",
        color: "#64748B",
        textAlign: "center",
    },
    form: {
        marginBottom: 20,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#334155",
        marginBottom: 8,
        marginLeft: 4,
    },
    input: {
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        backgroundColor: "#F8FAFC",
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: "#0F172A",
    },
    errorInput: {
        borderColor: "#EF4444",
        backgroundColor: "#FEF2F2",
    },
    error: {
        color: "#EF4444",
        fontSize: 13,
        marginTop: 6,
        marginLeft: 4,
        fontWeight: "500",
    },
    button: {
        backgroundColor: "#4F46E5",
        paddingVertical: 16,
        borderRadius: 12,
        marginTop: 8,
        shadowColor: "#4F46E5",
        shadowOpacity: 0.4,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 8,
        elevation: 6,
    },
    buttonText: {
        color: "#FFFFFF",
        textAlign: "center",
        fontSize: 17,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
});