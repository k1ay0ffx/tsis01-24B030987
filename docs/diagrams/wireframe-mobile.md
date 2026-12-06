# Mobile wireframe

Low-fidelity outline of the responsive single-page layout in `src/index.html` at widths up to 430px. The initial menu state is collapsed. Opening it reveals the existing Intro, Education, Projects, and Contact links. Sections without published details show the notice present in the current page.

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
| | Talant 1                      | |
| +--------------------------------+ |
+------------------------------------+
| SUBJECTS                          |
| Introductory note                 |
| Details for this section are not  |
| published yet.                    |
+------------------------------------+
| ACHIEVEMENTS                      |
| Introductory note                 |
| Details for this section are not  |
| published yet.                    |
+------------------------------------+
| EXTRACURRICULAR                   |
| Introductory note                 |
| [speedqubeing, caedistry]         |
+------------------------------------+
| PROJECTS                          |
| Introductory text                 |
| +--------------------------------+ |
| | 01   GitLab account            | |
| |      My GitLab account; there  | |
| |      are projects there.       | |
| +--------------------------------+ |
+------------------------------------+
| PLANS                             |
| Introductory note                 |
| Keep deepening my skills in       |
| DevSecOps and Cloud Engineering   |
| during my studies at KBTU.        |
+------------------------------------+
| CONTACT — centered dark band     |
| Let’s connect.                    |
| Public GitHub + LinkedIn links    |
| github.com/k1ay0ffx               |
| linkedin.com/in/nursultan-        |
| atamuratov                        |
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
