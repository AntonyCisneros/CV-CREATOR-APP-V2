import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View,
} from 'react-native';
import { epnTheme } from '../theme/epnTheme';

interface InputFieldProps extends TextInputProps {
    label: string;
    error?: string;
}

export const InputField = ({ label, error, ...props }: InputFieldProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, error && styles.inputError]}
                placeholderTextColor='#999'
                {...props}
            />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: epnTheme.colors.primaryBlue,
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: epnTheme.colors.border,
        borderRadius: epnTheme.radius.md,
        padding: 12,
        fontSize: 16,
        backgroundColor: epnTheme.colors.card,
        color: epnTheme.colors.textPrimary,
    },
    inputError: {
        borderColor: epnTheme.colors.danger,
    },
    errorText: {
        color: epnTheme.colors.danger,
        fontSize: 12,
        marginTop: 4,
    },
});