import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCVContext } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";

export default function HomeScreen() {
  const router = useRouter();
  const { cvData } = useCVContext();

  console.log("CV Data cargado:", cvData); // Para debugging

  const isPersonalInfoComplete =
    cvData.personalInfo.fullName && cvData.personalInfo.email;
  const hasExperience = cvData.experiences.length > 0;
  const hasEducation = cvData.education.length > 0;
  const hasSkills = cvData.skills.length > 0;
  const completionScore = [isPersonalInfoComplete, hasExperience, hasEducation, hasSkills].filter(
    Boolean
  ).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerCard}>
        <View style={styles.headerAccent} />
        <Text style={styles.badge}>CV CREATOR EPN</Text>
        <Text style={styles.title}>
          Crear<Text style={styles.titleDanger}> CV</Text> tecnico y profesional
        </Text>
        <Text style={styles.subtitle}>
          Progreso: {completionScore}/4 secciones completas
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Informacion Personal</Text>
        <Text style={isPersonalInfoComplete ? styles.statusOk : styles.statusPending}>
          {isPersonalInfoComplete ? "✓ Completado" : "Pendiente"}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/personal-info")}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Experiencia</Text>
        <Text style={hasExperience ? styles.statusOk : styles.statusPending}>
          {hasExperience
            ? `✓ ${cvData.experiences.length} agregada(s)`
            : "Pendiente"}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/experience")}
        >
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. Educacion</Text>
        <Text style={hasEducation ? styles.statusOk : styles.statusPending}>
          {hasEducation
            ? `✓ ${cvData.education.length} agregada(s)`
            : "Pendiente"}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/education")}
        >
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. Habilidades Tecnicas</Text>
        <Text style={hasSkills ? styles.statusOk : styles.statusPending}>
          {hasSkills
            ? `✓ ${cvData.skills.length} agregada(s)`
            : "Pendiente"}
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/skills")}
        >
          <Text style={styles.buttonText}>Agregar</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 30 }}>
        <TouchableOpacity
          style={styles.previewButton}
          onPress={() => router.push("/preview")}
        >
          <Text style={styles.previewButtonText}>Ver Vista Previa del CV</Text>
        </TouchableOpacity>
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
    padding: 20,
    paddingBottom: 48,
  },
  headerCard: {
    backgroundColor: epnTheme.colors.primaryBlue,
    borderRadius: epnTheme.radius.lg,
    padding: epnTheme.spacing.lg,
    marginBottom: epnTheme.spacing.lg,
    shadowColor: epnTheme.colors.danger,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  headerAccent: {
    height: 6,
    width: 74,
    borderRadius: 999,
    backgroundColor: epnTheme.colors.danger,
    marginBottom: 12,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: epnTheme.colors.gold,
    color: epnTheme.colors.primaryBlue,
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#FFFFFF",
  },
  titleDanger: {
    color: "#FF6B6B",
  },
  subtitle: {
    fontSize: 14,
    color: "#FFE0E0",
  },
  section: {
    backgroundColor: epnTheme.colors.card,
    padding: 16,
    borderRadius: epnTheme.radius.md,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: epnTheme.colors.primaryBlue,
    shadowColor: "#0A192F",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: epnTheme.colors.textPrimary,
    marginBottom: 8,
  },
  statusOk: {
    fontSize: 14,
    color: epnTheme.colors.primaryBlue,
    marginBottom: 12,
    fontWeight: "600",
  },
  statusPending: {
    fontSize: 14,
    color: epnTheme.colors.danger,
    marginBottom: 12,
    fontWeight: "700",
  },
  button: {
    backgroundColor: epnTheme.colors.goldSoft,
    borderWidth: 1,
    borderColor: epnTheme.colors.gold,
    padding: 16,
    borderRadius: epnTheme.radius.sm,
  },
  previewButton: {
    backgroundColor: epnTheme.colors.primaryBlue,
    padding: 16,
    borderRadius: epnTheme.radius.md,
    shadowColor: epnTheme.colors.primaryBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: epnTheme.colors.primaryBlue,
    fontSize: 16,
    textAlign: "center",
    fontWeight: "700",
  },
  previewButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "700",
  },
});
