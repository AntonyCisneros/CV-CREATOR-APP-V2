import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";
import { PersonalInfo } from "../types/cv.types";

export default function PersonalInfoScreen() {
    const router = useRouter();
    const { cvData, updatePersonalInfo } = useCVContext();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<PersonalInfo>({
        mode: "onChange",
        defaultValues: cvData.personalInfo,
    });

    useEffect(() => {
        reset(cvData.personalInfo);
    }, [cvData.personalInfo, reset]);

    const onSubmit = (data: PersonalInfo) => {
        updatePersonalInfo(data);
        Alert.alert("Éxito", "Información personal guardada", [
            { text: "OK", onPress: () => router.back() },
        ]);
    };

    const onInvalid = () => {
        Alert.alert("Error", "Corrige los campos marcados para continuar");
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.content}>
                <View style={styles.headerCard}>
                    <View style={styles.headerAccent} />
                    <Text style={styles.headerTitle}>Informacion Personal</Text>
                    <Text style={styles.headerSubtitle}>
                        Completa tus datos de contacto para una presentacion clara.
                    </Text>
                </View>

                <Controller
                    control={control}
                    name="fullName"
                    rules={{
                        required: "El nombre es obligatorio",
                        minLength: {
                            value: 3,
                            message: "Ingresa al menos 3 caracteres",
                        },
                        pattern: {
                            value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-]+$/,
                            message: "El nombre no debe contener numeros",
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Nombre Completo *"
                            placeholder="Antony Cisneros"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            error={errors.fullName?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="email"
                    rules={{
                        required: "El email es obligatorio",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Ingresa un email valido",
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Email *"
                            placeholder="cisnerosaa25@gmail.com"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            error={errors.email?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="phone"
                    rules={{
                        validate: (value) => {
                            if (!value || value.trim().length === 0) {
                                return true;
                            }
                            return /^[0-9+\s()-]{7,20}$/.test(value)
                                ? true
                                : "Ingresa un telefono valido";
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Telefono"
                            placeholder="+593 99 999 9999"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            keyboardType="phone-pad"
                            error={errors.phone?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="location"
                    rules={{
                        maxLength: {
                            value: 100,
                            message: "La ubicacion no debe superar 100 caracteres",
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Ubicacion"
                            placeholder="Quito, Ecuador"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            error={errors.location?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="summary"
                    rules={{
                        maxLength: {
                            value: 400,
                            message: "El resumen no debe superar 400 caracteres",
                        },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <InputField
                            label="Resumen Profesional"
                            placeholder="Describe brevemente tu perfil profesional..."
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            multiline
                            numberOfLines={4}
                            style={{ height: 100, textAlignVertical: "top" }}
                            error={errors.summary?.message}
                        />
                    )}
                />

                <NavigationButton
                    title={isValid ? "Guardar Informacion" : "Corrige errores para guardar"}
                    onPress={handleSubmit(onSubmit, onInvalid)}
                />

                <NavigationButton
                    title="Cancelar"
                    onPress={() => router.back()}
                    variant="secondary"
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: epnTheme.colors.page,
    },
    contentContainer: {
        padding: epnTheme.spacing.lg,
        paddingBottom: epnTheme.spacing.xl,
    },
    content: {
        backgroundColor: epnTheme.colors.card,
        borderRadius: epnTheme.radius.lg,
        padding: epnTheme.spacing.lg,
        shadowColor: "#0A192F",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
    },
    headerCard: {
        backgroundColor: epnTheme.colors.primaryBlueSoft,
        borderRadius: epnTheme.radius.md,
        padding: epnTheme.spacing.md,
        marginBottom: epnTheme.spacing.md,
        borderWidth: 1,
        borderColor: epnTheme.colors.border,
    },
    headerAccent: {
        height: 5,
        width: 64,
        borderRadius: 999,
        backgroundColor: epnTheme.colors.danger,
        marginBottom: epnTheme.spacing.sm,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: epnTheme.colors.primaryBlue,
        marginBottom: epnTheme.spacing.xs,
    },
    headerSubtitle: {
        fontSize: 14,
        color: epnTheme.colors.textSecondary,
    },
});