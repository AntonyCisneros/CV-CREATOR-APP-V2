// app/education.tsx

import { useForm } from "@tanstack/react-form";
import { useRouter } from "expo-router";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { DatePickerField } from "../components/DatePickerField";
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";
import { Education } from "../types/cv.types";

const getFieldError = (field: any) => {
  if (!field.state.meta.isTouched || field.state.meta.errors.length === 0) {
    return undefined;
  }

  const firstError = field.state.meta.errors[0];
  return typeof firstError === "string" ? firstError : "Valor inválido";
};

export default function EducationScreen() {
  const router = useRouter();
  const { cvData, addEducation, deleteEducation } = useCVContext();

  const form = useForm({
    defaultValues: {
      institution: "",
      degree: "",
      field: "",
      graduationYear: "",
    },
    onSubmit: async ({ value }) => {
      const newEducation: Education = {
        id: Date.now().toString(),
        ...value,
      };

      addEducation(newEducation);
      form.reset();
      Alert.alert("Éxito", "Educación agregada correctamente");
    },
  });

  const handleSave = async () => {
    await form.handleSubmit();
    if (!form.state.isValid) {
      Alert.alert("Error", "Corrige los campos marcados para continuar");
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta educación?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteEducation(id),
      },
    ]);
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
          <Text style={styles.sectionTitle}>Agregar Nueva Educación</Text>
          <Text style={styles.sectionHint}>
            Documenta formacion academica con datos ordenados y verificables.
          </Text>
        </View>

        <form.Field
          name="institution"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "La institucion es obligatoria";
              }
              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Institucion *"
              placeholder="Nombre de la universidad/institucion"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="degree"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "El titulo o grado es obligatorio";
              }
              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Titulo/Grado *"
              placeholder="Ej: Licenciatura, Maestria"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="field"
          validators={{
            onChange: ({ value }) => {
              if (value.length > 80) {
                return "El area de estudio no debe superar 80 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Area de Estudio"
              placeholder="Ej: Ingenieria en Sistemas"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="graduationYear"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return undefined;
              }
              if (!/^\d{4}$/.test(value)) {
                return "El ano debe tener 4 digitos";
              }
              const numericYear = Number(value);
              const currentYear = new Date().getFullYear();
              return numericYear >= 1900 && numericYear <= currentYear + 10
                ? undefined
                : "Ingresa un ano valido";
            },
          }}
        >
          {(field) => (
            <DatePickerField
              label="Ano de Graduacion"
              placeholder="Selecciona un ano"
              // Modo year: el selector devuelve y muestra solo YYYY.
              value={field.state.value}
              valueFormat="year"
              onChange={field.handleChange}
              minimumDate={new Date(1900, 0, 1)}
              maximumDate={new Date(new Date().getFullYear() + 10, 11, 31)}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <NavigationButton
          title={
            form.state.isValid
              ? "Agregar Educacion"
              : "Corrige errores para agregar"
          }
          onPress={handleSave}
        />

        {cvData.education.length > 0 && (
          <>
            <Text style={styles.listTitle}>Educación Agregada</Text>
            {cvData.education.map((edu) => (
              <View key={edu.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{edu.degree}</Text>
                  <Text style={styles.cardSubtitle}>{edu.field}</Text>
                  <Text style={styles.cardInstitution}>{edu.institution}</Text>
                  <Text style={styles.cardDate}>{edu.graduationYear}</Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(edu.id)}
                >
                  <Text style={styles.deleteButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        <NavigationButton
          title="Volver"
          onPress={() => router.back()}
          variant="secondary"
          style={{ marginTop: 16 }}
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: epnTheme.colors.primaryBlue,
  },
  sectionHint: {
    marginTop: epnTheme.spacing.xs,
    color: epnTheme.colors.textSecondary,
    fontSize: 14,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: epnTheme.colors.primaryBlue,
    marginTop: 24,
    marginBottom: 12,
  },
  card: {
    backgroundColor: epnTheme.colors.primaryBlueSoft,
    borderRadius: epnTheme.radius.md,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: epnTheme.colors.border,
    shadowColor: "#0A192F",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: epnTheme.colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: epnTheme.colors.textSecondary,
    marginBottom: 4,
  },
  cardInstitution: {
    fontSize: 14,
    color: epnTheme.colors.textSecondary,
    marginBottom: 2,
  },
  cardDate: {
    fontSize: 12,
    color: epnTheme.colors.gold,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: epnTheme.colors.danger,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
