import type { QuestionRound } from '../types';

const O1 =
	'Identify trends in job performance using the Lakeflow Jobs run history view to compare current execution times against historical baselines.';
const O2 =
	'Use the Lakeflow Jobs UI to monitor pipeline health by interpreting job statuses, viewing DAG-based task graphs to spot upstream blockers, and tracking pipeline run times and failure rates.';
const O3 =
	'Identify common performance bottlenecks such as data skew, shuffling, and disk spilling by interpreting stage-level metrics in the Spark UI.';
const O4 = 'Understand the features of Liquid Clustering and predictive optimization.';
const O5 = 'Diagnose cluster startup failures, library conflicts, and out-of-memory issues.';

export const m6: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm6-a1',
				objective: O3,
				kind: 'code',
				stem: 'A nightly job aggregates clickstream data with `df.groupBy("customer_id").agg(F.countDistinct("session_id"))`. Adaptive Query Execution is enabled (the default). One stage takes 40 minutes while the rest of the job takes 5. The data engineer opens the stage page in the Spark UI and sees these Summary Metrics.\n\nWhat is the most appropriate fix?',
				code: {
					lang: 'text',
					src: `Summary Metrics for 200 completed tasks
Metric              Min     25th    Median   75th    Max
Duration            2 s     3 s     4 s      5 s     38 min
Shuffle Read Size   41 MB   44 MB   46 MB    49 MB   11.6 GB
Spill (Disk)        0 B     0 B     0 B      0 B     9.1 GB`,
				},
				options: [
					'Do nothing: AQE splits skewed partitions automatically for aggregations, so the next run will balance itself',
					'Raise `spark.sql.autoBroadcastJoinThreshold` so Spark broadcasts the skewed side of the aggregation',
					'Add a salt derived from `session_id`, count distinct per `(customer_id, salt)`, then sum per `customer_id`',
					'Switch the table to Liquid Clustering on `customer_id` so the shuffle read is distributed evenly',
				],
				stemEs: 'Un job nocturno agrega datos de clickstream con `df.groupBy("customer_id").agg(F.countDistinct("session_id"))`. Adaptive Query Execution está activado (valor por defecto). Una etapa tarda 40 minutos mientras el resto del job tarda 5. El data engineer abre la página de la etapa en la Spark UI y ve estas Summary Metrics.\n\n¿Cuál es la corrección más adecuada?',
				optionsEs: [
					'No hacer nada: AQE divide automáticamente las particiones con skew en las agregaciones, así que la próxima ejecución se equilibrará sola',
					'Subir `spark.sql.autoBroadcastJoinThreshold` para que Spark haga broadcast del lado con skew de la agregación',
					'Agregar un salt derivado de `session_id`, contar valores distintos por `(customer_id, salt)` y luego sumar por `customer_id`',
					'Cambiar la tabla a Liquid Clustering por `customer_id` para que la lectura del shuffle se reparta de forma pareja',
				],
				answer: 2,
				explanation:
					'The Max of one task (38 min, 11.6 GB) is far above the 75th percentile, which signals data skew: one key holds most of the rows. The disk spill comes from that same task. AQE skew handling only applies to shuffle joins, not to aggregations, so it will not help here. Broadcast thresholds apply to joins, not to a groupBy. Liquid Clustering changes how files are laid out for reads, not how a groupBy shuffle distributes a hot key. Salting splits the hot key into several groups; because the salt is derived from `session_id`, each session falls in exactly one group and the partial counts can be summed.',
				trap: 'AQE is not a universal skew fix. For a skewed groupBy the answer is salting.',
				explanationEs:
					'El Max de una tarea (38 min, 11,6 GB) está muy por encima del percentil 75, lo que indica data skew: una clave concentra la mayoría de las filas. El spill a disco viene de esa misma tarea. El manejo de skew de AQE solo se aplica a shuffle joins, no a agregaciones, así que aquí no ayuda. Los umbrales de broadcast se aplican a joins, no a un groupBy. Liquid Clustering cambia cómo se organizan los archivos para la lectura, no cómo el shuffle de un groupBy distribuye una clave muy cargada. El salting divide esa clave en varios grupos; como el salt se deriva de `session_id`, cada sesión cae en un solo grupo y los conteos parciales se pueden sumar.',
				trapEs: 'AQE no es una solución universal para el skew. Para un groupBy con skew, la respuesta es salting.',
				docs: [
					'https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page',
					'https://docs.databricks.com/aws/en/optimizations/aqe',
				],
			},
			{
				id: 'm6-a2',
				objective: O4,
				kind: 'scenario',
				stem: 'A 4 TB events table is partitioned by `event_date`. Analysts now filter mostly by `customer_id` and `device_type`, and the set of filter columns keeps changing every few months. Many partitions hold only a few small files. The team wants better data skipping without rewriting the table design each time the access pattern changes. The table is a managed Unity Catalog table.\n\nWhich approach should the data engineer take?',
				options: [
					'Recreate the table with `CLUSTER BY (customer_id, device_type)` and change keys later with `ALTER TABLE`',
					'Keep `PARTITIONED BY (event_date)` and add `ZORDER BY (customer_id, device_type)` to a nightly OPTIMIZE job, editing its columns as queries change',
					'Add `PARTITIONED BY (customer_id, device_type)` in addition to the current partition column',
					'Run `VACUUM` with a retention of zero hours so the small files are removed from the partitions',
				],
				stemEs: 'Una tabla de eventos de 4 TB está particionada por `event_date`. Ahora los analistas filtran sobre todo por `customer_id` y `device_type`, y el conjunto de columnas de filtro cambia cada pocos meses. Muchas particiones contienen solo unos pocos archivos pequeños. El equipo quiere un mejor data skipping sin rediseñar la tabla cada vez que cambia el patrón de acceso. La tabla es una tabla administrada de Unity Catalog.\n\n¿Qué enfoque debe seguir el data engineer?',
				optionsEs: [
					'Recrear la tabla con `CLUSTER BY (customer_id, device_type)` y cambiar las claves más adelante con `ALTER TABLE`',
					'Mantener `PARTITIONED BY (event_date)` y agregar `ZORDER BY (customer_id, device_type)` a un job nocturno de OPTIMIZE, editando sus columnas según cambien las consultas',
					'Agregar `PARTITIONED BY (customer_id, device_type)` además de la columna de partición actual',
					'Ejecutar `VACUUM` con una retención de cero horas para eliminar los archivos pequeños de las particiones',
				],
				answer: 0,
				explanation:
					'Liquid Clustering replaces partitioning and ZORDER, avoids tiny-partition problems and lets you redefine the clustering keys with ALTER TABLE without rewriting the existing data (OPTIMIZE FULL reclusters it when you need to). ZORDER on a partitioned table works but needs the partition design to stay fixed and an OPTIMIZE job you maintain. Adding high-cardinality partition columns makes the small-file problem worse. VACUUM removes unreferenced files; it does not compact or reorganize live data.',
				trap: 'Liquid Clustering cannot be combined with partitioning or ZORDER on the same table. When the scenario says the access pattern changes, think CLUSTER BY.',
				explanationEs:
					'Liquid Clustering reemplaza el particionamiento y ZORDER, evita los problemas de particiones diminutas y permite redefinir las claves de clustering con ALTER TABLE sin reescribir los datos existentes (OPTIMIZE FULL los reorganiza cuando lo necesites). ZORDER en una tabla particionada funciona, pero exige que el diseño de particiones no cambie y un job de OPTIMIZE que tú mantienes. Agregar columnas de partición de alta cardinalidad empeora el problema de archivos pequeños. VACUUM elimina archivos sin referencias; no compacta ni reorganiza los datos vigentes.',
				trapEs: 'Liquid Clustering no se puede combinar con particionamiento ni ZORDER en la misma tabla. Cuando el escenario diga que cambia el patrón de acceso, piensa en CLUSTER BY.',
				docs: ['https://docs.databricks.com/aws/en/delta/clustering'],
			},
			{
				id: 'm6-a3',
				objective: O2,
				kind: 'scenario',
				stem: 'A Lakeflow Job has this DAG: `ingest` → `clean` → `publish`, plus an independent task `export` that succeeded. `notify_oncall` depends on `export` and uses the Run if condition **At least one failed**. Last night the run shows `ingest` as Failed, `clean` and `publish` as Upstream failed, and `notify_oncall` as Excluded.\n\nWhich interpretation and next step are correct?',
				options: [
					'Four tasks have independent defects, so each one must be debugged separately before the next run',
					'`notify_oncall` is the root cause because it is the only task that did not execute, so its Run if condition must be changed',
					'`clean` is the root cause, since it is the first task whose upstream result was not used and it blocked `publish`',
					'`ingest` is the only real failure; fix it and use Repair run to re-execute the unsuccessful tasks and their dependents',
				],
				stemEs: 'Un Lakeflow Job tiene este DAG: `ingest` → `clean` → `publish`, más una tarea independiente `export` que terminó con éxito. `notify_oncall` depende de `export` y usa la condición Run if **At least one failed** (al menos una falló). La ejecución de anoche muestra `ingest` como Failed, `clean` y `publish` como Upstream failed, y `notify_oncall` como Excluded.\n\n¿Qué interpretación y qué siguiente paso son correctos?',
				optionsEs: [
					'Cuatro tareas tienen defectos independientes, así que hay que depurar cada una por separado antes de la próxima ejecución',
					'`notify_oncall` es la causa raíz porque es la única tarea que no se ejecutó, así que hay que cambiar su condición Run if',
					'`clean` es la causa raíz, ya que es la primera tarea cuyo resultado previo no se usó y bloqueó a `publish`',
					'`ingest` es el único fallo real; hay que corregirlo y usar Repair run para volver a ejecutar las tareas sin éxito y las que dependen de ellas',
				],
				answer: 3,
				explanation:
					'In the DAG, the topmost failed task is the root cause. Tasks that did not run because their Run if condition was not satisfied are marked Upstream failed or Excluded, and they are consequences rather than defects. Here `ingest` failed, so `clean` and `publish` (default All succeeded) are Upstream failed. `notify_oncall` is Excluded only because its upstream `export` succeeded, so At least one failed was not met; that is expected behavior, not a bug. Repair run re-executes unsuccessful tasks and their dependents without redoing the successful ones.',
				trap: 'Count only the first red task. Upstream failed and Excluded are not independent failures.',
				explanationEs:
					'En el DAG, la primera tarea fallida de arriba es la causa raíz. Las tareas que no corrieron porque no se cumplió su condición Run if se marcan como Upstream failed o Excluded, y son consecuencias, no defectos. Aquí falló `ingest`, así que `clean` y `publish` (con All succeeded por defecto) quedan como Upstream failed. `notify_oncall` está Excluded solo porque su dependencia `export` terminó bien, así que no se cumplió At least one failed; es el comportamiento esperado, no un bug. Repair run vuelve a ejecutar las tareas sin éxito y sus dependientes sin repetir las que ya salieron bien.',
				trapEs: 'Cuenta solo la primera tarea en rojo. Upstream failed y Excluded no son fallas independientes.',
				docs: [
					'https://docs.databricks.com/aws/en/jobs/run-if',
					'https://docs.databricks.com/aws/en/jobs/repair-job-failures',
				],
			},
			{
				id: 'm6-a4',
				objective: O5,
				kind: 'scenario',
				stem: 'A notebook on a classic cluster aggregates 2 billion rows in Spark and then runs `result.toPandas()` on a 400 million row result to plot it with a local library. The job fails with an out-of-memory error and the Spark UI shows executors were healthy and not spilling. The cluster has 16 workers.\n\nWhich action most directly fixes the problem?',
				options: [
					'Increase `spark.sql.shuffle.partitions` so each executor handles smaller partitions',
					'Aggregate or sample in Spark so only a small result reaches the driver',
					'Add more workers to the cluster so executors can hold the result in memory',
					'Enable Liquid Clustering on the source table so the scan reads less data',
				],
				stemEs: 'Un notebook en un clúster clásico agrega 2 mil millones de filas en Spark y luego ejecuta `result.toPandas()` sobre un resultado de 400 millones de filas para graficarlo con una librería local. El job falla con un error de falta de memoria, y la Spark UI muestra que los executors estaban sanos y sin spill. El clúster tiene 16 workers.\n\n¿Qué acción corrige el problema de forma más directa?',
				optionsEs: [
					'Aumentar `spark.sql.shuffle.partitions` para que cada executor maneje particiones más pequeñas',
					'Agregar o muestrear los datos en Spark para que solo llegue al driver un resultado pequeño',
					'Agregar más workers al clúster para que los executors puedan mantener el resultado en memoria',
					'Activar Liquid Clustering en la tabla de origen para que se lean menos datos',
				],
				answer: 1,
				explanation:
					'`toPandas()` and `collect()` pull the entire result into the memory of the driver, a single node, so the failure is a driver OOM regardless of how many healthy executors exist. The fix is to reduce the data before collecting, or to avoid collecting. More workers or more shuffle partitions help executor-side memory problems such as skew or spill, which are not occurring. Liquid Clustering speeds up reads and does not change what the driver must hold.',
				trap: 'Executors healthy plus a failure at toPandas or collect means driver memory. Scaling workers does not fix it.',
				explanationEs:
					'`toPandas()` y `collect()` llevan todo el resultado a la memoria del driver, un solo nodo, así que la falla es un OOM del driver sin importar cuántos executors sanos haya. La solución es reducir los datos antes de traerlos, o evitar traerlos. Más workers o más shuffle partitions ayudan con problemas de memoria en los executors, como skew o spill, que aquí no ocurren. Liquid Clustering acelera las lecturas y no cambia lo que debe guardar el driver.',
				trapEs: 'Executors sanos más una falla en toPandas o collect significa memoria del driver. Escalar los workers no lo corrige.',
				docs: ['https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/'],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm6-b1',
				objective: O1,
				kind: 'scenario',
				stem: 'A daily Lakeflow Job usually finishes in about 20 minutes. This week the data team notices that runs take 45 minutes. They want to confirm whether the slowdown is recent, see which task grew, and later chart the average duration per day for the last 90 days across several jobs.\n\nWhich combination should the engineer use?',
				options: [
					'Compare run and task durations in the job’s Runs tab (matrix), and query `system.lakeflow.job_run_timeline` for the trend',
					'Increase the job timeout to 60 minutes so that long runs stop being reported as problems',
					'Query `system.billing.usage` to find the runs, because DBU consumption is recorded per task duration',
					'Open the Spark UI of the last run and read the Environment tab to compare current and past Spark configurations',
				],
				stemEs: 'Un Lakeflow Job diario suele terminar en unos 20 minutos. Esta semana el equipo de datos nota que las ejecuciones tardan 45 minutos. Quieren confirmar si la lentitud es reciente, ver qué tarea creció y, más adelante, graficar la duración promedio por día de los últimos 90 días en varios jobs.\n\n¿Qué combinación debe usar el ingeniero?',
				optionsEs: [
					'Comparar las duraciones de ejecuciones y tareas en la pestaña Runs del job (matriz) y consultar `system.lakeflow.job_run_timeline` para la tendencia',
					'Aumentar el timeout del job a 60 minutos para que las ejecuciones largas dejen de reportarse como problemas',
					'Consultar `system.billing.usage` para encontrar las ejecuciones, porque el consumo de DBU se registra por duración de tarea',
					'Abrir la Spark UI de la última ejecución y leer la pestaña Environment para comparar la configuración de Spark actual con la anterior',
				],
				answer: 0,
				explanation:
					'The Runs tab matrix shows the total duration of each run as a bar and one cell per task, so you can see when the jump started and which task changed. The Lakeflow system tables keep run data for longer periods and let you aggregate duration per day across jobs. Raising the timeout hides the symptom without diagnosing it. Billing usage measures cost, not a duration baseline by task. The Environment tab lists configuration and says nothing about historical runtimes.',
				trap: 'A timeout stops or hides a slow run; it never explains a regression. Compare against the baseline first.',
				explanationEs:
					'La matriz de la pestaña Runs muestra la duración total de cada ejecución como una barra y una celda por tarea, así que puedes ver cuándo empezó el salto y qué tarea cambió. Las system tables de Lakeflow guardan los datos de las ejecuciones por más tiempo y permiten agregar la duración por día entre jobs. Subir el timeout oculta el síntoma sin diagnosticarlo. El uso facturado mide el costo, no una línea base de duración por tarea. La pestaña Environment lista la configuración y no dice nada sobre las duraciones históricas.',
				trapEs: 'Un timeout detiene u oculta una ejecución lenta; nunca explica una regresión. Compara primero con la línea base.',
				docs: [
					'https://docs.databricks.com/aws/en/jobs/monitor',
					'https://docs.databricks.com/aws/en/admin/system-tables/jobs',
				],
			},
			{
				id: 'm6-b2',
				objective: O3,
				kind: 'code',
				stem: 'A join stage on a classic cluster is slow. The Spark UI stage page shows the Summary Metrics below, and spill statistics appear at the top of the page. Task durations are consistent across the stage.\n\nWhat do these metrics indicate and what is the best remedy?',
				code: {
					lang: 'text',
					src: `Summary Metrics for 40 completed tasks
Metric              Min     25th    Median   75th    Max
Duration            2.1 min 2.3 min 2.4 min  2.6 min 2.8 min
Shuffle Read Size   3.1 GB  3.2 GB  3.3 GB   3.4 GB  3.6 GB
Spill (Memory)      8.4 GB  8.9 GB  9.1 GB   9.5 GB  10 GB
Spill (Disk)        2.0 GB  2.1 GB  2.2 GB   2.3 GB  2.5 GB`,
				},
				options: [
					'Data skew: salt the join key with a random suffix on one side and replicate the other, so the largest task shrinks and stops spilling',
					'Data skew: enable AQE skew join handling, since the Max is above the median and those tasks spill',
					'Expensive shuffle: broadcast both sides of the join so that no data has to be shuffled between executors',
					'Uniform spill: each task is too big for its execution memory, so increase shuffle partitions or use larger instances',
				],
				stemEs: 'Una etapa de join en un clúster clásico es lenta. La página de la etapa en la Spark UI muestra las Summary Metrics de abajo, y las estadísticas de spill aparecen en la parte superior. Las duraciones de las tareas son parejas en toda la etapa.\n\n¿Qué indican estas métricas y cuál es la mejor solución?',
				optionsEs: [
					'Data skew: agregar un sufijo aleatorio (salt) a la clave del join en un lado y replicar el otro, para que la tarea más grande se reduzca y deje de hacer spill',
					'Data skew: activar el manejo de skew join de AQE, ya que el Max está por encima de la mediana y esas tareas hacen spill',
					'Shuffle costoso: hacer broadcast de ambos lados del join para que no haya que mover datos entre executors',
					'Spill uniforme: cada tarea es demasiado grande para su memoria de ejecución, así que hay que aumentar las particiones de shuffle o usar instancias más grandes',
				],
				answer: 3,
				explanation:
					'Durations and shuffle sizes are tightly grouped (Max is nowhere near 50% above the 75th percentile), so there is no skew. Every task, however, spills memory and disk because each one handles about 3.3 GB, which does not fit in the memory available per task. More shuffle partitions make each task smaller, and larger instances give each task more memory. Salting and AQE skew handling address uneven distribution, which is absent. Broadcasting both sides is not possible when 3 GB per task is being shuffled.',
				trap: 'Skew means Max far above the rest. Uniform and high spill means undersized tasks, not a hot key.',
				explanationEs:
					'Las duraciones y los tamaños de shuffle están muy agrupados (el Max no llega ni de cerca a superar en 50% el percentil 75), así que no hay skew. Sin embargo, todas las tareas hacen spill de memoria y disco porque cada una maneja unos 3,3 GB, que no caben en la memoria disponible por tarea. Más shuffle partitions hacen más pequeña cada tarea, y unas instancias más grandes le dan más memoria a cada una. El salting y el manejo de skew de AQE atienden una distribución desigual, que aquí no existe. No es posible hacer broadcast de ambos lados cuando el shuffle mueve 3 GB por tarea.',
				trapEs: 'Skew significa un Max muy por encima del resto. Un spill uniforme y alto significa tareas con poca memoria para su tamaño, no una clave muy cargada.',
				docs: ['https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page'],
			},
			{
				id: 'm6-b3',
				objective: O4,
				kind: 'concept',
				stem: 'A platform team enables predictive optimization at the catalog level. One schema in that catalog contains managed tables and several external tables.\n\nWhich statement correctly describes what happens?',
				options: [
					'OPTIMIZE, VACUUM and ANALYZE run automatically, but only on managed tables',
					'OPTIMIZE and ZORDER run automatically on all tables, and the team no longer needs to choose clustering keys',
					'Only VACUUM runs automatically, and OPTIMIZE must still be scheduled with a Lakeflow Job',
					'The feature runs on every table as long as the external location has file events enabled',
				],
				stemEs: 'Un equipo de plataforma activa predictive optimization a nivel de catálogo. Un esquema de ese catálogo contiene tablas administradas y varias tablas externas.\n\n¿Qué afirmación describe correctamente lo que ocurre?',
				optionsEs: [
					'OPTIMIZE, VACUUM y ANALYZE se ejecutan automáticamente, pero solo en las tablas administradas',
					'OPTIMIZE y ZORDER se ejecutan automáticamente en todas las tablas, y el equipo ya no necesita elegir claves de clustering',
					'Solo VACUUM se ejecuta automáticamente, y OPTIMIZE todavía debe programarse con un Lakeflow Job',
					'La función se ejecuta en todas las tablas siempre que la ubicación externa tenga file events activados',
				],
				answer: 0,
				explanation:
					'Predictive optimization identifies tables that benefit from maintenance and runs OPTIMIZE, VACUUM and ANALYZE for Unity Catalog managed tables; external tables are not supported. It does not run ZORDER, and it does not choose keys unless a table uses CLUSTER BY AUTO. It handles OPTIMIZE and VACUUM both, so scheduled maintenance jobs are no longer needed for the managed tables. File events are unrelated to this feature.',
				trap: 'Predictive optimization is a managed-table feature. External tables keep needing your own maintenance.',
				explanationEs:
					'Predictive optimization identifica las tablas que se benefician del mantenimiento y ejecuta OPTIMIZE, VACUUM y ANALYZE en las tablas administradas de Unity Catalog; las tablas externas no son compatibles. No ejecuta ZORDER, y no elige claves salvo que la tabla use CLUSTER BY AUTO. Se encarga tanto de OPTIMIZE como de VACUUM, así que ya no hacen falta jobs de mantenimiento programados para las tablas administradas. Los file events no tienen relación con esta función.',
				trapEs: 'Predictive optimization es una función de las tablas administradas. Las tablas externas siguen necesitando tu propio mantenimiento.',
				docs: ['https://docs.databricks.com/aws/en/optimizations/predictive-optimization'],
			},
			{
				id: 'm6-b4',
				objective: O5,
				kind: 'scenario',
				stem: 'After a platform change, a classic all-purpose cluster stops starting. It stays in the Pending state and then terminates with a failure. The only change was a new cluster-scoped init script that installs an OS package from an internal repository that is no longer reachable.\n\nWhere should the engineer look first, and what is the likely fix?',
				options: [
					'The Spark UI Stages tab, to find which task failed and increase executor memory',
					'The Jobs run history, to compare run durations against the baseline and raise the task timeout so the cluster gets longer to start',
					'The cluster event log and the init script logs; fix or remove the failing script so the cluster can start',
					'The query profile of the last query, to find an operator that needs a broadcast hint',
				],
				stemEs: 'Tras un cambio de plataforma, un clúster all-purpose clásico deja de arrancar. Se queda en estado Pending y luego termina con un fallo. El único cambio fue un nuevo init script a nivel de clúster que instala un paquete del sistema operativo desde un repositorio interno al que ya no se puede llegar.\n\n¿Dónde debe mirar primero el ingeniero y cuál es la corrección probable?',
				optionsEs: [
					'La pestaña Stages de la Spark UI, para ver qué tarea falló y aumentar la memoria de los executors',
					'El historial de ejecuciones del job, para comparar las duraciones con la referencia y subir el timeout de la tarea para que el clúster tenga más tiempo de arrancar',
					'El event log del clúster y los logs del init script; hay que corregir o quitar el script que falla para que el clúster pueda arrancar',
					'El perfil de la última consulta, para encontrar un operador que necesite un hint de broadcast',
				],
				answer: 2,
				explanation:
					'If a cluster-scoped init script fails, the cluster does not finish starting. The event log shows why the cluster terminated, and the init script logs show the script output and error. Fix the script or the repository access, or remove the script. The Spark UI and query profile only exist once Spark is running and queries are executing. Job duration baselines and timeouts concern job runs, not a cluster that never starts.',
				trap: 'A cluster that never starts has no Spark UI. Use the event log and init script logs.',
				explanationEs:
					'Si falla un init script a nivel de clúster, el clúster no termina de arrancar. El event log muestra por qué se terminó el clúster, y los logs del init script muestran su salida y su error. Corrige el script o el acceso al repositorio, o elimina el script. La Spark UI y el query profile solo existen cuando Spark está en marcha y hay consultas ejecutándose. Las líneas base de duración y los timeouts se refieren a ejecuciones de jobs, no a un clúster que nunca arranca.',
				trapEs: 'Un clúster que nunca arranca no tiene Spark UI. Usa el event log y los logs del init script.',
				docs: [
					'https://docs.databricks.com/aws/en/compute/clusters-manage',
					'https://docs.databricks.com/aws/en/init-scripts/',
				],
			},
		],
	},
];
