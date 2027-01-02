import type { QuestionRound } from '../types';

const O1 =
	'Differentiate between managed and external tables in Unity Catalog and perform basic operations (create, modify, delete, and convert between managed and external tables) on them.';
const O2 =
	'Configure access controls using the UI and SQL by applying GRANT, REVOKE, and DENY privileges to principals (users, groups, and service principals) at appropriate levels of the security hierarchy.';
const O3 = 'Understand column-level masking and row-level security to restrict data visibility based on user groups.';
const O4 =
	'Understand Unity Catalog ABAC policies to centrally control row-level filtering and column masking for sensitive data.';

const U_MANAGED = 'https://docs.databricks.com/aws/en/tables/managed';
const U_EXTERNAL = 'https://docs.databricks.com/aws/en/tables/external';
const U_CONVERT = 'https://docs.databricks.com/aws/en/tables/convert-external-managed';
const U_UNDROP = 'https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-ddl-undrop-table';
const U_PRIV = 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/';
const U_FILTERS = 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/';
const U_ABAC = 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/';
const U_POLICIES = 'https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/policies';

export const m7: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm7-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'Two days ago an engineer ran `DROP TABLE main.sales.orders` on a Unity Catalog **managed** table by mistake. The business needs the table and its data back, and nobody has a copy of the files.\n\nWhich action should the data engineer take?',
				options: [
					'Run `RESTORE TABLE main.sales.orders TO VERSION AS OF 0`, because the Delta log keeps the table history',
					'Run `UNDROP TABLE main.sales.orders`, which recovers a dropped managed table within the retention window',
					'Run `CREATE TABLE main.sales.orders LOCATION` pointing at the old storage path to re-register the files',
					'Query `main.sales.orders VERSION AS OF 0` to read the data and rebuild the table from the result',
				],
				stemEs: 'Hace dos días, un ingeniero ejecutó por error `DROP TABLE main.sales.orders` sobre una tabla **administrada** de Unity Catalog. El negocio necesita recuperar la tabla y sus datos, y nadie tiene una copia de los archivos.\n\n¿Qué acción debe tomar el data engineer?',
				optionsEs: [
					'Ejecutar `RESTORE TABLE main.sales.orders TO VERSION AS OF 0`, porque el log de Delta conserva el historial de la tabla',
					'Ejecutar `UNDROP TABLE main.sales.orders`, que recupera una tabla administrada eliminada dentro del periodo de retención',
					'Ejecutar `CREATE TABLE main.sales.orders LOCATION` apuntando a la antigua ruta de almacenamiento para volver a registrar los archivos',
					'Consultar `main.sales.orders VERSION AS OF 0` para leer los datos y reconstruir la tabla a partir del resultado',
				],
				answer: 1,
				explanation:
					'Dropping a managed table removes its metadata and, eventually, its data, but Unity Catalog keeps dropped managed tables recoverable with UNDROP for a retention window (7 days by default). RESTORE and time travel need the table to exist. Re-registering with LOCATION is the pattern for external tables, and the managed storage path is not something you point to yourself.',
				trap: 'Managed DROP is not instantly permanent. UNDROP is the answer inside the retention window; RESTORE only works on a table that still exists.',
				explanationEs:
					'Borrar una tabla administrada elimina sus metadatos y, con el tiempo, sus datos, pero Unity Catalog permite recuperarla con UNDROP durante una ventana de retención (7 días por defecto). RESTORE y time travel necesitan que la tabla exista. Volver a registrarla con LOCATION es el patrón de las tablas externas, y la ruta de almacenamiento administrado no es algo a lo que apuntes por tu cuenta.',
				trapEs: 'El DROP de una tabla administrada no es permanente al instante. UNDROP es la respuesta dentro de la ventana de retención; RESTORE solo funciona con una tabla que todavía existe.',
				docs: [U_UNDROP, U_MANAGED],
			},
			{
				id: 'm7-a2',
				objective: O1,
				kind: 'scenario',
				stem: 'A legacy tool outside Databricks must read the Delta files of `main.sales.orders` from a fixed path in the team\'s own bucket. The table is currently a Unity Catalog managed table. The team wants the data to stay registered in Unity Catalog and wants to keep every row.\n\nWhich approach is supported?',
				options: [
					'Run `ALTER TABLE main.sales.orders SET EXTERNAL`, so the existing table keeps its data files and changes type in place',
					'Run `ALTER TABLE main.sales.orders UNSET MANAGED`, which converts any managed table into an external one in place',
					'Set the table property `type = EXTERNAL` with `ALTER TABLE ... SET TBLPROPERTIES`, then run `REFRESH TABLE` and repoint consumers',
					'Create an external table at that path with `CREATE TABLE ... LOCATION ... AS SELECT` from the managed one, then repoint consumers',
				],
				stemEs: 'Una herramienta heredada fuera de Databricks debe leer los archivos Delta de `main.sales.orders` desde una ruta fija en el bucket propio del equipo. Hoy la tabla es una tabla administrada de Unity Catalog. El equipo quiere que los datos sigan registrados en Unity Catalog y quiere conservar todas las filas.\n\n¿Qué enfoque es compatible?',
				optionsEs: [
					'Ejecutar `ALTER TABLE main.sales.orders SET EXTERNAL`, para que la tabla existente conserve sus archivos de datos y cambie de tipo en el mismo lugar',
					'Ejecutar `ALTER TABLE main.sales.orders UNSET MANAGED`, que convierte cualquier tabla administrada en externa en el mismo lugar',
					'Definir la propiedad de tabla `type = EXTERNAL` con `ALTER TABLE ... SET TBLPROPERTIES`, luego ejecutar `REFRESH TABLE` y redirigir a los consumidores',
					'Crear una tabla externa en esa ruta con `CREATE TABLE ... LOCATION ... AS SELECT` desde la administrada y luego redirigir a los consumidores',
				],
				answer: 3,
				explanation:
					'There is no in-place conversion from managed to external. The supported conversion is external to managed with SET MANAGED. To end up with an external table you create it in an external location and copy the data with CTAS. UNSET MANAGED is only the rollback of a previous SET MANAGED within 14 days, `SET EXTERNAL` applies only to foreign tables, and no table property changes the type.',
				trap: 'Only external to managed can be converted. UNSET MANAGED is a rollback, not a managed to external conversion.',
				explanationEs:
					'No existe una conversión directa de administrada a externa. La conversión compatible es de externa a administrada con SET MANAGED. Para terminar con una tabla externa, la creas en una ubicación externa y copias los datos con CTAS. UNSET MANAGED es solo la reversión de un SET MANAGED anterior dentro de 14 días, `SET EXTERNAL` se aplica solo a foreign tables, y ninguna propiedad de la tabla cambia su tipo.',
				trapEs: 'Solo se puede convertir de externa a administrada. UNSET MANAGED es una reversión, no una conversión de administrada a externa.',
				docs: [U_CONVERT, U_EXTERNAL],
			},
			{
				id: 'm7-a3',
				objective: O2,
				kind: 'code',
				stem: 'The `analysts` group (account-level) tries to run `SELECT * FROM main.sales.orders` and receives a permission error saying the schema cannot be accessed. An admin checks the existing privileges.\n\nWhich grant is missing?',
				code: {
					lang: 'sql',
					src: `SHOW GRANTS ON CATALOG main;
-- analysts | USE CATALOG

SHOW GRANTS ON SCHEMA main.sales;
-- (no grants for analysts)

SHOW GRANTS ON TABLE main.sales.orders;
-- analysts | SELECT`,
				},
				options: [
					'`GRANT USE SCHEMA ON SCHEMA main.sales TO analysts`',
					'`GRANT MANAGE ON TABLE main.sales.orders TO analysts`',
					'`GRANT BROWSE ON CATALOG main TO analysts`',
					'`GRANT ALL PRIVILEGES ON TABLE main.sales.orders TO analysts`',
				],
				stemEs: 'El grupo `analysts` (a nivel de cuenta) intenta ejecutar `SELECT * FROM main.sales.orders` y recibe un error de permisos que dice que no se puede acceder al esquema. Un administrador revisa los privilegios existentes.\n\n¿Qué permiso falta?',
				answer: 0,
				explanation:
					'Reading a table needs USE CATALOG on the catalog, USE SCHEMA on the schema and SELECT on the table. The group already has the first and the last, so USE SCHEMA is what is missing. MANAGE lets you grant and revoke but does not add the missing USE privilege. BROWSE only exposes metadata. ALL PRIVILEGES on the table does not include USE SCHEMA, which belongs to the schema.',
				trap: 'A SELECT grant alone is never enough. Check the three levels: USE CATALOG, USE SCHEMA, SELECT.',
				explanationEs:
					'Leer una tabla necesita USE CATALOG en el catálogo, USE SCHEMA en el esquema y SELECT en la tabla. El grupo ya tiene el primero y el último, así que falta USE SCHEMA. MANAGE permite otorgar y revocar, pero no agrega el privilegio USE que falta. BROWSE solo expone metadatos. ALL PRIVILEGES sobre la tabla no incluye USE SCHEMA, que pertenece al esquema.',
				trapEs: 'Un GRANT de SELECT por sí solo nunca basta. Revisa los tres niveles: USE CATALOG, USE SCHEMA, SELECT.',
				docs: [U_PRIV],
			},
			{
				id: 'm7-a4',
				objective: O2,
				kind: 'scenario',
				stem: 'A nightly Lakeflow Job runs as a service principal and must read every table in `main.sales`, including tables created later. Security requires least privilege: no write access and no ability to manage permissions. The principal currently has no privileges.\n\nWhich set of grants meets these requirements?',
				options: [
					'`ALL PRIVILEGES` on the catalog `main`, so that every current and future schema and table is covered',
					'`SELECT` on each existing table in `main.sales`, plus a new `GRANT` every time another table is created there',
					'`USE CATALOG` on `main`, `USE SCHEMA` on `main.sales` and `SELECT` on the schema `main.sales`',
					'`USE CATALOG` on `main` and `MANAGE` on the schema `main.sales`, which lets it read every table there',
				],
				stemEs: 'Un Lakeflow Job nocturno se ejecuta como service principal y debe leer todas las tablas de `main.sales`, incluidas las que se creen después. Seguridad exige privilegio mínimo: sin acceso de escritura y sin capacidad de administrar permisos. Hoy el principal no tiene ningún privilegio.\n\n¿Qué conjunto de permisos cumple estos requisitos?',
				optionsEs: [
					'`ALL PRIVILEGES` en el catálogo `main`, para cubrir todos los esquemas y tablas actuales y futuros',
					'`SELECT` en cada tabla existente de `main.sales`, más un `GRANT` nuevo cada vez que se cree otra tabla allí',
					'`USE CATALOG` en `main`, `USE SCHEMA` en `main.sales` y `SELECT` en el esquema `main.sales`',
					'`USE CATALOG` en `main` y `MANAGE` en el esquema `main.sales`, lo que le permite leer todas sus tablas',
				],
				answer: 2,
				explanation:
					'Privileges inherit downward, so SELECT granted on the schema covers current and future tables, while USE CATALOG and USE SCHEMA complete the path. That is read-only and does not give MODIFY or MANAGE. ALL PRIVILEGES on the catalog grants far more than reading. Per-table grants break for new tables. MANAGE controls permissions but does not by itself give permission to read data.',
				trap: 'Grant at the level where inheritance fits the need, and remember MANAGE is not a read privilege.',
				explanationEs:
					'Los privilegios se heredan hacia abajo, así que SELECT otorgado en el esquema cubre las tablas actuales y futuras, mientras que USE CATALOG y USE SCHEMA completan el camino. Eso es solo lectura y no da MODIFY ni MANAGE. ALL PRIVILEGES sobre el catálogo otorga mucho más que leer. Los permisos tabla por tabla no cubren las tablas nuevas. MANAGE controla los permisos, pero por sí solo no permite leer datos.',
				trapEs: 'Otorga en el nivel donde la herencia se ajusta a la necesidad, y recuerda que MANAGE no es un privilegio de lectura.',
				docs: [U_PRIV],
			},
			{
				id: 'm7-a5',
				objective: O3,
				kind: 'scenario',
				stem: 'The `main.hr.employees` table has a `salary` column. Members of the `hr_admins` account group must see real salaries; everyone else with access to the table must see `NULL` in that column. The rule must apply whenever anyone queries the table, from notebooks or SQL warehouses.\n\nWhich solution should the data engineer implement?',
				options: [
					'Run `DENY SELECT (salary) ON TABLE main.hr.employees` against all users, then `GRANT` that column back to `hr_admins`',
					'Mask `salary` with `SET MASK`, using a function that returns NULL unless `is_account_group_member(\'hr_admins\')`',
					'Run `REVOKE SELECT ON TABLE main.hr.employees` from every group except `hr_admins`, so that others cannot see salaries',
					'Add a row filter on `salary` that removes the rows holding salary values whenever the user is not in `hr_admins`',
				],
				stemEs: 'La tabla `main.hr.employees` tiene una columna `salary`. Los miembros del grupo de cuenta `hr_admins` deben ver los salarios reales; el resto de quienes tienen acceso a la tabla debe ver `NULL` en esa columna. La regla debe aplicarse siempre que alguien consulte la tabla, desde notebooks o SQL warehouses.\n\n¿Qué solución debe implementar el data engineer?',
				optionsEs: [
					'Ejecutar `DENY SELECT (salary) ON TABLE main.hr.employees` contra todos los usuarios y luego un `GRANT` de esa columna a `hr_admins`',
					'Enmascarar `salary` con `SET MASK`, usando una función que devuelve NULL salvo que se cumpla `is_account_group_member(\'hr_admins\')`',
					'Ejecutar `REVOKE SELECT ON TABLE main.hr.employees` a todos los grupos excepto `hr_admins`, para que los demás no vean los salarios',
					'Agregar un filtro de filas sobre `salary` que elimine las filas con valores de salario cuando el usuario no está en `hr_admins`',
				],
				answer: 1,
				explanation:
					'A column mask is a SQL function attached to the column that returns either the real value or a masked value depending on who queries, and it applies to every access path to the table. Unity Catalog has no column-level DENY. Revoking SELECT removes all access to the table, not just one column. A row filter removes rows and cannot return NULL for a single column.',
				trap: '“DENY on the column” does not exist in Unity Catalog. Column visibility by group is a column mask.',
				explanationEs:
					'Una column mask es una función SQL asociada a la columna que devuelve el valor real o uno enmascarado según quién consulta, y se aplica a todas las vías de acceso a la tabla. Unity Catalog no tiene DENY a nivel de columna. Revocar SELECT quita todo el acceso a la tabla, no solo a una columna. Un row filter elimina filas y no puede devolver NULL en una sola columna.',
				trapEs: '“DENY en la columna” no existe en Unity Catalog. La visibilidad de una columna por grupo es una column mask.',
				docs: [U_FILTERS],
			},
			{
				id: 'm7-a6',
				objective: O3,
				kind: 'code',
				stem: 'A row filter is attached to `main.sales.orders`, which holds 100 rows with `region = \'US\'` and 60 rows with `region = \'EU\'`. A user who belongs to the account group `analysts` and does **not** belong to `admin` then runs `SELECT count(*) FROM main.sales.orders`.\n\nWhat does the query return?',
				code: {
					lang: 'sql',
					src: `CREATE FUNCTION main.gov.us_filter(region STRING)
RETURN IF(is_account_group_member('admin'), true, region = 'US');

ALTER TABLE main.sales.orders
SET ROW FILTER main.gov.us_filter ON (region);`,
				},
				options: [
					'100, because only the rows with region US are visible to users outside the admin group',
					'160, because `count(*)` is not affected by row filters',
					'60, because the filter hides the US rows from users who are not members of the admin group',
					'An error, because a filter on `region` requires the query to select that column explicitly',
				],
				stemEs: 'Hay un filtro de filas asociado a `main.sales.orders`, que contiene 100 filas con `region = \'US\'` y 60 filas con `region = \'EU\'`. Un usuario que pertenece al grupo de cuenta `analysts` y **no** pertenece a `admin` ejecuta `SELECT count(*) FROM main.sales.orders`.\n\n¿Qué devuelve la consulta?',
				optionsEs: [
					'100, porque los usuarios fuera del grupo admin solo ven las filas con región US',
					'160, porque a `count(*)` no le afectan los filtros de filas',
					'60, porque el filtro oculta las filas US a los usuarios que no son miembros del grupo admin',
					'Un error, porque un filtro sobre `region` exige que la consulta seleccione esa columna de forma explícita',
				],
				answer: 0,
				explanation:
					'The filter function is evaluated for every query on the table. For a user outside `admin` it returns `region = \'US\'`, so only the 100 US rows are visible, and aggregates such as count(*) run on the filtered rows. Admin members would see all 160. Filters do not depend on which columns are selected.',
				trap: 'A row filter shapes the data before any aggregate. Users never see a count of rows they cannot see.',
				explanationEs:
					'La función del filtro se evalúa en cada consulta a la tabla. Para un usuario fuera de `admin` devuelve `region = \'US\'`, así que solo son visibles las 100 filas de US, y las agregaciones como count(*) se calculan sobre las filas filtradas. Los miembros de admin verían las 160. Los filtros no dependen de qué columnas se seleccionen.',
				trapEs: 'Un row filter se aplica a los datos antes de cualquier agregación. Los usuarios nunca ven un conteo de filas que no pueden ver.',
				docs: [U_FILTERS],
			},
			{
				id: 'm7-a7',
				objective: O4,
				kind: 'scenario',
				stem: 'A company has 300 tables in the catalog `prod`. Columns holding national IDs carry the governed tag `pii = national_id`, and new tables with the same tag appear every week. The security team wants national IDs masked for the `contractors` group in all current and future tables, without editing each table.\n\nWhich solution fits?',
				options: [
					'Run `ALTER TABLE ... ALTER COLUMN ... SET MASK` on each of the tagged columns, and repeat the statement for every new table',
					'Create a view over each of the 300 tables that masks the column, and grant `contractors` access only to those views',
					'Add one row filter at the catalog level that hides every row holding a national ID from members of `contractors`',
					'Create an ABAC column mask policy on `prod` for `contractors` that matches `has_tag_value(\'pii\', \'national_id\')`',
				],
				stemEs: 'Una empresa tiene 300 tablas en el catálogo `prod`. Las columnas con documentos de identidad llevan la etiqueta gobernada `pii = national_id`, y cada semana aparecen tablas nuevas con la misma etiqueta. El equipo de seguridad quiere que los documentos de identidad se enmascaren para el grupo `contractors` en todas las tablas actuales y futuras, sin editar cada tabla.\n\n¿Qué solución encaja?',
				optionsEs: [
					'Ejecutar `ALTER TABLE ... ALTER COLUMN ... SET MASK` en cada una de las columnas etiquetadas y repetir la sentencia para cada tabla nueva',
					'Crear una vista sobre cada una de las 300 tablas que enmascare la columna y dar a `contractors` acceso solo a esas vistas',
					'Agregar un filtro de filas a nivel de catálogo que oculte a los miembros de `contractors` toda fila con un documento de identidad',
					'Crear en `prod` una política ABAC de máscara de columna para `contractors` que coincida con `has_tag_value(\'pii\', \'national_id\')`',
				],
				answer: 3,
				explanation:
					'ABAC policies are defined once on a catalog, schema or table and apply to every table in that scope whose columns match the governed tag, including tables created later. Per-table masks and per-table views need manual work for each of the 300 tables and for each new one. A row filter removes rows, not column values, and filters are not set at catalog level without a policy.',
				trap: 'When the scenario stresses many tables and future tables with a shared tag, the answer is an ABAC policy, not per-table masks.',
				explanationEs:
					'Las políticas ABAC se definen una vez en un catálogo, esquema o tabla y se aplican a todas las tablas de ese alcance cuyas columnas coincidan con el governed tag, incluidas las que se creen después. Las máscaras y las vistas por tabla exigen trabajo manual en cada una de las 300 tablas y en cada tabla nueva. Un row filter elimina filas, no valores de columnas, y los filtros no se definen a nivel de catálogo sin una política.',
				trapEs: 'Cuando el escenario insiste en muchas tablas y tablas futuras con un tag compartido, la respuesta es una política ABAC, no máscaras por tabla.',
				docs: [U_ABAC, U_POLICIES],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm7-b1',
				objective: O1,
				kind: 'scenario',
				stem: 'An engineer dropped the Unity Catalog **external** table `main.raw.clicks`, whose data sits in `s3://acme-lake/raw/clicks` inside an external location. The team needs the table back, with the same files and no data movement.\n\nWhich statement is correct?',
				options: [
					'The files were deleted with the table, so the data must be restored from a Delta time travel version',
					'The table can be recovered only with `UNDROP`, because dropping an external table removes its data after the retention window',
					'The files remain in storage, so the table can be re-registered with `CREATE TABLE main.raw.clicks LOCATION \'s3://acme-lake/raw/clicks\'`',
					'The table cannot be re-created until a metastore admin recreates the external location',
				],
				stemEs: 'Un ingeniero eliminó la tabla **externa** de Unity Catalog `main.raw.clicks`, cuyos datos están en `s3://acme-lake/raw/clicks`, dentro de una ubicación externa. El equipo necesita recuperar la tabla, con los mismos archivos y sin mover datos.\n\n¿Qué afirmación es correcta?',
				optionsEs: [
					'Los archivos se borraron con la tabla, así que los datos deben restaurarse desde una versión de time travel de Delta',
					'La tabla solo se puede recuperar con `UNDROP`, porque al eliminar una tabla externa sus datos se borran tras el periodo de retención',
					'Los archivos siguen en el almacenamiento, así que la tabla se puede volver a registrar con `CREATE TABLE main.raw.clicks LOCATION \'s3://acme-lake/raw/clicks\'`',
					'La tabla no se puede volver a crear hasta que un administrador del metastore recree la ubicación externa',
				],
				answer: 2,
				explanation:
					'Dropping an external table removes only its metadata. The files stay at the location, so creating a table over the same LOCATION registers them again with no copy. Time travel needs an existing table. Data deletion after a retention window is a managed-table behavior. The external location is not affected by dropping a table.',
				trap: 'External DROP removes metadata only; managed DROP removes data too.',
				explanationEs:
					'Borrar una tabla externa elimina solo sus metadatos. Los archivos siguen en la ubicación, así que crear una tabla sobre el mismo LOCATION los registra de nuevo sin copiar nada. Time travel necesita una tabla existente. Eliminar los datos después de una ventana de retención es un comportamiento de las tablas administradas. Borrar una tabla no afecta la external location.',
				trapEs: 'El DROP de una tabla externa elimina solo los metadatos; el de una administrada elimina también los datos.',
				docs: [U_EXTERNAL],
			},
			{
				id: 'm7-b2',
				objective: O1,
				kind: 'concept',
				stem: 'A team ran `ALTER TABLE main.sales.orders_ext SET MANAGED` to convert an external Delta table to a managed table. Ten days later a downstream consumer turns out to depend on the original storage path.\n\nWhich option is valid?',
				options: [
					'Run `ALTER TABLE main.sales.orders_ext UNSET MANAGED`, which is allowed within 14 days of the conversion',
					'Run `ALTER TABLE main.sales.orders_ext SET EXTERNAL LOCATION` with the old path, which moves the data back there',
					'Run `RESTORE TABLE` to the version just before the conversion, which also returns the table to its external type',
					'Nothing can be done, because a conversion can only be rolled back within 7 days of running it',
				],
				stemEs: 'Un equipo ejecutó `ALTER TABLE main.sales.orders_ext SET MANAGED` para convertir una tabla Delta externa en administrada. Diez días después se descubre que un consumidor posterior depende de la ruta de almacenamiento original.\n\n¿Qué opción es válida?',
				optionsEs: [
					'Ejecutar `ALTER TABLE main.sales.orders_ext UNSET MANAGED`, permitido dentro de los 14 días posteriores a la conversión',
					'Ejecutar `ALTER TABLE main.sales.orders_ext SET EXTERNAL LOCATION` con la ruta antigua, lo que devuelve los datos allí',
					'Ejecutar `RESTORE TABLE` a la versión justo anterior a la conversión, lo que también devuelve la tabla a su tipo externo',
					'No se puede hacer nada, porque una conversión solo se puede revertir dentro de los 7 días posteriores a ejecutarla',
				],
				answer: 0,
				explanation:
					'After SET MANAGED, Databricks keeps the conversion reversible for 14 days and UNSET MANAGED returns the table to external. The ten days fall inside that window. RESTORE rewinds table data, not the table type, and there is no SET EXTERNAL LOCATION command for this.',
				trap: 'UNSET MANAGED is the 14-day rollback of SET MANAGED.',
				explanationEs:
					'Después de SET MANAGED, Databricks mantiene la conversión reversible durante 14 días, y UNSET MANAGED devuelve la tabla a externa. Los diez días caen dentro de esa ventana. RESTORE retrocede los datos de la tabla, no su tipo, y no existe un comando SET EXTERNAL LOCATION para esto.',
				trapEs: 'UNSET MANAGED es la reversión de SET MANAGED dentro de 14 días.',
				docs: [U_CONVERT],
			},
			{
				id: 'm7-b3',
				objective: O2,
				kind: 'scenario',
				stem: 'A data steward must be able to grant and revoke privileges on all tables in `main.finance` for other teams, and to transfer ownership when people leave. Policy says the privilege must **not**, by itself, give the steward read access to the data.\n\nWhich privilege should be granted to the steward on the schema?',
				options: [
					'`ALL PRIVILEGES`, since it covers managing permissions and ownership but leaves out reading the data',
					'`MANAGE`, which allows administering privileges and ownership without granting data access by itself',
					'`SELECT` with permission to re-grant it, so the steward can pass read access on to other teams',
					'`BROWSE`, which lets the steward see object metadata and grant access to other teams without reading data',
				],
				stemEs: 'Un data steward debe poder otorgar y revocar privilegios sobre todas las tablas de `main.finance` a otros equipos, y transferir la propiedad cuando alguien se va. La política dice que el privilegio **no** debe, por sí solo, darle al steward acceso de lectura a los datos.\n\n¿Qué privilegio se le debe otorgar al steward sobre el esquema?',
				optionsEs: [
					'`ALL PRIVILEGES`, ya que cubre la administración de permisos y la propiedad pero deja fuera la lectura de datos',
					'`MANAGE`, que permite administrar privilegios y propiedad sin dar por sí solo acceso a los datos',
					'`SELECT` con permiso para volver a otorgarlo, para que el steward pueda dar acceso de lectura a otros equipos',
					'`BROWSE`, que le permite ver los metadatos de los objetos y dar acceso a otros equipos sin leer los datos',
				],
				answer: 1,
				explanation:
					'MANAGE lets a principal grant and revoke privileges, transfer ownership and drop the object, but it does not grant read access to the data. ALL PRIVILEGES does include data privileges such as SELECT and, in addition, does not include MANAGE. BROWSE only exposes metadata and cannot grant anything. Granting SELECT would let the steward read the data.',
				trap: 'MANAGE administers access; it does not read data. ALL PRIVILEGES does not even include MANAGE.',
				explanationEs:
					'MANAGE permite otorgar y revocar privilegios, transferir la propiedad y borrar el objeto, pero no da acceso de lectura a los datos. ALL PRIVILEGES sí incluye privilegios sobre los datos, como SELECT, y además no incluye MANAGE. BROWSE solo expone metadatos y no puede otorgar nada. Otorgar SELECT permitiría que el data steward leyera los datos.',
				trapEs: 'MANAGE administra el acceso; no lee datos. ALL PRIVILEGES ni siquiera incluye MANAGE.',
				docs: [U_PRIV],
			},
			{
				id: 'm7-b4',
				objective: O2,
				kind: 'code',
				stem: 'An admin runs the following statements as the table owner. Afterwards, a member of the account group `contractors` runs `SELECT * FROM main.sales.orders`. The group also has `USE SCHEMA` on `main.sales`.\n\nWhat happens?',
				code: {
					lang: 'sql',
					src: `GRANT USE CATALOG ON CATALOG main TO contractors;
GRANT SELECT ON CATALOG main TO contractors;

REVOKE SELECT ON TABLE main.sales.orders FROM contractors;`,
				},
				options: [
					'The query fails, because the REVOKE on the table overrides any grant above it',
					'The query fails, because REVOKE at a lower level also removes the inherited grant on the catalog',
					'The query fails, because the REVOKE acts as a DENY on that table for the group',
					'The query succeeds, because SELECT on the catalog is still inherited by every table below it',
				],
				stemEs: 'Un administrador ejecuta las siguientes sentencias como dueño de la tabla. Después, un miembro del grupo de cuenta `contractors` ejecuta `SELECT * FROM main.sales.orders`. El grupo también tiene `USE SCHEMA` en `main.sales`.\n\n¿Qué ocurre?',
				optionsEs: [
					'La consulta falla, porque el REVOKE sobre la tabla anula cualquier permiso de un nivel superior',
					'La consulta falla, porque un REVOKE en un nivel inferior también elimina el permiso heredado del catálogo',
					'La consulta falla, porque el REVOKE actúa como un DENY sobre esa tabla para el grupo',
					'La consulta funciona, porque todas las tablas por debajo del catálogo siguen heredando su SELECT',
				],
				answer: 3,
				explanation:
					'Privileges inherit downward. REVOKE removes only the privilege that was granted at that exact object, and the table had no direct grant. The SELECT granted on the catalog still applies. Unity Catalog has no DENY that a revoke could imitate. To remove access you must revoke at the level where the privilege was granted, or grant at a narrower level in the first place.',
				trap: 'REVOKE is not DENY. It removes only the grant made at that level.',
				explanationEs:
					'Los privilegios se heredan hacia abajo. REVOKE quita solo el privilegio otorgado en ese objeto exacto, y la tabla no tenía ningún permiso directo. El SELECT otorgado en el catálogo sigue vigente. Unity Catalog no tiene un DENY que un REVOKE pudiera imitar. Para quitar el acceso debes revocar en el nivel donde se otorgó el privilegio, u otorgarlo desde el principio en un nivel más específico.',
				trapEs: 'REVOKE no es DENY. Quita solo el permiso otorgado en ese nivel.',
				docs: [U_PRIV],
			},
			{
				id: 'm7-b5',
				objective: O3,
				kind: 'scenario',
				stem: 'A masking function uses `is_member(\'pii_readers\')`. The metastore is shared by three workspaces, and `pii_readers` is defined as an account-level group managed in the account console. Users report inconsistent masking depending on the workspace they use.\n\nWhich change aligns with the recommended approach for Unity Catalog?',
				options: [
					'Create a workspace-local group named `pii_readers` in each of the three workspaces and keep `is_member` in the function',
					'Rewrite the function to use `is_account_group_member(\'pii_readers\')`, which checks membership of account-level groups',
					'Replace the mask with `DENY SELECT` on the column for users outside `pii_readers`, so every workspace applies the same rule',
					'Move the masked table to a different catalog, so that only one of the three workspaces ever queries it',
				],
				stemEs: 'Una función de enmascaramiento usa `is_member(\'pii_readers\')`. El metastore lo comparten tres workspaces, y `pii_readers` está definido como grupo a nivel de cuenta, administrado en la consola de la cuenta. Los usuarios reportan un enmascaramiento inconsistente según el workspace que usan.\n\n¿Qué cambio sigue el enfoque recomendado para Unity Catalog?',
				optionsEs: [
					'Crear un grupo local del workspace llamado `pii_readers` en cada uno de los tres workspaces y mantener `is_member` en la función',
					'Reescribir la función para usar `is_account_group_member(\'pii_readers\')`, que comprueba la pertenencia a grupos a nivel de cuenta',
					'Reemplazar la máscara por `DENY SELECT` sobre la columna para los usuarios fuera de `pii_readers`, para que todos los workspaces apliquen la misma regla',
					'Mover la tabla enmascarada a otro catálogo, para que solo uno de los tres workspaces la consulte',
				],
				answer: 1,
				explanation:
					'`is_account_group_member()` evaluates membership in account-level groups and is the recommended function for Unity Catalog policies, so results are the same in every workspace attached to the metastore. `is_member()` evaluates workspace-level groups, which is the legacy approach and gives different answers where the group is not defined the same way. DENY on a column does not exist, and moving the table does not fix the rule.',
				trap: 'In Unity Catalog masks and filters, use is_account_group_member, not is_member.',
				explanationEs:
					'`is_account_group_member()` evalúa la pertenencia a grupos a nivel de cuenta y es la función recomendada para las políticas de Unity Catalog, así que los resultados son iguales en todos los workspaces conectados al metastore. `is_member()` evalúa grupos a nivel de workspace, que es el enfoque legacy y da respuestas distintas donde el grupo no está definido igual. DENY en una columna no existe, y mover la tabla no corrige la regla.',
				trapEs: 'En las máscaras y los filtros de Unity Catalog usa is_account_group_member, no is_member.',
				docs: [U_FILTERS],
			},
			{
				id: 'm7-b6',
				objective: O4,
				kind: 'code',
				stem: 'The following policy was created by a governance engineer. A user in `us_analysts` (not in `admins`) queries a table created in `prod.customers` **next month** that has a column with the governed tag `pii` set to the value `email`.\n\nWhat will the user see in that column?',
				code: {
					lang: 'sql',
					src: `CREATE POLICY mask_email
ON SCHEMA prod.customers
COLUMN MASK main.gov.mask_all
TO \`us_analysts\` EXCEPT \`admins\`
FOR TABLES
MATCH COLUMNS has_tag_value('pii', 'email') AS e
ON COLUMN e;`,
				},
				options: [
					'The real values, because the policy only covered the tables that existed when it was created',
					'The real values, because ABAC policies apply only to tables that also have a table-level mask',
					'Masked values, because the policy covers matching columns in current and future tables of the schema',
					'An error, because a table-level `SET MASK` must exist before the policy can apply',
				],
				stemEs: 'Un ingeniero de gobierno creó la siguiente política. Un usuario de `us_analysts` (que no está en `admins`) consulta una tabla creada en `prod.customers` **el mes que viene**, que tiene una columna con la etiqueta gobernada `pii` con el valor `email`.\n\n¿Qué verá el usuario en esa columna?',
				optionsEs: [
					'Los valores reales, porque la política solo cubría las tablas que existían cuando se creó',
					'Los valores reales, porque las políticas ABAC solo se aplican a tablas que también tienen una máscara a nivel de tabla',
					'Valores enmascarados, porque la política cubre las columnas que coinciden en las tablas actuales y futuras del esquema',
					'Un error, porque debe existir un `SET MASK` a nivel de tabla antes de que la política pueda aplicarse',
				],
				answer: 2,
				explanation:
					'An ABAC policy is evaluated against the scope it is attached to, here the schema `prod.customers`, and applies to any table whose column matches the tag condition, including tables created afterwards. Principals in `us_analysts` get the mask; `admins` are excluded. The policy does not need table-level masks (and a conflicting per-table mask with a different function would actually cause an access error).',
				trap: 'The tag is the hook. Any column carrying it in scope is covered, today or in the future.',
				explanationEs:
					'Una política ABAC se evalúa en el alcance al que está asociada, aquí el esquema `prod.customers`, y se aplica a cualquier tabla cuya columna cumpla la condición del tag, incluidas las que se creen después. Los miembros de `us_analysts` reciben la máscara; `admins` queda excluido. La política no necesita máscaras a nivel de tabla (y una máscara por tabla en conflicto, con otra función, causaría un error de acceso).',
				trapEs: 'El tag es el enganche. Toda columna que lo lleve dentro del alcance queda cubierta, hoy o en el futuro.',
				docs: [U_POLICIES, U_ABAC],
			},
			{
				id: 'm7-b7',
				objective: O4,
				kind: 'scenario',
				stem: 'A data engineer owns the table `prod.customers.accounts`, but is not owner of the schema `prod.customers`. She tries `CREATE POLICY` on the schema and is denied. The mask function `main.gov.mask_all` already exists.\n\nWhat is required for her to create the schema-level policy?',
				options: [
					'`MANAGE` on the schema `prod.customers` (or ownership of it), plus `EXECUTE` on the function used by the policy',
					'`USE SCHEMA` and `APPLY TAG` on `prod.customers`, since owning the table already covers the policy itself',
					'`SELECT` on every table in `prod.customers` plus ownership of the mask function, so she can verify the result',
					'Metastore admin rights, because ABAC policies can only be created and attached at the metastore level',
				],
				stemEs: 'Una data engineer es dueña de la tabla `prod.customers.accounts`, pero no es dueña del esquema `prod.customers`. Intenta ejecutar `CREATE POLICY` sobre el esquema y se le deniega. La función de máscara `main.gov.mask_all` ya existe.\n\n¿Qué necesita para crear la política a nivel de esquema?',
				optionsEs: [
					'`MANAGE` en el esquema `prod.customers` (o ser su dueña), más `EXECUTE` en la función que usa la política',
					'`USE SCHEMA` y `APPLY TAG` en `prod.customers`, ya que ser dueña de la tabla ya cubre la política en sí',
					'`SELECT` en todas las tablas de `prod.customers` más la propiedad de la función de máscara, para poder verificar el resultado',
					'Derechos de administrador del metastore, porque las políticas ABAC solo se pueden crear y asociar a nivel de metastore',
				],
				answer: 0,
				explanation:
					'To create a policy you need MANAGE (or ownership) on the securable where the policy is attached, here the schema, and EXECUTE on the UDF the policy uses. Owning one table in the schema is not enough for a schema-level policy. `USE SCHEMA` and `APPLY TAG` do not allow creating policies, and policies can be defined at catalog, schema or table level, not only at the metastore.',
				trap: 'Policy creation is governed by MANAGE on the scope plus EXECUTE on the function, not by owning one table.',
				explanationEs:
					'Para crear una política necesitas MANAGE (o la propiedad) sobre el objeto al que se asocia, aquí el esquema, y EXECUTE sobre la UDF que usa la política. Ser propietario de una tabla del esquema no basta para una política a nivel de esquema. `USE SCHEMA` y `APPLY TAG` no permiten crear políticas, y estas se pueden definir a nivel de catálogo, esquema o tabla, no solo en el metastore.',
				trapEs: 'Crear una política depende de MANAGE sobre el alcance más EXECUTE sobre la función, no de ser propietario de una tabla.',
				docs: [U_POLICIES],
			},
		],
	},
];
