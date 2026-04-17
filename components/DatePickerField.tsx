import DateTimePicker, {
    DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import React, { useMemo, useState } from "react";
import {
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { epnTheme } from "../theme/epnTheme";

interface DatePickerFieldProps {
  label: string;
  value?: string;
  placeholder: string;
  onChange: (value: string) => void;
  error?: string;
  mode?: "date";
  valueFormat?: "date" | "year";
  minimumDate?: Date;
  maximumDate?: Date;
}

const formatDate = (date: Date) =>
  date.toLocaleDateString("es-EC", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

const parseDate = (value?: string, valueFormat: "date" | "year" = "date") => {
  if (!value) {
    return new Date();
  }

  if (valueFormat === "year") {
    const year = Number(value);
    if (!year) {
      return new Date();
    }

    return new Date(year, 0, 1);
  }

  const [day, month, year] = value.split("/").map((item) => Number(item));
  if (!day || !month || !year) {
    return new Date();
  }

  return new Date(year, month - 1, day);
};

export const DatePickerField = ({
  label,
  value,
  placeholder,
  onChange,
  error,
  mode = "date",
  valueFormat = "date",
  minimumDate,
  maximumDate,
}: DatePickerFieldProps) => {
  const [showPicker, setShowPicker] = useState(false);

  // Fecha inicial del selector basada en el valor actual del formulario.
  const selectedDate = useMemo(() => parseDate(value, valueFormat), [value, valueFormat]);

  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (event.type === "dismissed" || !date) {
      return;
    }

    // Permite guardar solo el anio cuando el campo asi lo requiera.
    if (valueFormat === "year") {
      onChange(String(date.getFullYear()));
      return;
    }

    // Guardamos la fecha en formato legible para que el usuario la vea directamente.
    onChange(formatDate(date));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        style={[styles.input, error && styles.inputError]}
        onPress={() => setShowPicker(true)}
      >
        <Text style={value ? styles.valueText : styles.placeholderText}>
          {value || placeholder}
        </Text>
      </Pressable>

      {showPicker ? (
        <DateTimePicker
          value={selectedDate}
          mode={mode}
          display={Platform.OS === "ios" ? "spinner" : "default"}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onChange={handleDateChange}
        />
      ) : null}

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
    fontWeight: "600",
    color: epnTheme.colors.primaryBlue,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: epnTheme.colors.border,
    borderRadius: epnTheme.radius.md,
    padding: 12,
    backgroundColor: epnTheme.colors.card,
    minHeight: 48,
    justifyContent: "center",
  },
  valueText: {
    fontSize: 16,
    color: epnTheme.colors.textPrimary,
  },
  placeholderText: {
    fontSize: 16,
    color: epnTheme.colors.textSecondary,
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
