import { CVData } from "../types/cv.types";
import { createCVHtml } from "../utils/cvPdfTemplate";

describe("createCVHtml", () => {
  it("incluye las secciones esperadas del CV en el HTML para PDF", () => {
    const cvData: CVData = {
      personalInfo: {
        fullName: "Antony Cisneros",
        email: "antony@example.com",
        phone: "+593 99 999 9999",
        location: "Quito, Ecuador",
        summary: "Desarrollador mobile con experiencia en React Native.",
      },
      experiences: [
        {
          id: "exp-1",
          company: "EPN Labs",
          position: "Frontend Developer",
          startDate: "01/01/2024",
          endDate: "01/01/2025",
          description: "Construcción de interfaces móviles.",
        },
      ],
      education: [
        {
          id: "edu-1",
          institution: "Escuela Politécnica Nacional",
          degree: "Ingeniería",
          field: "Software",
          graduationYear: "2026",
        },
      ],
      skills: [
        {
          id: "skill-1",
          name: "React Native",
          level: "Avanzado",
        },
      ],
    };

    const html = createCVHtml(cvData);

    expect(html).toContain("RESUMEN PROFESIONAL");
    expect(html).toContain("EXPERIENCIA LABORAL");
    expect(html).toContain("EDUCACIÓN");
    expect(html).toContain("HABILIDADES TÉCNICAS");
    expect(html).toContain("Antony Cisneros");
  });
});
