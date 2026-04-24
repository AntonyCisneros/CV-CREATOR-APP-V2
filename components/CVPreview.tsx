import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { epnTheme } from "../theme/epnTheme";
import { CVData } from "../types/cv.types";

interface CVPreviewProps {
  cvData: CVData;
}

export const CVPreview: React.FC<CVPreviewProps> = ({ cvData }) => {
  const { personalInfo, experiences, education, skills } = cvData;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header con información personal */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {personalInfo.fullName || "Tu Nombre"}
          </Text>
          <View style={styles.contactInfo}>
            {personalInfo.email && (
              <Text style={styles.contactText}>📧 {personalInfo.email}</Text>
            )}
            {personalInfo.phone && (
              <Text style={styles.contactText}>📱 {personalInfo.phone}</Text>
            )}
            {personalInfo.location && (
              <Text style={styles.contactText}>📍 {personalInfo.location}</Text>
            )}
          </View>
        </View>

        {/* Resumen profesional */}
        {personalInfo.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>RESUMEN PROFESIONAL</Text>
            <Text style={styles.summaryText}>{personalInfo.summary}</Text>
          </View>
        )}

        {/* Experiencia laboral */}
        {experiences.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EXPERIENCIA LABORAL</Text>
            {experiences.map((exp) => (
              <View key={exp.id} style={styles.item}>
                <Text style={styles.itemTitle}>{exp.position}</Text>
                <Text style={styles.itemSubtitle}>{exp.company}</Text>
                <Text style={styles.itemDate}>
                  {exp.startDate} - {exp.endDate || "Actual"}
                </Text>
                {exp.description && (
                  <Text style={styles.itemDescription}>{exp.description}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Educación */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EDUCACIÓN</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.item}>
                <Text style={styles.itemTitle}>{edu.degree}</Text>
                {edu.field && (
                  <Text style={styles.itemSubtitle}>{edu.field}</Text>
                )}
                <Text style={styles.itemInstitution}>{edu.institution}</Text>
                {edu.graduationYear && (
                  <Text style={styles.itemDate}>{edu.graduationYear}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Habilidades */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>HABILIDADES TÉCNICAS</Text>
            {skills.map((skill) => (
              <View key={skill.id} style={styles.skillItem}>
                <Text style={styles.itemTitle}>{skill.name}</Text>
                <View style={styles.skillLevelBadge}>
                  <Text style={styles.skillLevelText}>{skill.level}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Mensaje si no hay datos */}
        {!personalInfo.fullName &&
          experiences.length === 0 &&
          education.length === 0 &&
          skills.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                No hay información para mostrar.{"\n"}
                Completa las secciones para ver tu CV.
              </Text>
            </View>
          )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: epnTheme.colors.page,
  },
  content: {
    padding: 20,
  },
  header: {
    backgroundColor: epnTheme.colors.primaryBlue,
    borderRadius: epnTheme.radius.lg,
    padding: epnTheme.spacing.lg,
    marginBottom: 24,
    shadowColor: epnTheme.colors.primaryBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  name: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  contactInfo: {
    gap: 4,
  },
  contactText: {
    fontSize: 14,
    color: "#D7E6FF",
    marginBottom: 4,
  },
  section: {
    marginBottom: 24,
    backgroundColor: epnTheme.colors.card,
    borderRadius: epnTheme.radius.md,
    padding: epnTheme.spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: epnTheme.colors.gold,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: epnTheme.colors.primaryBlue,
    marginBottom: 12,
    letterSpacing: 1,
  },
  summaryText: {
    fontSize: 14,
    color: epnTheme.colors.textPrimary,
    lineHeight: 20,
  },
  item: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: epnTheme.colors.border,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: epnTheme.colors.textPrimary,
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 14,
    color: epnTheme.colors.textSecondary,
    marginBottom: 4,
  },
  itemInstitution: {
    fontSize: 14,
    color: epnTheme.colors.textSecondary,
    marginBottom: 4,
  },
  itemDate: {
    fontSize: 12,
    color: epnTheme.colors.gold,
    fontStyle: "italic",
    marginBottom: 8,
  },
  itemDescription: {
    fontSize: 13,
    color: epnTheme.colors.textPrimary,
    lineHeight: 18,
  },
  skillItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: epnTheme.colors.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  skillLevelBadge: {
    backgroundColor: epnTheme.colors.goldSoft,
    borderWidth: 1,
    borderColor: epnTheme.colors.gold,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  skillLevelText: {
    color: epnTheme.colors.primaryBlue,
    fontSize: 12,
    fontWeight: "700",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
    backgroundColor: epnTheme.colors.primaryBlueSoft,
    borderRadius: epnTheme.radius.md,
  },
  emptyText: {
    fontSize: 16,
    color: epnTheme.colors.primaryBlue,
    textAlign: "center",
    lineHeight: 24,
  },
});
