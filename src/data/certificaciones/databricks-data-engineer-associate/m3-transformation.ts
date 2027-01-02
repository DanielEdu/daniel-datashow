import type { QuestionRound } from '../types';

const O1 =
	'Implement data cleaning by reading bronze tables with PySpark/SQL, cleaning nulls, standardizing data types, and writing to new silver tables.';
const O2 =
	'Combine DataFrames with operations such as Inner join, left join, broadcast join, multiple keys, cross join, union, and union all.';
const O3 =
	'Manipulate columns, rows, and table structures by adding, dropping, splitting, renaming column names, applying filters, and exploding arrays.';
const O4 =
	'Perform data deduplication operations and aggregate operations on DataFrames, such as count, approximate count distinct, and mean, summary.';
const O5 =
	'Understand the basic tuning parameters (spark.sql.shuffle.partitions, spark.default.parallelism, spark.executor/driver.memory, spark.sql.autoBroadcastJoinThreshold) and re-measure the performance.';
const O6 =
	'Understand the difference between, and how to build, Gold layer objects such as materialized views, views, streaming tables, and tables for BI and analytics teams in Unity Catalog.';
const O7 = 'Apply data quality checks and validation rules to ensure reliable Silver and Gold datasets.';

export const m3: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm3-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A bronze table `bronze.payments` stores `amount` as a string. Some values have leading or trailing spaces (` 12.50 `) and a few contain the text `N/A`. The workspace runs with ANSI mode enabled (`spark.sql.ansi.enabled = true`). A data engineer must build `silver.payments` with `amount` as `DECIMAL(10,2)`, keeping every row, using `NULL` for values that are not numbers, and without the job failing.\n\nWhich expression should the engineer use in the silver `SELECT`?',
				options: [
					'`CAST(amount AS DECIMAL(10,2))`',
					'`try_cast(TRIM(amount) AS DECIMAL(10,2))`',
					'`COALESCE(amount, 0)` and then a cast of the result to `DECIMAL(10,2)`',
					'`CAST(amount AS DECIMAL(10,2))` after running `na.drop()` on the bronze DataFrame',
				],
				stemEs: 'Una tabla bronze `bronze.payments` guarda `amount` como string. Algunos valores tienen espacios al inicio o al final (` 12.50 `) y unos pocos contienen el texto `N/A`. El workspace funciona con el modo ANSI activado (`spark.sql.ansi.enabled = true`). Un data engineer debe construir `silver.payments` con `amount` como `DECIMAL(10,2)`, conservando todas las filas, usando `NULL` para los valores que no son números y sin que el job falle.\n\n¿Qué expresión debe usar en el `SELECT` de silver?',
				optionsEs: [
					'',
					'',
					'`COALESCE(amount, 0)` y luego convertir el resultado a `DECIMAL(10,2)`',
					'`CAST(amount AS DECIMAL(10,2))` después de ejecutar `na.drop()` en el DataFrame bronze',
				],
				answer: 1,
				explanation:
					'`try_cast` returns NULL when a value cannot be converted, so `N/A` becomes NULL and the row is kept, while `TRIM` removes the surrounding spaces. A plain `CAST` with ANSI mode on raises an error on `N/A` and fails the job. `COALESCE` only replaces real NULLs, and `N/A` is a non-null string, so the cast would still fail. `na.drop()` removes rows with real NULLs only, so it would not remove `N/A` and it also does not satisfy "keep every row".',
				trap: 'The text `N/A` is not NULL. Convert it with `try_cast` (or `nullif`) first, then handle the NULL.',
				explanationEs:
					'`try_cast` devuelve NULL cuando un valor no se puede convertir, así que `N/A` pasa a ser NULL y la fila se conserva, mientras que `TRIM` quita los espacios de los extremos. Un `CAST` simple con el modo ANSI activo lanza un error con `N/A` y hace fallar el job. `COALESCE` solo reemplaza NULL reales, y `N/A` es un string no nulo, así que el cast seguiría fallando. `na.drop()` elimina solo filas con NULL reales, así que no quitaría `N/A`, y además no cumple "keep every row".',
				trapEs: 'El texto `N/A` no es NULL. Primero conviértelo con `try_cast` (o `nullif`) y luego trata el NULL.',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/try_cast',
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-ansi-compliance',
				],
			},
			{
				id: 'm3-a2',
				objective: O2,
				kind: 'code',
				stem: 'A report must list every customer, with the total of their paid orders when they have one (otherwise NULL). An engineer wrote the query below. Analysts notice that customers without paid orders are missing from the output.\n\nWhat explains the result and how should it be fixed?',
				code: {
					lang: 'sql',
					src: `SELECT c.id, c.name, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'PAID';`,
				},
				options: [
					'`LEFT JOIN` only keeps customers that have at least one order, so it must be replaced by `FULL OUTER JOIN`',
					'The filter runs before the join and removes the unmatched customers; adding `/*+ BROADCAST(o) */` fixes it',
					'The `WHERE` filter turns it into an inner join; move `o.status = \'PAID\'` into the `ON` clause',
					'The unmatched customers are NULL in `o.status`, so the query needs `DISTINCT` to bring them back',
				],
				stemEs: 'Un reporte debe listar todos los clientes, con el total de sus pedidos pagados cuando tengan alguno (si no, NULL). Un ingeniero escribió la consulta de abajo. Los analistas notan que en el resultado faltan los clientes sin pedidos pagados.\n\n¿Qué explica el resultado y cómo se debe corregir?',
				optionsEs: [
					'`LEFT JOIN` solo conserva los clientes que tienen al menos un pedido, así que hay que reemplazarlo por `FULL OUTER JOIN`',
					'El filtro se ejecuta antes del join y elimina los clientes sin coincidencia; agregar `/*+ BROADCAST(o) */` lo corrige',
					'El filtro del `WHERE` lo convierte en un inner join; hay que mover `o.status = \'PAID\'` a la cláusula `ON`',
					'Los clientes sin coincidencia tienen NULL en `o.status`, así que la consulta necesita `DISTINCT` para recuperarlos',
				],
				answer: 2,
				explanation:
					'A LEFT JOIN keeps every left row with NULLs on the right side, but `WHERE o.status = \'PAID\'` is evaluated after the join and NULL = \'PAID\' is not true, so unmatched customers are filtered out and the result behaves like an inner join. Putting the condition in `ON` filters the orders before matching and keeps all customers. FULL OUTER JOIN does not change the WHERE problem. Join hints affect the physical strategy, not the result. DISTINCT cannot restore rows that were already filtered.',
				trap: 'A WHERE predicate on the right table of a LEFT JOIN silently makes it an inner join. Filter in ON instead.',
				explanationEs:
					'Un LEFT JOIN conserva todas las filas de la izquierda con NULL en el lado derecho, pero `WHERE o.status = \'PAID\'` se evalúa después del join y NULL = \'PAID\' no es verdadero, así que los clientes sin coincidencia se filtran y el resultado se comporta como un inner join. Poner la condición en `ON` filtra los pedidos antes de hacer la coincidencia y conserva a todos los clientes. FULL OUTER JOIN no cambia el problema del WHERE. Los join hints afectan la estrategia física, no el resultado. DISTINCT no puede recuperar filas que ya se filtraron.',
				trapEs: 'Un predicado WHERE sobre la tabla derecha de un LEFT JOIN lo convierte en inner join sin avisar. Filtra en ON.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-join'],
			},
			{
				id: 'm3-a3',
				objective: O2,
				kind: 'scenario',
				stem: 'A classic job joins a 2 TB `sales` fact table with a 60 MB `stores` dimension on `store_id`. The query profile shows a sort-merge join that shuffles the whole fact table. The engineer knows the dimension easily fits in executor memory and wants to avoid shuffling the fact table without changing the results.\n\nWhich change should the engineer make?',
				options: [
					'Increase `spark.sql.shuffle.partitions` to 2000 so the shuffle moves less data per task',
					'Replace the join with `sales.crossJoin(stores)` and filter on `store_id` afterwards',
					'Repartition `sales` by `store_id` before the join so the data is already co-located',
					'Wrap the dimension with `broadcast(stores)` (or use `/*+ BROADCAST(stores) */`) in the join',
				],
				stemEs: 'Un job clásico une una tabla de hechos `sales` de 2 TB con una dimensión `stores` de 60 MB por `store_id`. El perfil de la consulta muestra un sort-merge join que hace shuffle de toda la tabla de hechos. El ingeniero sabe que la dimensión cabe sin problema en la memoria de los executors y quiere evitar el shuffle de la tabla de hechos sin cambiar los resultados.\n\n¿Qué cambio debe hacer el ingeniero?',
				optionsEs: [
					'Aumentar `spark.sql.shuffle.partitions` a 2000 para que el shuffle mueva menos datos por tarea',
					'Reemplazar el join por `sales.crossJoin(stores)` y filtrar por `store_id` después',
					'Reparticionar `sales` por `store_id` antes del join para que los datos ya estén ubicados juntos',
					'Envolver la dimensión con `broadcast(stores)` (o usar `/*+ BROADCAST(stores) */`) en el join',
				],
				answer: 3,
				explanation:
					'A broadcast hint sends the small table to every executor, so the fact table is joined locally without a shuffle. At 60 MB the table is above the default 10 MB automatic threshold, so the hint is the right way to force it. More shuffle partitions still shuffle every fact row. A cross join builds a Cartesian product, which is far more expensive. Repartitioning the fact table is itself a full shuffle of 2 TB.',
				trap: 'If one side is small enough to fit in memory, the fix is a broadcast join, not more shuffle partitions or a repartition.',
				explanationEs:
					'Un broadcast hint envía la tabla pequeña a cada executor, así que la tabla de hechos se une localmente sin shuffle. Con 60 MB, la tabla supera el umbral automático por defecto de 10 MB, así que el hint es la forma correcta de forzarlo. Con más shuffle partitions igual se hace shuffle de cada fila de hechos. Un cross join genera un producto cartesiano, que es mucho más costoso. Reparticionar la tabla de hechos es en sí un shuffle completo de 2 TB.',
				trapEs: 'Si un lado es lo bastante pequeño para caber en memoria, la solución es un broadcast join, no más shuffle partitions ni un repartition.',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-hints',
					'https://docs.databricks.com/aws/en/optimizations/aqe',
				],
			},
			{
				id: 'm3-a4',
				objective: O3,
				kind: 'scenario',
				stem: 'The table `silver.orders` has an `items ARRAY<STRUCT<sku: STRING, qty: INT>>` column. Some orders have an empty array and others have a NULL `items` value. A finance report must show one row per item, but it also must include every order, with NULL item columns for orders that have no items.\n\nWhich query meets these requirements?',
				options: [
					'`SELECT order_id, explode_outer(items) AS item FROM silver.orders`',
					'`SELECT order_id, explode(items) AS item FROM silver.orders`',
					'`SELECT order_id, posexplode(items) FROM silver.orders WHERE items IS NOT NULL`',
					'`SELECT order_id, explode(coalesce(items, array())) AS item FROM silver.orders`',
				],
				stemEs: 'La tabla `silver.orders` tiene una columna `items ARRAY<STRUCT<sku: STRING, qty: INT>>`. Algunos pedidos tienen un array vacío y otros tienen `items` en NULL. Un reporte de finanzas debe mostrar una fila por ítem, pero también debe incluir todos los pedidos, con las columnas del ítem en NULL para los pedidos sin ítems.\n\n¿Qué consulta cumple estos requisitos?',
				answer: 0,
				explanation:
					'`explode_outer` emits one row with a NULL item when the array is NULL or empty, so no order is lost (`LATERAL VIEW OUTER explode` is the equivalent older SQL form). Plain `explode` and `posexplode` drop orders whose array is NULL or empty. Wrapping the column in `coalesce(items, array())` only converts NULL to an empty array, and `explode` still produces zero rows for an empty array.',
				trap: '`explode` drops rows with NULL or empty arrays. When no row may be lost, use `explode_outer`.',
				explanationEs:
					'`explode_outer` emite una fila con un elemento NULL cuando el array es NULL o está vacío, así que no se pierde ningún pedido (`LATERAL VIEW OUTER explode` es la forma SQL equivalente más antigua). `explode` y `posexplode` simples descartan los pedidos cuyo array es NULL o está vacío. Envolver la columna en `coalesce(items, array())` solo convierte NULL en un array vacío, y `explode` sigue produciendo cero filas para un array vacío.',
				trapEs: '`explode` descarta las filas con arrays NULL o vacíos. Cuando no se puede perder ninguna fila, usa `explode_outer`.',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/explode_outer',
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/explode',
				],
			},
			{
				id: 'm3-a5',
				objective: O4,
				kind: 'scenario',
				stem: 'The bronze table `bronze.customers` receives a new row every time a customer profile changes, so one `customer_id` can appear many times. `updated_at` is unique for each `customer_id`. The silver table must contain exactly one row per `customer_id`: the row with the latest `updated_at`. The result must be deterministic from run to run.\n\nWhich approach should the data engineer use?',
				options: [
					'`df.dropDuplicates(["customer_id"])`',
					'`SELECT * FROM bronze.customers QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) = 1`',
					'`df.distinct()`, then keep only the rows whose `updated_at` equals the `max(updated_at)` computed over the whole DataFrame',
					'`df.orderBy(col("customer_id"), col("updated_at").desc()).dropDuplicates(["customer_id"])`',
				],
				stemEs: 'La tabla bronze `bronze.customers` recibe una fila nueva cada vez que cambia el perfil de un cliente, así que un mismo `customer_id` puede aparecer muchas veces. `updated_at` es único para cada `customer_id`. La tabla silver debe contener exactamente una fila por `customer_id`: la que tenga el `updated_at` más reciente. El resultado debe ser determinista entre ejecuciones.\n\n¿Qué enfoque debe usar el data engineer?',
				optionsEs: [
					'',
					'',
					'`df.distinct()` y luego conservar solo las filas cuyo `updated_at` sea igual al `max(updated_at)` calculado sobre todo el DataFrame',
					'',
				],
				answer: 1,
				explanation:
					'A window function ranks the rows inside each customer and `QUALIFY` keeps rank 1, so the latest row per key is selected explicitly and reproducibly. `dropDuplicates` on a key keeps an arbitrary row. Sorting first does not help, because the order is not guaranteed to survive the shuffle that `dropDuplicates` triggers. `distinct()` only removes rows that are identical in every column, and rows with different `updated_at` values are never identical.',
				trap: 'dropDuplicates keeps any row per key. For the latest row per key, use ROW_NUMBER with QUALIFY (or a filter on rn = 1).',
				explanationEs:
					'Una window function numera las filas dentro de cada cliente y `QUALIFY` conserva la posición 1, así que la fila más reciente por clave se elige de forma explícita y reproducible. `dropDuplicates` sobre una clave conserva una fila arbitraria. Ordenar antes no ayuda, porque nada garantiza que el orden sobreviva al shuffle que provoca `dropDuplicates`. `distinct()` solo elimina filas idénticas en todas las columnas, y las filas con distintos valores de `updated_at` nunca son idénticas.',
				trapEs: 'dropDuplicates conserva cualquier fila por clave. Para la más reciente por clave, usa ROW_NUMBER con QUALIFY (o un filtro rn = 1).',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-qualify',
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/row_number',
				],
			},
			{
				id: 'm3-a6',
				objective: O4,
				kind: 'code',
				stem: 'An engineer profiles a small contacts DataFrame in a notebook. What does the code print?',
				code: {
					lang: 'python',
					src: `from pyspark.sql import functions as F

df = spark.createDataFrame(
    [("a@x.com",), ("a@x.com",), ("b@x.com",), (None,), (None,)],
    "email string",
)
df.agg(
    F.count("*").alias("rows"),
    F.count("email").alias("non_null"),
    F.countDistinct("email").alias("distinct_email"),
).show()`,
				},
				options: [
					'rows = 5, non_null = 5, distinct_email = 3',
					'rows = 5, non_null = 3, distinct_email = 3',
					'rows = 3, non_null = 3, distinct_email = 2',
					'rows = 5, non_null = 3, distinct_email = 2',
				],
				stemEs: 'Un ingeniero perfila un DataFrame pequeño de contactos en un notebook. ¿Qué imprime el código?',
				answer: 3,
				explanation:
					'`count("*")` counts all five rows, including the ones with NULL. `count("email")` counts only non-null values, which are three. `countDistinct("email")` ignores NULLs and counts the distinct values `a@x.com` and `b@x.com`, so it returns two. NULL is not treated as a distinct value, and `count("*")` does not skip NULL rows.',
				trap: 'count(*) counts rows, count(col) skips NULLs, and countDistinct(col) also skips NULLs.',
				explanationEs:
					'`count("*")` cuenta las cinco filas, incluidas las que tienen NULL. `count("email")` cuenta solo los valores no nulos, que son tres. `countDistinct("email")` ignora los NULL y cuenta los valores distintos `a@x.com` y `b@x.com`, así que devuelve dos. NULL no se trata como un valor distinto, y `count("*")` no omite las filas con NULL.',
				trapEs: 'count(*) cuenta filas, count(col) omite los NULL y countDistinct(col) también los omite.',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/count',
					'https://docs.databricks.com/aws/en/sql/language-manual/functions/approx_count_distinct',
				],
			},
			{
				id: 'm3-a7',
				objective: O5,
				kind: 'scenario',
				stem: 'On a classic job cluster, a DataFrame `groupBy("country").count()` over 300 GB runs slowly. A teammate set `spark.default.parallelism` to 800 in the cluster configuration and re-ran the job. The duration and the number of shuffle tasks in the Spark UI did not change.\n\nWhich explanation is correct and what should the engineer try next?',
				options: [
					'AQE overrides every parallelism setting, so no configuration can change the number of shuffle tasks',
					'The value must be set with `spark.conf.set` in the notebook because cluster configuration is ignored for parallelism',
					'`spark.default.parallelism` is RDD-only; tune `spark.sql.shuffle.partitions` and compare metrics',
					'The cluster needs a larger `spark.driver.memory`, because the driver creates the shuffle tasks',
				],
				stemEs: 'En un clúster de jobs clásico, un `groupBy("country").count()` de un DataFrame sobre 300 GB se ejecuta lento. Un compañero puso `spark.default.parallelism` en 800 en la configuración del clúster y volvió a ejecutar el job. Ni la duración ni el número de tareas de shuffle en la Spark UI cambiaron.\n\n¿Qué explicación es correcta y qué debe probar el ingeniero a continuación?',
				optionsEs: [
					'AQE anula todos los ajustes de paralelismo, así que ninguna configuración puede cambiar el número de tareas de shuffle',
					'El valor debe definirse con `spark.conf.set` en el notebook, porque la configuración del clúster se ignora para el paralelismo',
					'`spark.default.parallelism` es solo para RDD; hay que ajustar `spark.sql.shuffle.partitions` y comparar métricas',
					'El clúster necesita un `spark.driver.memory` mayor, porque el driver crea las tareas de shuffle',
				],
				answer: 2,
				explanation:
					'DataFrame and SQL shuffles take their partition count from `spark.sql.shuffle.partitions`, while `spark.default.parallelism` only affects RDD operations, so the change had no effect. The right next step is to change the SQL setting, re-run, and compare duration and shuffle metrics. AQE can coalesce partitions but does not make every setting irrelevant. Where the setting is applied is not the issue. Driver memory has no relation to the number of shuffle tasks.',
				trap: 'spark.default.parallelism is for RDDs. DataFrame and SQL shuffles follow spark.sql.shuffle.partitions.',
				explanationEs:
					'Los shuffles de DataFrame y SQL toman su número de particiones de `spark.sql.shuffle.partitions`, mientras que `spark.default.parallelism` solo afecta las operaciones con RDD, así que el cambio no tuvo efecto. El siguiente paso correcto es cambiar el ajuste de SQL, volver a ejecutar y comparar la duración y las métricas de shuffle. AQE puede fusionar particiones, pero eso no vuelve irrelevantes todos los ajustes. El problema no es dónde se aplica el ajuste. La memoria del driver no tiene relación con el número de tareas de shuffle.',
				trapEs: 'spark.default.parallelism es para RDD. Los shuffles de DataFrame y SQL siguen spark.sql.shuffle.partitions.',
				docs: [
					'https://docs.databricks.com/aws/en/spark/conf',
					'https://docs.databricks.com/aws/en/optimizations/aqe',
				],
			},
			{
				id: 'm3-a8',
				objective: O6,
				kind: 'scenario',
				stem: 'Forty analysts open the same BI dashboard all day. Every tile aggregates revenue by day and region from a 4 billion row silver table. The data only needs to be at most one hour old. The team wants fast dashboard queries, governed in Unity Catalog, without paying to recompute the aggregation on each dashboard load.\n\nWhich Gold object should the data engineer create?',
				options: [
					'A materialized view with `SCHEDULE EVERY 1 HOUR`, defined as the aggregation over the silver table',
					'A standard view with the aggregation query, so results are always current',
					'A streaming table that reads the silver table with `STREAM` and aggregates by day and region',
					'A temporary view in each analyst session, so each user controls when the data is refreshed',
				],
				stemEs: 'Cuarenta analistas abren el mismo dashboard de BI todo el día. Cada gráfico agrega ingresos por día y región desde una tabla silver de 4 mil millones de filas. Los datos pueden tener como máximo una hora de antigüedad. El equipo quiere consultas rápidas en el dashboard, gobernadas en Unity Catalog, sin pagar por recalcular la agregación en cada carga.\n\n¿Qué objeto Gold debe crear el data engineer?',
				optionsEs: [
					'Una materialized view con `SCHEDULE EVERY 1 HOUR`, definida como la agregación sobre la tabla silver',
					'Una vista estándar con la consulta de agregación, para que los resultados siempre estén al día',
					'Una streaming table que lee la tabla silver con `STREAM` y agrega por día y región',
					'Una vista temporal en la sesión de cada analista, para que cada usuario controle cuándo se actualizan los datos',
				],
				answer: 0,
				explanation:
					'A materialized view stores the precomputed result and refreshes it on a schedule (incrementally when possible), so dashboard queries read a small result instead of scanning 4 billion rows. A standard view stores nothing and recalculates the aggregation for every query, which is the cost the team wants to avoid. A streaming table is meant for incremental append processing of new data, not for a governed aggregate over history. A temporary view lives in one session and is not a shared governed object.',
				trap: 'A view recomputes on every query. For a shared heavy aggregate with tolerable staleness, use a materialized view.',
				explanationEs:
					'Una materialized view guarda el resultado ya calculado y lo actualiza según una programación (de forma incremental cuando es posible), así que las consultas del dashboard leen un resultado pequeño en lugar de escanear 4.000 millones de filas. Una vista estándar no guarda nada y recalcula la agregación en cada consulta, que es el costo que el equipo quiere evitar. Una streaming table está pensada para procesar de forma incremental datos nuevos que se agregan, no para un agregado gobernado sobre el historial. Una vista temporal vive en una sola sesión y no es un objeto compartido y gobernado.',
				trapEs: 'Una vista recalcula en cada consulta. Para un agregado pesado y compartido que tolera cierta desactualización, usa una materialized view.',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-materialized-view',
					'https://docs.databricks.com/aws/en/ldp/materialized-views',
				],
			},
			{
				id: 'm3-a9',
				objective: O7,
				kind: 'code',
				stem: 'A Lakeflow pipeline defines the streaming table below. In one update, the source batch has three rows: row 1 is valid; row 2 has `order_id` NULL and `amount` 30; row 3 has `order_id` 7 and `amount` -5.\n\nWhat does the update produce?',
				code: {
					lang: 'sql',
					src: `CREATE OR REFRESH STREAMING TABLE silver.orders (
  CONSTRAINT has_id    EXPECT (order_id IS NOT NULL) ON VIOLATION DROP ROW,
  CONSTRAINT amount_ok EXPECT (amount > 0)
)
AS SELECT * FROM STREAM bronze.orders;`,
				},
				options: [
					'Three rows are written; both violations are only recorded in the pipeline metrics, since a streaming table is append-only',
					'One row is written; rows 2 and 3 are both dropped, since `DROP ROW` applies to every constraint of the table',
					'Two rows are written; row 2 is dropped and row 3 is kept and counted as an `amount_ok` violation',
					'The update fails and writes no rows, because `amount_ok` is violated and has no `ON VIOLATION` clause',
				],
				stemEs: 'Un pipeline de Lakeflow define la streaming table de abajo. En una actualización, el lote de origen tiene tres filas: la fila 1 es válida; la fila 2 tiene `order_id` NULL y `amount` 30; la fila 3 tiene `order_id` 7 y `amount` -5.\n\n¿Qué produce la actualización?',
				optionsEs: [
					'Se escriben tres filas; ambas infracciones solo se registran en las métricas del pipeline, ya que una streaming table es append-only',
					'Se escribe una fila; las filas 2 y 3 se descartan, ya que `DROP ROW` se aplica a todas las restricciones de la tabla',
					'Se escriben dos filas; la fila 2 se descarta y la fila 3 se conserva y cuenta como infracción de `amount_ok`',
					'La actualización falla y no escribe filas, porque se infringe `amount_ok`, que no tiene cláusula `ON VIOLATION`',
				],
				answer: 2,
				explanation:
					'`has_id` uses `ON VIOLATION DROP ROW`, so row 2 is discarded. `amount_ok` has no `ON VIOLATION` clause, which means the default warn behavior: row 3 is kept and the violation is recorded in the pipeline metrics. The update would only fail for a constraint declared with `ON VIOLATION FAIL UPDATE`. Only the `has_id` rule drops rows, so the result is not one row.',
				trap: 'An expectation without ON VIOLATION is warn: it keeps the invalid rows and only counts them.',
				explanationEs:
					'`has_id` usa `ON VIOLATION DROP ROW`, así que la fila 2 se descarta. `amount_ok` no tiene cláusula `ON VIOLATION`, lo que significa el comportamiento por defecto, warn: la fila 3 se conserva y la violación queda en las métricas del pipeline. La actualización solo fallaría con una restricción declarada con `ON VIOLATION FAIL UPDATE`. Solo la regla `has_id` descarta filas, así que el resultado no es una sola fila.',
				trapEs: 'Una expectation sin ON VIOLATION es warn: conserva las filas inválidas y solo las cuenta.',
				docs: [
					'https://docs.databricks.com/aws/en/ldp/expectations',
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-streaming-table',
				],
			},
			{
				id: 'm3-a10',
				objective: O7,
				kind: 'scenario',
				stem: 'Several independent batch jobs and ad hoc notebooks write to the regular Delta table `silver.inventory`, which is not managed by a pipeline. After a bad load, rows with `qty` less than or equal to zero reached the table. They have since been removed, and the team now wants any future write with such values to be rejected, whichever job issues it.\n\nWhich solution should the data engineer apply?',
				options: [
					'Add `@dp.expect_or_drop("qty_ok", "qty > 0")` to each notebook that writes to the table',
					'`ALTER TABLE silver.inventory ADD CONSTRAINT qty_positive CHECK (qty > 0)`',
					'`ALTER TABLE silver.inventory ALTER COLUMN qty SET NOT NULL`',
					'Declare `PRIMARY KEY (sku)` on the table so duplicate or invalid rows are rejected',
				],
				stemEs: 'Varios jobs batch independientes y notebooks ad hoc escriben en la tabla Delta normal `silver.inventory`, que no está administrada por un pipeline. Tras una mala carga, llegaron a la tabla filas con `qty` menor o igual que cero. Ya se eliminaron, y ahora el equipo quiere que se rechace cualquier escritura futura con esos valores, sea cual sea el job que la haga.\n\n¿Qué solución debe aplicar el data engineer?',
				optionsEs: [
					'Agregar `@dp.expect_or_drop("qty_ok", "qty > 0")` a cada notebook que escribe en la tabla',
					'',
					'',
					'Declarar `PRIMARY KEY (sku)` en la tabla para que se rechacen las filas duplicadas o inválidas',
				],
				answer: 1,
				explanation:
					'A Delta CHECK constraint lives on the table, so any writer is validated and a violating write fails the whole transaction. Pipeline expectations only exist inside pipeline datasets, so a decorator in ad hoc notebooks does not protect the table. NOT NULL only blocks NULLs and still allows zero or negative quantities. Primary key constraints in Unity Catalog are informational and do not validate values.',
				trap: 'Expectations belong to pipelines. To protect a regular Delta table from every writer, use CHECK or NOT NULL constraints.',
				explanationEs:
					'Una restricción CHECK de Delta vive en la tabla, así que se valida a cualquier escritor y una escritura que la viole hace fallar toda la transacción. Las expectations solo existen dentro de los datasets del pipeline, así que un decorador en notebooks ad hoc no protege la tabla. NOT NULL solo bloquea los NULL y sigue permitiendo cantidades cero o negativas. Las primary key constraints de Unity Catalog son informativas y no validan valores.',
				trapEs: 'Las expectations pertenecen a los pipelines. Para proteger una tabla Delta normal de cualquier escritor, usa restricciones CHECK o NOT NULL.',
				docs: [
					'https://docs.databricks.com/aws/en/tables/constraints',
					'https://docs.databricks.com/aws/en/ldp/expectations',
				],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm3-b1',
				objective: O1,
				kind: 'scenario',
				stem: 'The bronze column `signup_date` holds strings such as `31/12/2026`. A data engineer must produce a `DATE` column in the silver table using PySpark.\n\nWhich expression meets the requirement?',
				options: [
					'`F.to_date(F.col("signup_date"), "dd/MM/yyyy")`',
					'`F.col("signup_date").cast("date")`',
					'`F.to_date(F.col("signup_date"), "yyyy-MM-dd")`',
					'`F.trim(F.col("signup_date")).cast("timestamp")`',
				],
				stemEs: 'La columna bronze `signup_date` contiene strings como `31/12/2026`. Un data engineer debe producir una columna `DATE` en la tabla silver usando PySpark.\n\n¿Qué expresión cumple el requisito?',
				answer: 0,
				explanation:
					'`to_date` with a format that matches the data (`dd/MM/yyyy`) parses the strings into a DATE. A plain `cast("date")` expects the ISO form `yyyy-MM-dd`, so it does not parse this layout. The same applies to `to_date` with `yyyy-MM-dd`, which does not match the pattern of the data. Casting to timestamp has the same ISO expectation and also changes the type to a different one from the one requested.',
				trap: 'Dates in non-ISO strings need to_date with an explicit format. A bare cast assumes yyyy-MM-dd.',
				explanationEs:
					'`to_date` con un formato que coincide con los datos (`dd/MM/yyyy`) convierte los strings en DATE. Un simple `cast("date")` espera la forma ISO `yyyy-MM-dd`, así que no interpreta este formato. Lo mismo ocurre con `to_date` y `yyyy-MM-dd`, que no coincide con el patrón de los datos. Convertir a timestamp espera también el formato ISO y además da un tipo distinto del que se pidió.',
				trapEs: 'Las fechas en strings que no son ISO necesitan to_date con un formato explícito. Un cast simple asume yyyy-MM-dd.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/functions/to_date'],
			},
			{
				id: 'm3-b2',
				objective: O1,
				kind: 'code',
				stem: 'The DataFrame `df` has columns `id`, `name`, `qty` and these four rows: (1, "ann", 10), (2, NULL, NULL), (3, "  ", 5) and (4, "bob", NULL). The engineer runs the code below.\n\nWhat does the result contain?',
				code: {
					lang: 'python',
					src: `from pyspark.sql import functions as F

clean = (
    df.na.fill({"qty": 0})
      .dropna(subset=["name"])
      .filter(F.trim("name") != "")
)`,
				},
				options: [
					'Rows 1, 3 and 4, with `qty` 10, 5 and 0',
					'Only row 1, because rows with a NULL in any column are dropped',
					'Rows 1, 2 and 4, because blank names are kept by `dropna`',
					'Rows 1 and 4, with `qty` 10 and 0',
				],
				stemEs: 'El DataFrame `df` tiene las columnas `id`, `name`, `qty` y estas cuatro filas: (1, "ann", 10), (2, NULL, NULL), (3, "  ", 5) y (4, "bob", NULL). El ingeniero ejecuta el código de abajo.\n\n¿Qué contiene el resultado?',
				optionsEs: [
					'Las filas 1, 3 y 4, con `qty` 10, 5 y 0',
					'Solo la fila 1, porque se descartan las filas con NULL en cualquier columna',
					'Las filas 1, 2 y 4, porque `dropna` conserva los nombres en blanco',
					'Las filas 1 y 4, con `qty` 10 y 0',
				],
				answer: 3,
				explanation:
					'`na.fill` first replaces the NULL quantities with 0 in rows 2 and 4. `dropna(subset=["name"])` removes row 2, whose name is NULL. The final filter removes row 3 because `trim("  ")` is an empty string. Rows 1 and 4 remain. `dropna` is limited to the `name` column, so row 4 is not dropped for its original NULL quantity, and a whitespace-only name is not NULL, so only the trim filter removes it.',
				trap: 'Empty or blank strings are not NULL. dropna will not remove them; trim and filter will.',
				explanationEs:
					'`na.fill` reemplaza primero las cantidades NULL por 0 en las filas 2 y 4. `dropna(subset=["name"])` elimina la fila 2, cuyo nombre es NULL. El filtro final elimina la fila 3 porque `trim("  ")` es un string vacío. Quedan las filas 1 y 4. `dropna` se limita a la columna `name`, así que la fila 4 no se descarta por su cantidad NULL original, y un nombre con solo espacios no es NULL, así que solo lo elimina el filtro con trim.',
				trapEs: 'Los strings vacíos o en blanco no son NULL. dropna no los elimina; trim más un filtro sí.',
				docs: ['https://docs.databricks.com/aws/en/pyspark/'],
			},
			{
				id: 'm3-b3',
				objective: O2,
				kind: 'scenario',
				stem: 'A table `order_lines` has the key (`order_id`, `line_no`) and a `qty` column. A table `shipments` has the same composite key and `shipped_qty`. An engineer joins them on `order_id` only and then sums `qty`. The totals are much larger than the true quantities for orders that have several lines.\n\nWhich change fixes the problem?',
				options: [
					'Add a broadcast hint on `shipments`, since the totals are inflated by a bad join strategy',
					'Join on both columns, for example `order_lines.join(shipments, ["order_id", "line_no"], "left")`',
					'Switch to a left join and keep the join on `order_id`, because an inner join duplicates rows',
					'Keep the join on `order_id` and call `distinct()` on the result before summing',
				],
				stemEs: 'Una tabla `order_lines` tiene la clave (`order_id`, `line_no`) y una columna `qty`. Una tabla `shipments` tiene la misma clave compuesta y `shipped_qty`. Un ingeniero las une solo por `order_id` y luego suma `qty`. Los totales son mucho mayores que las cantidades reales en los pedidos que tienen varias líneas.\n\n¿Qué cambio corrige el problema?',
				optionsEs: [
					'Agregar un hint de broadcast en `shipments`, ya que los totales se inflan por una mala estrategia de join',
					'Unir por ambas columnas, por ejemplo `order_lines.join(shipments, ["order_id", "line_no"], "left")`',
					'Cambiar a un left join y mantener la unión por `order_id`, porque un inner join duplica filas',
					'Mantener la unión por `order_id` y llamar a `distinct()` sobre el resultado antes de sumar',
				],
				answer: 1,
				explanation:
					'Joining on a partial key matches every line of an order with every shipment of that order, which multiplies rows and inflates the sum. Joining on the full composite key restores one-to-one matching. A broadcast hint changes performance, not the result. A left join over the same incomplete key still produces the multiplied rows. `distinct()` on the joined rows can remove legitimate repeated values and does not correct the logic.',
				trap: 'Inflated sums after a join usually mean a missing join key (fan-out). Join on all key columns.',
				explanationEs:
					'Unir por una clave parcial empareja cada línea de un pedido con cada envío de ese pedido, lo que multiplica las filas e infla la suma. Unir por la clave compuesta completa recupera la coincidencia uno a uno. Un broadcast hint cambia el rendimiento, no el resultado. Un left join sobre la misma clave incompleta sigue produciendo las filas multiplicadas. `distinct()` sobre las filas unidas puede eliminar valores repetidos legítimos y no corrige la lógica.',
				trapEs: 'Unas sumas infladas después de un join suelen indicar que falta una clave (fan-out). Une por todas las columnas de la clave.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-join'],
			},
			{
				id: 'm3-b4',
				objective: O2,
				kind: 'code',
				stem: 'DataFrames `a` and `b` each have 100 rows with the same schema and column order. No duplicates exist inside either one, but 30 rows of `b` are identical to rows of `a`. Both are registered as temporary views `a` and `b`. The code below runs two counts.\n\nWhat do the two counts return, in order?',
				code: {
					lang: 'python',
					src: `n_sql = spark.sql("SELECT * FROM a UNION SELECT * FROM b").count()
n_df = a.union(b).count()`,
				},
				options: [
					'`n_sql` = 170 and `n_df` = 170',
					'`n_sql` = 200 and `n_df` = 170',
					'`n_sql` = 170 and `n_df` = 200',
					'`n_sql` = 200 and `n_df` = 200',
				],
				stemEs: 'Los DataFrames `a` y `b` tienen 100 filas cada uno, con el mismo esquema y orden de columnas. No hay duplicados dentro de ninguno, pero 30 filas de `b` son idénticas a filas de `a`. Ambos están registrados como vistas temporales `a` y `b`. El código de abajo ejecuta dos conteos.\n\n¿Qué devuelven los dos conteos, en orden?',
				optionsEs: [
					'`n_sql` = 170 y `n_df` = 170',
					'`n_sql` = 200 y `n_df` = 170',
					'`n_sql` = 170 y `n_df` = 200',
					'`n_sql` = 200 y `n_df` = 200',
				],
				answer: 2,
				explanation:
					'SQL `UNION` removes duplicate rows, so the 30 shared rows count once and the result has 170 rows. The DataFrame `union` method behaves like SQL `UNION ALL`: it keeps every row, so it returns 200. The names are a classic trap, because the DataFrame API has no deduplicating union. `unionAll` is just an alias of `union`.',
				trap: 'DataFrame union and unionAll never deduplicate. Only SQL UNION does.',
				explanationEs:
					'`UNION` en SQL elimina las filas duplicadas, así que las 30 filas compartidas cuentan una vez y el resultado tiene 170. El método `union` de DataFrame se comporta como `UNION ALL` en SQL: conserva todas las filas, así que devuelve 200. Los nombres son una trampa clásica, porque la API de DataFrame no tiene un union que elimine duplicados. `unionAll` es solo un alias de `union`.',
				trapEs: 'union y unionAll de DataFrame nunca eliminan duplicados. Solo lo hace UNION de SQL.',
				docs: [
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-setops',
					'https://docs.databricks.com/aws/en/pyspark/',
				],
			},
			{
				id: 'm3-b5',
				objective: O3,
				kind: 'code',
				stem: 'A bronze column `tags` contains values such as `a|b|c`. An engineer wants an array column with the three tags and runs the code below. The resulting array is split between every character, pipes included.\n\nWhat is the cause and the fix?',
				code: {
					lang: 'python',
					src: `from pyspark.sql import functions as F

df = df.withColumn("tag_array", F.split("tags", "|"))`,
				},
				options: [
					'`|` means alternation in a regex; escape it with `F.split("tags", "\\\\|")`',
					'`split` only accepts single-character delimiters from a list; wrap the delimiter in `F.lit("|")`',
					'`withColumn` cannot create an array column; use `selectExpr` with `explode` instead',
					'The column must be cast to `binary` before it can be split on special characters',
				],
				stemEs: 'Una columna bronze `tags` contiene valores como `a|b|c`. Un ingeniero quiere una columna de tipo array con las tres etiquetas y ejecuta el código de abajo. El array resultante queda dividido en cada carácter, incluidos los pipes.\n\n¿Cuál es la causa y cómo se corrige?',
				optionsEs: [
					'`|` significa alternancia en una regex; hay que escaparlo con `F.split("tags", "\\\\|")`',
					'`split` solo acepta delimitadores de un carácter de una lista; hay que envolver el delimitador en `F.lit("|")`',
					'`withColumn` no puede crear una columna array; hay que usar `selectExpr` con `explode`',
					'La columna debe convertirse a `binary` antes de poder dividirla por caracteres especiales',
				],
				answer: 0,
				explanation:
					'The second argument of `split` is a Java regular expression. A bare `|` is the alternation operator with two empty alternatives, so it matches between every character. Escaping it as `\\|` makes it a literal pipe. `withColumn` can create array columns, `F.lit` does not change how the pattern is interpreted, and casting to binary is unrelated.',
				trap: 'split takes a regex. Escape special characters such as | and . to split on them literally.',
				explanationEs:
					'El segundo argumento de `split` es una expresión regular de Java. Un `|` sin escapar es el operador de alternancia con dos alternativas vacías, así que coincide entre todos los caracteres. Escaparlo como `\\|` lo convierte en una barra literal. `withColumn` sí puede crear columnas de tipo array, `F.lit` no cambia cómo se interpreta el patrón y convertir a binario no tiene relación.',
				trapEs: 'split recibe una regex. Escapa los caracteres especiales como | y . para dividir por ellos de forma literal.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/functions/split'],
			},
			{
				id: 'm3-b6',
				objective: O4,
				kind: 'scenario',
				stem: 'A product dashboard shows daily unique visitors computed from a table with 5 billion events per day. The exact number is not required, an error of a few percent is acceptable, and the query must run as fast and as cheaply as possible.\n\nWhich aggregation should the data engineer use?',
				options: [
					'`COUNT(visitor_id)` over the day, because it scans the data only once',
					'`COUNT(DISTINCT visitor_id)` over the day, because it is the standard way to count unique values',
					'`SELECT COUNT(*) FROM (SELECT DISTINCT visitor_id FROM events)` to get the exact value',
					'`approx_count_distinct(visitor_id)` over the day',
				],
				stemEs: 'Un dashboard de producto muestra los visitantes únicos diarios, calculados a partir de una tabla con 5 mil millones de eventos por día. No se necesita el número exacto, se acepta un error de un pequeño porcentaje y la consulta debe ser lo más rápida y barata posible.\n\n¿Qué agregación debe usar el data engineer?',
				optionsEs: [
					'`COUNT(visitor_id)` sobre el día, porque recorre los datos una sola vez',
					'`COUNT(DISTINCT visitor_id)` sobre el día, porque es la forma estándar de contar valores únicos',
					'`SELECT COUNT(*) FROM (SELECT DISTINCT visitor_id FROM events)` para obtener el valor exacto',
					'`approx_count_distinct(visitor_id)` sobre el día',
				],
				answer: 3,
				explanation:
					'`approx_count_distinct` uses a probabilistic sketch with a bounded error (5% relative standard deviation by default), needs far less memory and shuffle than an exact distinct count, and fits a dashboard that tolerates small errors. `COUNT(visitor_id)` counts every non-null event, not unique visitors. `COUNT(DISTINCT ...)` and the subquery with `DISTINCT` are exact, which is more expensive on 5 billion rows.',
				trap: 'When "approximate is fine" and the data is huge, approx_count_distinct beats an exact distinct count.',
				explanationEs:
					'`approx_count_distinct` usa un sketch probabilístico con error acotado (5% de desviación estándar relativa por defecto), necesita mucha menos memoria y shuffle que un conteo distinto exacto, y encaja en un dashboard que tolera errores pequeños. `COUNT(visitor_id)` cuenta todos los eventos no nulos, no los visitantes únicos. `COUNT(DISTINCT ...)` y la subconsulta con `DISTINCT` son exactos, lo que resulta más costoso con 5.000 millones de filas.',
				trapEs: 'Cuando "aproximado está bien" y los datos son enormes, approx_count_distinct le gana a un conteo distinto exacto.',
				docs: ['https://docs.databricks.com/aws/en/sql/language-manual/functions/approx_count_distinct'],
			},
			{
				id: 'm3-b7',
				objective: O5,
				kind: 'scenario',
				stem: 'A nightly classic job runs a large join in 42 minutes. The engineer suspects the default `spark.sql.shuffle.partitions` of 200 creates tasks that are too large. The team wants to tune it in a safe, evidence-based way.\n\nWhich approach should the engineer follow?',
				options: [
					'Raise the value until spill disappears on a 1% sample of the data, then apply that number to the full job',
					'Record the baseline duration and shuffle metrics, change only this value, re-run, compare the metrics, and keep or revert the change',
					'Raise executor memory along with `spark.sql.shuffle.partitions`, re-run, and compare only the total duration with the previous night',
					'Apply the value from a colleague\'s job with a similar input size and check that the run still succeeds',
				],
				stemEs: 'Un job clásico nocturno ejecuta un join grande en 42 minutos. El ingeniero sospecha que el valor por defecto de `spark.sql.shuffle.partitions`, 200, crea tareas demasiado grandes. El equipo quiere ajustarlo de forma segura y basada en evidencia.\n\n¿Qué enfoque debe seguir el ingeniero?',
				optionsEs: [
					'Subir el valor hasta que desaparezca el spill en una muestra del 1% de los datos y luego aplicar ese número al job completo',
					'Registrar la duración y las métricas de shuffle de referencia, cambiar solo este valor, volver a ejecutar, comparar las métricas y mantener o revertir el cambio',
					'Subir la memoria de los executors junto con `spark.sql.shuffle.partitions`, volver a ejecutar y comparar solo la duración total con la noche anterior',
					'Aplicar el valor del job de un colega con un tamaño de entrada similar y comprobar que la ejecución sigue terminando bien',
				],
				answer: 1,
				explanation: 'Tuning is a measure, change, re-measure loop: take a baseline in the Spark UI or query profile, modify one parameter so the effect can be attributed, run again and compare. A 1% sample produces much smaller shuffle partitions than the real data, so the value does not carry over. Changing memory and partitions together hides which one helped, and total duration alone does not show what happened to the tasks. Copying a setting from another job ignores the data volume and the plan of this job, and a successful run says nothing about performance.',
				trap: 'Tune one parameter at a time and re-measure. A setting that helped another job is not evidence for yours.',
				explanationEs:
					'Hacer tuning es un ciclo de medir, cambiar y volver a medir: toma una línea base en la Spark UI o el query profile, modifica un solo parámetro para poder atribuirle el efecto, ejecuta otra vez y compara. Una muestra del 1% produce shuffle partitions mucho más pequeñas que los datos reales, así que el valor no se puede trasladar. Cambiar memoria y particiones a la vez oculta cuál ayudó, y la duración total por sí sola no muestra qué pasó con las tareas. Copiar un ajuste de otro job ignora el volumen de datos y el plan de este, y que una ejecución termine bien no dice nada sobre el rendimiento.',
				trapEs: 'Ajusta un parámetro a la vez y vuelve a medir. Que un ajuste ayudara a otro job no es evidencia para el tuyo.',
				docs: [
					'https://docs.databricks.com/aws/en/optimizations/aqe',
					'https://docs.databricks.com/aws/en/spark/conf',
				],
			},
			{
				id: 'm3-b8',
				objective: O6,
				kind: 'scenario',
				stem: 'The silver table `silver.customers` contains PII columns. The analytics team needs a Gold object in Unity Catalog that exposes only `customer_id`, `segment` and `country`, always reflects the latest silver data, and does not duplicate storage or require any refresh schedule.\n\nWhich object should the data engineer create?',
				options: [
					'A materialized view over `customer_id`, `segment` and `country`, kept current with `SCHEDULE EVERY 1 HOUR` on serverless',
					'A streaming table that reads the silver table with `STREAM` and selects only the three columns',
					'A view: `CREATE VIEW gold.customers_public AS SELECT customer_id, segment, country FROM silver.customers`',
					'A table created with `CREATE TABLE ... AS SELECT` of the three columns, run once',
				],
				stemEs: 'La tabla silver `silver.customers` contiene columnas con PII. El equipo de analítica necesita un objeto Gold en Unity Catalog que exponga solo `customer_id`, `segment` y `country`, que siempre refleje los últimos datos de silver y que no duplique almacenamiento ni requiera programar actualizaciones.\n\n¿Qué objeto debe crear el data engineer?',
				optionsEs: [
					'Una materialized view sobre `customer_id`, `segment` y `country`, mantenida al día con `SCHEDULE EVERY 1 HOUR` en serverless',
					'Una streaming table que lee la tabla silver con `STREAM` y selecciona solo las tres columnas',
					'Una vista: `CREATE VIEW gold.customers_public AS SELECT customer_id, segment, country FROM silver.customers`',
					'Una tabla creada con `CREATE TABLE ... AS SELECT` de las tres columnas, ejecutado una sola vez',
				],
				answer: 2,
				explanation:
					'A view stores only the query and evaluates it when it is read, so it always shows current data, uses no extra storage and has nothing to refresh. A materialized view stores results and can be up to one refresh interval stale. A streaming table keeps its own copy and is designed for incremental append processing. A CTAS table is a one-time snapshot that goes stale as soon as silver changes.',
				trap: 'Always current, no storage, no refresh: that is a view. Precomputed and scheduled is a materialized view.',
				explanationEs:
					'Una vista guarda solo la consulta y la evalúa al leerla, así que siempre muestra datos actuales, no usa almacenamiento adicional y no hay nada que actualizar. Una materialized view guarda resultados y puede estar desactualizada hasta un intervalo de actualización. Una streaming table mantiene su propia copia y está diseñada para procesar de forma incremental datos que se agregan. Una tabla CTAS es una foto única que queda desactualizada en cuanto cambia silver.',
				trapEs: 'Siempre actual, sin almacenamiento y sin actualizaciones: eso es una vista. Precalculada y programada es una materialized view.',
				docs: [
					'https://docs.databricks.com/aws/en/views/',
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-view',
				],
			},
			{
				id: 'm3-b9',
				objective: O6,
				kind: 'scenario',
				stem: 'New JSON event files land in a Unity Catalog volume all day. A pipeline must load each file once into a Delta table, processing only newly arrived data on each refresh and never reprocessing the history. The team writes the logic in SQL.\n\nWhich statement should the data engineer use?',
				options: [
					'`CREATE OR REFRESH STREAMING TABLE bronze.events AS SELECT * FROM STREAM read_files(\'/Volumes/main/raw/events/\', format => \'json\')`',
					'`CREATE MATERIALIZED VIEW bronze.events AS SELECT * FROM read_files(\'/Volumes/main/raw/events/\', format => \'json\')`',
					'`CREATE VIEW bronze.events AS SELECT * FROM read_files(\'/Volumes/main/raw/events/\', format => \'json\')`',
					'`CREATE OR REPLACE TABLE bronze.events AS SELECT * FROM read_files(\'/Volumes/main/raw/events/\', format => \'json\')`',
				],
				stemEs: 'Durante todo el día llegan archivos JSON de eventos nuevos a un volumen de Unity Catalog. Un pipeline debe cargar cada archivo una sola vez en una tabla Delta, procesando solo los datos recién llegados en cada actualización y sin reprocesar nunca el histórico. El equipo escribe la lógica en SQL.\n\n¿Qué sentencia debe usar el data engineer?',
				answer: 0,
				explanation:
					'A streaming table over `STREAM read_files(...)` tracks which files were already processed and handles only new ones on each refresh. The other options read the whole folder every time: a view recomputes on every query, a materialized view is a precomputed query result that is not an append-only ingestion engine, and `CREATE OR REPLACE TABLE ... AS SELECT` rewrites the table and rereads all history on each run.',
				trap: 'Incremental ingestion of new data is a streaming table with STREAM. Batch SELECT forms reread everything.',
				explanationEs:
					'Una streaming table sobre `STREAM read_files(...)` lleva registro de los archivos ya procesados y trata solo los nuevos en cada actualización. Las demás opciones leen toda la carpeta cada vez: una vista recalcula en cada consulta, una materialized view es el resultado precalculado de una consulta y no un motor de ingesta append-only, y `CREATE OR REPLACE TABLE ... AS SELECT` reescribe la tabla y vuelve a leer todo el historial en cada ejecución.',
				trapEs: 'La ingesta incremental de datos nuevos es una streaming table con STREAM. Las formas con SELECT batch vuelven a leer todo.',
				docs: [
					'https://docs.databricks.com/aws/en/ldp/streaming-tables',
					'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-create-streaming-table',
				],
			},
			{
				id: 'm3-b10',
				objective: O7,
				kind: 'scenario',
				stem: 'A Python Lakeflow pipeline builds `silver_users`. The rules are: rows with a NULL `user_id` must be discarded; rows with an invalid `email` must stay in the table but be reported in the quality metrics; and the update must stop if any `age` is negative.\n\nWhich set of decorators implements these rules?',
				options: [
					'`@dp.expect_or_fail` for `user_id`, `@dp.expect_or_drop` for `email`, `@dp.expect` for `age`',
					'`@dp.expect_or_drop` for `user_id`, `@dp.expect_or_drop` for `email`, `@dp.expect_or_fail` for `age`',
					'`@dp.expect` for `user_id`, `@dp.expect_or_fail` for `email`, `@dp.expect_or_drop` for `age`',
					'`@dp.expect_or_drop` for `user_id`, `@dp.expect` for `email`, `@dp.expect_or_fail` for `age`',
				],
				stemEs: 'Un pipeline de Lakeflow en Python construye `silver_users`. Las reglas son: las filas con `user_id` NULL se deben descartar; las filas con un `email` inválido deben quedarse en la tabla pero reportarse en las métricas de calidad; y la actualización debe detenerse si algún `age` es negativo.\n\n¿Qué conjunto de decoradores implementa estas reglas?',
				optionsEs: [
					'`@dp.expect_or_fail` para `user_id`, `@dp.expect_or_drop` para `email`, `@dp.expect` para `age`',
					'`@dp.expect_or_drop` para `user_id`, `@dp.expect_or_drop` para `email`, `@dp.expect_or_fail` para `age`',
					'`@dp.expect` para `user_id`, `@dp.expect_or_fail` para `email`, `@dp.expect_or_drop` para `age`',
					'`@dp.expect_or_drop` para `user_id`, `@dp.expect` para `email`, `@dp.expect_or_fail` para `age`',
				],
				answer: 3,
				explanation:
					'Discarding rows is `expect_or_drop`, keeping invalid rows while counting them is the default `expect` (warn), and stopping the update is `expect_or_fail`. The correct mapping is therefore drop for `user_id`, warn for `email` and fail for `age`. The other options swap at least one action: one would fail the update on NULL ids, another would drop the emails that must be kept, and another would only warn on negative ages instead of stopping.',
				trap: 'expect = warn (keep and count), expect_or_drop = discard, expect_or_fail = stop the update.',
				explanationEs:
					'Descartar filas es `expect_or_drop`, conservar las filas inválidas y contarlas es el `expect` por defecto (warn), y detener la actualización es `expect_or_fail`. Por eso lo correcto es drop para `user_id`, warn para `email` y fail para `age`. Las demás opciones cambian al menos una acción: una haría fallar la actualización con los id NULL, otra descartaría los correos que se deben conservar y otra solo avisaría con las edades negativas en lugar de detenerse.',
				trapEs: 'expect = warn (conserva y cuenta), expect_or_drop = descarta, expect_or_fail = detiene la actualización.',
				docs: ['https://docs.databricks.com/aws/en/ldp/expectations'],
			},
		],
	},
];
