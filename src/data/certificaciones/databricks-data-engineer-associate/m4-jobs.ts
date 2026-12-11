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
				answer: 2,
				explanation:
					'All done runs the task after every dependency has finished, whatever the outcome, which is what a cleanup step needs. All succeeded (the default) and None failed would mark the task Upstream failed when a load fails, so the lock would stay held. At least one failed would skip the task (Excluded) on a fully successful run, so the lock would be released only on failures.',
				trap: 'Cleanup that must always run is All done. At least one failed is for alerts that fire only on failure.',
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
				answer: 0,
				explanation:
					'`transform` uses the default Run if (All succeeded), so it is marked Upstream failed and does not run. A task marked Upstream failed counts as failed for its dependents, so `alert_on_failure` (At least one failed) is satisfied and runs. `cleanup` (All done) always runs once its dependency has finished. Only a Run if of All succeeded, At least one succeeded or None failed produces Upstream failed when unmet, and the failure-based conditions produce Excluded instead.',
				trap: 'Upstream failed counts as failed downstream, while Excluded counts as successful.',
				docs: ['https://docs.databricks.com/aws/en/jobs/run-if'],
			},
			{
				id: 'm4-a3',
				objective: O2,
				kind: 'scenario',
				stem: 'A notebook task named `ingest` loads new records and must tell the rest of the job how many rows it loaded. The next step should run the `transform` task only when at least one new row arrived.\n\nWhich design implements this with Lakeflow Jobs features?',
				options: [
					'Write the count to a widget in `ingest` and have `transform` read the same widget',
					'Store the count in a global Python variable that `transform` imports from the `ingest` notebook',
					'Add a For each task over the row count and nest `transform` inside it',
					'Publish the count with `dbutils.jobs.taskValues.set` and add an If/else condition task comparing `{{tasks.ingest.values.row_count}}` to 0 before `transform`',
				],
				answer: 3,
				explanation:
					'Task values pass small JSON values between tasks of the same run, and the dynamic value reference `{{tasks.ingest.values.row_count}}` can be used as an operand of an If/else condition task. `transform` then depends on the true outcome. Widgets are parameters that are set per task, not outputs. Tasks run in separate contexts, so Python globals do not cross tasks. For each iterates over an array, it does not branch.',
				trap: 'Data between tasks travels as task values or parameters, never through notebook state.',
				docs: ['https://docs.databricks.com/aws/en/jobs/task-values', 'https://docs.databricks.com/aws/en/jobs/tasks/if-else'],
			},
			{
				id: 'm4-a4',
				objective: O3,
				kind: 'scenario',
				stem: 'A partner uploads a batch of 200 CSV files into a Unity Catalog volume. The files land one after another over about three minutes, several times a day at unpredictable times. A file arrival trigger starts the job, but each batch causes many runs that each process only a few files.\n\nWhich change should the data engineer make?',
				options: [
					'Replace the file arrival trigger with a scheduled trigger every minute',
					'Set **Wait after last change in seconds** to a value larger than the gap between files in a batch',
					'Set max concurrent runs to 200 so every file gets its own parallel run',
					'Switch to a continuous trigger so the job never stops polling',
				],
				answer: 1,
				explanation:
					'Wait after last change delays the run until no new file has arrived for the configured time, and each new file resets the timer, so a whole batch is processed in one run. A scheduled trigger every minute would still split the batch and run when nothing arrived. More concurrency multiplies the number of small runs. A continuous trigger keeps a run active permanently and costs compute between batches.',
				trap: 'Many small runs from a data-driven trigger are fixed with the trigger options (wait after last change, minimum time between triggers), not by changing the trigger type.',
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
				answer: 2,
				explanation:
					'A table update trigger reacts to updates of Unity Catalog tables, and the All tables are updated option waits until every monitored table has been updated. Any table is updated would start a run as soon as the first table changes, with the second one stale. A fixed schedule breaks whenever a pipeline is late and wastes time when they are early. File arrival watches a storage path for files, not the completion of table updates.',
				trap: 'Two prerequisites mean All; independent sources that each justify a run mean Any.',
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
				answer: 0,
				explanation:
					'For each runs its iterations one at a time by default (concurrency 1). Raising concurrency runs several iterations in parallel, up to the configured limit. Retries only repeat failed attempts. Run if controls dependency conditions, not parallelism within a loop. Using a single job parameter would make every iteration load the same region and defeat the loop.',
				trap: 'For each is sequential by default. Parallelism is an explicit setting, not a side effect of Run if or retries.',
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
				answer: 1,
				explanation:
					'The run duration warning only fires an event or notification (on duration warning threshold exceeded) and does not stop the run, which fits the 45 minute email. The timeout stops the run and leaves it Timed Out, which fits the 3 hour limit. Swapping them would kill runs at 45 minutes. A 45 minute timeout would stop the task instead of letting it finish, and a continuous trigger is unrelated.',
				trap: 'Warning notifies, timeout kills. Read whether the scenario wants the run to continue.',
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
				answer: 2,
				explanation:
					'Retries are configured per task, so only the failing task is repeated, and a retry interval gives the API time to recover. Max concurrent runs controls overlapping runs of the job, not failures. All done would let the downstream task run on missing data. A continuous trigger restarts the whole job and does not retry a single task.',
				trap: 'Transient failure on one task points to task-level retries, not to job-level settings or Run if.',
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
				answer: 3,
				explanation:
					'The condition 0 > 0 is false, so only the dependents attached to the false outcome run. The tasks on the true branch are not executed, and a false result is a normal outcome, not a failure of the job or of the condition task. Each dependent is bound to one outcome, so they do not both run.',
				trap: 'An If/else task never fails because a condition is false: it routes the run down the other branch.',
				docs: ['https://docs.databricks.com/aws/en/jobs/tasks/if-else'],
			},
			{
				id: 'm4-b3',
				objective: O2,
				kind: 'scenario',
				stem: 'Every night a team must (1) run a Lakeflow pipeline that refreshes silver tables, (2) run a SQL query that builds a gold summary table with the results, and (3) refresh an AI/BI dashboard and send a snapshot to subscribers. Each step needs the previous one to finish successfully.\n\nHow should the data engineer build the job?',
				options: [
					'A pipeline task, then a SQL query task that depends on it, then a dashboard task that depends on the SQL task',
					'One notebook task that calls the pipeline, the query and the dashboard through REST calls',
					'Three separate jobs scheduled 30 minutes apart so each one finds the data ready',
					'A dashboard task first, so it caches the results, followed by the pipeline and SQL tasks',
				],
				answer: 0,
				explanation:
					'Lakeflow Jobs has native pipeline, SQL and dashboard task types, and `depends_on` builds the DAG so each step waits for the previous one to succeed. A single notebook loses task-level retries, repair runs and visibility. Separate jobs with offsets guess at timing and keep running after upstream failures. Refreshing the dashboard first would publish stale data.',
				trap: 'Use native task types plus dependencies instead of fixed time offsets or custom glue code.',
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
				answer: 2,
				explanation:
					'Repair run re-executes the unsuccessful tasks and the tasks that depend on them (6, 7 and 8) and keeps the results of tasks that already succeeded. Run now starts a brand new run with all eight tasks. Cloning creates a different job and loses the run history. Adding retries only affects future runs and does not repair the current one.',
				trap: 'Repair run is the answer for failed runs. A fresh run repeats the successful work too.',
				docs: ['https://docs.databricks.com/aws/en/jobs/repair-job-failures'],
			},
			{
				id: 'm4-b5',
				objective: O3,
				kind: 'scenario',
				stem: 'A job is scheduled every 10 minutes. Some runs take 20 minutes, so a new scheduled run starts while the previous one is still writing to the same Delta table. The team wants runs not to overlap and does not want to lose the scheduled runs.\n\nWhich setting should the data engineer use?',
				options: [
					'Keep max concurrent runs at 1 and enable queueing, so a new run waits for the active one',
					'Set max concurrent runs to 5 so up to five runs can overlap safely',
					'Disable queueing so extra runs are skipped and the table is protected',
					'Replace the schedule with a manual trigger started by the team',
				],
				answer: 0,
				explanation:
					'With max concurrent runs at 1, only one run is active at a time, and queueing keeps the run that arrives meanwhile waiting instead of skipping it. Raising concurrency creates exactly the overlap the team wants to avoid. Without queueing, runs that arrive while another is active are skipped, which loses scheduled runs. A manual trigger removes the automation.',
				trap: 'Overlapping scheduled runs are solved with concurrency 1 plus queueing, not with a faster schedule or more concurrency.',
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
				answer: 2,
				explanation:
					'The timeout applies to each attempt. With `retry_on_timeout: true`, a timed out attempt is retried, giving 1 original attempt plus 2 retries, each of at most 10 minutes. Retries do not extend a single attempt, and `retry_on_timeout` only decides whether a timeout triggers a retry. It does not remove the timeout. With the default (`false`), the first timeout would end the task as Timed Out.',
				trap: 'Timeout is per attempt. Total worst case = attempts x timeout, and retry_on_timeout defaults to false.',
				docs: ['https://docs.databricks.com/aws/en/jobs/configure-task'],
			},
			{
				id: 'm4-b7',
				objective: O4,
				kind: 'scenario',
				stem: 'A team runs a Structured Streaming query that must be active around the clock to keep a bronze table within seconds of the source. They want it to restart automatically after any failure, without anyone starting it by hand, and without a schedule that could leave gaps between runs.\n\nWhich trigger type should the data engineer choose?',
				options: ['Scheduled, with a cron expression every minute', 'File arrival, monitoring the source location', 'Table update, monitoring the bronze table', 'Continuous'],
				answer: 3,
				explanation:
					'A continuous trigger keeps one run of the job active at all times and starts a new one when the run ends or fails, so there are no gaps. A scheduled trigger starts discrete runs and a frequent cron still leaves gaps and restarts overhead. File arrival and table update fire per event and end after processing, and a table update trigger on the bronze table would also create a loop with the job that writes to it.',
				trap: 'Always-on streaming with automatic restart is the continuous trigger. Event triggers start finite runs.',
				docs: ['https://docs.databricks.com/aws/en/jobs/continuous', 'https://docs.databricks.com/aws/en/jobs/triggers'],
			},
		],
	},
];
