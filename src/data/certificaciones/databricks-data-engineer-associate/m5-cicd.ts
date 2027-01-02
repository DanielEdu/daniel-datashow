import type { QuestionRound } from '../types';

const O1 =
	'Manage your code development workflow within the Databricks workspace UI, including creating and switching between branches in Databricks Git folders (formerly Databricks Repos), committing and pushing changes, and creating pull requests using Databricks Git integration.';
const O2 =
	'Understand environment-specific configuration using Declarative Automation Bundle (formerly Databricks Asset Bundles) variables and overrides while promoting the same codebase across dev, test, and prod targets.';
const O3 =
	'Deploy Declarative Automation Bundles (formerly Databricks Asset Bundles) to package, configure, and promote Lakeflow Jobs, Lakeflow Declarative Pipelines, and other workspace assets across dev, test, and prod environments.';
const O4 = 'Understand the Databricks CLI to validate, deploy, and manage Declarative Automation Bundles (formerly Databricks Asset Bundles) and other workspace assets in automated CI/CD workflows.';

export const m5: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm5-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A data engineer works in a Databricks Git folder cloned from a GitHub repository. They created a feature branch, edited two notebooks and want the team lead to review the change before it is merged into `main`.\n\nWhat is the correct way to get the change reviewed?',
				options: [
					'Share the Git folder with the team lead and ask them to approve the change there before committing',
					'Use **Commit & Push** to push the branch, then open the pull request in the Git provider',
					'Use **Pull** with `main` selected, which opens a review request for the branch',
					'Use **Merge** in the Git dialog to merge the branch into `main` and ask for review afterwards',
				],
				stemEs: 'Un data engineer trabaja en una Git folder de Databricks clonada de un repositorio de GitHub. Creó una rama de feature, editó dos notebooks y quiere que el líder del equipo revise el cambio antes de fusionarlo en `main`.\n\n¿Cuál es la forma correcta de que se revise el cambio?',
				optionsEs: [
					'Compartir la Git folder con el líder del equipo y pedirle que apruebe el cambio allí antes de hacer commit',
					'Usar **Commit & Push** para subir la rama y luego abrir el pull request en el proveedor de Git',
					'Usar **Pull** con `main` seleccionada, lo que abre una solicitud de revisión para la rama',
					'Usar **Merge** en el diálogo de Git para fusionar la rama en `main` y pedir la revisión después',
				],
				answer: 1,
				explanation:
					'The Git dialog of a Git folder supports branch operations, Commit & Push, Pull, Merge, Rebase and conflict resolution, but pull requests are created in the Git provider (GitHub, Azure DevOps and others) once the branch has been pushed. Sharing the folder grants access, not a review workflow. Pull only brings remote changes into the folder. Merging locally into `main` skips the review the team lead needs.',
				trap: 'Databricks Git folders never create pull requests. Push the branch, then open the PR in the Git provider.',
				explanationEs:
					'El diálogo de Git de una Git folder admite operaciones con ramas, Commit & Push, Pull, Merge, Rebase y resolución de conflictos, pero los pull requests se crean en el proveedor de Git (GitHub, Azure DevOps y otros) una vez subida la rama. Compartir la carpeta da acceso, no un flujo de revisión. Pull solo trae cambios remotos a la carpeta. Hacer merge localmente en `main` se salta la revisión que necesita el líder del equipo.',
				trapEs: 'Las Git folders de Databricks nunca crean pull requests. Haz push de la rama y luego abre el PR en el proveedor de Git.',
				docs: ['https://docs.databricks.com/aws/en/repos/git-operations-with-repos', 'https://docs.databricks.com/aws/en/repos/ci-cd-techniques-with-repos'],
			},
			{
				id: 'm5-a2',
				objective: O2,
				kind: 'code',
				stem: 'A bundle defines the variable and targets below. A CI job exports `BUNDLE_VAR_catalog=staging` and then runs `databricks bundle deploy -t prod`.\n\nWhich catalog does `${var.catalog}` resolve to in this deployment?',
				code: {
					lang: 'yaml',
					src: `variables:
  catalog:
    description: Catalog where the job writes
    default: workspace

targets:
  dev:
    mode: development
    default: true
  prod:
    mode: production
    variables:
      catalog: main`,
				},
				options: [
					'`workspace`, because the default is always used at deploy time',
					'`main`, because values set in the target take priority over environment variables',
					'An error, because a variable cannot be set both in the target and in the environment',
					'`staging`, because `BUNDLE_VAR_` has higher precedence than the target value',
				],
				stemEs: 'Un bundle define la variable y los targets de abajo. Un job de CI exporta `BUNDLE_VAR_catalog=staging` y luego ejecuta `databricks bundle deploy -t prod`.\n\n¿A qué catálogo se resuelve `${var.catalog}` en este despliegue?',
				optionsEs: [
					'`workspace`, porque en el despliegue siempre se usa el valor por defecto',
					'`main`, porque los valores definidos en el target tienen prioridad sobre las variables de entorno',
					'Un error, porque una variable no se puede definir a la vez en el target y en el entorno',
					'`staging`, porque `BUNDLE_VAR_` tiene mayor precedencia que el valor del target',
				],
				answer: 3,
				explanation:
					'Variable values are resolved in this order, highest first: the `--var` option, the `BUNDLE_VAR_<name>` environment variable, the `variable-overrides.json` file, the variables of the target and, last, the `default`. The environment variable beats the target value, so the deployment uses `staging`. Setting a variable in several places is valid and is how overrides work.',
				trap: 'The order is --var, BUNDLE_VAR_, overrides file, target variables, default. The environment beats the target.',
				explanationEs:
					'Los valores de las variables se resuelven en este orden, de mayor a menor: la opción `--var`, la variable de entorno `BUNDLE_VAR_<name>`, el archivo `variable-overrides.json`, las variables del target y, por último, el `default`. La variable de entorno le gana al valor del target, así que el despliegue usa `staging`. Definir una variable en varios lugares es válido, y así funcionan las sobrescrituras.',
				trapEs: 'El orden es --var, BUNDLE_VAR_, archivo de overrides, variables del target, default. El entorno le gana al target.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/bundles/variables'],
			},
			{
				id: 'm5-a3',
				objective: O3,
				kind: 'scenario',
				stem: 'A team deployed a bundle to a `dev` target that uses `mode: development`. The job has a cron schedule, but the engineer notices that it never starts at the scheduled time. The deployed job name starts with `[dev jlopez]`.\n\nWhat explains this behavior?',
				options: [
					'Development mode pauses schedules and triggers of the deployed resources',
					'The deployment failed silently, because the cron expression is only valid in production mode',
					'Development targets use a different time zone than the workspace, so the schedule is shifted by a day',
					'The `[dev jlopez]` prefix disables the job until a workspace admin approves it',
				],
				stemEs: 'Un equipo desplegó un bundle en un target `dev` que usa `mode: development`. El job tiene una programación cron, pero el ingeniero nota que nunca arranca a la hora programada. El nombre del job desplegado empieza con `[dev jlopez]`.\n\n¿Qué explica este comportamiento?',
				optionsEs: [
					'El modo development pausa las programaciones y los triggers de los recursos desplegados',
					'El despliegue falló sin avisar, porque la expresión cron solo es válida en modo production',
					'Los targets de desarrollo usan una zona horaria distinta a la del workspace, así que la programación se desplaza un día',
					'El prefijo `[dev jlopez]` desactiva el job hasta que un administrador del workspace lo aprueba',
				],
				answer: 0,
				explanation:
					'In development mode the bundle prefixes resource names with `[dev <user>]` and tags them as dev, and it pauses schedules and triggers so that personal copies do not run on their own. You can start the job with `databricks bundle run`, or set `pause_status: UNPAUSED` on that job or adjust the `trigger_pause_status` preset. Cron expressions are not restricted by mode, there is no approval step and the prefix is only a naming convention.',
				trap: 'A dev deployment that never fires its schedule is expected behavior, not a failed deploy.',
				explanationEs:
					'En modo development, el bundle antepone `[dev <user>]` a los nombres de los recursos y los etiqueta como dev, y pausa las programaciones y los triggers para que las copias personales no se ejecuten solas. Puedes iniciar el job con `databricks bundle run`, definir `pause_status: UNPAUSED` en ese job o ajustar el preset `trigger_pause_status`. El modo no restringe las expresiones cron, no hay un paso de aprobación y el prefijo es solo una convención de nombres.',
				trapEs: 'Que un despliegue de desarrollo nunca dispare su programación es el comportamiento esperado, no un despliegue fallido.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes'],
			},
			{
				id: 'm5-a4',
				objective: O4,
				kind: 'scenario',
				stem: 'A team wants a CI pipeline that runs when a pull request is merged into `main`. It must catch configuration errors before touching the workspace, update the production resources, and then trigger the nightly job once so the team can see the result.\n\nWhich sequence of commands should the pipeline run?',
				options: [
					'`databricks bundle run -t prod <job_key>`, then `databricks bundle deploy -t prod`, then `databricks bundle validate -t prod`',
					'`databricks bundle deploy -t prod`, then `databricks bundle validate -t prod`, then `databricks bundle summary -t prod`',
					'`databricks bundle validate -t prod`, then `databricks bundle deploy -t prod`, then `databricks bundle run -t prod <job_key>`',
					'`databricks bundle destroy -t prod`, then `databricks bundle deploy -t prod`, then `databricks bundle validate -t prod`',
				],
				stemEs: 'Un equipo quiere un pipeline de CI que se ejecute cuando se fusiona un pull request en `main`. Debe detectar errores de configuración antes de tocar el workspace, actualizar los recursos de producción y luego lanzar el job nocturno una vez para que el equipo vea el resultado.\n\n¿Qué secuencia de comandos debe ejecutar el pipeline?',
				optionsEs: [
					'`databricks bundle run -t prod <job_key>`, luego `databricks bundle deploy -t prod` y luego `databricks bundle validate -t prod`',
					'`databricks bundle deploy -t prod`, luego `databricks bundle validate -t prod` y luego `databricks bundle summary -t prod`',
					'`databricks bundle validate -t prod`, luego `databricks bundle deploy -t prod` y luego `databricks bundle run -t prod <job_key>`',
					'`databricks bundle destroy -t prod`, luego `databricks bundle deploy -t prod` y luego `databricks bundle validate -t prod`',
				],
				answer: 2,
				explanation:
					'Validate checks the bundle configuration first and fails fast, deploy then creates or updates the resources of the target, and run starts a job or pipeline by its resource key. Running before deploying would execute stale resources. Validating after deploying defeats the purpose of catching errors early, and summary only shows what is deployed. Destroying production first would delete the resources and their history before every release.',
				trap: 'CI order for bundles is validate, deploy -t, run. destroy is for cleanup, not for releases.',
				explanationEs:
					'Validate revisa primero la configuración del bundle y falla rápido, deploy crea o actualiza después los recursos del target, y run inicia un job o pipeline por su clave de recurso. Ejecutar antes de desplegar usaría recursos desactualizados. Validar después de desplegar anula el propósito de detectar errores temprano, y summary solo muestra lo que está desplegado. Destruir producción primero borraría los recursos y su historial antes de cada release.',
				trapEs: 'El orden de CI para bundles es validate, deploy -t, run. destroy es para limpiar, no para los releases.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands', 'https://docs.databricks.com/aws/en/dev-tools/bundles/ci-cd'],
			},
			{
				id: 'm5-a5',
				objective: O3,
				kind: 'code',
				stem: 'The target below is deployed by an engineer from a local branch named `feature/new-kpi` with `databricks bundle deploy -t prod`.\n\nWhat is the result?',
				code: {
					lang: 'yaml',
					src: `targets:
  prod:
    mode: production
    git:
      branch: main
    workspace:
      host: https://prod-example.cloud.databricks.com`,
				},
				options: [
					'The deployment fails validation because the current Git branch does not match `main`, unless `--force` is used',
					'The deployment succeeds and the production job runs with the code from the feature branch',
					'The deployment succeeds, but all schedules and triggers in the `prod` target are left paused',
					'The deployment is automatically redirected to a `dev` target because the current branch is not `main`',
				],
				stemEs: 'Un ingeniero despliega el target de abajo desde una rama local llamada `feature/new-kpi` con `databricks bundle deploy -t prod`.\n\n¿Cuál es el resultado?',
				optionsEs: [
					'El despliegue no pasa la validación porque la rama actual de Git no coincide con `main`, salvo que se use `--force`',
					'El despliegue termina bien y el job de producción se ejecuta con el código de la rama de feature',
					'El despliegue termina bien, pero todas las programaciones y los triggers del target `prod` quedan en pausa',
					'El despliegue se redirige automáticamente a un target `dev` porque la rama actual no es `main`',
				],
				answer: 0,
				explanation:
					'Production mode validates that the current Git branch equals the one set in the target. A mismatch stops the deployment, which prevents shipping unreviewed branches to production, and `--force` bypasses the check. Pausing schedules is the behavior of development mode, and bundles never redirect a deployment to another target on their own.',
				trap: 'Production mode protects prod with a branch check. Development mode is the one that pauses schedules.',
				explanationEs:
					'El modo production valida que la rama actual de Git sea la definida en el target. Si no coincide, el despliegue se detiene, lo que evita llevar a producción ramas sin revisar, y `--force` se salta la comprobación. Pausar las programaciones es el comportamiento del modo development, y los bundles nunca redirigen por su cuenta un despliegue a otro target.',
				trapEs: 'El modo production protege prod con una comprobación de la rama. El que pausa las programaciones es el modo development.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes'],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm5-b1',
				objective: O1,
				kind: 'scenario',
				stem: 'Two engineers work on the same feature branch, each in their own Git folder. One of them pushed a new commit to the remote branch. The other engineer wants those changes in their Git folder without losing their clean working state.\n\nWhat should the second engineer do?',
				options: [
					'Run `databricks bundle deploy` so the bundle refreshes the Git folder',
					'Delete the Git folder and clone the repository again from the workspace root',
					'Open the Git dialog of the folder, check that the branch is selected and click **Pull**',
					'Click **Commit & Push** so the remote branch is overwritten with the local state',
				],
				stemEs: 'Dos ingenieros trabajan en la misma rama de feature, cada uno en su propia Git folder. Uno de ellos subió un commit nuevo a la rama remota. El otro quiere esos cambios en su Git folder sin perder su estado de trabajo limpio.\n\n¿Qué debe hacer el segundo ingeniero?',
				optionsEs: [
					'Ejecutar `databricks bundle deploy` para que el bundle actualice la Git folder',
					'Borrar la Git folder y volver a clonar el repositorio desde la raíz del workspace',
					'Abrir el diálogo de Git de la carpeta, comprobar que la rama está seleccionada y hacer clic en **Pull**',
					'Hacer clic en **Commit & Push** para sobrescribir la rama remota con el estado local',
				],
				answer: 2,
				explanation:
					'Pull brings the remote commits of the current branch into the Git folder. Re-cloning also works but is slower and unnecessary. Deploying a bundle copies bundle files to the target workspace path, it does not update a Git folder. Commit & Push sends local changes to the remote, and pushing without the remote changes would be rejected or would require resolving conflicts.',
				trap: 'Remote to workspace is Pull. Workspace to remote is Commit & Push.',
				explanationEs:
					'Pull trae los commits remotos de la rama actual a la Git folder. Volver a clonar también funciona, pero es más lento e innecesario. Desplegar un bundle copia sus archivos a la ruta del workspace del target, no actualiza una Git folder. Commit & Push envía los cambios locales al remoto, y hacer push sin los cambios remotos se rechazaría u obligaría a resolver conflictos.',
				trapEs: 'Del remoto al workspace es Pull. Del workspace al remoto es Commit & Push.',
				docs: ['https://docs.databricks.com/aws/en/repos/git-operations-with-repos'],
			},
			{
				id: 'm5-b2',
				objective: O2,
				kind: 'code',
				stem: 'A bundle uses the variable below in a SQL task. The team has dev, test and prod workspaces, and the SQL warehouse ids are different in each one. Nobody wants to copy ids into the YAML.\n\nWhat does the `lookup` mapping do?',
				code: {
					lang: 'yaml',
					src: `variables:
  warehouse_id:
    description: SQL warehouse used by the job
    lookup:
      warehouse: "Shared SQL"

resources:
  jobs:
    report_job:
      name: report_job
      tasks:
        - task_key: refresh
          sql_task:
            warehouse_id: \${var.warehouse_id}
            file:
              path: ../src/report.sql
`,
				},
				options: [
					'It stores the warehouse name in a secret scope that the job reads at run time',
					'It resolves the id of the warehouse named `Shared SQL` at deploy time',
					'It creates a new warehouse called `Shared SQL` in every target during deployment',
					'It restricts the job so it can run only while the warehouse called `Shared SQL` is running',
				],
				stemEs: 'Un bundle usa la variable de abajo en una tarea SQL. El equipo tiene workspaces de dev, test y prod, y los ids de los SQL warehouses son distintos en cada uno. Nadie quiere copiar ids en el YAML.\n\n¿Qué hace el mapeo `lookup`?',
				optionsEs: [
					'Guarda el nombre del warehouse en un secret scope que el job lee al ejecutarse',
					'Resuelve, en el momento del despliegue, el id del warehouse llamado `Shared SQL`',
					'Crea un warehouse nuevo llamado `Shared SQL` en cada target durante el despliegue',
					'Restringe el job para que solo se ejecute mientras el warehouse llamado `Shared SQL` está encendido',
				],
				answer: 1,
				explanation:
					'A lookup variable finds the id of an existing object by its name when the bundle is deployed, so the same YAML works in each workspace even though the ids differ. It does not create the warehouse, it does not touch secrets and it adds no run-time restriction. Bundle variables are resolved at deployment time, not when the job runs.',
				trap: 'Bundle variables are resolved at deploy time. Use job parameters for values needed at run time.',
				explanationEs:
					'Una variable lookup busca por nombre el id de un objeto existente cuando se despliega el bundle, así que el mismo YAML funciona en cada workspace aunque los id sean distintos. No crea el warehouse, no toca secretos y no agrega ninguna restricción en tiempo de ejecución. Las variables del bundle se resuelven al desplegar, no cuando corre el job.',
				trapEs: 'Las variables del bundle se resuelven al desplegar. Usa parámetros del job para los valores que se necesitan al ejecutar.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/bundles/variables'],
			},
			{
				id: 'm5-b3',
				objective: O2,
				kind: 'scenario',
				stem: 'A bundle has dev and prod targets. The team adds a `test` target that must deploy the same jobs with names starting with `[test] ` and with all schedules paused, so test deployments do not run on their own. The target must not use `mode: development`.\n\nWhich configuration fits best?',
				options: [
					'Copy every job definition into the test target and edit the names and schedules by hand',
					'Use `mode: production` with `run_as` set to a service principal and rely on production mode to keep the triggers paused',
					'Create a separate bundle for test with its own `databricks.yml` and a branch per environment',
					'Add `presets` to the test target with `name_prefix: "[test] "` and `trigger_pause_status: PAUSED`',
				],
				stemEs: 'Un bundle tiene targets dev y prod. El equipo agrega un target `test` que debe desplegar los mismos jobs con nombres que empiecen por `[test] ` y con todas las programaciones en pausa, para que los despliegues de test no se ejecuten solos. El target no debe usar `mode: development`.\n\n¿Qué configuración encaja mejor?',
				optionsEs: [
					'Copiar la definición de cada job en el target test y editar a mano los nombres y las programaciones',
					'Usar `mode: production` con `run_as` apuntando a un service principal y confiar en que el modo production mantenga los triggers en pausa',
					'Crear un bundle aparte para test con su propio `databricks.yml` y una rama por entorno',
					'Agregar `presets` al target test con `name_prefix: "[test] "` y `trigger_pause_status: PAUSED`',
				],
				answer: 3,
				explanation:
					'Presets are declared in a target and adjust names, trigger pause status, concurrency, tags and pipeline development settings without duplicating resources. Settings in the resource itself take precedence over presets. Copying definitions defeats the idea of one codebase for every target, production mode does not pause triggers, and a bundle per environment duplicates configuration that targets already handle.',
				trap: 'Per-environment differences go in targets and presets. One bundle, one codebase.',
				explanationEs:
					'Los presets se declaran en un target y ajustan nombres, estado de pausa de los triggers, concurrencia, tags y opciones de desarrollo de los pipelines sin duplicar recursos. Los ajustes del propio recurso tienen prioridad sobre los presets. Copiar definiciones anula la idea de una sola base de código para todos los targets, el modo production no pausa los triggers, y un bundle por entorno duplica una configuración que los targets ya resuelven.',
				trapEs: 'Las diferencias por entorno van en targets y presets. Un bundle, una base de código.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes', 'https://docs.databricks.com/aws/en/dev-tools/bundles/settings'],
			},
			{
				id: 'm5-b4',
				objective: O4,
				kind: 'scenario',
				stem: 'The team creates a temporary bundle deployment for every pull request to test changes. After the pull request is merged, these deployments, with their jobs and pipelines, accumulate in the workspace and increase clutter and cost.\n\nWhich CLI command should the CI cleanup step run for each temporary target?',
				options: [
					'`databricks bundle destroy -t <target>`',
					'`databricks bundle validate -t <target>`',
					'`databricks bundle generate job --existing-job-id <id>`',
					'`databricks bundle summary -t <target>`',
				],
				stemEs: 'El equipo crea un despliegue temporal del bundle por cada pull request para probar los cambios. Después de fusionar el pull request, estos despliegues, con sus jobs y pipelines, se acumulan en el workspace y aumentan el desorden y el costo.\n\n¿Qué comando de la CLI debe ejecutar el paso de limpieza de CI para cada target temporal?',
				answer: 0,
				explanation:
					'`destroy` deletes the jobs, pipelines and artifacts that the bundle deployed to the target, and it prompts for confirmation unless you pass `--auto-approve`, which is what a CI step needs. Validate only checks the configuration, summary only lists what is deployed and generate creates YAML from an existing resource.',
				trap: 'Summary shows, generate imports, validate checks. Only destroy removes.',
				explanationEs:
					'`destroy` elimina los jobs, pipelines y artefactos que el bundle desplegó en el target, y pide confirmación salvo que pases `--auto-approve`, que es lo que necesita un paso de CI. Validate solo revisa la configuración, summary solo lista lo desplegado y generate crea YAML a partir de un recurso existente.',
				trapEs: 'Summary muestra, generate importa, validate revisa. Solo destroy elimina.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands'],
			},
			{
				id: 'm5-b5',
				objective: O4,
				kind: 'scenario',
				stem: 'A GitHub Actions workflow deploys a bundle to production. Security policy requires that the workflow authenticates as a non-human identity and that no long-lived Databricks credential is stored in GitHub secrets.\n\nWhich authentication approach meets these requirements?',
				options: [
					'A personal access token of the tech lead stored as a GitHub secret',
					'A service principal with workload identity federation (OIDC) between GitHub and Databricks',
					'A service principal with an OAuth client secret stored as a GitHub secret',
					'An interactive `databricks auth login` browser flow approved by an engineer on each run',
				],
				stemEs: 'Un workflow de GitHub Actions despliega un bundle en producción. La política de seguridad exige que el workflow se autentique con una identidad no humana y que no se guarde ninguna credencial de Databricks de larga duración en los secretos de GitHub.\n\n¿Qué método de autenticación cumple estos requisitos?',
				optionsEs: [
					'Un personal access token del líder técnico guardado como secreto de GitHub',
					'Un service principal con workload identity federation (OIDC) entre GitHub y Databricks',
					'Un service principal con un client secret de OAuth guardado como secreto de GitHub',
					'Un flujo interactivo de `databricks auth login` en el navegador, aprobado por un ingeniero en cada ejecución',
				],
				answer: 1,
				explanation:
					'Workload identity federation lets the workflow exchange its GitHub OIDC token for Databricks access using a service principal, so there is no stored secret. The workflow sets `DATABRICKS_AUTH_TYPE` to `github-oidc`, plus the host and the service principal client id. A client secret (OAuth M2M) is a valid unattended method, but it is a stored long-lived credential. A personal token ties production to a person, and an interactive login cannot run unattended.',
				trap: 'Both OAuth M2M and federation are service principal flows. Choose federation when the scenario says no stored secrets.',
				explanationEs:
					'Workload identity federation permite que el workflow cambie su token OIDC de GitHub por acceso a Databricks con un service principal, así que no hay ningún secreto guardado. El workflow define `DATABRICKS_AUTH_TYPE` como `github-oidc`, además del host y el client id del service principal. Un client secret (OAuth M2M) es un método válido sin intervención humana, pero es una credencial de larga duración que se guarda. Un token personal ata producción a una persona, y un inicio de sesión interactivo no puede ejecutarse sin alguien presente.',
				trapEs: 'Tanto OAuth M2M como la federación son flujos con service principal. Elige la federación cuando el escenario pida no guardar secretos.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/auth/provider-github', 'https://docs.databricks.com/aws/en/dev-tools/bundles/ci-cd'],
			},
		],
	},
];
