import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { epnTheme } from '../theme/epnTheme';

interface NavigationButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | "danger";
    style?: ViewStyle;
}

export const NavigationButton = ({
    title,
    onPress,
    variant = 'primary',
    style,
}: NavigationButtonProps) => {
    return (
        <TouchableOpacity
            style={[styles.button, styles[variant], style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Text style={[styles.text, variant === "secondary" && styles.textSecondary ]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: 16,
        borderRadius: epnTheme.radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 8,
        minHeight: 52,
    },
    primary: {
        backgroundColor: epnTheme.colors.gold,
        shadowColor: epnTheme.colors.gold,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.22,
        shadowRadius: 6,
        elevation: 3,
    },
    secondary: {
        backgroundColor: "transparent",
        borderWidth: 2,
        borderColor: epnTheme.colors.primaryBlue,
    },
    danger: {
        backgroundColor: epnTheme.colors.danger,
    },
    text: {
        color: epnTheme.colors.primaryBlue,
        fontSize: 16,
        fontWeight: '700',
    },
    textSecondary: {
        color: epnTheme.colors.primaryBlue,
    }
})