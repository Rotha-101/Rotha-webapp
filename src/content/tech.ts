import type { StaticImageData } from "next/image";

import anacondaLogo from "@/assets/images/tech/anaconda.png";
import antigravityLogo from "@/assets/images/tech/antigravity.png";
import codexLogo from "@/assets/images/tech/codex.png";
import cursorLogo from "@/assets/images/tech/cursor.png";
import dbeaverLogo from "@/assets/images/tech/dbeaver.png";
import djangoLogo from "@/assets/images/tech/django.png";
import dockerLogo from "@/assets/images/tech/docker.png";
import eclipseLogo from "@/assets/images/tech/eclipse.png";
import gitLogo from "@/assets/images/tech/git.png";
import jupyterLogo from "@/assets/images/tech/jupyter.svg";
import kerasLogo from "@/assets/images/tech/keras.png";
import matlabLogo from "@/assets/images/tech/matlab.png";
import mongodbLogo from "@/assets/images/tech/mongodb.png";
import mysqlLogo from "@/assets/images/tech/mysql.png";
import numpyLogo from "@/assets/images/tech/numpy.png";
import pandasLogo from "@/assets/images/tech/pandas.png";
import postgresqlLogo from "@/assets/images/tech/postgresql.png";
import powerbiLogo from "@/assets/images/tech/powerbi.png";
import pycharmLogo from "@/assets/images/tech/pycharm.png";
import pythonLogo from "@/assets/images/tech/python.png";
import pytorchLogo from "@/assets/images/tech/pytorch.png";
import rstudioLogo from "@/assets/images/tech/rstudio.png";
import scikitlearnLogo from "@/assets/images/tech/scikit-learn.png";
import sqliteLogo from "@/assets/images/tech/sqlite.png";
import sqlserverLogo from "@/assets/images/tech/sqlserver.png";
import spyderLogo from "@/assets/images/tech/spyder.png";
import tensorflowLogo from "@/assets/images/tech/tensorflow.png";
import vscodeLogo from "@/assets/images/tech/vscode.svg";

import type { TechContent } from "./types";

const LOGOS: Readonly<Record<string, StaticImageData>> = {
  anaconda: anacondaLogo,
  antigravity: antigravityLogo,
  codex: codexLogo,
  cursor: cursorLogo,
  dbeaver: dbeaverLogo,
  django: djangoLogo,
  docker: dockerLogo,
  eclipse: eclipseLogo,
  git: gitLogo,
  jupyter: jupyterLogo,
  keras: kerasLogo,
  matlab: matlabLogo,
  mongodb: mongodbLogo,
  mysql: mysqlLogo,
  numpy: numpyLogo,
  pandas: pandasLogo,
  postgresql: postgresqlLogo,
  powerbi: powerbiLogo,
  pycharm: pycharmLogo,
  python: pythonLogo,
  pytorch: pytorchLogo,
  rstudio: rstudioLogo,
  scikitLearn: scikitlearnLogo,
  sqlite: sqliteLogo,
  sqlserver: sqlserverLogo,
  spyder: spyderLogo,
  tensorflow: tensorflowLogo,
  vscode: vscodeLogo,
};

export const TECH = {
  header: {
    id: "stack",
    eyebrow: "Technical Arsenal",
    heading: "Curated skills, tools & engineering frameworks.",
    subhead:
      "A complete inventory of my day-to-day data science tooling, machine learning frameworks, development environments, and database engines.",
  },
  groups: [
    {
      id: "ide-editors",
      title: "IDE & Editors",
      descriptor:
        "Developer environments, AI-augmented editors, and computational notebooks.",
      items: [
        {
          name: "Antigravity",
          href: "https://antigravity.google",
          logo: LOGOS.antigravity,
        },
        {
          name: "Cursor",
          href: "https://www.cursor.com",
          logo: LOGOS.cursor,
        },
        {
          name: "VS Code",
          href: "https://code.visualstudio.com",
          logo: LOGOS.vscode,
        },
        {
          name: "Codex",
          href: "https://openai.com",
          logo: LOGOS.codex,
        },
        {
          name: "Jupyter",
          href: "https://jupyter.org",
          logo: LOGOS.jupyter,
        },
        {
          name: "R Studio",
          href: "https://posit.co",
          logo: LOGOS.rstudio,
        },
        {
          name: "PyCharm",
          href: "https://www.jetbrains.com/pycharm",
          logo: LOGOS.pycharm,
        },
        {
          name: "Spyder IDE",
          href: "https://www.spyder-ide.org",
          logo: LOGOS.spyder,
        },
        {
          name: "Eclipse",
          href: "https://www.eclipse.org",
          logo: LOGOS.eclipse,
        },
      ],
    },
    {
      id: "programming-ml",
      title: "Programming & Machine Learning",
      descriptor:
        "Predictive algorithms, deep learning, statistical modeling, and analytical engines.",
      items: [
        {
          name: "Python",
          href: "https://www.python.org",
          logo: LOGOS.python,
        },
        {
          name: "NumPy",
          href: "https://numpy.org",
          logo: LOGOS.numpy,
        },
        {
          name: "Pandas",
          href: "https://pandas.pydata.org",
          logo: LOGOS.pandas,
        },
        {
          name: "Scikit-Learn",
          href: "https://scikit-learn.org",
          logo: LOGOS.scikitLearn,
        },
        {
          name: "TensorFlow",
          href: "https://www.tensorflow.org",
          logo: LOGOS.tensorflow,
        },
        {
          name: "PyTorch",
          href: "https://pytorch.org",
          logo: LOGOS.pytorch,
        },
        {
          name: "Keras",
          href: "https://keras.io",
          logo: LOGOS.keras,
        },
        {
          name: "MATLAB",
          href: "https://www.mathworks.com/products/matlab.html",
          logo: LOGOS.matlab,
        },
        {
          name: "Power BI",
          href: "https://powerbi.microsoft.com",
          logo: LOGOS.powerbi,
        },
        {
          name: "Docker",
          href: "https://www.docker.com",
          logo: LOGOS.docker,
        },
        {
          name: "Git",
          href: "https://git-scm.com",
          logo: LOGOS.git,
        },
        {
          name: "Anaconda",
          href: "https://www.anaconda.com",
          logo: LOGOS.anaconda,
        },
        {
          name: "Django",
          href: "https://www.djangoproject.com",
          logo: LOGOS.django,
        },
      ],
    },
    {
      id: "databases-storage",
      title: "Databases & Storage",
      descriptor:
        "Relational database management, querying engines, and schema architectures.",
      items: [
        {
          name: "PostgreSQL",
          href: "https://www.postgresql.org",
          logo: LOGOS.postgresql,
        },
        {
          name: "MySQL",
          href: "https://www.mysql.com",
          logo: LOGOS.mysql,
        },
        {
          name: "SQLite",
          href: "https://www.sqlite.org",
          logo: LOGOS.sqlite,
        },
        {
          name: "MongoDB",
          href: "https://www.mongodb.com",
          logo: LOGOS.mongodb,
        },
        {
          name: "SQL Server",
          href: "https://www.microsoft.com/sql-server",
          logo: LOGOS.sqlserver,
        },
        {
          name: "DBeaver",
          href: "https://dbeaver.io",
          logo: LOGOS.dbeaver,
        },
      ],
    },
  ],
} as const satisfies TechContent;
