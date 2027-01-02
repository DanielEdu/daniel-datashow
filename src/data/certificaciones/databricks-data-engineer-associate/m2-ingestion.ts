import type { QuestionRound } from '../types';

const O1 =
	'Enable and detail data ingestion patterns, including batch, streaming, and incremental loading, and import data from sources such as local files, Lakeflow Connect standard connectors, and Lakeflow Connect managed connectors.';
const O2 =
	'Use the COPY INTO command to incrementally load files from cloud object storage (ADLS/S3/GCS) into Unity Catalog-governed tables.';
const O3 =
	'Use Auto Loader with schema enforcement and schema evolution in batch modes (for example, directory listing or file notification) to land data into Unity Catalog-governed tables.';
const O4 =
	'Configure Lakeflow Connect to reliably ingest data from diverse enterprise sources into Unity Catalog-governed tables.';
const O5 =
	'Use JDBC/ODBC or REST clients in notebooks to land data into cloud storage or directly into Unity Catalog-governed tables, usually orchestrated and scheduled with Lakeflow Jobs.';
const O6 =
	'Prioritize between Auto Loader, Lakeflow Connect (standard and managed connectors), partner connectors, and other ingestion methods based on technical requirements such as data volume, ingestion frequency, data types, and governance needs with Unity Catalog.';
const O7 =
	'Ingest semi-structured and unstructured data (for example, JSON and nested data) via Lakeflow Connect and other managed connectors into Unity Catalog-governed Delta tables.';

