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
				answer: 1,
				explanation:
					'The Git dialog of a Git folder supports branch operations, Commit & Push, Pull, Merge, Rebase and conflict resolution, but pull requests are created in the Git provider (GitHub, Azure DevOps and others) once the branch has been pushed. Sharing the folder grants access, not a review workflow. Pull only brings remote changes into the folder. Merging locally into `main` skips the review the team lead needs.',
				trap: 'Databricks Git folders never create pull requests. Push the branch, then open the PR in the Git provider.',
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
				answer: 3,
				explanation:
					'Variable values are resolved in this order, highest first: the `--var` option, the `BUNDLE_VAR_<name>` environment variable, the `variable-overrides.json` file, the variables of the target and, last, the `default`. The environment variable beats the target value, so the deployment uses `staging`. Setting a variable in several places is valid and is how overrides work.',
				trap: 'The order is --var, BUNDLE_VAR_, overrides file, target variables, default. The environment beats the target.',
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
				answer: 0,
				explanation:
					'In development mode the bundle prefixes resource names with `[dev <user>]` and tags them as dev, and it pauses schedules and triggers so that personal copies do not run on their own. You can start the job with `databricks bundle run`, or set `pause_status: UNPAUSED` on that job or adjust the `trigger_pause_status` preset. Cron expressions are not restricted by mode, there is no approval step and the prefix is only a naming convention.',
				trap: 'A dev deployment that never fires its schedule is expected behavior, not a failed deploy.',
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
				answer: 2,
				explanation:
					'Validate checks the bundle configuration first and fails fast, deploy then creates or updates the resources of the target, and run starts a job or pipeline by its resource key. Running before deploying would execute stale resources. Validating after deploying defeats the purpose of catching errors early, and summary only shows what is deployed. Destroying production first would delete the resources and their history before every release.',
				trap: 'CI order for bundles is validate, deploy -t, run. destroy is for cleanup, not for releases.',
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
				answer: 0,
				explanation:
					'Production mode validates that the current Git branch equals the one set in the target. A mismatch stops the deployment, which prevents shipping unreviewed branches to production, and `--force` bypasses the check. Pausing schedules is the behavior of development mode, and bundles never redirect a deployment to another target on their own.',
				trap: 'Production mode protects prod with a branch check. Development mode is the one that pauses schedules.',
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
				answer: 2,
				explanation:
					'Pull brings the remote commits of the current branch into the Git folder. Re-cloning also works but is slower and unnecessary. Deploying a bundle copies bundle files to the target workspace path, it does not update a Git folder. Commit & Push sends local changes to the remote, and pushing without the remote changes would be rejected or would require resolving conflicts.',
				trap: 'Remote to workspace is Pull. Workspace to remote is Commit & Push.',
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
				answer: 1,
				explanation:
					'A lookup variable finds the id of an existing object by its name when the bundle is deployed, so the same YAML works in each workspace even though the ids differ. It does not create the warehouse, it does not touch secrets and it adds no run-time restriction. Bundle variables are resolved at deployment time, not when the job runs.',
				trap: 'Bundle variables are resolved at deploy time. Use job parameters for values needed at run time.',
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
				answer: 3,
				explanation:
					'Presets are declared in a target and adjust names, trigger pause status, concurrency, tags and pipeline development settings without duplicating resources. Settings in the resource itself take precedence over presets. Copying definitions defeats the idea of one codebase for every target, production mode does not pause triggers, and a bundle per environment duplicates configuration that targets already handle.',
				trap: 'Per-environment differences go in targets and presets. One bundle, one codebase.',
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
				answer: 0,
				explanation:
					'`destroy` deletes the jobs, pipelines and artifacts that the bundle deployed to the target, and it prompts for confirmation unless you pass `--auto-approve`, which is what a CI step needs. Validate only checks the configuration, summary only lists what is deployed and generate creates YAML from an existing resource.',
				trap: 'Summary shows, generate imports, validate checks. Only destroy removes.',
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
				answer: 1,
				explanation:
					'Workload identity federation lets the workflow exchange its GitHub OIDC token for Databricks access using a service principal, so there is no stored secret. The workflow sets `DATABRICKS_AUTH_TYPE` to `github-oidc`, plus the host and the service principal client id. A client secret (OAuth M2M) is a valid unattended method, but it is a stored long-lived credential. A personal token ties production to a person, and an interactive login cannot run unattended.',
				trap: 'Both OAuth M2M and federation are service principal flows. Choose federation when the scenario says no stored secrets.',
				docs: ['https://docs.databricks.com/aws/en/dev-tools/auth/provider-github', 'https://docs.databricks.com/aws/en/dev-tools/bundles/ci-cd'],
			},
		],
	},
];
