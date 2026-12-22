import type { QuestionRound } from '../types';

const O1 = 'Select an LLM choice (size and architecture) based on a set of quantitative evaluation metrics';
const O2 = 'Select key metrics to monitor for a specific LLM deployment scenario';
const O3 = 'Evaluate agent performance using MLflow scoring and tracing';
const O4 = 'Use inference logging to assess deployed RAG application performance';
const O5 = 'Use Databricks features to control LLM costs';
const O6 = 'Use inference tables and Agent Monitoring to track a live LLM endpoint';
const O7 = 'Identify evaluation judges that require ground truth';
const O8 = 'Use AI Gateway (Inference Tables, Usage Tables, and rate limiting) to track an LLM or agent deployed via Agent Framework';
const O9 = 'Use Databricks custom Scorers for evaluating agents and LLMs';
const O10 = 'Incorporate SME feedback to improve agent performance';

const DOCS = 'https://docs.databricks.com/aws/en';
const EVAL = `${DOCS}/mlflow3/genai/eval-monitor`;
const GW = `${DOCS}/ai-gateway`;

export const m6: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm6-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A team evaluated four candidate models for summarizing claim notes on the same dataset. The application requires a ROUGE-L of at least 0.40 and a p95 latency of 2 seconds or less. Among the models that qualify, cost should be as low as possible.\n\nWhich model should the engineer select?',
				code: {
					lang: 'text',
					src: `model      parameters  ROUGE-L  p95_latency  cost_per_1k_requests
model_xl   405B        0.52     4.8 s        $9.00
model_m    70B         0.46     1.7 s        $2.40
model_s    8B          0.43     0.9 s        $0.60
model_xs   1B          0.31     0.4 s        $0.15`,
				},
				options: ['`model_m`', '`model_s`', '`model_xl`', '`model_xs`'],
				answer: 1,
				explanation:
					'Filter by the hard requirements first, then optimize cost. `model_s` meets both thresholds (0.43 and 0.9 s) and is the cheapest that does. `model_m` also qualifies but costs four times as much for quality the business did not ask for. `model_xl` has the best ROUGE-L but breaks the latency limit. `model_xs` is the cheapest and fastest but fails the quality threshold.',
				trap: 'The best score is rarely the answer. Apply the constraints, then pick the smallest or cheapest model that meets them.',
				docs: [`${EVAL}/evaluate-app`],
			},
			{
				id: 'm6-a2',
				objective: O7,
				kind: 'concept',
				stem: 'A team has an evaluation dataset that contains only user requests, with no expected answers or expected facts. They plan to run several built-in MLflow judges.\n\nWhich TWO judges require them to add ground truth first?',
				options: ['`RetrievalGroundedness`', '`Correctness`', '`Safety`', '`RetrievalSufficiency`', '`RelevanceToQuery`'],
				answer: [1, 3],
				explanation:
					'`Correctness` compares the response with expected facts or an expected response, and `RetrievalSufficiency` checks whether the retrieved context contains everything needed to produce those expected facts, so both need `expectations`. `RetrievalGroundedness` checks the response against the retrieved context only. `Safety` judges the content itself. `RelevanceToQuery` compares the response with the request.',
				trap: 'Grounded is not the same as correct: groundedness needs no ground truth, correctness does.',
				docs: [`${EVAL}/concepts/judges/`],
			},
			{
				id: 'm6-a3',
				objective: O9,
				kind: 'scenario',
				stem: 'Every answer from a helpdesk agent must include a ticket reference in the format `INC-` followed by six digits. The team wants a deterministic check, with no LLM calls, that runs both in development and in production monitoring.\n\nWhat should the engineer implement?',
				options: [
					'A stateful subclass of `Scorer` with the pattern stored as a class field',
					'The built-in `Correctness` judge with an expected response in each dataset row that contains a sample ticket reference',
					'A `@scorer` function with a regular expression, registered from a notebook',
					'A `Guidelines` judge that states that every response must contain a ticket reference',
				],
				answer: 2,
				explanation:
					'A code-based scorer is deterministic and calls no LLM, and `@scorer` functions work in both `mlflow.genai.evaluate()` and production monitoring when they are defined and registered from a Databricks notebook. Class-based `Scorer` subclasses are not supported for production monitoring. `Correctness` is an LLM judge and needs ground truth, which live traffic does not have. A `Guidelines` judge is also an LLM judge, so it is neither deterministic nor free of model calls.',
				trap: 'Exact rules belong in code scorers. In production monitoring use the `@scorer` decorator, not a `Scorer` subclass.',
				docs: [`${EVAL}/custom-scorers`, `${EVAL}/custom-scorer-reference`],
			},
			{
				id: 'm6-a4',
				objective: O5,
				kind: 'scenario',
				stem: 'Several teams share a model service in Unity Gateway. Finance requires that no single user can keep spending once their LLM spend for the month reaches a dollar amount, and that owners receive an email when spend thresholds are crossed.\n\nWhich feature should the engineer configure?',
				options: [
					'A requests-per-minute rate limit per user on the model service',
					'Inference tables on the model service, with a monthly review of the logged requests of each user',
					'Scale to zero on the serving endpoints used by the teams',
					'A Unity Gateway budget with per-user blocking and alert thresholds',
				],
				answer: 3,
				explanation:
					'Budgets work in money: they can email at thresholds and block a user until the period resets (blocking is approximate, since it relies on a near real-time cost estimate). A QPM limit caps the request rate, not the accumulated dollars: a user could stay under it all month and still overspend. Inference tables record payloads after the fact and block nothing. Scale to zero saves idle compute on endpoints and has no notion of per-user spend.',
				trap: 'Rate limits control speed (QPM, TPM). Budgets control money.',
				docs: [`${GW}/budgets`, `${GW}/rate-limits`],
			},
			{
				id: 'm6-a5',
				objective: O6,
				kind: 'scenario',
				stem: 'An agent is live and logs MLflow traces to an experiment. The team wants automatic quality scores on real traffic: a safety judge on every request and an expensive domain judge on about 10% of them.\n\nWhat should the engineer set up?',
				options: [
					'Production monitoring with both scorers, sampled at 1.0 and 0.1',
					'Schedule a nightly job that runs `mlflow.genai.evaluate()` on the fixed development dataset',
					'A scheduled query on `system.ai_gateway.usage` that flags requests by token counts and error codes',
					'Create a data profile on the Delta table that stores the source documents',
				],
				answer: 0,
				explanation:
					'Production monitoring (what the exam guide calls Agent Monitoring, currently Beta) runs registered scorers on a configurable sample of incoming traces and attaches the results to them, with a separate `ScorerSamplingConfig` per scorer. A nightly run on a fixed dataset is regression testing, not monitoring of live traffic. The usage table has tokens, latency and status, but no quality judgment. Profiling the source documents describes the data, not the responses.',
				trap: 'evaluate() is for development on a dataset. register() plus start() is for live traffic.',
				docs: [`${EVAL}/production-monitoring`, `${EVAL}/manage-production-scorers`],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm6-b1',
				objective: O2,
				kind: 'scenario',
				stem: 'A customer-facing chat assistant streams its answers. Users complain that it feels slow, and at peak hours some requests fail. The team wants a small set of operational metrics that reflects the user experience.\n\nWhich set should the engineer monitor?',
				options: [
					'BLEU and ROUGE scores on the development dataset',
					'Time to first token, output tokens per second and error rate',
					'Total monthly DBU consumption, spend per team and the number of rows in the vector index',
					'Recall at k of the retriever and the average chunk length',
				],
				answer: 1,
				explanation:
					'In a streaming chat, perceived speed is how long it takes to see the first token and how fast the rest arrives, and failures at peak show up as errors such as HTTP 429. BLEU and ROUGE compare text against references offline and say nothing about speed. Monthly DBUs and index size are cost and capacity figures. Recall at k and chunk length describe retrieval quality, not responsiveness.',
				trap: 'Match the metric to the complaint: latency and errors for slowness, judges for quality, cost tables for spend.',
				docs: [`${GW}/usage-tracking`, `${DOCS}/machine-learning/model-serving/production-optimization`],
			},
			{
				id: 'm6-b2',
				objective: O3,
				kind: 'scenario',
				stem: 'A RAG agent sometimes answers incorrectly. The team has expected facts for each test question and needs to know, for each failure, whether the retriever missed the information or the model ignored it.\n\nWhich approach answers this?',
				options: [
					'Monitor CPU utilization, memory and provisioned concurrency of the serving endpoint during the evaluation',
					'Compare the BLEU score of the final answers with that of the previous version',
					'Add a tokens-per-minute rate limit and watch which requests are rejected',
					'Trace with MLflow and score `RetrievalSufficiency` and `RetrievalGroundedness`',
				],
				answer: 3,
				explanation:
					'Tracing records each step, including the retrieved documents. `RetrievalSufficiency` tells whether the context held the expected facts (a retrieval problem if not), and `RetrievalGroundedness` tells whether the answer stuck to that context (a generation problem if not). Endpoint compute metrics diagnose infrastructure. A single BLEU score on the final answer cannot attribute a failure to a step. Rate limits reject traffic and explain nothing about quality.',
				trap: 'To locate a failure you need the trace of intermediate steps and one judge per step.',
				docs: [`${EVAL}/concepts/judges/`, `${DOCS}/mlflow3/genai/tracing/overview`],
			},
			{
				id: 'm6-b3',
				objective: O4,
				kind: 'scenario',
				stem: 'A RAG chain is deployed to a Model Serving endpoint. Each week the team wants to read real production requests and responses, find the questions that were answered poorly and add them to an evaluation set.\n\nWhat should the engineer enable?',
				options: [
					'Usage tracking, and analyze the `system.serving.endpoint_usage` system table',
					'Unity Catalog lineage on the vector index',
					'AI Gateway inference tables on the endpoint',
					'Scale to zero, and inspect the logs written when the endpoint restarts',
				],
				answer: 2,
				explanation:
					'Inference tables capture the request and response payloads of the endpoint into a Unity Catalog Delta table that can be queried, joined with feedback and turned into evaluation data; records can take up to about an hour to appear. The endpoint usage table has requester, token and status metadata but not the text. Lineage shows how data assets depend on each other. Scale to zero is a cost setting and its restart logs do not hold requests.',
				trap: 'Payloads live in inference tables; consumption metadata lives in usage tables.',
				docs: [`${GW}/inference-tables-serving-endpoints`, `${DOCS}/agents/custom-agents/model-serving/deploy-agent`],
			},
			{
				id: 'm6-b4',
				objective: O8,
				kind: 'scenario',
				stem: 'An agent built with Agent Framework calls its LLM through a Unity Gateway model service. The platform team needs the full request and response of each LLM call for auditing, and a way to report token consumption per requester.\n\nWhich TWO should the engineer use?',
				options: [
					'Inference tables enabled on the model service',
					'A rate limit in tokens per minute on the model service',
					'A data profile on the table that stores the source documents',
					'The `system.ai_gateway.usage` system table',
					'Unity Catalog lineage for the registered agent model',
				],
				answer: [0, 3],
				explanation:
					'Inference tables log the request and response payloads to a Unity Catalog Delta table, and `system.ai_gateway.usage` records requester, token counts, latency and status for every call. A rate limit enforces a cap and returns HTTP 429, but it is not a report or an audit record. A data profile measures table data. Lineage shows dependencies between assets, not traffic.',
				trap: 'Inference tables = what was said. Usage table = who consumed how much. Rate limits = how much is allowed.',
				docs: [`${GW}/inference-tables`, `${GW}/usage-tracking`],
			},
			{
				id: 'm6-b5',
				objective: O10,
				kind: 'scenario',
				stem: 'A custom LLM judge scores the technical accuracy of an agent, but subject matter experts often disagree with its verdicts. The experts can spend a few hours reviewing real traces.\n\nHow should the engineer use their time to make the automated evaluation more reliable?',
				options: [
					'Label traces under the judge name, align the judge, and validate on held-out traces',
					'Switch the judge to a larger model and keep the same instructions without any expert labels',
					'Fine-tune the agent model on the verdicts that the judge produced',
					'Raise the sampling rate of production monitoring so the judge scores more traces',
				],
				answer: 0,
				explanation:
					'Judge alignment uses expert feedback whose name matches the judge to make it agree with human standards, and held-out traces show whether it generalizes. A larger model still does not know the criteria of these experts. Databricks states that judge outputs should not be used to train or fine-tune an LLM, and doing so would copy the errors. More sampling only produces more of the same unreliable scores.',
				trap: 'Expert feedback calibrates the judge; the calibrated judge then scales that expertise.',
				docs: [`${EVAL}/align-judges`, `${DOCS}/mlflow3/genai/human-feedback/expert-feedback/review-queues`],
			},
		],
	},
];
