# Plan: sección "Certificaciones" — Databricks Certified Data Engineer Associate

> Estado (11-dic-2026): **fases 0, 1 y 2 hechas**. Intro y los 7 módulos con teoría en español y 90 preguntas en inglés (2 rondas por módulo, del tamaño de cada sección en el examen). Teoría en inglés de los 7 módulos lista. 
>
> Actualización (22-dic-2026): simulacro hecho para ambas certificaciones (`[cert]/simulacro`, `MockExam.astro`), con modo Práctica y modo Examen. Usa el banco existente de cada certificación (no 45 preguntas aparte, como decía este plan). Añadida la certificación Generative AI Engineer Associate (6 módulos, 90 preguntas originales).
> Fuente de verdad: Exam Guide oficial **"August 2026"** (examen publicado 4-may-2026, guía actualizada 6-ago-2026) + página oficial de la certificación + AI Prep Guide oficial.

---

## 1. Qué vamos a construir

Una sección nueva del sitio, **Certificaciones**, pensada para crecer (después vendrán otras). Empieza con el **Databricks Certified Data Engineer Associate**.

- **Público:** gente que ya trabaja con Databricks y está en su **último repaso**. Nada de "qué es Spark"; solo lo que el examen pregunta, cómo lo pregunta y dónde están las trampas.
- **Formato por módulo:** teoría corta, ejemplos ejecutables, trampas típicas y **test al final**.
- **Preguntas en inglés** (como en el examen). La teoría va en español en `/es` y en inglés en `/en`.
- **Tema claro y oscuro** con interruptor. Por defecto sigue la preferencia del sistema.

---

## 2. Lo que dicen las fuentes oficiales

### Datos del examen (guía de agosto 2026 + página oficial)

| Dato | Valor |
|---|---|
| Preguntas puntuadas | **45**, opción múltiple. Además puede haber **hasta 10 sin puntuar**, que no se distinguen de las demás |
| Tiempo | **90 min** (ya incluye el tiempo de las preguntas sin puntuar), unos 2 min por pregunta |
| Costo | USD 200 + impuestos. Repetir cuesta lo mismo; hay que esperar 14 días |
| Entrega | Online con supervisión (Kryterion) o en centro de examen. No se permite material de apoyo |
| Idiomas | Inglés, japonés, portugués (BR), coreano |
| Código | **SQL cuando se puede; si no, Python** |
| Nota mínima | **No se publica.** La comunidad estima ~70%: es un rumor, no un dato |
| Vigencia | 2 años. Se renueva con el *Renewal Exam* o con el examen completo vigente |
| Experiencia recomendada | 6 meses de práctica en la plataforma |

### Las 7 secciones y cuántas preguntas tocan (de 45)

| # | Sección | Peso | ≈ Preguntas |
|---|---|---|---|
| 1 | Databricks Intelligence Platform | 6% | **3** |
| 2 | Data Ingestion and Loading | 21% | **9** |
| 3 | Data Transformation and Modeling | 22% | **10** |
| 4 | Working with Lakeflow Jobs | 16% | **7** |
| 5 | Implementing CI/CD | 10% | **5** |
| 6 | Troubleshooting, Monitoring, and Optimization | 10% | **4** |
| 7 | Governance and Security | 15% | **7** |

Los objetivos de cada sección se copian **literalmente** de la guía en cada módulo, en el bloque "What the exam asks", para que el estudiante sepa exactamente qué se evalúa.

### Estilo de las preguntas, según las 10 preguntas de muestra oficiales

- **Escenario de 3 a 6 líneas** con restricciones de negocio (costo, latencia, cumplimiento, cero operadores), cerrado con *"Which … should …?"* o *"Which configuration meets these requirements?"*.
- **4 opciones (A–D) y una sola respuesta.** No hay preguntas de selección múltiple en las muestras.
- Los distractores son **funcionalidades reales usadas donde no corresponde**, no inventos absurdos. Ejemplos de las muestras:
  - "AQE lo resuelve": AQE corrige el sesgo en joins, **no en groupBy**.
  - "DENY sobre una columna", cuando la respuesta correcta es un column mask.
  - "Programar una ejecución cada 5 minutos", cuando lo correcto es un trigger de file arrival.
