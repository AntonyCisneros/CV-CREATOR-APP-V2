import { CVData } from "../types/cv.types";

const sanitize = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");

export const createCVHtml = (cvData: CVData) => {
  const { personalInfo, experiences, education, skills } = cvData;

  const contacts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
  ]
    .filter(Boolean)
    .map((item) => `<span>${sanitize(String(item))}</span>`)
    .join(" • ");

  const experienceHtml = experiences
    .map(
      (exp) => `
                <div class="item">
                    <h3>${sanitize(exp.position)}</h3>
                    <p class="subtitle">${sanitize(exp.company)}</p>
                    <p class="meta">${sanitize(exp.startDate)} - ${sanitize(exp.endDate || "Actual")}</p>
                    ${exp.description ? `<p>${sanitize(exp.description)}</p>` : ""}
                </div>
            `,
    )
    .join("");

  const educationHtml = education
    .map(
      (edu) => `
                <div class="item">
                    <h3>${sanitize(edu.degree)}</h3>
                    ${edu.field ? `<p class="subtitle">${sanitize(edu.field)}</p>` : ""}
                    <p>${sanitize(edu.institution)}</p>
                    ${edu.graduationYear ? `<p class="meta">${sanitize(edu.graduationYear)}</p>` : ""}
                </div>
            `,
    )
    .join("");

  const skillsHtml = skills
    .map(
      (skill) => `
            <li>
                <span>${sanitize(skill.name)}</span>
                <span class="badge">${sanitize(skill.level)}</span>
            </li>
        `,
    )
    .join("");

  return `
        <html>
            <head>
                <meta charset="utf-8" />
                <style>
                    body {
                        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
                        color: #1D2939;
                        padding: 26px;
                        line-height: 1.5;
                        background: #ffffff;
                    }
                    .header {
                        background: #0F2D52;
                        color: #fff;
                        border-radius: 12px;
                        padding: 18px;
                        margin-bottom: 22px;
                    }
                    .header h1 {
                        margin: 0;
                        font-size: 26px;
                    }
                    .contacts {
                        margin-top: 8px;
                        color: #D7E6FF;
                        font-size: 13px;
                    }
                    .section {
                        margin-bottom: 18px;
                        border-left: 4px solid #C99A1A;
                        padding-left: 12px;
                    }
                    .section h2 {
                        color: #0F2D52;
                        font-size: 14px;
                        letter-spacing: 0.8px;
                        margin-bottom: 10px;
                    }
                    .item {
                        margin-bottom: 12px;
                        border-bottom: 1px solid #D0D5DD;
                        padding-bottom: 10px;
                    }
                    .item h3 {
                        margin: 0;
                        font-size: 15px;
                    }
                    .subtitle {
                        margin: 2px 0;
                        color: #475467;
                    }
                    .meta {
                        margin: 2px 0;
                        color: #C99A1A;
                        font-style: italic;
                        font-size: 12px;
                    }
                    ul.skills {
                        list-style: none;
                        padding: 0;
                        margin: 0;
                    }
                    ul.skills li {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        border-bottom: 1px solid #D0D5DD;
                        padding: 8px 0;
                        gap: 10px;
                    }
                    .badge {
                        background: #FBF3DE;
                        border: 1px solid #C99A1A;
                        color: #0F2D52;
                        border-radius: 999px;
                        font-size: 11px;
                        font-weight: 700;
                        padding: 3px 9px;
                        white-space: nowrap;
                    }
                    .empty {
                        color: #475467;
                        font-style: italic;
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${sanitize(personalInfo.fullName || "Tu Nombre")}</h1>
                    ${contacts ? `<div class="contacts">${contacts}</div>` : ""}
                </div>

                ${
                  personalInfo.summary
                    ? `<section class="section"><h2>RESUMEN PROFESIONAL</h2><p>${sanitize(personalInfo.summary)}</p></section>`
                    : ""
                }

                ${
                  experiences.length > 0
                    ? `<section class="section"><h2>EXPERIENCIA LABORAL</h2>${experienceHtml}</section>`
                    : ""
                }

                ${
                  education.length > 0
                    ? `<section class="section"><h2>EDUCACIÓN</h2>${educationHtml}</section>`
                    : ""
                }

                ${
                  skills.length > 0
                    ? `<section class="section"><h2>HABILIDADES TÉCNICAS</h2><ul class="skills">${skillsHtml}</ul></section>`
                    : ""
                }

                ${
                  !personalInfo.fullName &&
                  experiences.length === 0 &&
                  education.length === 0 &&
                  skills.length === 0
                    ? `<p class="empty">No hay información en el CV para exportar.</p>`
                    : ""
                }
            </body>
        </html>
    `;
};
