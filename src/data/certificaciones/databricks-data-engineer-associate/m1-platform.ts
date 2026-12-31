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
