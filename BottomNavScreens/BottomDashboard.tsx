import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function BottomDashboard() {
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const slideAnim = React.useRef(new Animated.Value(50)).current;

    React.useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
                <Icon name="view-dashboard" size={60} color="#6C5CE7" />
                <Text style={styles.title}>Dashboard</Text>
                <Text style={styles.subtitle}>Track your progress</Text>
            </Animated.View>

            <Animated.View
                style={[
                    styles.cardsContainer,
                    { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
                ]}
            >
                <View style={[styles.card, styles.cardPrimary]}>
                    <Icon name="chart-line" size={36} color="#FFFFFF" />
                    <Text style={styles.cardTitle}>Analytics</Text>
                    <Text style={styles.cardValue}>+23%</Text>
                </View>

                <View style={[styles.card, styles.cardSuccess]}>
                    <Icon name="check-circle" size={36} color="#FFFFFF" />
                    <Text style={styles.cardTitle}>Completed</Text>
                    <Text style={styles.cardValue}>18/25</Text>
                </View>

                <View style={[styles.card, styles.cardWarning]}>
                    <Icon name="clock-outline" size={36} color="#FFFFFF" />
                    <Text style={styles.cardTitle}>Pending</Text>
                    <Text style={styles.cardValue}>7 Tasks</Text>
                </View>
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F6FA',
        padding: 20,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 36,
        fontWeight: '800',
        color: '#2D3436',
        marginTop: 15,
    },
    subtitle: {
        fontSize: 16,
        color: '#636E72',
        marginTop: 5,
    },
    cardsContainer: {
        gap: 16,
    },
    card: {
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
    },
    cardPrimary: {
        backgroundColor: '#6C5CE7',
    },
    cardSuccess: {
        backgroundColor: '#00B894',
    },
    cardWarning: {
        backgroundColor: '#FDCB6E',
    },
    cardTitle: {
        fontSize: 16,
        color: '#FFFFFF',
        marginTop: 12,
        fontWeight: '600',
        opacity: 0.9,
    },
    cardValue: {
        fontSize: 32,
        color: '#FFFFFF',
        fontWeight: '700',
        marginTop: 8,
    },
});