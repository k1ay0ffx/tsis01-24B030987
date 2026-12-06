# Mobile wireframe

Low-fidelity outline of the responsive single-page layout in `src/index.html` at widths up to 430px. The initial menu state is collapsed. Opening it reveals the existing Intro, Education, Projects, and Contact links. Content marked TODO mirrors current placeholders.

```text
+------------------------------------+
| [N.] Nurs      [menu]  [KK][RU][EN]|
+------------------------------------+
| (Menu closed initially)            |
| If opened:                         |
| Intro                              |
| Education                          |
| Projects                           |
| Contact                            |
+------------------------------------+
| INTRO / HERO                       |
| Computer Systems & Software Eng.   |
| · KBTU                             |
|                                    |
| Hello, I'm Nurs.                   |
| Short introductory summary         |
| AREAS I’M FOCUSING ON              |
| [DevSecOps] [Cloud Engineering]    |
| [Explore my background ↘]  View projects |
|                                    |
| +--------------------------------+ |
| | 01 / PROFILE                  | |
| | Short profile note            | |
| | Almaty, Kazakhstan            | |
| +--------------------------------+ |
+------------------------------------+
| EDUCATION                          |
| Introductory text                  |
| +--------------------------------+ |
| | CURRENT STUDY                 | |
| | Computer Systems & Software   | |
| | Engineering · KBTU · Almaty   | |
| | Focus: DevSecOps / Cloud Eng. | |
| +--------------------------------+ |
| +--------------------------------+ |
| | PREVIOUS SCHOOL               | |
| | TODO: add school name         | |
| | School details not provided   | |
| +--------------------------------+ |
+------------------------------------+
| SUBJECTS                          |
| Introductory note                 |
| [TODO: add completed subjects]    |
+------------------------------------+
| ACHIEVEMENTS                      |
| Introductory note                 |
| [TODO: add achievements]          |
+------------------------------------+
| EXTRACURRICULAR                   |
| Introductory note                 |
| [TODO: add activities/interests]  |
+------------------------------------+
| PROJECTS                          |
| Introductory text                 |
| +--------------------------------+ |
| | 01   TODO: add a project       | |
| |      Project details and links | |
| |      have not been provided.   | |
| +--------------------------------+ |
+------------------------------------+
| PLANS                             |
| Introductory note                 |
| [TODO: add personal and academic  |
|  plans]                            |
+------------------------------------+
| CONTACT — centered dark band     |
| Let’s connect.                    |
| Public email or GitHub prompt     |
| [TODO: add email or GitHub link]  |
+------------------------------------+
| PRIVACY                          |
| [◎] Privacy statement about      |
|     intentionally shared info,   |
|     no form/tracking, and keeping|
|     private details off the site.|
+------------------------------------+
| Nurs.              Back to top   |
| Made as personal course project  |
| · TSIS #01                       |
+------------------------------------+
```

On mobile, the education cards stack vertically, the hero profile note follows the intro content, and section heading text stacks above each section's short description. The footer places its course note on a separate line. These are layout changes only; the same page sections and controls remain.
