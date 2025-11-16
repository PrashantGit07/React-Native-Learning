import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';

export default function BottomSettings() {
    const rotateAnim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 3000,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    const rotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const settingsItems = [
        { icon: 'user', label: 'Account', color: '#3498DB' },
        { icon: 'bell', label: 'Notifications', color: '#E74C3C' },
        { icon: 'lock', label: 'Privacy', color: '#2ECC71' },
        { icon: 'help-circle', label: 'Help', color: '#F39C12' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Animated.View style={{ transform: [{ rotate }] }}>
                    <Icon name="settings" size={70} color="#34495E" />
                </Animated.View>
                <Text style={styles.title}>Settings</Text>
                <Text style={styles.subtitle}>Customize your experience</Text>
            </View>

            <View style={styles.settingsList}>
                {settingsItems.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.settingItem}>
                        <View style={[styles.iconWrapper, { backgroundColor: item.color }]}>
                            <Icon name={item.icon} size={24} color="#FFFFFF" />
                        </View>
                        <Text style={styles.settingLabel}>{item.label}</Text>
                        <Icon name="chevron-right" size={20} color="#BDC3C7" />
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.footer}>
                <Text style={styles.version}>Version 1.0.0</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ECF0F1',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 40,
    },
    title: {
        fontSize: 34,
        fontWeight: '700',
        color: '#2C3E50',
        marginTop: 20,
    },
    subtitle: {
        fontSize: 15,
        color: '#7F8C8D',
        marginTop: 8,
    },
    settingsList: {
        gap: 12,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    iconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    settingLabel: {
        flex: 1,
        fontSize: 17,
        fontWeight: '600',
        color: '#2C3E50',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    version: {
        fontSize: 13,
        color: '#95A5A6',
    },
});