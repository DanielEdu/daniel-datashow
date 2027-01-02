import type { QuestionRound } from '../types';

const O1 = 'Implement control flows (retries and conditional tasks such as branching and looping) using Lakeflow Jobs for pipeline orchestration';
const O2 = 'Configure common tasks (notebook, SQL query, dashboard, and pipeline tasks) and their dependencies using Lakeflow Jobs and its DAG-based task graph';
const O3 = 'Implement job schedules using Lakeflow Jobs with an understanding of trigger types (scheduled, file arrival, and table update)';
const O4 = 'Choose between time-based and data-driven triggers based on data availability and pipeline dependencies.';

export const m4: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm4-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A job has two parallel tasks, `load_orders` and `load_customers`, and a final task `release_lock` that frees a shared resource. The lock must be released every time the job runs, even when one or both loads fail.\n\nWhich Run if condition should the data engineer set on `release_lock`?',
				options: ['All succeeded', 'At least one failed', 'All done', 'None failed'],
				stemEs: 'Un job tiene dos tareas en paralelo, `load_orders` y `load_customers`, y una tarea final `release_lock` que libera un recurso compartido. El bloqueo debe liberarse cada vez que se ejecuta el job, incluso si falla una de las cargas o ambas.\n\n¿Qué condición Run if debe configurar el data engineer en `release_lock`?',
				optionsEs: [
					'All succeeded (todas terminaron bien)',
					'At least one failed (al menos una falló)',
					'All done (todas terminaron)',
					'None failed (ninguna falló)',
				],
				answer: 2,
				explanation:
					'All done runs the task after every dependency has finished, whatever the outcome, which is what a cleanup step needs. All succeeded (the default) and None failed would mark the task Upstream failed when a load fails, so the lock would stay held. At least one failed would skip the task (Excluded) on a fully successful run, so the lock would be released only on failures.',
				trap: 'Cleanup that must always run is All done. At least one failed is for alerts that fire only on failure.',
				explanationEs:
					'All done ejecuta la tarea cuando todas sus dependencias han terminado, sea cual sea el resultado, que es lo que necesita un paso de limpieza. All succeeded (por defecto) y None failed marcarían la tarea como Upstream failed cuando falla una carga, y el bloqueo quedaría sin liberar. At least one failed omitiría la tarea (Excluded) en una ejecución totalmente exitosa, así que el bloqueo solo se liberaría cuando hay fallas.',
				trapEs: 'La limpieza que siempre debe ejecutarse es All done. At least one failed es para alertas que se disparan solo cuando algo falla.',
				docs: ['https://docs.databricks.com/aws/en/jobs/run-if'],
			},
			{
				id: 'm4-a2',
				objective: O1,
				kind: 'code',
				stem: 'A job is defined as follows. The `ingest` task fails during a run.\n\nWhich statement describes what happens to the other tasks?',
				code: {
					lang: 'yaml',
					src: `tasks:
  - task_key: ingest
    notebook_task: { notebook_path: ../src/ingest }
  - task_key: transform
    depends_on: [{ task_key: ingest }]
    notebook_task: { notebook_path: ../src/transform }
  - task_key: alert_on_failure
    depends_on: [{ task_key: transform }]
    run_if: AT_LEAST_ONE_FAILED
    notebook_task: { notebook_path: ../src/alert }
  - task_key: cleanup
    depends_on: [{ task_key: transform }]
    run_if: ALL_DONE
    notebook_task: { notebook_path: ../src/cleanup }`,
				},
				options: [
					'`transform` is Upstream failed; `alert_on_failure` and `cleanup` both run',
					'`transform` is Upstream failed; `alert_on_failure` is Excluded and `cleanup` runs',
					'`transform` runs with partial data; `alert_on_failure` and `cleanup` run',
					'`transform`, `alert_on_failure` and `cleanup` are all Upstream failed',
				],
				stemEs: 'Un job está definido como sigue. La tarea `ingest` falla durante una ejecución.\n\n¿Qué afirmación describe lo que ocurre con las demás tareas?',
				optionsEs: [
					'`transform` queda en Upstream failed; `alert_on_failure` y `cleanup` se ejecutan',
					'`transform` queda en Upstream failed; `alert_on_failure` queda en Excluded y `cleanup` se ejecuta',
					'`transform` se ejecuta con datos parciales; `alert_on_failure` y `cleanup` se ejecutan',
					'`transform`, `alert_on_failure` y `cleanup` quedan todas en Upstream failed',
				],
				answer: 0,
				explanation:
					'`transform` uses the default Run if (All succeeded), so it is marked Upstream failed and does not run. A task marked Upstream failed counts as failed for its dependents, so `alert_on_failure` (At least one failed) is satisfied and runs. `cleanup` (All done) always runs once its dependency has finished. Only a Run if of All succeeded, At least one succeeded or None failed produces Upstream failed when unmet, and the failure-based conditions produce Excluded instead.',
				trap: 'Upstream failed counts as failed downstream, while Excluded counts as successful.',
				explanationEs:
					'`transform` usa el Run if por defecto (All succeeded), así que se marca como Upstream failed y no se ejecuta. Una tarea marcada como Upstream failed cuenta como fallida para las que dependen de ella, así que `alert_on_failure` (At least one failed) se cumple y se ejecuta. `cleanup` (All done) siempre se ejecuta cuando termina su dependencia. Solo un Run if de All succeeded, At least one succeeded o None failed produce Upstream failed cuando no se cumple; las condiciones basadas en fallas producen Excluded.',
				trapEs: 'Upstream failed cuenta como falla para las tareas siguientes, mientras que Excluded cuenta como éxito.',
				docs: ['https://docs.databricks.com/aws/en/jobs/run-if'],
			},
			{
				id: 'm4-a3',
				objective: O2,
				kind: 'scenario',
				stem: 'A notebook task named `ingest` loads new records and must tell the rest of the job how many rows it loaded. The next step should run the `transform` task only when at least one new row arrived.\n\nWhich design implements this with Lakeflow Jobs features?',
				options: [
					'Write the count to a widget in `ingest` and have `transform` read that same widget before it processes the data',
					'Store the count in a global Python variable that `transform` imports from the `ingest` notebook and checks',
					'Add a For each task that iterates over the row count and nest `transform` inside it as the repeated task',
					'Publish the count with `dbutils.jobs.taskValues.set` and check it in an If/else task before `transform`',
				],
				stemEs: 'Una tarea de notebook llamada `ingest` carga registros nuevos y debe informar al resto del job cuántas filas cargó. El siguiente paso debe ejecutar la tarea `transform` solo cuando haya llegado al menos una fila nueva.\n\n¿Qué diseño lo implementa con funcionalidades de Lakeflow Jobs?',
				optionsEs: [
					'Escribir el conteo en un widget en `ingest` y hacer que `transform` lea ese mismo widget antes de procesar los datos',
					'Guardar el conteo en una variable global de Python que `transform` importa del notebook `ingest` y revisa',
					'Agregar una tarea For each que itera sobre el conteo de filas y anidar `transform` dentro como tarea repetida',
					'Publicar el conteo con `dbutils.jobs.taskValues.set` y comprobarlo en una tarea If/else antes de `transform`',
				],
				answer: 3,
				explanation:
					'Task values pass small JSON values between tasks of the same run, and the dynamic value reference `{{tasks.ingest.values.row_count}}` can be used as an operand of an If/else condition task. `transform` then depends on the true outcome. Widgets are parameters that are set per task, not outputs. Tasks run in separate contexts, so Python globals do not cross tasks. For each iterates over an array, it does not branch.',
				trap: 'Data between tasks travels as task values or parameters, never through notebook state.',
				explanationEs:
					'Los task values pasan valores JSON pequeños entre tareas de la misma ejecución, y la referencia dinámica `{{tasks.ingest.values.row_count}}` se puede usar como operando de una tarea de condición If/else. Después, `transform` depende del resultado verdadero. Los widgets son parámetros que se definen por tarea, no salidas. Las tareas corren en contextos separados, así que las variables globales de Python no pasan de una a otra. For each itera sobre un array, no crea ramas.',
				trapEs: 'Los datos entre tareas viajan como task values o parámetros, nunca por el estado del notebook.',
				docs: ['https://docs.databricks.com/aws/en/jobs/task-values', 'https://docs.databricks.com/aws/en/jobs/tasks/if-else'],
			},
			{
				id: 'm4-a4',
				objective: O3,
				kind: 'scenario',
				stem: 'A partner uploads a batch of 200 CSV files into a Unity Catalog volume. The files land one after another over about three minutes, several times a day at unpredictable times. A file arrival trigger starts the job, but each batch causes many runs that each process only a few files.\n\nWhich change should the data engineer make?',
				options: [
					'Replace the file arrival trigger with a scheduled trigger that runs the job every minute',
					'Set **Wait after last change in seconds** to a value larger than the gap between files in a batch',
					'Set max concurrent runs to 200 so every file in a batch is processed by its own parallel run',
					'Switch to a continuous trigger so the job stays active and never stops polling the volume',
				],
				stemEs: 'Un socio sube un lote de 200 archivos CSV a un volumen de Unity Catalog. Los archivos llegan uno tras otro durante unos tres minutos, varias veces al día y a horas impredecibles. Un trigger de llegada de archivos inicia el job, pero cada lote provoca muchas ejecuciones que procesan solo unos pocos archivos cada una.\n\n¿Qué cambio debe hacer el data engineer?',
				optionsEs: [
					'Reemplazar el trigger de llegada de archivos por uno programado que ejecute el job cada minuto',
					'Poner **Wait after last change in seconds** en un valor mayor que el intervalo entre archivos de un lote',
					'Poner el máximo de ejecuciones concurrentes en 200 para que cada archivo del lote lo procese su propia ejecución en paralelo',
					'Cambiar a un trigger continuo para que el job siga activo y nunca deje de consultar el volumen',
				],
				answer: 1,
				explanation:
					'Wait after last change delays the run until no new file has arrived for the configured time, and each new file resets the timer, so a whole batch is processed in one run. A scheduled trigger every minute would still split the batch and run when nothing arrived. More concurrency multiplies the number of small runs. A continuous trigger keeps a run active permanently and costs compute between batches.',
				trap: 'Many small runs from a data-driven trigger are fixed with the trigger options (wait after last change, minimum time between triggers), not by changing the trigger type.',
				explanationEs:
					'Wait after last change retrasa la ejecución hasta que no llegue ningún archivo nuevo durante el tiempo configurado, y cada archivo nuevo reinicia el temporizador, así que un lote completo se procesa en una sola ejecución. Un trigger programado cada minuto seguiría partiendo el lote y se ejecutaría aunque no llegara nada. Más concurrencia multiplica las ejecuciones pequeñas. Un trigger continuo mantiene una ejecución activa de forma permanente y gasta cómputo entre lotes.',
				trapEs: 'Muchas ejecuciones pequeñas de un trigger basado en datos se corrigen con sus opciones (wait after last change, tiempo mínimo entre triggers), no cambiando el tipo de trigger.',
				docs: ['https://docs.databricks.com/aws/en/jobs/file-arrival-triggers'],
			},
			{
				id: 'm4-a5',
				objective: O4,
				kind: 'scenario',
				stem: 'A reporting job must refresh a summary table only after two Unity Catalog tables, `main.sales.orders` and `main.sales.refunds`, have both been updated by upstream pipelines owned by other teams. The two pipelines finish at different, unpredictable times each day.\n\nWhich trigger configuration should the data engineer use?',
				options: [
					'A scheduled trigger at the latest time either pipeline has ever finished',
					'A file arrival trigger on the storage path of the `orders` table',
					'A table update trigger on both tables set to **All tables are updated**',
					'A table update trigger on both tables set to **Any table is updated**',
				],
				stemEs: 'Un job de reportes debe actualizar una tabla de resumen solo después de que dos tablas de Unity Catalog, `main.sales.orders` y `main.sales.refunds`, hayan sido actualizadas por pipelines de origen que pertenecen a otros equipos. Los dos pipelines terminan cada día a horas distintas e impredecibles.\n\n¿Qué configuración de trigger debe usar el data engineer?',
				optionsEs: [
					'Un trigger programado a la hora más tardía en que haya terminado alguna vez cualquiera de los pipelines',
					'Un trigger de llegada de archivos en la ruta de almacenamiento de la tabla `orders`',
					'Un trigger de actualización de tabla sobre ambas tablas, configurado en **All tables are updated** (todas las tablas se actualizaron)',
					'Un trigger de actualización de tabla sobre ambas tablas, configurado en **Any table is updated** (cualquier tabla se actualizó)',
				],
				answer: 2,
				explanation:
					'A table update trigger reacts to updates of Unity Catalog tables, and the All tables are updated option waits until every monitored table has been updated. Any table is updated would start a run as soon as the first table changes, with the second one stale. A fixed schedule breaks whenever a pipeline is late and wastes time when they are early. File arrival watches a storage path for files, not the completion of table updates.',
				trap: 'Two prerequisites mean All; independent sources that each justify a run mean Any.',
				explanationEs:
					'Un trigger de table update reacciona a las actualizaciones de tablas de Unity Catalog, y la opción All tables are updated espera hasta que todas las tablas monitoreadas se hayan actualizado. Any table is updated iniciaría una ejecución en cuanto cambie la primera tabla, con la segunda desactualizada. Un horario fijo falla cuando un pipeline se retrasa y pierde tiempo cuando terminan antes. File arrival vigila archivos en una ruta de almacenamiento, no la actualización de tablas.',
				trapEs: 'Dos requisitos previos significan All; orígenes independientes que justifican cada uno una ejecución significan Any.',
				docs: ['https://docs.databricks.com/aws/en/jobs/trigger-table-update'],
			},
			{
				id: 'm4-a6',
				objective: O1,
				kind: 'code',
				stem: 'The following For each task loads 6 regions, and each iteration takes about 5 minutes. The run takes roughly 30 minutes. The team wants it to finish much faster without changing the notebook.\n\nWhat should the data engineer change?',
				code: {
					lang: 'yaml',
					src: `- task_key: per_region
  for_each_task:
    inputs: '["r01", "r02", "r03", "r04", "r05", "r06"]'
    concurrency: 1
    task:
      task_key: per_region_iter
      notebook_task:
        notebook_path: ../src/load_region
        base_parameters:
          region: "{{input}}"`,
				},
				options: [
					'Increase `concurrency` so several iterations run at the same time',
					'Add `max_retries: 12` to the nested task so it processes more regions per attempt',
					'Set `run_if: ALL_DONE` on the nested task to start all iterations at once',
					'Replace `{{input}}` with `{{job.parameters.region}}` so iterations share one value',
				],
				stemEs: 'La siguiente tarea For each carga 6 regiones, y cada iteración tarda unos 5 minutos. La ejecución tarda aproximadamente 30 minutos. El equipo quiere que termine mucho más rápido sin cambiar el notebook.\n\n¿Qué debe cambiar el data engineer?',
				optionsEs: [
					'Aumentar `concurrency` para que varias iteraciones se ejecuten a la vez',
					'Agregar `max_retries: 12` a la tarea anidada para que procese más regiones por intento',
					'Poner `run_if: ALL_DONE` en la tarea anidada para iniciar todas las iteraciones a la vez',
					'Reemplazar `{{input}}` por `{{job.parameters.region}}` para que las iteraciones compartan un solo valor',
				],
				answer: 0,
				explanation:
					'For each runs its iterations one at a time by default (concurrency 1). Raising concurrency runs several iterations in parallel, up to the configured limit. Retries only repeat failed attempts. Run if controls dependency conditions, not parallelism within a loop. Using a single job parameter would make every iteration load the same region and defeat the loop.',
				trap: 'For each is sequential by default. Parallelism is an explicit setting, not a side effect of Run if or retries.',
				explanationEs:
					'For each ejecuta sus iteraciones de una en una por defecto (concurrency 1). Subir la concurrencia ejecuta varias iteraciones en paralelo, hasta el límite configurado. Los reintentos solo repiten intentos fallidos. Run if controla condiciones de dependencia, no el paralelismo dentro de un bucle. Usar un único parámetro del job haría que todas las iteraciones cargaran la misma región y anularía el bucle.',
				trapEs: 'For each es secuencial por defecto. El paralelismo es un ajuste explícito, no un efecto secundario de Run if ni de los reintentos.',
				docs: ['https://docs.databricks.com/aws/en/jobs/tasks/for-each'],
			},
			{
				id: 'm4-a7',
				objective: O1,
				kind: 'concept',
				stem: 'A task usually takes 20 minutes. The team wants an email when a run exceeds 45 minutes, but the run must be allowed to finish on its own. A separate rule says the task must be stopped if it passes 3 hours.\n\nWhich configuration meets both requirements?',
				options: [
					'A timeout of 45 minutes and retries enabled',
					'A run duration warning threshold of 45 minutes and a timeout of 3 hours',
					'A run duration warning threshold of 3 hours and a timeout of 45 minutes',
					'A timeout of 3 hours on the job and a continuous trigger',
				],
				stemEs: 'Una tarea suele tardar 20 minutos. El equipo quiere un correo cuando una ejecución supere los 45 minutos, pero la ejecución debe poder terminar por sí sola. Otra regla dice que la tarea debe detenerse si pasa de 3 horas.\n\n¿Qué configuración cumple ambos requisitos?',
				optionsEs: [
					'Un timeout de 45 minutos y reintentos activados',
					'Un umbral de advertencia de duración de 45 minutos y un timeout de 3 horas',
					'Un umbral de advertencia de duración de 3 horas y un timeout de 45 minutos',
					'Un timeout de 3 horas en el job y un trigger continuo',
				],
				answer: 1,
				explanation:
					'The run duration warning only fires an event or notification (on duration warning threshold exceeded) and does not stop the run, which fits the 45 minute email. The timeout stops the run and leaves it Timed Out, which fits the 3 hour limit. Swapping them would kill runs at 45 minutes. A 45 minute timeout would stop the task instead of letting it finish, and a continuous trigger is unrelated.',
				trap: 'Warning notifies, timeout kills. Read whether the scenario wants the run to continue.',
				explanationEs:
					'La advertencia de duración solo emite un evento o notificación (cuando se supera el umbral) y no detiene la ejecución, lo que encaja con el correo a los 45 minutos. El timeout detiene la ejecución y la deja como Timed Out, lo que encaja con el límite de 3 horas. Intercambiarlos mataría las ejecuciones a los 45 minutos. Un timeout de 45 minutos detendría la tarea en lugar de dejarla terminar, y un trigger continuo no tiene relación.',
				trapEs: 'La advertencia notifica, el timeout mata. Fíjate en si el escenario quiere que la ejecución continúe.',
				docs: ['https://docs.databricks.com/aws/en/jobs/notifications', 'https://docs.databricks.com/aws/en/jobs/configure-task'],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm4-b1',
				objective: O1,
				kind: 'scenario',
				stem: 'A task calls an external REST API that occasionally returns HTTP 503 for a few minutes and then recovers. When the task fails, an engineer manually reruns the whole job in the morning. The team wants these transient failures handled automatically without rerunning healthy tasks.\n\nWhich configuration should the data engineer apply?',
				options: [
					'Raise max concurrent runs so a second run absorbs the failure',
					'Set Run if to All done on the downstream task so it ignores the failure',
					'Configure retries on that task with a minimum interval between attempts',
					'Replace the scheduled trigger with a continuous trigger',
				],
				stemEs: 'Una tarea llama a una API REST externa que de vez en cuando devuelve HTTP 503 durante unos minutos y luego se recupera. Cuando la tarea falla, un ingeniero vuelve a ejecutar a mano todo el job por la mañana. El equipo quiere que estos fallos transitorios se manejen automáticamente, sin volver a ejecutar las tareas que salieron bien.\n\n¿Qué configuración debe aplicar el data engineer?',
				optionsEs: [
					'Subir el máximo de ejecuciones concurrentes para que una segunda ejecución absorba el fallo',
					'Poner Run if en All done en la tarea siguiente para que ignore el fallo',
					'Configurar reintentos en esa tarea con un intervalo mínimo entre intentos',
					'Reemplazar el trigger programado por un trigger continuo',
				],
				answer: 2,
				explanation:
					'Retries are configured per task, so only the failing task is repeated, and a retry interval gives the API time to recover. Max concurrent runs controls overlapping runs of the job, not failures. All done would let the downstream task run on missing data. A continuous trigger restarts the whole job and does not retry a single task.',
				trap: 'Transient failure on one task points to task-level retries, not to job-level settings or Run if.',
				explanationEs:
					'Los reintentos se configuran por tarea, así que solo se repite la que falla, y un intervalo entre intentos le da tiempo a la API para recuperarse. Max concurrent runs controla las ejecuciones simultáneas del job, no las fallas. All done dejaría que la tarea siguiente corriera sin los datos. Un trigger continuo reinicia todo el job y no reintenta una sola tarea.',
				trapEs: 'Una falla transitoria en una tarea apunta a reintentos a nivel de tarea, no a ajustes del job ni a Run if.',
				docs: ['https://docs.databricks.com/aws/en/jobs/configure-task'],
			},
			{
				id: 'm4-b2',
				objective: O1,
				kind: 'code',
				stem: 'A job contains the tasks below. The `ingest` task publishes `row_count` = 0 for this run.\n\nWhich result is correct?',
				code: {
					lang: 'yaml',
					src: `- task_key: ingest
  notebook_task: { notebook_path: ../src/ingest }
- task_key: has_data
  depends_on: [{ task_key: ingest }]
  condition_task:
    op: GREATER_THAN
    left: "{{tasks.ingest.values.row_count}}"
    right: "0"
- task_key: transform
  depends_on: [{ task_key: has_data, outcome: "true" }]
  notebook_task: { notebook_path: ../src/transform }
- task_key: log_empty
  depends_on: [{ task_key: has_data, outcome: "false" }]
  notebook_task: { notebook_path: ../src/log_empty }`,
				},
				options: [
					'`transform` runs because `ingest` succeeded, and `log_empty` is Upstream failed',
					'The job fails because the condition evaluated to false',
					'Both `transform` and `log_empty` run, since both depend on `has_data`',
					'`has_data` evaluates to false, so `log_empty` runs and `transform` does not run',
				],
				stemEs: 'Un job contiene las tareas de abajo. La tarea `ingest` publica `row_count` = 0 en esta ejecución.\n\n¿Qué resultado es correcto?',
				optionsEs: [
					'`transform` se ejecuta porque `ingest` terminó bien, y `log_empty` queda en Upstream failed',
					'El job falla porque la condición resultó falsa',
					'Se ejecutan `transform` y `log_empty`, ya que ambas dependen de `has_data`',
					'`has_data` resulta falsa, así que `log_empty` se ejecuta y `transform` no',
				],
				answer: 3,
				explanation:
					'The condition 0 > 0 is false, so only the dependents attached to the false outcome run. The tasks on the true branch are not executed, and a false result is a normal outcome, not a failure of the job or of the condition task. Each dependent is bound to one outcome, so they do not both run.',
				trap: 'An If/else task never fails because a condition is false: it routes the run down the other branch.',
				explanationEs:
					'La condición 0 > 0 es falsa, así que solo se ejecutan las tareas conectadas al resultado falso. Las de la rama verdadera no se ejecutan, y un resultado falso es un desenlace normal, no una falla del job ni de la tarea de condición. Cada tarea dependiente está ligada a un resultado, así que no se ejecutan las dos.',
				trapEs: 'Una tarea If/else nunca falla porque la condición sea falsa: lleva la ejecución por la otra rama.',
				docs: ['https://docs.databricks.com/aws/en/jobs/tasks/if-else'],
			},
			{
				id: 'm4-b3',
				objective: O2,
				kind: 'scenario',
				stem: 'Every night a team must (1) run a Lakeflow pipeline that refreshes silver tables, (2) run a SQL query that builds a gold summary table with the results, and (3) refresh an AI/BI dashboard and send a snapshot to subscribers. Each step needs the previous one to finish successfully.\n\nHow should the data engineer build the job?',
				options: [
					'A pipeline task, then a SQL query task that depends on it, then a dashboard task that depends on the SQL task',
					'One notebook task that calls the pipeline, the query and the dashboard in order through REST API calls',
					'Three separate jobs scheduled 30 minutes apart so each one finds the data ready',
					'A dashboard task first, so it caches the results, followed by the pipeline and SQL tasks',
				],
				stemEs: 'Cada noche un equipo debe (1) ejecutar un pipeline de Lakeflow que actualiza tablas silver, (2) ejecutar una consulta SQL que construye una tabla gold de resumen con los resultados y (3) actualizar un dashboard de AI/BI y enviar una captura a los suscriptores. Cada paso necesita que el anterior termine con éxito.\n\n¿Cómo debe construir el job el data engineer?',
				optionsEs: [
					'Una tarea de pipeline, luego una tarea de consulta SQL que depende de ella y luego una tarea de dashboard que depende de la tarea SQL',
					'Una sola tarea de notebook que llama en orden al pipeline, la consulta y el dashboard mediante llamadas a la API REST',
					'Tres jobs separados, programados con 30 minutos de diferencia para que cada uno encuentre los datos listos',
					'Primero una tarea de dashboard, para que guarde en caché los resultados, seguida de las tareas de pipeline y SQL',
				],
				answer: 0,
				explanation:
					'Lakeflow Jobs has native pipeline, SQL and dashboard task types, and `depends_on` builds the DAG so each step waits for the previous one to succeed. A single notebook loses task-level retries, repair runs and visibility. Separate jobs with offsets guess at timing and keep running after upstream failures. Refreshing the dashboard first would publish stale data.',
				trap: 'Use native task types plus dependencies instead of fixed time offsets or custom glue code.',
				explanationEs:
					'Lakeflow Jobs tiene tipos de tarea nativos para pipeline, SQL y dashboard, y `depends_on` arma el DAG para que cada paso espere a que el anterior termine bien. Un solo notebook pierde los reintentos por tarea, los repair runs y la visibilidad. Unos jobs separados con desfases de horario adivinan los tiempos y siguen ejecutándose aunque falle el anterior. Actualizar primero el dashboard publicaría datos desactualizados.',
				trapEs: 'Usa tipos de tarea nativos más dependencias en lugar de desfases fijos o código de integración propio.',
				docs: ['https://docs.databricks.com/aws/en/jobs/tasks/dashboard', 'https://docs.databricks.com/aws/en/jobs/run-if'],
			},
			{
				id: 'm4-b4',
				objective: O3,
				kind: 'scenario',
				stem: 'A job has eight tasks and takes four hours. Task 6 failed because a service principal was missing a grant. An administrator has fixed the grant, and tasks 1 to 5 completed successfully. Tasks 7 and 8 depend on task 6.\n\nWhich action reruns the least work?',
				options: [
					'Run now, so every task runs again with the same parameters',
					'Clone the job and delete tasks 1 to 5 from the copy',
					'Repair run on the failed run, which reruns task 6 and its dependents',
					'Enable retries on task 6 and wait for the next scheduled run',
				],
				stemEs: 'Un job tiene ocho tareas y tarda cuatro horas. La tarea 6 falló porque a un service principal le faltaba un permiso. Un administrador ya corrigió el permiso, y las tareas 1 a 5 terminaron con éxito. Las tareas 7 y 8 dependen de la tarea 6.\n\n¿Qué acción vuelve a ejecutar la menor cantidad de trabajo?',
				optionsEs: [
					'Run now, para que todas las tareas se ejecuten de nuevo con los mismos parámetros',
					'Clonar el job y borrar las tareas 1 a 5 de la copia',
					'Repair run sobre la ejecución fallida, que vuelve a ejecutar la tarea 6 y las que dependen de ella',
					'Activar reintentos en la tarea 6 y esperar a la siguiente ejecución programada',
				],
				answer: 2,
				explanation:
					'Repair run re-executes the unsuccessful tasks and the tasks that depend on them (6, 7 and 8) and keeps the results of tasks that already succeeded. Run now starts a brand new run with all eight tasks. Cloning creates a different job and loses the run history. Adding retries only affects future runs and does not repair the current one.',
				trap: 'Repair run is the answer for failed runs. A fresh run repeats the successful work too.',
				explanationEs:
					'Repair run vuelve a ejecutar las tareas que no terminaron bien y las que dependen de ellas (6, 7 y 8), y conserva los resultados de las que ya terminaron bien. Run now inicia una ejecución nueva con las ocho tareas. Clonar crea un job distinto y pierde el historial de ejecuciones. Agregar reintentos solo afecta las ejecuciones futuras y no repara la actual.',
				trapEs: 'Repair run es la respuesta para las ejecuciones fallidas. Una ejecución nueva repite también el trabajo que ya salió bien.',
				docs: ['https://docs.databricks.com/aws/en/jobs/repair-job-failures'],
			},
			{
				id: 'm4-b5',
				objective: O3,
				kind: 'scenario',
				stem: 'A job is scheduled every 10 minutes. Some runs take 20 minutes, so a new scheduled run starts while the previous one is still writing to the same Delta table. The team wants runs not to overlap and does not want to lose the scheduled runs.\n\nWhich setting should the data engineer use?',
				options: [
					'Keep max concurrent runs at 1 and enable queueing for the job',
					'Set max concurrent runs to 5 so up to five runs can overlap safely',
					'Disable queueing so extra runs are skipped and the table is protected',
					'Replace the schedule with a manual trigger started by the team',
				],
				stemEs: 'Un job está programado cada 10 minutos. Algunas ejecuciones tardan 20 minutos, así que una nueva ejecución programada empieza mientras la anterior todavía escribe en la misma tabla Delta. El equipo quiere que las ejecuciones no se solapen y no quiere perder las ejecuciones programadas.\n\n¿Qué configuración debe usar el data engineer?',
				optionsEs: [
					'Mantener el máximo de ejecuciones concurrentes en 1 y activar la cola (queueing) del job',
					'Poner el máximo de ejecuciones concurrentes en 5 para que hasta cinco se solapen de forma segura',
					'Desactivar la cola para que las ejecuciones adicionales se omitan y la tabla quede protegida',
					'Reemplazar la programación por un trigger manual que inicia el equipo',
				],
				answer: 0,
				explanation:
					'With max concurrent runs at 1, only one run is active at a time, and queueing keeps the run that arrives meanwhile waiting instead of skipping it. Raising concurrency creates exactly the overlap the team wants to avoid. Without queueing, runs that arrive while another is active are skipped, which loses scheduled runs. A manual trigger removes the automation.',
				trap: 'Overlapping scheduled runs are solved with concurrency 1 plus queueing, not with a faster schedule or more concurrency.',
				explanationEs:
					'Con max concurrent runs en 1, solo hay una ejecución activa a la vez, y el queueing deja en espera la ejecución que llega mientras tanto en lugar de omitirla. Subir la concurrencia crea justo el solapamiento que el equipo quiere evitar. Sin queueing, las ejecuciones que llegan mientras otra está activa se omiten, y se pierden ejecuciones programadas. Un trigger manual elimina la automatización.',
				trapEs: 'El solapamiento de ejecuciones programadas se resuelve con concurrencia 1 más queueing, no con un horario más frecuente ni con más concurrencia.',
				docs: ['https://docs.databricks.com/aws/en/jobs/configure-job'],
			},
			{
				id: 'm4-b6',
				objective: O1,
				kind: 'code',
				stem: 'A task is configured as follows, and the nested notebook always hangs and never finishes.\n\nAt most how long can this task keep running before the platform gives up on it, ignoring the wait between attempts?',
				code: {
					lang: 'yaml',
					src: `- task_key: ingest
  timeout_seconds: 600
  max_retries: 2
  retry_on_timeout: true
  notebook_task:
    notebook_path: ../src/ingest`,
				},
				options: [
					'10 minutes, because the timeout applies to the whole task including retries',
					'20 minutes, because only the retries are subject to the timeout',
					'30 minutes, because the timeout applies to each of the 3 attempts',
					'Without limit, because `retry_on_timeout` disables the timeout',
				],
				stemEs: 'Una tarea está configurada como sigue, y el notebook anidado siempre se queda colgado y nunca termina.\n\n¿Cuánto tiempo como máximo puede seguir ejecutándose esta tarea antes de que la plataforma desista, sin contar la espera entre intentos?',
				optionsEs: [
					'10 minutos, porque el timeout se aplica a toda la tarea, incluidos los reintentos',
					'20 minutos, porque solo los reintentos están sujetos al timeout',
					'30 minutos, porque el timeout se aplica a cada uno de los 3 intentos',
					'Sin límite, porque `retry_on_timeout` desactiva el timeout',
				],
				answer: 2,
				explanation:
					'The timeout applies to each attempt. With `retry_on_timeout: true`, a timed out attempt is retried, giving 1 original attempt plus 2 retries, each of at most 10 minutes. Retries do not extend a single attempt, and `retry_on_timeout` only decides whether a timeout triggers a retry. It does not remove the timeout. With the default (`false`), the first timeout would end the task as Timed Out.',
				trap: 'Timeout is per attempt. Total worst case = attempts x timeout, and retry_on_timeout defaults to false.',
				explanationEs:
					'El timeout se aplica a cada intento. Con `retry_on_timeout: true`, un intento que agota el tiempo se reintenta, lo que da 1 intento original más 2 reintentos, cada uno de 10 minutos como máximo. Los reintentos no alargan un intento, y `retry_on_timeout` solo decide si un timeout provoca un reintento. No elimina el timeout. Con el valor por defecto (`false`), el primer timeout terminaría la tarea como Timed Out.',
				trapEs: 'El timeout es por intento. Peor caso total = intentos x timeout, y retry_on_timeout es false por defecto.',
				docs: ['https://docs.databricks.com/aws/en/jobs/configure-task'],
			},
			{
				id: 'm4-b7',
				objective: O4,
				kind: 'scenario',
				stem: 'A team runs a Structured Streaming query that must be active around the clock to keep a bronze table within seconds of the source. They want it to restart automatically after any failure, without anyone starting it by hand, and without a schedule that could leave gaps between runs.\n\nWhich trigger type should the data engineer choose?',
				options: ['Scheduled', 'File arrival', 'Table update', 'Continuous'],
				stemEs: 'Un equipo ejecuta una consulta de Structured Streaming que debe estar activa las 24 horas para mantener una tabla bronze a segundos del origen. Quieren que se reinicie automáticamente tras cualquier fallo, sin que nadie la inicie a mano y sin una programación que pueda dejar huecos entre ejecuciones.\n\n¿Qué tipo de trigger debe elegir el data engineer?',
				optionsEs: [
					'Scheduled (programado)',
					'File arrival (llegada de archivos)',
					'Table update (actualización de tabla)',
					'Continuous (continuo)',
				],
				answer: 3,
				explanation:
					'A continuous trigger keeps one run of the job active at all times and starts a new one when the run ends or fails, so there are no gaps. A scheduled trigger starts discrete runs and a frequent cron still leaves gaps and restarts overhead. File arrival and table update fire per event and end after processing, and a table update trigger on the bronze table would also create a loop with the job that writes to it.',
				trap: 'Always-on streaming with automatic restart is the continuous trigger. Event triggers start finite runs.',
				explanationEs:
					'Un trigger continuo mantiene siempre activa una ejecución del job e inicia otra cuando esa termina o falla, así que no hay interrupciones. Un trigger programado inicia ejecuciones separadas, y un cron frecuente sigue dejando huecos y costo de reinicio. File arrival y table update se disparan por evento y terminan tras procesar, y un trigger de table update sobre la tabla bronze además crearía un bucle con el job que escribe en ella.',
				trapEs: 'Streaming siempre activo con reinicio automático es el trigger continuo. Los triggers por evento inician ejecuciones finitas.',
				docs: ['https://docs.databricks.com/aws/en/jobs/continuous', 'https://docs.databricks.com/aws/en/jobs/triggers'],
			},
		],
	},
];