- Hay preguntas de **lectura de métricas** (Spark UI: Min/Median/Max de shuffle read) y de **detalle operativo**: `BUNDLE_VAR_`, `UNSET MANAGED` con su ventana de 14 días, timeout vs. duration threshold.

### AI Prep Guide (oficial): la incorporamos al flujo de estudio

Su loop de 5 pasos se refleja en la estructura de cada módulo: **Orient → Diagnose → Deep dive → Practice → Repair**.

- Su "Paso 3 — trampas de nombres renombrados" se convierte en una tabla fija en la intro.
- Su "Paso 5 — hands-on mínimo" se convierte en un checklist de tareas para Free Edition en cada módulo.
- Al final de la intro ponemos los prompts oficiales, enlazados a la guía y sin copiarlos enteros.

---

## 3. Qué dicen las reseñas desde agosto (y qué tan confiables son)

**Hallazgo honesto:** casi no hay relatos de primera mano posteriores al cambio de mayo de 2026. Lo que aparece son sobre todo sitios de preparación y academias, sin datos de candidatos reales. Los pocos relatos personales son anteriores a mayo, así que corresponden al examen viejo de 5 dominios.

Por eso la priorización usa tres criterios, en este orden:
1. el peso oficial;
2. las 10 preguntas de muestra oficiales;
3. las señales de terceros, tratadas como hipótesis.

| Señal | Respaldo | Cómo la usamos |
|---|---|---|
| Spark UI: sesgo (skew), shuffle y spill leídos en las métricas de stage | Pregunta de muestra 1 + 2 sitios de preparación lo marcan como "lo más nuevo de 2026" | Más preguntas de lectura de métricas que lo que sugiere su 10% |
| ABAC (políticas con governed tags) | Objetivo nuevo + 2 sitios lo llaman "la novedad de gobernanza" | Teoría propia y ≥2 preguntas |
| Elegir triggers de Jobs (file arrival / table update / scheduled) | Muestra 10 + objetivo explícito | Tabla de decisión central del módulo 4 |
| Jerarquía de privilegios en UC (`USE CATALOG` + `USE SCHEMA` + `SELECT`) | 2 sitios dicen que aparece "casi siempre" | Ejercicio de "¿qué grant falta?" |
| Auto Loader vs. COPY INTO vs. Lakeflow Connect | Objetivo de priorización explícito + 2 sitios | Tabla de decisión central del módulo 2 |
| Elegir compute (serverless, SQL warehouse, job compute, all-purpose) | Muestra 4 + 1 sitio lo da por "seguro" | Tabla de decisión en el módulo 1 |
| Terminología vieja que todavía aparece en algunas preguntas | 1 relato personal (anterior a mayo) | Tabla de renombres: viejo → actual |
| **Fuera del temario:** Delta Sharing, Lakehouse Federation, magic commands, widgets | Ya no están en los objetivos (2 sitios lo confirman) | No se estudian. Se menciona en la intro como "ya no entra" |
| MERGE INTO, OPTIMIZE, VACUUM | Las fuentes **se contradicen**; no son objetivos literales | Repaso corto como "conviene saber", sin preguntas dedicadas |

