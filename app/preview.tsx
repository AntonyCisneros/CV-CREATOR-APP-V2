import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { Alert, StyleSheet, View } from "react-native";
import { CVPreview } from "../components/CVPreview";
import { NavigationButton } from "../components/NavigationButton";
import { useCVContext } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";
import { createCVHtml } from "../utils/cvPdfTemplate";

export default function PreviewScreen() {
  const { cvData } = useCVContext();

  const generatePdf = async () => {
    const html = createCVHtml(cvData);
    return Print.printToFileAsync({
      html,
      base64: false,
    });
  };

  const handleSavePdf = async () => {
    try {
      const { uri } = await generatePdf();
      Alert.alert("PDF guardado", `Tu CV se guardó correctamente en:\n${uri}`);
    } catch (error) {
      console.error("Error al guardar PDF:", error);
      Alert.alert("Error", "No se pudo guardar el PDF. Inténtalo de nuevo.");
    }
  };

  const handleExportAndSharePdf = async () => {
    try {
      const { uri } = await generatePdf();

      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        Alert.alert(
          "PDF generado",
          `Tu dispositivo no permite compartir archivos desde esta app.\n\nArchivo guardado en:\n${uri}`,
        );
        return;
      }

      await Sharing.shareAsync(uri, {
        mimeType: "application/pdf",
        UTI: "com.adobe.pdf",
        dialogTitle: "Compartir CV en PDF",
      });
    } catch (error) {
      console.error("Error al exportar PDF:", error);
      Alert.alert(
        "Error",
        "No se pudo generar o compartir el PDF. Inténtalo de nuevo.",
      );
    }
  };

  return (
    <View style={styles.container}>
      <CVPreview cvData={cvData} />
      <View style={styles.actions}>
        <NavigationButton
          title="Exportar y Compartir PDF"
          onPress={handleExportAndSharePdf}
        />
        <NavigationButton
          title="Solo Guardar PDF"
          onPress={handleSavePdf}
          variant="secondary"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: epnTheme.colors.page,
  },
  actions: {
    paddingHorizontal: epnTheme.spacing.lg,
    paddingTop: epnTheme.spacing.sm,
    paddingBottom: epnTheme.spacing.lg,
    backgroundColor: epnTheme.colors.page,
  },
});
