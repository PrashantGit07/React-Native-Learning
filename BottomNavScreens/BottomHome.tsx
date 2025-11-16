import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

export default function BottomHome() {
    const scaleAnim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
        }).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
                <Icon name="home" size={80} color="#4A90E2" />
            </Animated.View>
            <Text style={styles.title}>Welcome Home</Text>
            <Text style={styles.subtitle}>Your safe space to explore</Text>
            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Icon name="heart" size={24} color="#E94B3C" />
                    <Text style={styles.statNumber}>24</Text>
                    <Text style={styles.statLabel}>Favorites</Text>
                </View>
                <View style={styles.statBox}>
                    <Icon name="notifications" size={24} color="#F5A623" />
                    <Text style={styles.statNumber}>5</Text>
                    <Text style={styles.statLabel}>Updates</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#2C3E50',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#7F8C8D',
        marginBottom: 40,
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 20,
    },
    statBox: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
        minWidth: 100,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },
    statNumber: {
        fontSize: 28,
        fontWeight: '700',
        color: '#2C3E50',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 14,
        color: '#95A5A6',
        marginTop: 4,
    },
});