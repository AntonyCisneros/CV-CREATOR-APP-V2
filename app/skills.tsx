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
import { InputField } from "../components/InputField";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";
import { Skill, SkillLevel } from "../types/cv.types";

const getFieldError = (field: any) => {
  if (!field.state.meta.isTouched || field.state.meta.errors.length === 0) {
    return undefined;
  }

  const firstError = field.state.meta.errors[0];
  return typeof firstError === "string" ? firstError : "Valor inválido";
};

const SKILL_LEVELS: SkillLevel[] = [
  "Básico",
  "Intermedio",
  "Avanzado",
  "Experto",
];

export default function SkillsScreen() {
  const router = useRouter();
  const { cvData, addSkill, deleteSkill } = useCVContext();

  const form = useForm({
    defaultValues: {
      name: "",
      level: "Intermedio",
    },
    onSubmit: async ({ value }) => {
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: value.name,
        level: value.level as SkillLevel,
      };

      addSkill(newSkill);
      form.reset();
      Alert.alert("Éxito", "Habilidad agregada correctamente");
    },
  });

  const handleSave = async () => {
    await form.handleSubmit();
    if (!form.state.isValid) {
      Alert.alert("Error", "Corrige los campos marcados para continuar");
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert("Confirmar", "¿Estás seguro de eliminar esta habilidad?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: () => deleteSkill(id),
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
          <Text style={styles.sectionTitle}>Agregar Habilidad Técnica</Text>
          <Text style={styles.sectionHint}>
            Registra tus competencias y marca tu nivel de dominio.
          </Text>
        </View>

        <form.Field
          name="name"
          validators={{
            onChange: ({ value }) => {
              if (!value || value.trim().length === 0) {
                return "El nombre de la habilidad es obligatorio";
              }
              if (value.trim().length < 2) {
                return "Ingresa al menos 2 caracteres";
              }
              if (value.length > 50) {
                return "La habilidad no debe superar 50 caracteres";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <InputField
              label="Habilidad *"
              placeholder="Ej: React Native, TypeScript, Git"
              value={field.state.value}
              onChangeText={field.handleChange}
              onBlur={field.handleBlur}
              error={getFieldError(field)}
            />
          )}
        </form.Field>

        <form.Field
          name="level"
          validators={{
            onChange: ({ value }) => {
              if (!value) {
                return "Selecciona un nivel";
              }
              return undefined;
            },
          }}
        >
          {(field) => (
            <View style={styles.levelContainer}>
              <Text style={styles.levelLabel}>Nivel *</Text>
              <View style={styles.levelOptions}>
                {SKILL_LEVELS.map((level) => {
                  const isSelected = field.state.value === level;
                  return (
                    <TouchableOpacity
                      key={level}
                      style={[
                        styles.levelChip,
                        isSelected && styles.levelChipSelected,
                      ]}
                      onPress={() => field.handleChange(level)}
                      activeOpacity={0.85}
                    >
                      <Text
                        style={[
                          styles.levelChipText,
                          isSelected && styles.levelChipTextSelected,
                        ]}
                      >
                        {level}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              {getFieldError(field) ? (
                <Text style={styles.errorText}>{getFieldError(field)}</Text>
              ) : null}
            </View>
          )}
        </form.Field>

        <NavigationButton
          title={
            form.state.isValid
              ? "Agregar Habilidad"
              : "Corrige errores para agregar"
          }
          onPress={handleSave}
        />

        {cvData.skills.length > 0 && (
          <>
            <Text style={styles.listTitle}>Habilidades Agregadas</Text>
            {cvData.skills.map((skill) => (
              <View key={skill.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{skill.name}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{skill.level}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(skill.id)}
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
  levelContainer: {
    marginBottom: 16,
  },
  levelLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: epnTheme.colors.primaryBlue,
    marginBottom: 8,
  },
  levelOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  levelChip: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: epnTheme.colors.border,
    backgroundColor: epnTheme.colors.card,
  },
  levelChipSelected: {
    borderColor: epnTheme.colors.gold,
    backgroundColor: epnTheme.colors.goldSoft,
  },
  levelChipText: {
    color: epnTheme.colors.textSecondary,
    fontSize: 14,
    fontWeight: "600",
  },
  levelChipTextSelected: {
    color: epnTheme.colors.primaryBlue,
  },
  errorText: {
    color: epnTheme.colors.danger,
    fontSize: 12,
    marginTop: 4,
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
    alignItems: "center",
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
    marginBottom: 8,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: epnTheme.colors.goldSoft,
    borderColor: epnTheme.colors.gold,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: epnTheme.colors.primaryBlue,
    fontSize: 12,
    fontWeight: "700",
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
