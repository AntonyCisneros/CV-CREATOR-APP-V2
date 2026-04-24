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
import { Experience } from "../types/cv.types";

const getFieldError = (field: any) => {
  if (!field.state.meta.isTouched || field.state.meta.errors.length === 0) {
    return undefined;
  }

  const firstError = field.state.meta.errors[0];
  return typeof firstError === "string" ? firstError : "Valor inválido";
};

const parseFormDate = (value: string) => {
  const [day, month, year] = value.split("/").map((item) => Number(item));
  if (!day || !month || !year) {
    return undefined;
  }

  return new Date(year, month - 1, day);
};

export default function ExperienceScreen() {
  const router = useRouter();
  const { cvData, addExperience, deleteExperience } = useCVContext();

  const form = useForm({
    defaultValues: {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    },
    onSubmit: async ({ value }) => {
      const newExperience: Experience = {
        id: Date.now().toString(),
        ...value,
      };

      addExperience(newExperience);
      form.reset();
      Alert.alert("Éxito", "Experiencia agregada correctamente");
    },
  });

  const handleSave = async () => {
    await form.handleSubmit();
    if (!form.state.isValid) {
      Alert.alert("Error", "Corrige los campos marcados para continuar");
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta experiencia?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteExperience(id),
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
          <Text style={styles.sectionTitle}>Agregar Nueva Experiencia</Text>
          <Text style={styles.sectionHint}>
            Registra funciones, periodos y logros con precision tecnica.
          </Text>
        </View>

        <form.Field
          name="company"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "La empresa es obligatoria";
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
              label="Empresa *"
              placeholder="Nombre de la empresa"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="position"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "El cargo es obligatorio";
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
              label="Cargo *"
              placeholder="Tu posicion"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="startDate"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "La fecha de inicio es obligatoria";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <DatePickerField
              label="Fecha de Inicio *"
              placeholder="Selecciona una fecha"
              value={field.state.value}
              // Reemplazamos input manual por selector nativo para evitar formato invalido.
              onChange={field.handleChange}
              maximumDate={new Date()}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="endDate"
          validators={{
            onChange: ({ value }) => {
              if (!value) {
                return undefined;
              }

              const startDate = parseFormDate(form.state.values.startDate);
              const endDate = parseFormDate(value);

              if (!startDate || !endDate) {
                return "Selecciona una fecha valida";
              }

              return endDate >= startDate
                ? undefined
                : "La fecha de fin no puede ser anterior al inicio";
            },
          }}
        >
          {(field) => (
            <DatePickerField
              label="Fecha de Fin"
              placeholder="Selecciona una fecha"
              value={field.state.value}
              // Campo opcional con DatePicker para mantener consistencia de formato.
              onChange={field.handleChange}
              minimumDate={parseFormDate(form.state.values.startDate)}
              maximumDate={new Date()}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="description"
          validators={{
            onChange: ({ value }) => {
              if (value.length > 500) {
                return "La descripcion no debe superar 500 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Descripcion"
              placeholder="Describe tus responsabilidades y logros..."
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
              ? "Agregar Experiencia"
              : "Corrige errores para agregar"
          }
          onPress={handleSave}
        />

        {cvData.experiences.length > 0 && (
          <>
            <Text style={styles.listTitle}>Experiencias Agregadas</Text>
            {cvData.experiences.map((exp) => (
              <View key={exp.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{exp.position}</Text>
                  <Text style={styles.cardSubtitle}>{exp.company}</Text>
                  <Text style={styles.cardDate}>
                    {exp.startDate} - {exp.endDate || "Actual"}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(exp.id)}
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
