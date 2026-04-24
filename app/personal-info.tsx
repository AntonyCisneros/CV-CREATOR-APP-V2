import { useForm } from "@tanstack/react-form";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";

const getFieldError = (field: any) => {
  if (!field.state.meta.isTouched || field.state.meta.errors.length === 0) {
    return undefined;
  }

  const firstError = field.state.meta.errors[0];
  return typeof firstError === "string" ? firstError : "Valor inválido";
};

export default function PersonalInfoScreen() {
  const router = useRouter();
  const { cvData, updatePersonalInfo } = useCVContext();

  const form = useForm({
    defaultValues: cvData.personalInfo,
    onSubmit: async ({ value }) => {
      updatePersonalInfo(value);
      Alert.alert("Éxito", "Información personal guardada", [
        { text: "OK", onPress: () => router.back() },
      ]);
    },
  });

  useEffect(() => {
    form.reset(cvData.personalInfo);
  }, [cvData.personalInfo, form]);

  const handleSave = async () => {
    await form.handleSubmit();
    if (!form.state.isValid) {
      Alert.alert("Error", "Corrige los campos marcados para continuar");
    }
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

        <form.Field
          name="fullName"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "El nombre es obligatorio";
              }
              if (value.trim().length < 3) {
                return "Ingresa al menos 3 caracteres";
              }
              if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s'-]+$/.test(value)) {
                return "El nombre no debe contener numeros";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Nombre Completo *"
              placeholder="Antony Cisneros"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="email"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "El email es obligatorio";
              }
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                return "Ingresa un email valido";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Email *"
              placeholder="cisnerosaa25@gmail.com"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="phone"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return undefined;
              }
              return /^[0-9+\s()-]{7,20}$/.test(value)
                ? undefined
                : "Ingresa un telefono valido";
            },
          }}
        >
          {(field) => (
            <InputField
              label="Telefono"
              placeholder="+593 99 999 9999"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              keyboardType="phone-pad"
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="location"
          validators={{
            onChange: ({ value }) => {
              if (value.length > 100) {
                return "La ubicacion no debe superar 100 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Ubicacion"
              placeholder="Quito, Ecuador"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="summary"
          validators={{
            onChange: ({ value }) => {
              if (value.length > 400) {
                return "El resumen no debe superar 400 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Resumen Profesional"
              placeholder="Describe brevemente tu perfil profesional..."
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              multiline
              numberOfLines={4}
              style={{ height: 100, textAlignVertical: "top" }}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <NavigationButton
          title={
            form.state.isValid
              ? "Guardar Informacion"
              : "Corrige errores para guardar"
          }
          onPress={handleSave}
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