export const m2: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm2-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'Partner systems drop JSON files into an S3 location continuously throughout the day. The analytics team only needs the bronze table refreshed once an hour, wants each file processed exactly once, and wants to avoid paying for a cluster that runs 24 hours a day.\n\nWhich approach should the data engineer use?',
				options: [
					'A continuous streaming job that reads the S3 location with `trigger(processingTime="1 hour")` and never stops',
					'An Auto Loader (`cloudFiles`) stream with `trigger(availableNow=True)` and a checkpoint, run hourly by a Lakeflow Jobs schedule',
					'A notebook that lists the S3 location every hour and overwrites the bronze table with `spark.read.json`',
					'A managed Lakeflow Connect connector that is configured on the S3 bucket with an ingestion gateway',
				],
				stemEs: 'Los sistemas de los socios dejan archivos JSON en una ubicación de S3 de forma continua durante todo el día. El equipo de analítica solo necesita que la tabla bronze se actualice una vez por hora, quiere que cada archivo se procese exactamente una vez y quiere evitar pagar por un clúster encendido las 24 horas.\n\n¿Qué enfoque debe usar el data engineer?',
				optionsEs: [
					'Un job de streaming continuo que lee la ubicación de S3 con `trigger(processingTime="1 hour")` y nunca se detiene',
					'Un stream de Auto Loader (`cloudFiles`) con `trigger(availableNow=True)` y un checkpoint, ejecutado cada hora con una programación de Lakeflow Jobs',
					'Un notebook que lista la ubicación de S3 cada hora y sobrescribe la tabla bronze con `spark.read.json`',
					'Un conector administrado de Lakeflow Connect configurado sobre el bucket de S3 con un ingestion gateway',
				],
				answer: 1,
				explanation:
					'Auto Loader with `availableNow` is incremental batch: each run processes only files that arrived since the last run (tracked by the checkpoint) and then stops, so compute is billed only while it runs. The always-on stream keeps a cluster up all day even though the requirement is hourly. Overwriting with `spark.read.json` reprocesses everything on each run and does not give exactly-once tracking. Ingestion gateways belong to the managed database connectors, not to files in object storage.',
				trap: 'Incremental does not mean continuous. `availableNow` gives incremental processing with batch-style cost.',
				explanationEs:
					'Auto Loader con `availableNow` es batch incremental: cada ejecución procesa solo los archivos que llegaron desde la anterior (según el checkpoint) y luego se detiene, así que el cómputo se cobra solo mientras corre. El stream siempre activo mantiene un clúster encendido todo el día aunque el requisito es cada hora. Sobrescribir con `spark.read.json` reprocesa todo en cada ejecución y no ofrece un seguimiento exactly-once. Los ingestion gateways pertenecen a los conectores administrados de bases de datos, no a los archivos en object storage.',
				trapEs: 'Incremental no significa continuo. `availableNow` da procesamiento incremental con costo de tipo batch.',
				docs: [
					'https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/',
					'https://docs.databricks.com/aws/en/ingestion/overview',
				],
			},
			{
				id: 'm2-a2',
				objective: O2,
				kind: 'code',
				stem: 'On Monday the command below loaded `a.csv` and `b.csv` from the landing volume. On Tuesday the source system replaced `b.csv` in place with a corrected version (same file name) and also added a new file, `c.csv`. The same command is run again.\n\nWhich result is expected?',
				code: {
					lang: 'sql',
					src: `COPY INTO main.bronze.orders
FROM '/Volumes/main/raw/landing/orders/'
FILEFORMAT = CSV
FORMAT_OPTIONS ('header' = 'true')
COPY_OPTIONS ('mergeSchema' = 'true');`,
				},
				options: [
					'The command fails because the contents of `b.csv` changed since it was loaded',
					'`b.csv` and `c.csv` are loaded and the table now holds two versions of the `b.csv` rows',
					'All three files are reloaded and the table is replaced with their contents',
					'Only `c.csv` is loaded; `b.csv` is skipped because a file with that name was already loaded',
				],
				stemEs: 'El lunes, el comando de abajo cargó `a.csv` y `b.csv` desde el volumen de aterrizaje. El martes, el sistema de origen reemplazó `b.csv` en el mismo lugar por una versión corregida (mismo nombre de archivo) y además agregó un archivo nuevo, `c.csv`. Se vuelve a ejecutar el mismo comando.\n\n¿Qué resultado se espera?',
				optionsEs: [
					'El comando falla porque el contenido de `b.csv` cambió desde que se cargó',
					'Se cargan `b.csv` y `c.csv`, y la tabla queda con dos versiones de las filas de `b.csv`',
					'Se recargan los tres archivos y la tabla se reemplaza con su contenido',
					'Solo se carga `c.csv`; `b.csv` se omite porque ya se había cargado un archivo con ese nombre',
				],
				answer: 3,
				explanation:
					'COPY INTO is idempotent: it tracks which files were loaded and skips them on later runs, even if their content changed. Only the new file `c.csv` is ingested. To pick up the corrected `b.csv` you would need `COPY_OPTIONS (\'force\' = \'true\')`, which disables idempotency and would also reload `a.csv`, creating duplicates unless the table is handled first. `mergeSchema` only controls schema evolution and has no effect on file tracking.',
				trap: 'COPY INTO identifies files by what it has already loaded, not by their content. A rewritten file with the same name is skipped.',
				explanationEs:
					'COPY INTO es idempotente: lleva registro de los archivos cargados y los omite en las ejecuciones siguientes, aunque su contenido haya cambiado. Solo se ingiere el archivo nuevo `c.csv`. Para tomar el `b.csv` corregido necesitarías `COPY_OPTIONS (\'force\' = \'true\')`, que desactiva la idempotencia y también volvería a cargar `a.csv`, con duplicados si antes no se trata la tabla. `mergeSchema` solo controla la evolución del esquema y no influye en el registro de archivos.',
				trapEs: 'COPY INTO identifica los archivos por lo que ya cargó, no por su contenido. Un archivo reescrito con el mismo nombre se omite.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into'],
			},
			{
				id: 'm2-a3',
				objective: O3,
				kind: 'code',
				stem: 'The stream below ingests JSON files and has run for weeks. No explicit schema is provided. Today the upstream team starts writing a new field, `discount`, in the files.\n\nWhat happens when the stream next processes these files?',
				code: {
					lang: 'python',
					src: `(spark.readStream.format("cloudFiles")
  .option("cloudFiles.format", "json")
  .option("cloudFiles.schemaLocation", "/Volumes/main/raw/_chk/sales_schema")
  .load("/Volumes/main/raw/landing/sales/")
  .writeStream
  .option("checkpointLocation", "/Volumes/main/raw/_chk/sales")
  .option("mergeSchema", "true")
  .toTable("main.bronze.sales"))`,
				},
				options: [
					'The stream fails after adding `discount` to the stored schema, and includes it once restarted',
					'The stream keeps running and silently drops the new field, because the inferred schema stays fixed after the first run',
					'The stream keeps running, leaves the table schema as it is and writes the new field to `_rescued_data` only',
					'The stream stops with an error and cannot be restarted until it is pointed at a new, empty `schemaLocation`',
				],
				stemEs: 'El stream de abajo ingiere archivos JSON y lleva semanas ejecutándose. No se indica un esquema explícito. Hoy el equipo de origen empieza a escribir un campo nuevo, `discount`, en los archivos.\n\n¿Qué ocurre cuando el stream procesa estos archivos?',
				optionsEs: [
					'El stream falla después de agregar `discount` al esquema guardado, y lo incluye una vez reiniciado',
					'El stream sigue ejecutándose y descarta el campo nuevo sin avisar, porque el esquema inferido queda fijo tras la primera ejecución',
					'El stream sigue ejecutándose, deja el esquema de la tabla como está y escribe el campo nuevo solo en `_rescued_data`',
					'El stream se detiene con un error y no se puede reiniciar hasta que se le indique un `schemaLocation` nuevo y vacío',
				],
				answer: 0,
				explanation:
					'With no schema provided, `cloudFiles.schemaEvolutionMode` defaults to `addNewColumns`. Auto Loader updates the schema stored in `schemaLocation` and then fails the batch with an `UnknownFieldException`; on restart it picks up the evolved schema. Dropping silently describes `none`, and routing new data to `_rescued_data` without failing describes `rescue`. A new schema location is not required.',
				trap: 'The default `addNewColumns` fails once by design. Use Lakeflow Jobs retries to restart it automatically, or choose `rescue` if the stream must never stop.',
				explanationEs:
					'Si no se da un esquema, `cloudFiles.schemaEvolutionMode` usa `addNewColumns` por defecto. Auto Loader actualiza el esquema guardado en `schemaLocation` y luego hace fallar el batch con una `UnknownFieldException`; al reiniciar toma el esquema ya evolucionado. Descartar en silencio describe a `none`, y enviar los datos nuevos a `_rescued_data` sin fallar describe a `rescue`. No hace falta una nueva ubicación de esquema.',
				trapEs: 'El valor por defecto `addNewColumns` falla una vez por diseño. Usa los reintentos de Lakeflow Jobs para reiniciarlo automáticamente, o elige `rescue` si el stream nunca debe detenerse.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema'],
			},
			{
				id: 'm2-a4',
				objective: O4,
				kind: 'scenario',
				stem: 'A company wants to replicate a SQL Server database into Unity Catalog with a Lakeflow Connect managed connector. The DBA warns that the source truncates its change logs frequently, so ingestion must not miss changes between pipeline runs.\n\nWhich component of the managed connector addresses this requirement?',
				options: [
					'The serverless ingestion pipeline, which reads the change logs directly from the source each time a scheduled update is triggered',
					'The Unity Catalog connection, which stores the source credentials and buffers the change logs until the pipeline next reads them',
					'The ingestion gateway, which runs continuously and captures snapshots and change logs before the source truncates them',
					'The destination streaming table, which keeps its own copy of the source change log and replays it on refresh',
				],
				stemEs: 'Una empresa quiere replicar una base de datos SQL Server en Unity Catalog con un conector administrado de Lakeflow Connect. El DBA advierte que el origen trunca sus logs de cambios con frecuencia, así que la ingesta no debe perder cambios entre ejecuciones del pipeline.\n\n¿Qué componente del conector administrado resuelve este requisito?',
				optionsEs: [
					'El pipeline de ingesta serverless, que lee los logs de cambios directamente del origen cada vez que se dispara una actualización programada',
					'La conexión de Unity Catalog, que guarda las credenciales del origen y retiene los logs de cambios hasta que el pipeline los vuelve a leer',
					'El ingestion gateway, que se ejecuta de forma continua y captura los snapshots y los logs de cambios antes de que el origen los trunque',
					'La streaming table de destino, que conserva su propia copia del log de cambios del origen y la reproduce al actualizarse',
				],
				answer: 2,
				explanation:
					'For database connectors, the ingestion gateway runs on classic compute continuously, extracts snapshots and change logs from the source and stages them in a Unity Catalog volume, so changes survive log truncation. The ingestion pipeline (serverless) then applies the staged data to the destination tables on its schedule. The connection only holds how to reach the source and the credentials. A streaming table is the destination, not a log buffer.',
				trap: 'The pipeline is what you schedule, but the gateway is what protects you from source log truncation.',
				explanationEs:
					'En los conectores de bases de datos, el ingestion gateway se ejecuta de forma continua en cómputo clásico, extrae snapshots y change logs del origen y los deja en staging en un volumen de Unity Catalog, así que los cambios sobreviven al truncado del log. Después, el ingestion pipeline (serverless) aplica esos datos a las tablas de destino según su programación. La conexión solo guarda cómo llegar al origen y las credenciales. Una streaming table es el destino, no un buffer del log.',
				trapEs: 'Lo que programas es el pipeline, pero lo que te protege del truncado del log en el origen es el gateway.',
				docs: [
					'https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/',
					'https://docs.databricks.com/aws/en/ingestion/overview',
				],
			},
			{
				id: 'm2-a5',
				objective: O5,
				kind: 'scenario',
				stem: 'A vendor exposes order data only through a REST API that requires a bearer token. The team wants the data in a bronze Delta table every night and does not want the token visible in notebook code or version control.\n\nWhich solution meets these requirements?',
				options: [
					'A notebook that keeps the token in a widget default value, calls the API and writes the table, run by a scheduled Lakeflow Job',
					'A notebook that reads the token with `dbutils.secrets.get`, calls the API and writes the table, run by a scheduled Lakeflow Job',
					'A COPY INTO statement that reads from the API’s HTTPS URL into the bronze table, scheduled nightly on a SQL warehouse',
					'A Lakeflow Connect managed connector with a Unity Catalog connection, because any REST API can be ingested that way',
				],
				stemEs: 'Un proveedor expone los datos de pedidos solo mediante una API REST que exige un bearer token. El equipo quiere los datos en una tabla Delta bronze cada noche y no quiere que el token sea visible en el código del notebook ni en el control de versiones.\n\n¿Qué solución cumple estos requisitos?',
				optionsEs: [
					'Un notebook que guarda el token en el valor por defecto de un widget, llama a la API y escribe la tabla, ejecutado por un Lakeflow Job programado',
					'Un notebook que lee el token con `dbutils.secrets.get`, llama a la API y escribe la tabla, ejecutado por un Lakeflow Job programado',
					'Una sentencia COPY INTO que lee de la URL HTTPS de la API hacia la tabla bronze, programada cada noche en un SQL warehouse',
					'Un conector administrado de Lakeflow Connect con una conexión de Unity Catalog, porque cualquier API REST se puede ingerir de esa forma',
				],
				answer: 1,
				explanation:
					'A custom REST source is a notebook job: get credentials from a secret scope with `dbutils.secrets.get`, call the API, write to a Delta table, and let Lakeflow Jobs schedule and retry it. A widget default value or a hard-coded token is visible in the notebook. COPY INTO loads files from storage and cannot call a REST endpoint. Managed connectors cover specific sources (for example Salesforce, SQL Server, Kafka), not arbitrary REST APIs.',
				trap: 'Secrets are retrieved at runtime with `dbutils.secrets.get`. Widgets, variables and environment settings in code are not secret stores.',
				explanationEs:
					'Un origen REST propio es un job con un notebook: obtén las credenciales de un secret scope con `dbutils.secrets.get`, llama a la API, escribe en una tabla Delta y deja que Lakeflow Jobs lo programe y lo reintente. El valor por defecto de un widget o un token escrito en el código queda visible en el notebook. COPY INTO carga archivos desde el almacenamiento y no puede llamar a un endpoint REST. Los conectores administrados cubren orígenes específicos (por ejemplo Salesforce, SQL Server, Kafka), no cualquier API REST.',
				trapEs: 'Los secretos se obtienen en tiempo de ejecución con `dbutils.secrets.get`. Los widgets, las variables y la configuración del entorno en el código no son almacenes de secretos.',
				docs: [
					'https://docs.databricks.com/aws/en/security/secrets/',
					'https://docs.databricks.com/aws/en/jobs/',
				],
			},
			{
				id: 'm2-a6',
				objective: O6,
				kind: 'scenario',
				stem: 'A sales operations team needs Salesforce objects available as Unity Catalog tables, refreshed daily with incremental updates. The team has no data engineers, does not want to write or maintain ingestion code, and requires that credentials and access be governed in Unity Catalog.\n\nWhich option should be chosen?',
				options: [
					'A Lakeflow Connect managed connector for Salesforce, using a Unity Catalog connection and a scheduled ingestion pipeline',
					'A notebook that calls the Salesforce REST API with `requests` and appends changed records to a table, scheduled in a job',
					'Auto Loader reading CSV exports that an analyst downloads manually every morning',
					'COPY INTO from the Salesforce hostname using `FILEFORMAT = JSON`',
				],
				stemEs: 'Un equipo de operaciones de ventas necesita los objetos de Salesforce disponibles como tablas de Unity Catalog, actualizados a diario de forma incremental. El equipo no tiene data engineers, no quiere escribir ni mantener código de ingesta y exige que las credenciales y el acceso se gobiernen en Unity Catalog.\n\n¿Qué opción se debe elegir?',
				optionsEs: [
					'Un conector administrado de Lakeflow Connect para Salesforce, con una conexión de Unity Catalog y un pipeline de ingesta programado',
					'Un notebook que llama a la API REST de Salesforce con `requests` y agrega los registros modificados a una tabla, programado en un job',
					'Auto Loader leyendo exportaciones CSV que un analista descarga a mano cada mañana',
					'COPY INTO desde el hostname de Salesforce usando `FILEFORMAT = JSON`',
				],
				answer: 0,
				explanation:
					'Salesforce is a managed SaaS connector: Databricks operates the ingestion, handles incremental updates, stores the credentials in a Unity Catalog connection, and lands streaming tables. A custom notebook works but adds code to build and maintain, which the team does not want. Manual exports plus Auto Loader are not automated. COPY INTO reads files from storage, not from an application endpoint.',
				trap: 'When the source is a supported SaaS app and the requirement is low code, the managed connector wins over custom code.',
				explanationEs:
					'Salesforce es un conector SaaS administrado: Databricks opera la ingesta, maneja las actualizaciones incrementales, guarda las credenciales en una conexión de Unity Catalog y deja los datos en streaming tables. Un notebook propio funciona, pero agrega código que construir y mantener, y el equipo no quiere eso. Las exportaciones manuales con Auto Loader no están automatizadas. COPY INTO lee archivos del almacenamiento, no de un endpoint de una aplicación.',
				trapEs: 'Cuando el origen es una app SaaS compatible y se pide poco código, el conector administrado le gana al código propio.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/overview'],
			},
			{
				id: 'm2-a7',
				objective: O7,
				kind: 'code',
				stem: 'A data engineer stores event payloads as VARIANT and runs the query below.\n\nWhat does it return?',
				code: {
					lang: 'sql',
					src: `WITH e AS (
  SELECT parse_json(
    '{"order":{"id":7,"items":[{"sku":"A1","qty":2},{"sku":"B9","qty":1}]}}'
  ) AS raw
)
SELECT raw:order.items[1].sku::string AS sku,
       raw:order.id::int AS order_id
FROM e;`,
				},
				options: [
					'One row: `sku = A1`, `order_id = 7`',
					'One row with NULL in both columns, because `:` paths only work on STRUCT columns',
					'An error, because VARIANT requires `variant_get` for nested fields',
					'One row: `sku = B9`, `order_id = 7`',
				],
				stemEs: 'Un data engineer guarda los payloads de eventos como VARIANT y ejecuta la consulta de abajo.\n\n¿Qué devuelve?',
				optionsEs: [
					'Una fila: `sku = A1`, `order_id = 7`',
					'Una fila con NULL en ambas columnas, porque las rutas con `:` solo funcionan en columnas STRUCT',
					'Un error, porque VARIANT exige `variant_get` para los campos anidados',
					'Una fila: `sku = B9`, `order_id = 7`',
				],
				answer: 3,
				explanation:
					'`parse_json` returns a VARIANT, `:` navigates nested fields with dot notation, array indexes start at 0 (so `[1]` is the second item, `B9`), and `::` casts the result to a SQL type. `variant_get` is an alternative, not a requirement. `:` paths are exactly how VARIANT fields are read.',
				trap: 'Array positions in a VARIANT path are 0-based, and the cast with `::` is what gives you a typed column.',
				explanationEs:
					'`parse_json` devuelve un VARIANT, `:` navega los campos anidados con notación de puntos, los índices de los arrays empiezan en 0 (así que `[1]` es el segundo elemento, `B9`) y `::` convierte el resultado a un tipo SQL. `variant_get` es una alternativa, no un requisito. Las rutas con `:` son justamente la forma de leer campos VARIANT.',
				trapEs: 'Las posiciones de un array en una ruta VARIANT empiezan en 0, y la conversión con `::` es lo que te da una columna con tipo.',
				docs: ['https://docs.databricks.com/aws/en/semi-structured/variant'],
			},
			{
				id: 'm2-a8',
				objective: O3,
				kind: 'scenario',
				stem: 'An Auto Loader stream ingests JSON order files. All columns arrive as `STRING` in the bronze table, including `amount` and `order_date`, which analysts need typed correctly. The files contain a nested `tags` map that should be kept as `map<string,string>`. The team does not want to hand-write the full schema.\n\nWhat should the data engineer do?',
				options: [
					'Add `.option("mergeSchema", "true")` to the writeStream so that Spark infers the numeric, date and map types',
					'Remove `cloudFiles.schemaLocation`, because a stored schema forces every JSON column to be read as a string',
					'Enable `cloudFiles.inferColumnTypes` and pin specific types with `cloudFiles.schemaHints`',
					'Set `cloudFiles.schemaEvolutionMode` to `rescue`, so each column keeps the type it has in the JSON files',
				],
				stemEs: 'Un stream de Auto Loader ingiere archivos JSON de pedidos. Todas las columnas llegan como `STRING` a la tabla bronze, incluidas `amount` y `order_date`, que los analistas necesitan con el tipo correcto. Los archivos contienen un mapa anidado `tags` que debe conservarse como `map<string,string>`. El equipo no quiere escribir a mano el esquema completo.\n\n¿Qué debe hacer el data engineer?',
				optionsEs: [
					'Agregar `.option("mergeSchema", "true")` al writeStream para que Spark infiera los tipos numéricos, de fecha y de mapa',
					'Quitar `cloudFiles.schemaLocation`, porque un esquema guardado obliga a leer todas las columnas JSON como string',
					'Activar `cloudFiles.inferColumnTypes` y fijar tipos específicos con `cloudFiles.schemaHints`',
					'Poner `cloudFiles.schemaEvolutionMode` en `rescue`, para que cada columna conserve el tipo que tiene en los archivos JSON',
				],
				answer: 2,
				explanation:
					'For JSON, CSV and XML, Auto Loader infers every column as string unless `cloudFiles.inferColumnTypes` is enabled. `cloudFiles.schemaHints` then pins the types that inference cannot determine, such as maps, without a full schema. `mergeSchema` on the write does not change how the source is inferred. `schemaLocation` is what enables inference and evolution, so removing it would be wrong. `rescue` controls what happens with new columns, not the types of existing ones.',
				trap: 'All-string columns from JSON or CSV in Auto Loader is the default. The cure is `inferColumnTypes` plus `schemaHints`, not an evolution mode.',
				explanationEs:
					'Para JSON, CSV y XML, Auto Loader infiere todas las columnas como string salvo que se active `cloudFiles.inferColumnTypes`. Luego `cloudFiles.schemaHints` fija los tipos que la inferencia no puede determinar, como los maps, sin escribir el esquema completo. `mergeSchema` en la escritura no cambia cómo se infiere el origen. `schemaLocation` es lo que habilita la inferencia y la evolución, así que quitarlo sería un error. `rescue` controla qué pasa con las columnas nuevas, no los tipos de las existentes.',
				trapEs: 'Que todas las columnas de JSON o CSV salgan como string es el comportamiento por defecto de Auto Loader. Se corrige con `inferColumnTypes` más `schemaHints`, no con un modo de evolución.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema'],
			},
			{
				id: 'm2-a9',
				objective: O1,
				kind: 'concept',
				stem: 'Which statement about uploading local files through the Databricks UI ("Create or modify a table from file upload") is correct?',
				options: [
					'It is a Lakeflow Connect managed connector that incrementally ingests new files from a local folder',
					'It accepts files of any size, because the browser streams them to cloud storage before the table is built',
					'It creates or overwrites a managed Delta table and is meant for small, ad hoc loads',
					'It keeps the uploaded files and appends only the new rows each time the same file name is uploaded again',
				],
				stemEs: '¿Qué afirmación es correcta sobre la carga de archivos locales desde la interfaz de Databricks ("Create or modify a table from file upload")?',
				optionsEs: [
					'Es un conector administrado de Lakeflow Connect que ingiere de forma incremental los archivos nuevos de una carpeta local',
					'Acepta archivos de cualquier tamaño, porque el navegador los transmite al almacenamiento en la nube antes de construir la tabla',
					'Crea o sobrescribe una tabla Delta administrada y está pensada para cargas pequeñas y puntuales',
					'Conserva los archivos subidos y agrega solo las filas nuevas cada vez que se sube otra vez el mismo nombre de archivo',
				],
				answer: 2,
				explanation:
					'The upload UI accepts a limited number of files (up to 10, under 2 GB) in formats such as CSV, TSV, JSON, Avro, Parquet, Excel and text, and creates or overwrites a managed Delta table. It is meant for ad hoc loads. It is not a Lakeflow Connect connector and it is not incremental.',
				trap: 'Manual upload is a one-off tool. Recurring or incremental requirements point to Auto Loader, COPY INTO or a connector.',
				explanationEs:
					'La interfaz de carga acepta un número limitado de archivos (hasta 10, de menos de 2 GB) en formatos como CSV, TSV, JSON, Avro, Parquet, Excel y texto, y crea o sobrescribe una tabla Delta administrada. Está pensada para cargas ad hoc. No es un conector de Lakeflow Connect ni es incremental.',
				trapEs: 'La carga manual es una herramienta de una sola vez. Los requisitos recurrentes o incrementales apuntan a Auto Loader, COPY INTO o un conector.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/file-upload/'],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm2-b1',
				objective: O3,
				kind: 'scenario',
				stem: 'An Auto Loader job ingests from a bucket that now holds tens of millions of files in deeply nested folders. Each run spends most of its time listing the directory tree, and listing API costs are rising. The workspace uses Unity Catalog and the external location can be configured by the team.\n\nWhich change should the data engineer make?',
				options: [
					'Switch to file notification mode using file events (`cloudFiles.useManagedFileEvents`) on the external location',
					'Replace Auto Loader with a scheduled `COPY INTO`, which loads new files without having to list the source folders',
					'Increase `spark.sql.shuffle.partitions` and add workers, so the directory tree is listed in parallel at a lower cost',
					'Set `cloudFiles.schemaEvolutionMode` to `none` to stop scanning the folders for new columns',
				],
				stemEs: 'Un job de Auto Loader ingiere desde un bucket que ya tiene decenas de millones de archivos en carpetas muy anidadas. Cada ejecución pasa la mayor parte del tiempo listando el árbol de directorios, y los costos de la API de listado están subiendo. El workspace usa Unity Catalog y el equipo puede configurar la ubicación externa.\n\n¿Qué cambio debe hacer el data engineer?',
				optionsEs: [
					'Pasar al modo de notificación de archivos con file events (`cloudFiles.useManagedFileEvents`) en la ubicación externa',
					'Reemplazar Auto Loader por un `COPY INTO` programado, que carga archivos nuevos sin tener que listar las carpetas de origen',
					'Aumentar `spark.sql.shuffle.partitions` y agregar workers, para que el árbol de directorios se liste en paralelo a menor costo',
					'Poner `cloudFiles.schemaEvolutionMode` en `none` para dejar de revisar las carpetas en busca de columnas nuevas',
				],
				answer: 0,
				explanation:
					'Directory listing (the default) has to list the source path to find new files, which becomes slow and costly at this scale. File notification mode with file events lets Unity Catalog track new files through cloud notifications, and it is the option the docs recommend for large sources. COPY INTO also has to discover files and scales worse than Auto Loader. Shuffle partitions affect shuffles, not file discovery. The evolution mode concerns schema handling, not discovery.',
				trap: 'Slow or costly file discovery is a discovery-mode problem (directory listing vs file notification), not a schema or Spark tuning problem.',
				explanationEs:
					'El directory listing (por defecto) tiene que listar la ruta de origen para encontrar archivos nuevos, y a esta escala se vuelve lento y costoso. El modo file notification con file events permite que Unity Catalog detecte los archivos nuevos mediante notificaciones de la nube, y es la opción que la documentación recomienda para orígenes grandes. COPY INTO también tiene que descubrir los archivos y escala peor que Auto Loader. Las shuffle partitions afectan los shuffles, no el descubrimiento de archivos. El modo de evolución se ocupa del esquema, no del descubrimiento.',
				trapEs: 'Un descubrimiento de archivos lento o costoso es un problema del modo de descubrimiento (directory listing o file notification), no del esquema ni del tuning de Spark.',
				docs: [
					'https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/file-detection-modes',
					'https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/',
				],
			},
			{
				id: 'm2-b2',
				objective: O2,
				kind: 'scenario',
				stem: 'A SQL-only analyst receives a few thousand CSV files per month in a volume, one folder with files named `sales_YYYY-MM-DD.csv`. Occasionally the vendor adds a new column. The analyst wants to load only the December 2026 files, with the header row handled, letting the table schema evolve.\n\nWhich statement meets these requirements?',
				options: [
					'`COPY INTO t FROM \'/Volumes/main/raw/sales/\' FILEFORMAT = CSV FILES = (\'sales_2026-12-*.csv\') FORMAT_OPTIONS (\'header\' = \'true\', \'mergeSchema\' = \'true\')`',
					'`COPY INTO t FROM \'/Volumes/main/raw/sales/\' FILEFORMAT = CSV PATTERN = \'sales_2026-12-*.csv\' FORMAT_OPTIONS (\'mergeSchema\' = \'true\') COPY_OPTIONS (\'header\' = \'true\', \'force\' = \'true\')`',
					'`COPY INTO t FROM \'/Volumes/main/raw/sales/\' FILEFORMAT = CSV PATTERN = \'sales_2026-12-*.csv\' FORMAT_OPTIONS (\'header\' = \'true\', \'mergeSchema\' = \'true\') COPY_OPTIONS (\'mergeSchema\' = \'true\')`',
					'`COPY INTO t FROM \'/Volumes/main/raw/sales/\' FILEFORMAT = CSV PATTERN = \'sales_2026-12-*.csv\' FILES = (\'sales_2026-12-01.csv\')`',
				],
				stemEs: 'Un analista que solo usa SQL recibe unos miles de archivos CSV al mes en un volumen, en una carpeta con archivos llamados `sales_YYYY-MM-DD.csv`. De vez en cuando el proveedor agrega una columna nueva. El analista quiere cargar solo los archivos de diciembre de 2026, tratando bien la fila de encabezado y dejando que el esquema de la tabla evolucione.\n\n¿Qué sentencia cumple estos requisitos?',
				answer: 2,
				explanation:
					'`PATTERN` takes a glob to select files, `FORMAT_OPTIONS` carries reader options such as `header`, and `COPY_OPTIONS (\'mergeSchema\' = \'true\')` lets the table schema evolve. `FILES` expects explicit file names, not a glob, and `mergeSchema` in `FORMAT_OPTIONS` alone only merges the schemas of the source files without evolving the table. `header` does not belong in `COPY_OPTIONS`, and `force` would reload files and break idempotency. `PATTERN` and `FILES` cannot be used together.',
				trap: 'Know which clause owns which option: `FORMAT_OPTIONS` configures how files are read (including merging their schemas), `COPY_OPTIONS` controls the table (`mergeSchema` to evolve it, `force`), and `PATTERN` excludes `FILES`.',
				explanationEs:
					'`PATTERN` recibe un glob para seleccionar archivos, `FORMAT_OPTIONS` lleva opciones de lectura como `header`, y `COPY_OPTIONS (\'mergeSchema\' = \'true\')` permite que evolucione el esquema de la tabla. `FILES` espera nombres de archivo explícitos, no un glob, y `mergeSchema` solo en `FORMAT_OPTIONS` únicamente combina los esquemas de los archivos de origen sin evolucionar la tabla. `header` no va en `COPY_OPTIONS`, y `force` volvería a cargar archivos y rompería la idempotencia. `PATTERN` y `FILES` no se pueden usar juntos.',
				trapEs: 'Aprende qué cláusula lleva cada opción: `FORMAT_OPTIONS` configura cómo se leen los archivos (incluida la combinación de sus esquemas), `COPY_OPTIONS` controla la tabla (`mergeSchema` para evolucionarla, `force`), y `PATTERN` excluye a `FILES`.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/delta-copy-into'],
			},
			{
				id: 'm2-b3',
				objective: O3,
				kind: 'concept',
				stem: 'A team ingests JSON with Auto Loader into a table consumed by a downstream job that expects a fixed set of columns. Upstream producers sometimes add fields. The stream must keep running without failures, the table schema must stay unchanged, and no data from the new fields may be lost.\n\nWhich `cloudFiles.schemaEvolutionMode` should be used?',
				options: [
					'`addNewColumns`, because it adds the new fields to the table and keeps processing without interruption',
					'`failOnNewColumns`, because it preserves the table schema and records the new fields in the checkpoint for later',
					'`none`, because the schema does not evolve and unexpected fields are stored in a separate quarantine table',
					'`rescue`, because the schema does not evolve and unexpected fields are kept in the `_rescued_data` column',
				],
				stemEs: 'Un equipo ingiere JSON con Auto Loader en una tabla que consume un job posterior que espera un conjunto fijo de columnas. A veces los productores de origen agregan campos. El stream debe seguir ejecutándose sin fallos, el esquema de la tabla no debe cambiar y no se puede perder ningún dato de los campos nuevos.\n\n¿Qué `cloudFiles.schemaEvolutionMode` se debe usar?',
				optionsEs: [
					'`addNewColumns`, porque agrega los campos nuevos a la tabla y sigue procesando sin interrupción',
					'`failOnNewColumns`, porque preserva el esquema de la tabla y registra los campos nuevos en el checkpoint para más adelante',
					'`none`, porque el esquema no evoluciona y los campos inesperados se guardan en una tabla de cuarentena aparte',
					'`rescue`, porque el esquema no evoluciona y los campos inesperados se conservan en la columna `_rescued_data`',
				],
				answer: 3,
				explanation:
					'`rescue` keeps the schema as it is and captures any data that does not fit in `_rescued_data` (as JSON with the file path), so nothing is lost and the stream does not fail. `addNewColumns` changes the schema and fails the stream once when it first sees a new column. `failOnNewColumns` stops the stream until someone intervenes. `none` ignores new columns and does not preserve them in another table.',
				trap: '“Never fail, never change the schema, never lose data” maps to `rescue` plus `_rescued_data`.',
				explanationEs:
					'`rescue` deja el esquema como está y guarda en `_rescued_data` todo dato que no encaje (como JSON con la ruta del archivo), así que no se pierde nada y el stream no falla. `addNewColumns` cambia el esquema y hace fallar el stream una vez, cuando ve por primera vez una columna nueva. `failOnNewColumns` detiene el stream hasta que alguien intervenga. `none` ignora las columnas nuevas y no las conserva en otra tabla.',
				trapEs: '“Nunca fallar, nunca cambiar el esquema, nunca perder datos” equivale a `rescue` más `_rescued_data`.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema'],
			},
			{
				id: 'm2-b4',
				objective: O1,
				kind: 'scenario',
				stem: 'A team needs to ingest events from Amazon Kinesis into Unity Catalog with a latency of seconds. They checked the list of Lakeflow Connect managed connectors and Kinesis is not on it.\n\nWhich approach should they use?',
				options: [
					'A `COPY INTO` job scheduled every minute that reads new records straight from the Kinesis stream',
					'A Structured Streaming query or Lakeflow pipeline that reads Kinesis into a Delta table',
					'The file upload UI, used every few minutes to load events exported from Kinesis into a managed table',
					'Scheduled notebook runs that query the Kinesis endpoint with Spark JDBC and append to a Delta table',
				],
				stemEs: 'Un equipo necesita ingerir eventos de Amazon Kinesis en Unity Catalog con una latencia de segundos. Revisaron la lista de conectores administrados de Lakeflow Connect y Kinesis no está en ella.\n\n¿Qué enfoque deben usar?',
				optionsEs: [
					'Un job de `COPY INTO` programado cada minuto que lee los registros nuevos directamente del stream de Kinesis',
					'Una consulta de Structured Streaming o un pipeline de Lakeflow que lee Kinesis hacia una tabla Delta',
					'La interfaz de carga de archivos, usada cada pocos minutos para cargar eventos exportados de Kinesis en una tabla administrada',
					'Ejecuciones programadas de un notebook que consultan el endpoint de Kinesis con Spark JDBC y agregan filas a una tabla Delta',
				],
				answer: 1,
				explanation:
					'Message buses without a managed connector, such as Kinesis, Pub/Sub and Pulsar, are ingested with the standard Spark route: Structured Streaming, or a Lakeflow pipeline, writing to a Delta table. COPY INTO reads files from storage and does not read from streams. The upload UI is manual, and JDBC targets relational databases and is not a streaming read of Kinesis.',
				trap: 'No managed connector does not mean no streaming. The standard Spark APIs cover message buses without a managed connector.',
				explanationEs:
					'Los buses de mensajes sin conector administrado, como Kinesis, Pub/Sub y Pulsar, se ingieren por la vía estándar de Spark: Structured Streaming, o un pipeline de Lakeflow, que escribe en una tabla Delta. COPY INTO lee archivos del almacenamiento y no lee de streams. La interfaz de carga es manual, y JDBC es para bases de datos relacionales y no hace una lectura en streaming de Kinesis.',
				trapEs: 'Que no haya conector administrado no significa que no haya streaming. Las API estándar de Spark cubren esos buses de mensajes.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/overview'],
			},
			{
				id: 'm2-b5',
				objective: O4,
				kind: 'scenario',
				stem: 'A team configures a Lakeflow Connect managed connector for a PostgreSQL database. After setting up the connection, ingestion gateway and ingestion pipeline, the data engineer asks what to expect on the first run and where data will land.\n\nWhich description is correct?',
				options: [
					'The first run copies only changes made after the gateway was created, and they land as external Parquet files',
					'Every run performs a full reload of the selected tables, and each destination is a materialized view in Unity Catalog',
					'The first run is a full load, later runs are incremental, and the targets are streaming tables',
					'The first run loads only the table schemas, and rows arrive from the second run on, into views over the source',
				],
				stemEs: 'Un equipo configura un conector administrado de Lakeflow Connect para una base de datos PostgreSQL. Después de configurar la conexión, el ingestion gateway y el pipeline de ingesta, el data engineer pregunta qué esperar de la primera ejecución y dónde quedarán los datos.\n\n¿Qué descripción es correcta?',
				optionsEs: [
					'La primera ejecución copia solo los cambios hechos después de crear el gateway, y quedan como archivos Parquet externos',
					'Cada ejecución hace una recarga completa de las tablas seleccionadas, y cada destino es una materialized view en Unity Catalog',
					'La primera ejecución es una carga completa, las siguientes son incrementales y los destinos son streaming tables',
					'La primera ejecución carga solo los esquemas de las tablas, y las filas llegan desde la segunda ejecución, en vistas sobre el origen',
				],
				answer: 2,
				explanation:
					'Managed database connectors do an initial full load and then continue incrementally from the captured changes. The destination objects are streaming tables governed by Unity Catalog. Each schedule you add creates a job that runs the pipeline. The other options invent behaviors: changes-only from creation, full reloads every run, or views over the source.',
				trap: 'Managed connector output is streaming tables in Unity Catalog, loaded fully once and then incrementally.',
				explanationEs:
					'Los conectores administrados de bases de datos hacen una carga completa inicial y luego continúan de forma incremental a partir de los cambios capturados. Los objetos de destino son streaming tables gobernadas por Unity Catalog. Cada programación que agregas crea un job que ejecuta el pipeline. Las demás opciones inventan comportamientos: solo cambios desde la creación, recargas completas en cada ejecución o vistas sobre el origen.',
				trapEs: 'La salida de un conector administrado son streaming tables en Unity Catalog, con una carga completa la primera vez e incremental después.',
				docs: ['https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/'],
			},
			{
				id: 'm2-b6',
				objective: O6,
				kind: 'scenario',
				stem: 'Several teams drop millions of JSON files per month into cloud storage. The schema changes frequently. The consumers are SQL analysts who want to keep everything in SQL, with new files processed incrementally and no cluster management.\n\nWhich option fits best?',
				options: [
					'A streaming table created with `CREATE OR REFRESH STREAMING TABLE ... AS SELECT * FROM STREAM read_files(...)`',
					'A recurring `COPY INTO` statement with `force = true`, so that every run picks up new files and new columns',
					'A nightly notebook that reads the file listing over JDBC from a metadata database and loads each file',
					'The file upload UI, run by each analyst for each batch of files',
				],
				stemEs: 'Varios equipos dejan millones de archivos JSON al mes en el almacenamiento en la nube. El esquema cambia con frecuencia. Los consumidores son analistas SQL que quieren mantener todo en SQL, procesar los archivos nuevos de forma incremental y no administrar clústeres.\n\n¿Qué opción encaja mejor?',
				optionsEs: [
					'Una streaming table creada con `CREATE OR REFRESH STREAMING TABLE ... AS SELECT * FROM STREAM read_files(...)`',
					'Una sentencia `COPY INTO` recurrente con `force = true`, para que cada ejecución tome los archivos y las columnas nuevas',
					'Un notebook nocturno que lee el listado de archivos por JDBC desde una base de metadatos y carga cada archivo',
					'La interfaz de carga de archivos, usada por cada analista para cada lote de archivos',
				],
				answer: 0,
				explanation:
					'At millions of files with a changing schema, Auto Loader is the right engine, and for SQL users the way to use it is a streaming table fed by `STREAM read_files(...)`, which processes only new files and handles schema inference and evolution. COPY INTO is better suited to thousands of files and `force = true` would reload data and duplicate it. A JDBC notebook and manual uploads do not scale or run incrementally.',
				trap: 'Volume and schema drift point to Auto Loader. SQL-only teams reach it through streaming tables with `read_files`.',
				explanationEs:
					'Con millones de archivos y un esquema que cambia, Auto Loader es el motor adecuado, y los usuarios de SQL lo usan mediante una streaming table alimentada por `STREAM read_files(...)`, que procesa solo los archivos nuevos y maneja la inferencia y evolución del esquema. COPY INTO es más adecuado para miles de archivos, y `force = true` volvería a cargar los datos y los duplicaría. Un notebook con JDBC y las cargas manuales no escalan ni son incrementales.',
				trapEs: 'El volumen y los cambios de esquema apuntan a Auto Loader. Los equipos que solo usan SQL llegan a él con streaming tables y `read_files`.',
				docs: [
					'https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/',
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/read_files',
				],
			},
			{
				id: 'm2-b7',
				objective: O5,
				kind: 'code',
				stem: 'A security review flags the notebook below, which runs nightly as a Lakeflow Jobs task and copies a PostgreSQL table into Unity Catalog.\n\nWhich change fixes the finding while keeping the job schedulable?',
				code: {
					lang: 'python',
					src: `jdbc_df = (spark.read.format("jdbc")
  .option("url", "jdbc:postgresql://pg.corp.example:5432/sales")
  .option("dbtable", "public.customers")
  .option("user", "etl_reader")
  .option("password", "S3cr3t!")
  .load())
jdbc_df.write.mode("overwrite").saveAsTable("main.bronze.customers")`,
				},
				options: [
					'Encode the password with base64 and decode it in the notebook',
					'Store the password in a secret scope and read it with `dbutils.secrets.get("scope", "key")`',
					'Move the password to a notebook widget with a default value and pass it as a job parameter',
					'Keep the password in the code and restrict the notebook permissions to the owner of the job',
				],
				stemEs: 'Una revisión de seguridad señala el notebook de abajo, que se ejecuta cada noche como tarea de Lakeflow Jobs y copia una tabla de PostgreSQL a Unity Catalog.\n\n¿Qué cambio corrige el hallazgo y permite seguir programando el job?',
				optionsEs: [
					'Codificar la contraseña en base64 y decodificarla en el notebook',
					'Guardar la contraseña en un secret scope y leerla con `dbutils.secrets.get("scope", "key")`',
					'Mover la contraseña a un widget del notebook con un valor por defecto y pasarla como parámetro del job',
					'Dejar la contraseña en el código y restringir los permisos del notebook al dueño del job',
				],
				answer: 1,
				explanation:
					'Credentials belong in a secret scope and are read at runtime with `dbutils.secrets.get`. Secret values are redacted in notebook output, and access is controlled by permissions on the scope. Base64 is encoding, not protection. Widget defaults and job parameters are visible in the notebook and in the job configuration. Restricting permissions still leaves the secret in the source and in its history.',
				trap: 'If the fix mentions a literal password anywhere (code, widget, parameter), it is wrong. The answer is a secret scope.',
				explanationEs:
					'Las credenciales van en un secret scope y se leen en tiempo de ejecución con `dbutils.secrets.get`. Los valores secretos se ocultan en la salida del notebook, y el acceso se controla con permisos sobre el scope. Base64 es una codificación, no una protección. Los valores por defecto de los widgets y los parámetros del job son visibles en el notebook y en la configuración del job. Restringir los permisos deja el secreto en el código fuente y en su historial.',
				trapEs: 'Si la solución incluye una contraseña literal en cualquier parte (código, widget, parámetro), está mal. La respuesta es un secret scope.',
				docs: ['https://docs.databricks.com/aws/en/security/secrets/'],
			},
			{
				id: 'm2-b8',
				objective: O7,
				kind: 'code',
				stem: 'The bronze table `events_raw` has a STRING column `payload` and three rows:\n\n`{"id":1,"tags":["a","b"]}`, `{"id":2,"tags":[]}` and `{"id":3,"tags":["c"]}`.\n\nHow many rows does the DataFrame `out` contain?',
				code: {
					lang: 'python',
					src: `from pyspark.sql import functions as F

schema = "id INT, tags ARRAY<STRING>"
out = (spark.table("main.bronze.events_raw")
  .select(F.from_json("payload", schema).alias("e"))
  .select("e.id", F.explode("e.tags").alias("tag")))`,
				},
				options: [
					'4 rows: id 2 appears with a null `tag`',
					'2 rows: only ids 1 and 3 appear, one row each',
					'3 rows: (1, a), (1, b), (3, c); id 2 is dropped because its array is empty',
					'The query fails because `from_json` needs `schema_of_json` to build the schema',
				],
				stemEs: 'La tabla bronze `events_raw` tiene una columna STRING `payload` y tres filas:\n\n`{"id":1,"tags":["a","b"]}`, `{"id":2,"tags":[]}` y `{"id":3,"tags":["c"]}`.\n\n¿Cuántas filas contiene el DataFrame `out`?',
				optionsEs: [
					'4 filas: el id 2 aparece con `tag` nulo',
					'2 filas: solo aparecen los ids 1 y 3, una fila cada uno',
					'3 filas: (1, a), (1, b), (3, c); el id 2 se descarta porque su array está vacío',
					'La consulta falla porque `from_json` necesita `schema_of_json` para construir el esquema',
				],
				answer: 2,
				explanation:
					'`from_json` parses the string into a struct using the DDL schema, and `explode` returns one row per array element. An empty array produces no rows, so id 2 disappears; id 1 produces two rows and id 3 one. `explode_outer` would keep id 2 with a null tag. A DDL string is a valid schema for `from_json`; `schema_of_json` is only a helper for discovering one.',
				trap: '`explode` drops rows with empty or null arrays. Use `explode_outer` to keep them.',
				explanationEs:
					'`from_json` convierte el string en un struct usando el esquema DDL, y `explode` devuelve una fila por elemento del array. Un array vacío no produce filas, así que el id 2 desaparece; el id 1 produce dos filas y el id 3, una. `explode_outer` conservaría el id 2 con un tag nulo. Un string DDL es un esquema válido para `from_json`; `schema_of_json` solo es una ayuda para descubrirlo.',
				trapEs: '`explode` descarta las filas con arrays vacíos o nulos. Usa `explode_outer` para conservarlas.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/functions/from_json'],
			},
			{
				id: 'm2-b9',
				objective: O7,
				kind: 'scenario',
				stem: 'A legal team receives scanned contracts as PDF files that land daily in cloud storage. The data engineer must make the files available for later processing: file path, size and raw bytes in a Unity Catalog table, ingested incrementally, with governed access to the files.\n\nWhich approach should be used?',
				options: [
					'Convert each PDF into CSV rows with a scheduled notebook and load the output with `COPY INTO ... FILEFORMAT = CSV`',
					'Upload each day’s PDFs through the file upload UI into a managed table, and govern access to that table in Unity Catalog',
					'Keep the PDFs in a Unity Catalog volume and ingest them with Auto Loader using `cloudFiles.format` set to `text`',
					'Keep the PDFs in a Unity Catalog volume and ingest them with Auto Loader using `cloudFiles.format` set to `binaryFile`',
				],
				stemEs: 'Un equipo legal recibe contratos escaneados en archivos PDF que llegan a diario al almacenamiento en la nube. El data engineer debe dejar los archivos disponibles para procesarlos después: ruta, tamaño y bytes sin procesar en una tabla de Unity Catalog, con ingesta incremental y acceso gobernado a los archivos.\n\n¿Qué enfoque se debe usar?',
				optionsEs: [
					'Convertir cada PDF en filas CSV con un notebook programado y cargar el resultado con `COPY INTO ... FILEFORMAT = CSV`',
					'Subir los PDF de cada día por la interfaz de carga de archivos a una tabla administrada y gobernar el acceso a esa tabla en Unity Catalog',
					'Mantener los PDF en un volumen de Unity Catalog e ingerirlos con Auto Loader con `cloudFiles.format` en `text`',
					'Mantener los PDF en un volumen de Unity Catalog e ingerirlos con Auto Loader con `cloudFiles.format` en `binaryFile`',
				],
				answer: 3,
				explanation:
					'Unstructured files are kept in a volume, which gives governed path access, and the `binaryFile` format returns one row per file with its path, modification time, length and content bytes. Auto Loader with `availableNow` makes it incremental. Converting to CSV or using the `text` format loses the binary content, and the upload UI does not accept PDFs or support recurring loads.',
				trap: 'Unstructured data means files in a volume and the `binaryFile` format, not a conversion to a tabular format.',
				explanationEs:
					'Los archivos no estructurados se guardan en un volumen, que da acceso gobernado por ruta, y el formato `binaryFile` devuelve una fila por archivo con su ruta, fecha de modificación, longitud y contenido en bytes. Auto Loader con `availableNow` lo hace incremental. Convertir a CSV o usar el formato `text` pierde el contenido binario, y la interfaz de carga no acepta PDF ni admite cargas recurrentes.',
				trapEs: 'Datos no estructurados significa archivos en un volumen y el formato `binaryFile`, no una conversión a un formato tabular.',
				docs: [
					'https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/',
					'https://docs.databricks.com/aws/en/volumes/',
				],
			},
		],
	},
];
