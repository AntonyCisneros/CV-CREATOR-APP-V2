import { Stack } from "expo-router";
import { CVProvider } from "../context/CVContext";
import { epnTheme } from "../theme/epnTheme";

export default function RootLayout() {
  return (
    <CVProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: epnTheme.colors.primaryBlue,
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Crear CV",
            headerShown: true,
            headerStyle: {
              backgroundColor: epnTheme.colors.danger,
            },
          }}
        />
        <Stack.Screen
          name="personal-info"
          options={{
            title: "Información Personal",
          }}
        />
        <Stack.Screen
          name="experience"
          options={{
            title: "Experiencia Laboral",
          }}
        />
        <Stack.Screen
          name="education"
          options={{
            title: "Educación",
          }}
        />
        <Stack.Screen
          name="skills"
          options={{
            title: "Habilidades Técnicas",
          }}
        />
        <Stack.Screen
          name = "preview"
          options = {{
            title: "Vista Previa",
            presentation: "modal",
          }}
        />
      </Stack>
    </CVProvider>
  )
}