import type { QuestionRound } from '../types';

const O1 =
	'Understand the core components of the Databricks Platform, such as its architecture, Delta Lake, and Unity Catalog.';
const O2 =
	"Understand Databricks Platform's compute services, including their characteristics, limitations, and cost models, and select the most suitable option for each workload use case.";

export const m1: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm1-a1',
				objective: O2,
				kind: 'scenario',
				stem: 'A data engineering team runs five scheduled nightly ETL notebooks on a shared all-purpose cluster that analysts also use during the day. The cluster stays up around the clock and the monthly bill keeps growing. The team wants the nightly runs to stay reliable and isolated from interactive users while reducing cost.\n\nWhich change best meets these requirements?',
				options: [
					'Keep the shared all-purpose cluster, enable autoscaling and raise auto-termination to 120 minutes so it stops after the nightly runs',
					'Run the notebooks as Lakeflow Jobs tasks on jobs compute that starts for each run and terminates when it finishes',
					'Convert the all-purpose cluster into a single-node cluster, so that the ETL and the analysts run on fewer billed VMs',
					'Attach the notebooks to the pro SQL warehouse the analysts query, so the nightly ETL is billed at warehouse rates',
				],
				stemEs: 'Un equipo de ingeniería de datos ejecuta cada noche cinco notebooks de ETL programados en un clúster all-purpose compartido que los analistas también usan durante el día. El clúster está encendido las 24 horas y la factura mensual sigue creciendo. El equipo quiere que las ejecuciones nocturnas sigan siendo confiables y estén aisladas de los usuarios interactivos, reduciendo el costo.\n\n¿Qué cambio cumple mejor estos requisitos?',
				optionsEs: [
					'Mantener el clúster all-purpose compartido, activar el autoscaling y subir la terminación automática a 120 minutos para que se detenga después de las ejecuciones nocturnas',
					'Ejecutar los notebooks como tareas de Lakeflow Jobs en jobs compute, que arranca en cada ejecución y se termina cuando esta acaba',
					'Convertir el clúster all-purpose en un clúster de un solo nodo, para que el ETL y los analistas usen menos VMs facturadas',
					'Conectar los notebooks al SQL warehouse pro que consultan los analistas, para que el ETL nocturno se facture con tarifas de warehouse',
				],
				answer: 1,
				explanation:
					'Jobs compute is created for a run and terminated when it ends, so you stop paying for idle hours and production runs no longer share resources with analysts. The docs recommend job compute for production jobs and advise against all-purpose compute for them. A longer auto-termination still leaves one shared, always-busy cluster. A single node cannot scale the ETL and is still shared. SQL warehouses run SQL, not Python notebook ETL.',
				trap: 'Tuning auto-termination does not fix mixing production jobs with interactive work. The right answer changes the compute type.',
				explanationEs:
					'El jobs compute se crea para una ejecución y se termina cuando esta acaba, así que dejas de pagar horas inactivas y las ejecuciones de producción ya no comparten recursos con los analistas. La documentación recomienda jobs compute para los jobs de producción y desaconseja usar all-purpose compute para ellos. Un auto-termination más largo sigue dejando un único clúster compartido y siempre ocupado. Un solo nodo no puede escalar el ETL y sigue siendo compartido. Los SQL warehouses ejecutan SQL, no ETL de notebooks en Python.',
				trapEs: 'Ajustar el auto-termination no corrige la mezcla de jobs de producción con trabajo interactivo. La respuesta correcta cambia el tipo de cómputo.',
				docs: ['https://docs.databricks.com/aws/en/jobs/compute', 'https://docs.databricks.com/aws/en/compute/'],
			},
			{
				id: 'm1-a2',
				objective: O1,
				kind: 'code',
				stem: 'A faulty job deleted valid rows from `sales.orders`. After the incident, another job appended new rows. `DESCRIBE HISTORY` shows the following (newest first). The data engineer then runs the command below.\n\nWhat is the state of the table after the command completes?',
				code: {
					lang: 'sql',
					src: `-- version | operation    | notes
--    3    | WRITE        | append of new rows after the incident
--    2    | DELETE       | the faulty delete
--    1    | WRITE        | append
--    0    | CREATE TABLE |

RESTORE TABLE sales.orders TO VERSION AS OF 1;`,
				},
				options: [
					'The table matches version 1, the rows appended in version 3 are gone, and the restore is recorded as version 4',
					'Versions 2 and 3 are permanently removed from the transaction log, so the latest version of the table becomes version 1 again',
					'Only the rows removed by the DELETE are re-inserted, the rows appended in version 3 are kept, and this is logged as version 4',
					'The command fails, because RESTORE requires VACUUM to be run on the table before an older version can be restored',
				],
				stemEs: 'Un job defectuoso borró filas válidas de `sales.orders`. Después del incidente, otro job agregó filas nuevas. `DESCRIBE HISTORY` muestra lo siguiente (lo más reciente primero). Luego, el data engineer ejecuta el comando de abajo.\n\n¿En qué estado queda la tabla cuando termina el comando?',
				optionsEs: [
					'La tabla coincide con la versión 1, las filas agregadas en la versión 3 ya no están y la restauración queda registrada como versión 4',
					'Las versiones 2 y 3 se eliminan de forma permanente del log de transacciones, así que la última versión de la tabla vuelve a ser la 1',
					'Solo se reinsertan las filas eliminadas por el DELETE, se conservan las filas agregadas en la versión 3 y esto se registra como versión 4',
					'El comando falla, porque RESTORE exige ejecutar VACUUM en la tabla antes de poder restaurar una versión anterior',
				],
				answer: 0,
				explanation:
					'RESTORE sets the whole table back to the state of the target version and writes that as a new commit, so the history (versions 2 and 3) is preserved and you could still read or restore version 3 later. It is not a selective undo of one commit, so the rows from version 3 are gone from the current state and must be re-appended if needed. VACUUM is unrelated, and it would actually remove files that time travel needs.',
				trap: 'RESTORE rewinds the entire table and adds a commit. It never deletes history and never undoes a single commit in isolation.',
				explanationEs:
					'RESTORE devuelve toda la tabla al estado de la versión indicada y lo escribe como un commit nuevo, así que el historial (versiones 2 y 3) se conserva y todavía podrías leer o restaurar la versión 3 más adelante. No deshace un commit de forma selectiva, así que las filas de la versión 3 desaparecen del estado actual y hay que volver a agregarlas si se necesitan. VACUUM no tiene relación, y de hecho eliminaría archivos que time travel necesita.',
				trapEs: 'RESTORE retrocede la tabla completa y agrega un commit. Nunca borra el historial ni deshace un solo commit de forma aislada.',
				docs: ['https://docs.databricks.com/aws/en/delta/history'],
			},
			{
				id: 'm1-a3',
				objective: O1,
				kind: 'scenario',
				stem: 'A team receives daily PDF contracts and raw CSV extracts. The files must be kept as files (not loaded into tables yet), governed with the same Unity Catalog permission model as the team’s tables, and readable by path from both notebooks and SQL.\n\nWhere should the data engineer store these files?',
				options: [
					'In the DBFS root under `/FileStore`, which every workspace user can read by path from notebooks',
					'In a cloud storage container mounted with `dbutils.fs.mount` and read through `/mnt/<name>/...` paths',
					'In a Unity Catalog volume, accessed with paths such as `/Volumes/<catalog>/<schema>/<volume>/...`',
					'In a managed Delta table with a `BINARY` column that holds the bytes of each file next to its path',
				],
				stemEs: 'Un equipo recibe a diario contratos en PDF y extractos CSV sin procesar. Los archivos deben conservarse como archivos (todavía sin cargarlos en tablas), gobernarse con el mismo modelo de permisos de Unity Catalog que las tablas del equipo y poder leerse por ruta tanto desde notebooks como desde SQL.\n\n¿Dónde debe guardar estos archivos el data engineer?',
				optionsEs: [
					'En la raíz de DBFS, bajo `/FileStore`, que cualquier usuario del workspace puede leer por ruta desde notebooks',
					'En un contenedor de almacenamiento en la nube montado con `dbutils.fs.mount` y leído con rutas `/mnt/<name>/...`',
					'En un volumen de Unity Catalog, al que se accede con rutas como `/Volumes/<catalog>/<schema>/<volume>/...`',
					'En una tabla Delta administrada con una columna `BINARY` que guarda los bytes de cada archivo junto a su ruta',
				],
				answer: 2,
				explanation:
					'Volumes are Unity Catalog securables for non-tabular files. Access is granted with Unity Catalog privileges and files are read by `/Volumes/...` path from notebooks and from SQL (for example with `read_files`). The DBFS root and mounts are legacy patterns that Unity Catalog does not govern. Storing raw bytes in a table column is not how files are kept for later ingestion.',
				trap: 'Mounts and DBFS root still “work”, which makes them tempting. But they sit outside Unity Catalog governance, so they fail any requirement that mentions governance.',
				explanationEs:
					'Los volúmenes son objetos protegibles de Unity Catalog para archivos no tabulares. El acceso se otorga con privilegios de Unity Catalog y los archivos se leen por la ruta `/Volumes/...` desde notebooks y desde SQL (por ejemplo con `read_files`). El DBFS root y los mounts son patrones legacy que Unity Catalog no gobierna. Guardar los bytes en una columna de una tabla no es la forma de conservar archivos para ingerirlos después.',
				trapEs: 'Los mounts y el DBFS root todavía “funcionan”, y por eso tientan. Pero quedan fuera de la gobernanza de Unity Catalog, así que no cumplen ningún requisito que mencione gobernanza.',
				docs: ['https://docs.databricks.com/aws/en/volumes/'],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm1-b1',
				objective: O2,
				kind: 'scenario',
				stem: 'A team wants to move an existing notebook from classic compute to serverless compute. The notebook depends on a cluster-scoped init script that installs an OS-level package, and it builds an intermediate result with `sc.parallelize(...)` (Spark RDD API).\n\nWhat should the data engineer expect?',
				options: [
					'The notebook runs unchanged because serverless converts cluster init scripts into environment dependencies automatically',
					'The notebook runs if the init script is attached through a compute policy, because serverless compute applies policy init scripts',
					'Only the RDD call must be removed; cluster-scoped init scripts are supported on serverless notebooks',
					'The notebook must be refactored or stay on classic compute, because serverless supports neither cluster-scoped init scripts nor Spark RDD APIs',
				],
				stemEs: 'Un equipo quiere mover un notebook existente de cómputo clásico a cómputo serverless. El notebook depende de un init script a nivel de clúster que instala un paquete del sistema operativo, y construye un resultado intermedio con `sc.parallelize(...)` (Spark RDD API).\n\n¿Qué debe esperar el data engineer?',
				optionsEs: [
					'El notebook se ejecuta sin cambios, porque serverless convierte automáticamente los init scripts del clúster en dependencias del entorno',
					'El notebook se ejecuta si el init script se asocia mediante una política de cómputo, porque el cómputo serverless aplica los init scripts de las políticas',
					'Solo hay que quitar la llamada a RDD; los init scripts a nivel de clúster son compatibles con los notebooks serverless',
					'El notebook debe refactorizarse o quedarse en cómputo clásico, porque serverless no admite init scripts a nivel de clúster ni las APIs de RDD de Spark',
				],
				answer: 3,
				explanation:
					'Serverless compute only supports Spark Connect APIs, so RDD APIs fail. It does not support compute-scoped init scripts, compute-scoped libraries or compute policies either. Python dependencies go in the notebook environment or in notebook-scoped `%pip` installs. An OS-level package installed by an init script means the notebook stays on classic compute.',
				trap: 'Serverless is the default answer for “no infrastructure to manage”, unless the scenario mentions RDDs, init scripts, cluster libraries, compute policies, instance pools or the Spark UI.',
				explanationEs:
					'El cómputo serverless solo admite las API de Spark Connect, así que las API de RDD fallan. Tampoco admite init scripts, librerías ni políticas a nivel de cómputo. Las dependencias de Python van en el entorno del notebook o en instalaciones `%pip` a nivel de notebook. Un paquete del sistema operativo instalado por un init script obliga a que el notebook siga en cómputo clásico.',
				trapEs: 'Serverless es la respuesta por defecto cuando no se quiere administrar infraestructura, salvo que el escenario mencione RDD, init scripts, librerías de clúster, políticas de cómputo, instance pools o la Spark UI.',
				docs: ['https://docs.databricks.com/aws/en/compute/serverless/limitations'],
			},
			{
				id: 'm1-b2',
				objective: O2,
				kind: 'scenario',
				stem: 'A data scientist in a Unity Catalog-enabled workspace needs an interactive cluster to run R notebooks with the ML runtime on a GPU instance. Only this person will use the cluster.\n\nWhich access mode fits this requirement?',
				options: [
					'Dedicated access mode, assigned to that user',
					'Standard access mode, because it is the recommended mode for Unity Catalog',
					'No isolation shared, because it supports every language',
					'Standard access mode with R enabled through a cluster policy',
				],
				stemEs: 'Un data scientist, en un workspace habilitado para Unity Catalog, necesita un clúster interactivo para ejecutar notebooks de R con el runtime de ML en una instancia con GPU. Solo esta persona usará el clúster.\n\n¿Qué modo de acceso se ajusta a este requisito?',
				optionsEs: [
					'Modo de acceso Dedicated, asignado a ese usuario',
					'Modo de acceso Standard, porque es el modo recomendado para Unity Catalog',
					'No isolation shared, porque admite todos los lenguajes',
					'Modo de acceso Standard con R habilitado mediante una política de clúster',
				],
				answer: 0,
				explanation:
					'Dedicated access mode (assigned to one user or one group) supports Python, SQL, Scala and R and is the mode used with the ML runtime and GPU instances. When access mode is set to Auto, Databricks picks Dedicated in exactly those cases. Standard mode is multi-user and supports Python, SQL and Scala but not R. No isolation shared is a legacy mode and is not governed by Unity Catalog.',
				trap: '“Standard is the Unity Catalog default” is true but irrelevant here: the requirement for R decides the answer.',
				explanationEs:
					'El modo de acceso Dedicated (asignado a un usuario o a un grupo) admite Python, SQL, Scala y R, y es el que se usa con el ML runtime y las instancias con GPU. Cuando el modo de acceso está en Auto, Databricks elige Dedicated justo en esos casos. El modo Standard es multiusuario y admite Python, SQL y Scala, pero no R. No isolation shared es un modo legacy y Unity Catalog no lo gobierna.',
				trapEs: '“Standard es el valor por defecto de Unity Catalog” es cierto, pero aquí no importa: el requisito de R decide la respuesta.',
				docs: [
					'https://docs.databricks.com/aws/en/compute/dedicated-overview',
					'https://docs.databricks.com/aws/en/compute/standard-overview',
				],
			},
			{
				id: 'm1-b3',
				objective: O1,
				kind: 'concept',
				stem: 'Cloud object storage has no native multi-file transactions. How does Delta Lake still provide ACID guarantees on it?',
				options: [
					'Each writer takes an exclusive lock on the table’s Parquet files in cloud storage, and readers wait until it is released',
					'Table data is kept in a proprietary format inside the Databricks control plane, which applies each write as a database transaction',
					'Each write is committed as an ordered entry in the transaction log (`_delta_log`), and readers build snapshots only from that log',
					'Unity Catalog serializes all writes by rejecting any concurrent writer to a table until the writer ahead of it has committed',
				],
				stemEs: 'El almacenamiento de objetos en la nube no tiene transacciones nativas de varios archivos. ¿Cómo logra Delta Lake ofrecer garantías ACID sobre él?',
				optionsEs: [
					'Cada escritor toma un bloqueo exclusivo sobre los archivos Parquet de la tabla en el almacenamiento en la nube, y los lectores esperan hasta que se libera',
					'Los datos de la tabla se guardan en un formato propietario dentro del plano de control de Databricks, que aplica cada escritura como una transacción de base de datos',
					'Cada escritura se confirma como una entrada ordenada en el log de transacciones (`_delta_log`), y los lectores construyen sus snapshots solo a partir de ese log',
					'Unity Catalog serializa todas las escrituras: rechaza a cualquier escritor concurrente de una tabla hasta que el anterior haya confirmado',
				],
				answer: 2,
				explanation:
					'A Delta table is Parquet data files plus a transaction log. A write becomes visible only when its commit is added to the log, and readers resolve which files make up a version from the log, so they always see a complete snapshot. Concurrent writers are handled with optimistic concurrency control. Data stays in open formats in your own storage, and Unity Catalog governs access rather than providing atomicity.',
				trap: 'Unity Catalog governs who can access data. Atomicity and isolation come from the Delta transaction log.',
				explanationEs:
					'Una tabla Delta son archivos de datos Parquet más un transaction log. Una escritura solo es visible cuando su commit se agrega al log, y los lectores determinan a partir del log qué archivos forman una versión, así que siempre ven un snapshot completo. Los escritores simultáneos se manejan con control de concurrencia optimista. Los datos quedan en formatos abiertos en tu propio almacenamiento, y Unity Catalog gobierna el acceso, no aporta la atomicidad.',
				trapEs: 'Unity Catalog gobierna quién puede acceder a los datos. La atomicidad y el aislamiento vienen del transaction log de Delta.',
				docs: ['https://docs.databricks.com/aws/en/lakehouse/acid', 'https://docs.databricks.com/aws/en/delta/'],
			},
		],
	},
];
