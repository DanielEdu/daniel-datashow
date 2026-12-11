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
					'Keep the all-purpose cluster and raise its auto-termination to 120 minutes so it shuts down after the nightly runs',
					'Run the notebooks as Lakeflow Jobs tasks on jobs compute (serverless or a classic job cluster) that starts for each run and terminates when it finishes',
					'Convert the all-purpose cluster to a single-node cluster to reduce the number of billed VMs',
					'Attach the notebooks to a pro SQL warehouse so the ETL is billed at SQL warehouse rates',
				],
				answer: 1,
				explanation:
					'Jobs compute is created for a run and terminated when it ends, so you stop paying for idle hours and production runs no longer share resources with analysts. The docs recommend job compute for production jobs and advise against all-purpose compute for them. A longer auto-termination still leaves one shared, always-busy cluster. A single node cannot scale the ETL and is still shared. SQL warehouses run SQL, not Python notebook ETL.',
				trap: 'Tuning auto-termination does not fix mixing production jobs with interactive work. The right answer changes the compute type.',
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
					'The table matches version 1: the deleted rows are back, the rows appended in version 3 are no longer in the table, and the restore is recorded as a new version 4',
					'Versions 2 and 3 are removed from the history, so the latest version of the table becomes version 1',
					'Only the rows removed by the DELETE are re-inserted; the rows appended in version 3 are kept',
					'The command fails because RESTORE requires running VACUUM on the table first',
				],
				answer: 0,
				explanation:
					'RESTORE sets the whole table back to the state of the target version and writes that as a new commit, so the history (versions 2 and 3) is preserved and you could still read or restore version 3 later. It is not a selective undo of one commit, so the rows from version 3 are gone from the current state and must be re-appended if needed. VACUUM is unrelated, and it would actually remove files that time travel needs.',
				trap: 'RESTORE rewinds the entire table and adds a commit. It never deletes history and never undoes a single commit in isolation.',
				docs: ['https://docs.databricks.com/aws/en/delta/history'],
			},
			{
				id: 'm1-a3',
				objective: O1,
				kind: 'scenario',
				stem: 'A team receives daily PDF contracts and raw CSV extracts. The files must be kept as files (not loaded into tables yet), governed with the same Unity Catalog permission model as the team’s tables, and readable by path from both notebooks and SQL.\n\nWhere should the data engineer store these files?',
				options: [
					'In the DBFS root under `/FileStore`, which every workspace user can read',
					'In a cloud storage container mounted with `dbutils.fs.mount`',
					'In a Unity Catalog volume, accessed with paths such as `/Volumes/<catalog>/<schema>/<volume>/...`',
					'In a managed Delta table with a `BINARY` column that holds the bytes of each file',
				],
				answer: 2,
				explanation:
					'Volumes are Unity Catalog securables for non-tabular files. Access is granted with Unity Catalog privileges and files are read by `/Volumes/...` path from notebooks and from SQL (for example with `read_files`). The DBFS root and mounts are legacy patterns that Unity Catalog does not govern. Storing raw bytes in a table column is not how files are kept for later ingestion.',
				trap: 'Mounts and DBFS root still “work”, which makes them tempting. But they sit outside Unity Catalog governance, so they fail any requirement that mentions governance.',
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
					'The notebook runs if the init script is attached through a compute policy, because serverless honors compute policies',
					'Only the RDD call must be removed; cluster-scoped init scripts are supported on serverless notebooks',
					'The notebook must be refactored or stay on classic compute, because serverless supports neither cluster-scoped init scripts nor Spark RDD APIs',
				],
				answer: 3,
				explanation:
					'Serverless compute only supports Spark Connect APIs, so RDD APIs fail. It does not support compute-scoped init scripts, compute-scoped libraries or compute policies either. Python dependencies go in the notebook environment or in notebook-scoped `%pip` installs. An OS-level package installed by an init script means the notebook stays on classic compute.',
				trap: 'Serverless is the default answer for “no infrastructure to manage”, unless the scenario mentions RDDs, init scripts, cluster libraries, compute policies, instance pools or the Spark UI.',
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
					'It locks the table’s Parquet files in cloud storage until each writer finishes',
					'It stores table data in a proprietary format inside the Databricks control plane',
					'Each write is committed as an ordered entry in the table’s transaction log (`_delta_log`), and readers build a consistent snapshot from that log, so partial writes are never visible',
					'Unity Catalog serializes writes by rejecting any concurrent writer to the same table',
				],
				answer: 2,
				explanation:
					'A Delta table is Parquet data files plus a transaction log. A write becomes visible only when its commit is added to the log, and readers resolve which files make up a version from the log, so they always see a complete snapshot. Concurrent writers are handled with optimistic concurrency control. Data stays in open formats in your own storage, and Unity Catalog governs access rather than providing atomicity.',
				trap: 'Unity Catalog governs who can access data. Atomicity and isolation come from the Delta transaction log.',
				docs: ['https://docs.databricks.com/aws/en/lakehouse/acid', 'https://docs.databricks.com/aws/en/delta/'],
			},
		],
	},
];