Fuentes consultadas: la página oficial, la guía de agosto 2026, la AI Prep Guide, [Better People (sep/dic-2026)](https://www.betterpeople.com.au/insights/databricks-data-engineer-associate-what-changed-in-the-2026-exam), [NicheeLab (nov-2026)](https://nicheelab.com/en/articles/databricks/data-engineer-associate/), [open-exam-prep](https://open-exam-prep.com/blog/databricks-data-engineer-associate-exam-guide-2026), [note.com/dsystem (relato, mar-2026)](https://note.com/dsystem/n/n35f575ef4881?hl=en), [dev.to (2026)](https://dev.to/sajeevsebastian/databricks-data-engineer-associate-exam-2026-format-domains-and-study-plan-20ii). El artículo de Medium (jul-2026) devolvió 403.

---

## 4. Arquitectura en el sitio

### Rutas (mismo patrón que `presentaciones` y `eventos`)

```
/es/certificaciones/                                          → hub (tarjetas de certificaciones)
/es/certificaciones/databricks-data-engineer-associate/       → intro del examen
/es/certificaciones/databricks-data-engineer-associate/m1-platform … m7-governance
/es/certificaciones/databricks-data-engineer-associate/simulacro   → examen completo (fase 3)
/en/certificaciones/…                                         → mismas rutas en inglés
```

- **Header:** se agrega el link "Certificaciones" / "Certifications" en `Header.astro`, entre Presentaciones y Blog. En móvil hay que revisar que no se rompa la fila de links.
- **Home (opcional):** en la sección "Credenciales" se añade un botón "Prepárate para la certificación →".

### Datos y contenido

| Archivo | Qué contiene |
|---|---|
| `src/data/certificaciones.ts` | Catálogo de certificaciones: slug, nombre, proveedor, datos del examen, secciones con peso y número de preguntas, badge, links oficiales y fecha de la guía. Una entrada nueva aquí agrega otra certificación |
| `src/content/certificaciones/{es,en}/databricks-dea/m1…m7.mdx` | Teoría de cada módulo en MDX. Colección nueva en `content.config.ts` con este schema: `cert`, `module`, `title`, `weight`, `examQuestions`, `objectives[]`, `updated` |
| `src/data/certificaciones/databricks-dea/questions/m1…m7.ts` | Banco de preguntas tipado (solo en inglés, compartido entre los dos idiomas) |
| `src/data/certificaciones/databricks-dea/questions/mock.ts` | 45 preguntas nuevas para el simulacro (fase 3) |

Tipo de una pregunta:

```ts
interface Question {
  id: string;              // 'm2-07'
  objective: string;       // objetivo literal de la guía al que apunta
  stem: string;            // escenario + pregunta (inglés)
  code?: { lang: 'sql' | 'python' | 'yaml' | 'bash'; src: string };
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;     // por qué la correcta, y por qué falla cada distractor
  trap?: string;           // patrón de distractor ("AQE only fixes join skew")
  docs: string;            // URL de docs.databricks.com que lo respalda
}
```

### Componentes nuevos (`src/components/cert/`)

| Componente | Qué hace |
|---|---|
| `CertLayout.astro` | Layout de la sección: tema claro/oscuro, menú lateral de módulos con su progreso y breadcrumbs |
| `ThemeToggle.astro` | Interruptor ☀︎/☾. Un script inline en `<head>` aplica el tema **antes de pintar**, para evitar el destello de tema equivocado |
| `ExamFacts.astro` | Ficha del examen (45 · 90 min · $200 · idiomas · vigencia) |
| `DomainWeights.astro` | Barras de peso por sección, con número de preguntas, en CSS puro y legible en ambos temas |
| `ModuleCard.astro` | Tarjeta de módulo en la intro: peso, # preguntas, estado (no visto / en curso / mejor puntaje) |
| `Objectives.astro` | Bloque "What the exam asks", con los objetivos literales |
| `Trap.astro` | Callout "Trampa de examen" |
| `DecisionTable.astro` | Tablas "si te piden X → elige Y", el formato más rápido para repasar |
| `HandsOn.astro` | Checklist de tareas para Free Edition (se puede marcar y se guarda en localStorage) |
| `Quiz.astro` | Test del módulo (ver §6) |
| `MockExam.astro` | Simulacro con temporizador (fase 3) |

### Tema claro / oscuro

- Variables CSS en `[data-theme="light"]` y `[data-theme="dark"]`, con alcance **solo a la sección**. El resto del sitio sigue oscuro como hoy.
- El header global se queda oscuro: funciona como banda de marca en ambos temas.
- El tema inicial se lee de `localStorage`; si no hay valor, se usa `prefers-color-scheme`.
- **Código con colores en ambos temas:** en `astro.config.mjs` se configura Shiki con dos temas, `github-dark` y `github-light`, con `defaultColor: 'dark'`. El blog no cambia. En la sección, el tema claro cambia a las variables `--shiki-light` con CSS.
- Paleta: se reutilizan `--accent` (#00a3ff) y `--accent-gold` del sitio. En tema claro, fondo #F7F8FA y tinta #0F172A. Se valida el contraste AA de textos, chips y barras en ambos temas.

---

## 5. Intro del examen (`/certificaciones/databricks-data-engineer-associate/`)

1. **Hero:** **badge oficial** (PNG de databricks.com, ver §8), nombre, una línea sobre qué valida y botón "Empezar módulo 1".
2. **Ficha del examen** (`ExamFacts`) y **peso por sección** (`DomainWeights`), con número de preguntas.
3. **Qué cambió en 2026:** pasó de 5 dominios a 7. Las secciones nuevas son Lakeflow Jobs, CI/CD y Troubleshooting. Salieron Delta Sharing y Federation.
4. **Trampas de nombres** (tabla viejo → actual, según el vault `renombres-2026.md`):

   | Nombre viejo | Nombre en la guía | Nombre actual en docs |
   |---|---|---|
   | Workflows | Lakeflow Jobs | Lakeflow Jobs |
   | Delta Live Tables / DLT | Lakeflow (Spark) Declarative Pipelines | Lakeflow pipelines |
   | Databricks Asset Bundles | Declarative Automation Bundles | Declarative Automation Bundles |
   | Repos | Git folders | Git folders |
   | Community Edition | — | Free Edition |
   | Data Explorer | — | Catalog Explorer |
   | Databricks Assistant | — | Genie Code |

5. **Dónde invertir horas:** la tabla de señales de §3, resumida.
6. **Plan de repaso de 7 días** para quien ya trabaja con Databricks (un módulo por día; los más pesados primero) y **cómo usar la AI Prep Guide**, con enlace a la guía oficial.
7. **Día del examen:** system check de Kryterion, unos 2 min por pregunta, marcar y volver, y la estrategia "descarta 2 opciones y decide entre 2".
8. Enlaces oficiales: la guía PDF, la AI Prep Guide, registro en Webassessor, cursos recomendados (*Data Engineering with Databricks*, *Data Ingestion with Lakeflow Connect*, *Deploy Workloads with Lakeflow Jobs*, *DevOps Essentials for Data Engineering*, *Build Data Pipelines with Apache Spark™ Declarative Pipelines*, *Getting started with Governance*) y Free Edition.

---

## 6. Plantilla de cada módulo

Mismo orden en los 7, para que se puedan repasar rápido:

1. **Header del módulo:** peso, preguntas esperadas y tiempo de lectura (meta: 15–25 min).
2. **What the exam asks:** los objetivos literales de la guía.
3. **En 60 segundos:** las 5–7 ideas que más preguntas resuelven.
4. **Teoría por objetivo:** cada bloque tiene el concepto en 3–5 líneas, un ejemplo **SQL primero y Python después**, una tabla de decisión cuando hay que elegir entre opciones y una trampa de examen.
5. **Hands-on mínimo:** 3–5 tareas de menos de 30 minutos en Free Edition.
6. **Cheat sheet:** sintaxis y valores por defecto que preguntan, en tabla.
7. **Test** (en inglés).

### Tests: cuántas preguntas y cómo funcionan

- **Ronda A** con el **mismo número de preguntas que trae el examen para esa sección**, más una **Ronda B** del mismo tamaño para reintentar con preguntas distintas.
- Totales: M1 3+3, M2 9+9, M3 10+10, M4 7+7, M5 5+5, M6 4+4, M7 7+7 = **90 preguntas**.
- **Simulacro final (fase 3):** 45 preguntas nuevas con la distribución exacta 3/9/10/7/5/4/7, **90 minutos de temporizador**, botón para marcar y revisar, resultado por sección y una referencia de ~70%, etiquetada como **estimación de la comunidad, no oficial**.
- **Mezcla de cada ronda:**
  - ~60% escenarios de "best choice";
  - ~25% lectura de código o métricas ("what happens / what's wrong");
  - ~15% conceptos o valores por defecto.
- **Reglas de redacción:**
  - una sola respuesta correcta y 4 opciones;
  - distractores que son funcionalidades reales mal aplicadas;
  - código en SQL siempre que se pueda;
  - nada copiado de dumps;
  - cada pregunta apunta a un objetivo literal y a una página de docs.
- **UX del test:**
  - Modo **Estudio**: feedback inmediato con explicación y trampa.
  - Modo **Examen**: se corrige al final.
  - Las opciones se mezclan en cada intento.
  - El puntaje se muestra por objetivo.
  - El mejor puntaje se guarda en `localStorage`; no hay backend ni login.
  - El componente es HTML generado en el servidor más un script liviano, sin framework.

### Contenido por módulo (temas, no texto final)

**M1 · Databricks Intelligence Platform (6% · 3+3)**
- Lakehouse: control plane vs. compute plane, serverless vs. clásico.
- Delta Lake: ACID, transaction log, time travel (`DESCRIBE HISTORY`, `VERSION AS OF`, `RESTORE`).
- Unity Catalog: metastore → catalog → schema → table / view / volume / function, namespace de tres niveles, linaje.
- Compute: serverless (notebooks, jobs, pipelines), SQL warehouse (serverless / pro / classic), job compute vs. all-purpose, single node, access modes (standard / dedicated) y modelo de costo (DBU, cero costo ocioso en serverless, job compute más barato que all-purpose).
- **Tabla de decisión** "workload → compute". Preguntas de muestra oficiales 2 y 4 como referencia.

**M2 · Data Ingestion and Loading (21% · 9+9)**
- Patrones batch / streaming / incremental.
- Carga de archivos locales (UI de upload o volumes).
- `COPY INTO`: idempotente, `FILEFORMAT`, `FORMAT_OPTIONS`, `COPY_OPTIONS ('mergeSchema')`, `PATTERN`, lectura desde volumes o external locations.
- **Auto Loader**: `cloudFiles`, `schemaLocation`, inferencia, `schemaEvolutionMode` (`addNewColumns` / `rescue` / `failOnNewColumns` / `none`), `_rescued_data`, directory listing vs. file notification, `trigger(availableNow=True)`, checkpoint.
- `read_files()` y `CREATE STREAMING TABLE … FROM STREAM read_files(...)`.
- **Lakeflow Connect**: conectores standard vs. managed (SaaS y bases de datos, gateway, CDC), JDBC/ODBC/REST desde notebooks orquestados con Jobs, partner connectors.
- Semiestructurados: `from_json` / `schema_of_json`, `VARIANT`, notación `:`, `explode`.
- **Tabla de decisión** "volumen / frecuencia / tipo / gobernanza → método". Muestra oficial 3 (audit logs).

**M3 · Data Transformation and Modeling (22% · 10+10)**
- Limpieza bronze → silver: nulos, `cast`, fechas, `trim`, `regexp_replace`.
- Joins: inner, left, broadcast hint, varias llaves, cross. **`union` en PySpark = UNION ALL**; `unionByName`.
- Columnas y filas: `withColumn`, `drop`, `split`, `withColumnRenamed`, `filter`, **`explode` vs. `explode_outer`**.
- Dedupe con `dropDuplicates(subset)` y `ROW_NUMBER`. Agregaciones: `count`, `approx_count_distinct`, `avg`, `summary()`.
- **Parámetros de tuning**: `spark.sql.shuffle.partitions` (200), `spark.default.parallelism`, memoria de executor/driver (solo en clásico), `autoBroadcastJoinThreshold` (10 MB; `-1` lo desactiva) y medir de nuevo después de cambiarlos.
- Gold: **view vs. materialized view vs. streaming table vs. table**: cuándo usar cada uno y su sintaxis.
- Calidad: expectations en pipelines (`EXPECT … ON VIOLATION DROP ROW | FAIL UPDATE`, y en Python `expect` / `expect_or_drop` / `expect_or_fail`) y `CHECK` / `NOT NULL` en Delta.
- Conviene saber: `MERGE INTO`.

**M4 · Working with Lakeflow Jobs (16% · 7+7)**
- Tipos de tarea: notebook, SQL query / dashboard / alert, pipeline, Python, Run Job, **If/else condition**, **For each**.
- DAG y dependencias con **Run if** (All succeeded / At least one succeeded / None failed / All done / At least one failed / All failed).
- **Retries** y **timeout vs. duration threshold** (muestra 9).
- Task values y job parameters, dynamic value references.
- **Triggers**: scheduled (cron), **file arrival**, **table update**, continuous, manual. Tabla "time-based vs. data-driven" (muestra 10).
- Max concurrent runs, repair run, notificaciones.

**M5 · Implementing CI/CD (10% · 5+5)**
- **Git folders**: clonar, crear y cambiar de rama, commit y push, pull, crear PR.
- **Declarative Automation Bundles**: `databricks.yml` (`bundle`, `include`, `variables`, `resources`, `targets`), `mode: development` vs. `production`, overrides por target, variables con `--var` y **`BUNDLE_VAR_<name>`** (muestra 6).
- CLI: `bundle init / validate / deploy -t / run / destroy`.
- CI con service principal (OAuth M2M). Muestra 5.

**M6 · Troubleshooting, Monitoring, and Optimization (10% · 4+4)**
- Run history de Jobs (comparar duraciones contra la línea base).
- Estados de un run (Succeeded / Failed / Timed out / Canceled / Upstream failed / Skipped) y usar el DAG para ver qué está bloqueando aguas arriba.
- **Spark UI**: métricas de stage (Min / Median / Max de duración y de shuffle read; spill a memoria o disco). Skew → **salting** (AQE solo corrige el skew en joins), broadcast, repartition.
- **Liquid Clustering**: `CLUSTER BY`, `CLUSTER BY AUTO`, reemplaza a partitioning + ZORDER.
- **Predictive optimization**: OPTIMIZE / VACUUM / ANALYZE automáticos en tablas managed.
- Diagnóstico de fallas al arrancar el cluster (cuota, instancias, init scripts), conflictos de librerías (`%pip` a nivel notebook vs. librería a nivel cluster, versiones fijadas) y OOM en el driver (`collect`, `toPandas`) vs. en los executors (skew, spill). Muestra 1.

**M7 · Governance and Security (15% · 7+7)**
- Tablas **managed vs. external**: qué borra `DROP` en cada caso, `UNDROP`, external location + storage credential, conversión con **`SET MANAGED` / `UNSET MANAGED` (ventana de 14 días)** (muestra 8).
- `GRANT` / `REVOKE` / `DENY` a usuarios, grupos y service principals. Jerarquía, herencia y ownership. Los privilegios mínimos para leer (`USE CATALOG` + `USE SCHEMA` + `SELECT`).
- **Row filters** y **column masks** con `is_account_group_member()` (muestra 7), y dynamic views como alternativa anterior.
- **ABAC**: governed tags + políticas de row filter y column mask a nivel catalog o schema.

---

## 7. Datos que hay que verificar en docs.databricks.com antes de escribir

Son puntos donde la memoria del modelo puede estar desactualizada. Cada uno se verifica con la skill `databricks-docs` y su fuente queda enlazada en la pregunta o teoría correspondiente:

1. **`DENY` en Unity Catalog**: la guía lo menciona. ¿Ya existe en UC y con qué alcance?
2. **Conversión de managed a external**: la guía dice "convert between". ¿Existe `SET EXTERNAL` o solo `UNSET MANAGED` como rollback?
3. Lista actual de conectores **standard vs. managed** de Lakeflow Connect.
4. Sintaxis y estado (GA / Preview) de **ABAC** (`CREATE POLICY …`).
5. API de pipelines en Python: `from pyspark import pipelines as dp` vs. `import dlt`, y sintaxis vigente de expectations.
6. Tipos de tarea y condiciones **Run if** de Jobs; nombres exactos de "duration threshold" y timeout; detalles del trigger **table update**.
7. Auto Loader: valor por defecto de `schemaEvolutionMode` y modos de file notification (file events).
8. Qué confs de Spark **no** se pueden fijar en serverless (memoria, etc.).
9. Bundles: sintaxis de variables, overrides y `presets`.
10. Predictive optimization: si viene activada por defecto, y `CLUSTER BY AUTO`.
11. Nombres de access mode (Standard / Dedicated) y tipos de SQL warehouse.
12. Si se puede crear un PR desde la UI de Git folders.

Lo que salga de esta verificación y no esté en el vault se escribe de vuelta en `voult_databricks` (regla de la skill `databricks`).

### Resultado de la verificación (fase 0, 11-dic-2026)

| # | Resultado | Impacto en el contenido |
|---|---|---|
| 1 | **No existe `DENY` independiente en UC.** Solo las ABAC DENY policies (Beta), que únicamente niegan `MANAGE ACCESS CONTROL` | M7: "DENY sobre SELECT o sobre una columna" es un distractor (como en la muestra 7). Para restringir se usan masks, filters o ABAC |
| 2 | Solo `SET MANAGED` (external → managed) y `UNSET MANAGED` como rollback dentro de 14 días. **No hay managed → external**: solo copia con CTAS | M7: tabla de operaciones con este matiz |
| 3 | La doc separa **Managed connectors** (SaaS, BD con CDC: MySQL, PostgreSQL, SQL Server, Oracle; streaming: Kafka, RabbitMQ) de **"SQL and Spark APIs"** (Auto Loader, COPY INTO, SFTP). La guía llama *standard* a lo segundo | M2: tabla "managed vs standard" con esta lista |
| 4 | ABAC: `CREATE POLICY … ROW FILTER / COLUMN MASK … MATCH COLUMNS has_tag_value(…)`. Las funciones son `has_tag` / `has_tag_value`, solo con governed tags. Metastore-level y DENY están en Beta | M7 |
| 5 | `from pyspark import pipelines as dp` (`import dlt` sigue funcionando). Expectations: warn (default) / `DROP ROW` / `FAIL UPDATE` | M3 |
| 6 | Run if: All succeeded (default), At least one succeeded, None failed, All done, At least one failed, All failed. **Timeout** corta el run ("Timed Out"); **Metric thresholds › Run duration › Warning** solo alerta. Triggers: Scheduled, Table update, File arrival, Continuous (+ Model update y Job completion en Beta) | M4 |
| 7 | `schemaEvolutionMode` default `addNewColumns` (o `none` si das esquema). File events con `cloudFiles.useManagedFileEvents` | M2 |
| 8 | En serverless solo se pueden fijar algunas confs (`spark.sql.shuffle.partitions` = `auto`, timeZone, ansi, maxPartitionBytes…). No hay RDD, init scripts, librerías de cluster ni Spark UI | M1 (hecho), M3, M6 |
| 9 | Precedencia de variables: `--var` > `BUNDLE_VAR_` > `variable-overrides.json` > variables del target > `default`. `presets` va dentro de cada target | M5 |
| 10 | Predictive optimization viene activado por defecto y corre OPTIMIZE, VACUUM y ANALYZE solo en tablas managed. `CLUSTER BY AUTO` lo requiere | M6 |
| 11 | Access modes: Standard (Python/SQL/Scala) y Dedicated (+ R, ML runtime, GPU). SQL warehouse serverless arranca en ~2–6 s; pro y classic en ~4 min | M1 (hecho) |
| 12 | **Git folders no crea PRs desde la UI**: se hacen en el proveedor Git | M5: matiz frente a la redacción de la guía |

Extra: AQE corrige el skew **solo en joins** (sort-merge y shuffle hash), no en agregaciones. El default de Databricks para `spark.databricks.adaptive.autoBroadcastJoinThreshold` es 30 MB; el de Apache Spark para `spark.sql.autoBroadcastJoinThreshold` es 10 MB.

---

## 8. Assets oficiales

| Asset | Fuente | Destino |
|---|---|---|
| **Badge (medalla) PNG** 570×792 | `databricks.com/sites/default/files/2025-10/associate-badge-de.png` (la imagen de la página oficial de la certificación). **Ya descargado y revisado** | `src/assets/certificaciones/databricks-data-engineer-associate.png` |
| **Logo Databricks** | Ícono oficial ya en el repo (`public/images/blog/…/icons/databricks.svg`, de los Databricks architecture icons). Se intentará conseguir el wordmark oficial del brand / press kit de databricks.com; si no aparece, se usa el ícono más el texto | `src/assets/certificaciones/databricks-logo.svg` |
| Íconos de producto en tarjetas de módulo | Mismos íconos oficiales que ya usan los posts (Unity Catalog, Lakeflow, SQL, etc.) | Se reutilizan |

Las fuentes de cada asset quedan registradas en `docs/certificaciones-SOURCES.md`, igual que el `SOURCES.md` de los GIFs.

---

## 9. Fases de entrega

| Fase | Qué incluye | Resultado para revisar |
|---|---|---|
| **0 · Verificación** | Los 12 puntos de §7 contra la documentación, con su fuente | Notas con fuente y vault actualizado |
| **1 · Piloto** | Rutas, layout, tema claro/oscuro, link en el header, colección y tipos, `Quiz.astro`, **intro completa** y **M1 completo** (teoría + 6 preguntas) en ES | Ver el piloto en el navegador en ambos temas, ajustar el estilo y recién entonces seguir |
| **2 · Módulos** | M2–M7 en ES con sus rondas A y B (84 preguntas) | Sección completa en español |
| **3 · Cierre** | Simulacro de 45 preguntas con temporizador, teoría en EN, link desde la home y `npm run build` limpio | Sección lista para publicar |

Criterios de "listo":
- build sin errores;
- las 7 rutas en ES y EN funcionan;
- ambos temas tienen contraste AA y el código se lee bien en los dos;
- el test funciona en móvil;
- cada pregunta tiene objetivo y link a docs;
- no aparece ningún nombre viejo de producto salvo en la tabla de renombres.

---

## 10. Decisiones tomadas por defecto (se pueden cambiar)

1. **Tamaño de los tests:** Ronda A y Ronda B, cada una con el número de preguntas que trae el examen para esa sección, más un simulacro aparte de 45. *Alternativa: una sola ronda por módulo (45 en total) y el simulacro.*
2. **Teoría bilingüe:** primero en ES; EN en la fase 3. Las preguntas van siempre en inglés.
3. **Tema:** solo dentro de la sección; el resto del sitio sigue oscuro.
4. **Sin backend:** el progreso se guarda en `localStorage`.
5. **Nombre de la ruta:** `certificaciones` en ambos idiomas, igual que `presentaciones` y `eventos`.
