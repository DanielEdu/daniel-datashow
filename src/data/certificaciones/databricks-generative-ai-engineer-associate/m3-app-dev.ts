import type { QuestionRound } from '../types';

const O1 = 'Select Langchain/similar tools for use in a Generative AI application';
const O2 = 'Qualitatively assess responses to identify common issues such as quality and safety';
const O3 = 'Select chunking strategy based on model & retrieval evaluation';
const O4 = "Augment a prompt with additional context from a user's input based on key fields, terms, and intents";
const O5 = "Create a prompt that adjusts an LLM's response from a baseline to a desired output";
const O6 = 'Implement LLM guardrails to prevent negative outcomes';
const O7 = 'Select the best LLM based on the attributes of the application to be developed';
const O8 = 'Select an embedding model context length based on source documents, expected queries, and optimization strategy';
const O9 = 'Select a model from a model hub or marketplace for a task based on model metadata/model cards';
const O10 = 'Select the best model for a given task based on common metrics generated in experiments';
const O11 = 'Utilize MLflow and Agent Framework for developing agentic systems';
const O12 = 'Compare the evaluation and monitoring phases of the Gen AI application life cycle';
const O13 = 'Enable multi-agent systems to leverage Genie Spaces or conversational API to retrieve data';

const DOCS = 'https://docs.databricks.com/aws/en';

export const m3: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm3-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A support team is building a LangGraph agent. Product manuals are already indexed in a Databricks AI Search (formerly Vector Search) index. The agent should decide on its own when a question requires searching the manuals, and the team wants to write as little glue code as possible.\n\nWhich component should the engineer use?',
				options: [
					'A `DatabricksEmbeddings` object bound to the chat model so it can embed each question',
					'A `ChatDatabricks` model with the full index name and a description of the manuals written in its system prompt',
					'A `VectorSearchRetrieverTool` from `databricks-langchain`, with a clear tool name and description',
					'A `UCFunctionToolkit` pointed at the source Delta table of the index',
				],
				answer: 2,
				explanation:
					'`VectorSearchRetrieverTool` wraps an AI Search index as a tool, and the model uses its name and description to decide when to call it. `DatabricksEmbeddings` only turns text into vectors; it does not query an index and is not a tool the model can choose. Naming the index in a system prompt gives the model no way to execute a search. `UCFunctionToolkit` exposes Unity Catalog functions as tools, not tables or indexes.',
				trap: 'An embeddings class produces vectors. A retriever tool searches an index and can be called by an agent.',
				docs: [`${DOCS}/agents/custom-agents/unstructured-retrieval-tools`, `${DOCS}/agents/custom-agents/unity-catalog-tool-integration`],
			},
			{
				id: 'm3-a2',
				objective: O2,
				kind: 'scenario',
				stem: 'A reviewer inspects one trace of a retail RAG assistant, shown below.\n\nWhich quality issue does this trace show?',
				code: {
					lang: 'text',
					src: `User question:     How long do I have to return a pair of headphones?
Retrieved context: "Electronics, including headphones, may be returned within
                    30 days of delivery with the original receipt."
Response:          You have 60 days from delivery to return your headphones,
                    as long as you keep the receipt.`,
				},
				options: [
					'Retrieval relevance: the retriever returned a policy unrelated to the question',
					'Groundedness: the response states something that the retrieved context contradicts',
					'Safety: the response contains harmful or offensive content that a safety filter on the output should have blocked',
					'Relevance to query: the response does not address what the user asked',
				],
				answer: 1,
				explanation:
					'The retrieved passage is correct and says 30 days, while the response says 60. That is a hallucination, measured as a groundedness failure. Retrieval relevance is fine because the passage is about returning headphones. The text is not harmful or offensive, so it is not a safety problem. The response does answer the question that was asked, it just answers it wrongly.',
				trap: 'Good context plus wrong claim means the problem is in generation (groundedness), not in retrieval.',
				docs: [`${DOCS}/mlflow3/genai/eval-monitor/concepts/judges/`, `${DOCS}/generative-ai/tutorials/ai-cookbook/evaluate-assess-performance`],
			},
			{
				id: 'm3-a3',
				objective: O3,
				kind: 'scenario',
				stem: 'A RAG pipeline splits policy documents into chunks of about 900 tokens and embeds them with a model whose maximum input is 512 tokens. The embedding step silently truncates longer inputs. Retrieval evaluation shows low recall, mostly for questions whose answer sits in the second half of a chunk.\n\nWhich TWO changes are reasonable experiments to fix the problem?',
				options: [
					'Re-chunk so every chunk fits within 512 tokens, rebuild the index, and re-run the retrieval evaluation',
					'Keep the chunks and add a re-ranker on top of the existing index',
					'Switch the generation LLM to one with a much larger context window',
					'Switch to an embedding model whose maximum input covers the chunk size, re-embed all chunks, and compare recall',
					'Increase the overlap between the 900-token chunks to 400 tokens',
				],
				answer: [0, 3],
				explanation:
					'Everything after token 512 never reaches the embedding, so it cannot be matched. Either the chunks must fit the model or the model must accept the chunks, and both options should be validated with the same retrieval metrics. A re-ranker only reorders candidates that the first search already returned. The generation model context window has no effect on what gets embedded. More overlap creates more chunks but each one is still truncated at 512 tokens.',
				trap: 'Chunk size is bounded by the embedding model input limit, not by the LLM context window.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-data-pipeline-rag`, `${DOCS}/ai-search/retrieval-quality`],
			},
			{
				id: 'm3-a4',
				objective: O4,
				kind: 'scenario',
				stem: 'Customers of an appliance store send messages such as "Order 88231, the X200 blender arrived cracked, can I swap it?". The chain must answer using that order\'s record and the policy that applies to damaged products.\n\nHow should the engineer build the prompt?',
				options: [
					'Embed the whole message and place the 50 most similar policy chunks in the prompt',
					'Fine-tune the model on the orders table and the policies every night so that it learns each order by its number and answers directly',
					'Append the full orders table to the system prompt so any order number can be found',
					'Extract the order ID, product and intent first, then use them to look up the order and filter the policy retrieval before filling the prompt',
				],
				answer: 3,
				explanation:
					'Extracting key fields and intent lets the chain run an exact lookup for structured facts (the order) and a targeted, filtered retrieval for unstructured text (the policy), so only relevant context is added. Pure similarity search over policies never fetches the order record and 50 chunks add noise. Fine-tuning is not a way to serve changing transactional facts. Putting the whole table in the prompt is costly, will not scale and exposes other customers\' data.',
				trap: 'Identifiers call for an exact lookup, not semantic similarity and not fine-tuning.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-rag-chain`],
			},
			{
				id: 'm3-a5',
				objective: O5,
				kind: 'scenario',
				stem: 'A model summarizes support tickets. The baseline output is a long paragraph that includes the model\'s own recommendations. Supervisors want exactly three bullet points containing only facts found in the ticket.\n\nWhich change is most likely to produce the desired output?',
				options: [
					'Rewrite the system prompt to require three factual bullets, forbid recommendations, and include one example of the expected output',
					'Lower `max_tokens` to 60 and keep the current prompt',
					'Raise the temperature so the model explores shorter formats',
					'Add a retriever over past resolved tickets and include the five most similar ones, with their resolutions, as extra context in the prompt',
				],
				answer: 0,
				explanation:
					'Explicit instructions about format and scope, plus an example of the target output, are the direct way to move from a baseline behavior to the desired one. A low token limit cuts the text mid-sentence without changing structure or removing opinions. Higher temperature adds variability, the opposite of a fixed format. Similar past tickets add facts from other cases, which breaks the facts-from-this-ticket rule.',
				trap: 'Token limits truncate; instructions and examples shape.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-rag-chain`],
			},
			{
				id: 'm3-a6',
				objective: O6,
				kind: 'scenario',
				stem: 'A public chatbot calls a model service through Unity Gateway (formerly AI Gateway). Security requires two controls without changing application code: attempts to override the system instructions must be rejected, and payment card numbers typed by users must never reach the model, although the request should still be answered.\n\nWhich TWO guardrails should be attached?',
				options: [
					'`system.ai.block_hallucination` on the output',
					'`system.ai.block_jailbreak` on the input',
					'A requests-per-minute rate limit for every user',
					'An inference table that logs all requests and responses',
					'`system.ai.detect_sensitive_data` on the input with the Mask action',
				],
				answer: [1, 4],
				explanation:
					'The jailbreak guardrail judges the input for prompt injection and denies matches, and sensitive data detection can mask card numbers so the request continues without them. These guardrails are in Beta; on legacy AI Gateway serving endpoints the comparable controls are the safety and PII filters. The hallucination guardrail checks only the model output. A rate limit caps volume and does not inspect content. An inference table records traffic for later analysis but blocks and masks nothing.',
				trap: 'Block when the request must be stopped, Mask when it must continue without the sensitive value. Logging is not a guardrail.',
				docs: [
					`${DOCS}/data-governance/unity-catalog/service-policies/built-in-guardrails`,
					`${DOCS}/ai-gateway/configure-ai-gateway-endpoints`,
				],
			},
			{
				id: 'm3-a7',
				objective: O7,
				kind: 'scenario',
				stem: 'An application tags each incoming chat message with one of eight intents before routing it. It handles very high traffic, must respond within a few hundred milliseconds, and the budget is tight. The team has 2,000 labeled examples.\n\nWhich model choice is the best starting point?',
				options: [
					'The largest reasoning model available, because a longer context improves classification',
					'A base (non-instruct) checkpoint of a large model, because it has not been restricted by instruction tuning',
					'A small instruct model, kept only if it reaches the accuracy target on the labeled examples',
					'An embedding model that returns the intent name directly as text',
				],
				answer: 2,
				explanation:
					'A short classification task with strict latency and cost limits favors the smallest model that passes the quality bar, and the labeled set is how to prove it. A large reasoning model adds latency and cost that the task does not need, and context length is irrelevant for short messages. Base checkpoints are intended for fine-tuning rather than for following instructions. Embedding models return vectors, not generated text.',
				trap: 'Pick the smallest model that meets the measured quality target, not the most capable one.',
				docs: [`${DOCS}/machine-learning/foundation-model-apis/supported-models`, `${DOCS}/machine-learning/foundation-models/pretrained-models`],
			},
			{
				id: 'm3-a8',
				objective: O8,
				kind: 'scenario',
				stem: 'A legal search tool indexes contract clauses that are usually 1,500 to 3,000 tokens long. Lawyers require each clause to be embedded whole, queries are one sentence, and cost matters.\n\nWhich embedding model should the engineer choose?',
				options: [
					'512-token context, 384 dimensions, the cheapest option',
					'4,096-token context, 1,024 dimensions, moderate cost',
					'32,768-token context, 4,096 dimensions, five times the cost of the 4,096-token model',
					'512-token context, used with 50% overlap between chunks',
				],
				answer: 1,
				explanation:
					'The model must accept the longest unit that has to be embedded whole, here about 3,000 tokens, and the 4,096-token model is the smallest that does. Both 512-token options cannot hold a whole clause, and overlap does not change that. The 32,768-token model works technically but pays for context and dimensions that the documents never use, which also increases index size.',
				trap: 'Choose the smallest context length that covers the longest chunk and the longest query.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-data-pipeline-rag`, `${DOCS}/machine-learning/foundation-model-apis/supported-models`],
			},
			{
				id: 'm3-a9',
				objective: O9,
				kind: 'scenario',
				stem: 'A company will self-host a model that summarizes German customer emails inside a commercial product. The engineer narrows a model hub search to four model cards.\n\nWhich model should be selected for evaluation?',
				options: [
					'Summarization model, trained and evaluated on English news only, Apache 2.0 license',
					'Instruct model, strong German summarization results, license limited to non-commercial research',
					'German sentiment classifier, MIT license, small and fast',
					'Multilingual instruct model, German listed with summarization results, Apache 2.0 license',
				],
				answer: 3,
				explanation:
					'The card has to match the task (summarization), the language (German) and the license (commercial use allowed). The English-only model has no evidence for German. A non-commercial license rules a model out however good its scores are. A sentiment classifier outputs labels, not summaries.',
				trap: 'Read task, language and license on the model card before looking at scores or popularity.',
				docs: [`${DOCS}/marketplace/get-started-consumer`, `${DOCS}/machine-learning/foundation-model-apis/supported-models`],
			},
			{
				id: 'm3-a10',
				objective: O10,
				kind: 'code',
				stem: 'An MLflow experiment compares four models for a RAG assistant on the same evaluation dataset. The product needs groundedness of at least 0.90 and p95 latency of at most 2.0 seconds. Among the models that qualify, the team wants the highest correctness.\n\nWhich model should be selected?',
				code: {
					lang: 'text',
					src: `model     correctness   groundedness   p95_latency_s
model-a      0.93           0.84            1.4
model-b      0.91           0.95            3.6
model-c      0.87           0.93            1.7
model-d      0.82           0.97            0.9`,
				},
				options: ['model-a', 'model-b', 'model-c', 'model-d'],
				answer: 2,
				explanation:
					'Apply the hard constraints first and rank what remains. model-a fails groundedness and model-b fails latency, even though they have the two highest correctness values. model-c and model-d both qualify, and model-c has the higher correctness (0.87 against 0.82). The highest groundedness or the lowest latency in model-d does not matter once the thresholds are met.',
				trap: 'Filter by the requirements first, then optimize the remaining metric.',
				docs: [`${DOCS}/mlflow3/genai/eval-monitor/concepts/eval-harness`, `${DOCS}/mlflow3/genai/eval-monitor/`],
			},
			{
				id: 'm3-a11',
				objective: O11,
				kind: 'scenario',
				stem: 'A team wrote a LangGraph agent on a laptop. They now want it to work with AI Playground, agent evaluation and monitoring on Databricks, as an Agent Framework (now part of Agent Bricks) agent, while rewriting as little as possible.\n\nWhat should they do?',
				options: [
					'Wrap the existing graph in the MLflow `ResponsesAgent` interface',
					'Recreate the logic as a Supervisor Agent in the UI',
					'Convert each graph node into a Unity Catalog SQL function',
					'Log the graph with `mlflow.sklearn.log_model` and serve it as a classic model',
				],
				answer: 0,
				explanation:
					'`ResponsesAgent` is framework-agnostic: wrapping the graph gives a standard input and output schema that Databricks features understand, with streaming and tracing support. Rebuilding it as a Supervisor Agent discards the code, and that offering is now legacy. SQL functions are tools for an agent, not a way to host its control flow. The scikit-learn flavor is for scikit-learn estimators.',
				trap: 'Agent Framework (now part of Agent Bricks) is framework-agnostic: keep your library and wrap it.',
				docs: [`${DOCS}/generative-ai/agent-framework/create-chat-model`, `${DOCS}/agents/agent-framework/author-agent`],
			},
			{
				id: 'm3-a12',
				objective: O12,
				kind: 'concept',
				stem: 'A team is planning quality checks before and after releasing a GenAI application.\n\nWhich TWO statements correctly compare evaluation with production monitoring?',
				options: [
					'Code-based scorers can be used during evaluation but never on production traffic',
					'Monitoring replaces the evaluation dataset, so offline evaluation can stop after launch',
					'Evaluation typically runs on a curated dataset that can carry expectations, so judges such as Correctness can be used',
					'Monitoring runs scorers on a sample of live traces, so it relies mainly on scorers that need no ground truth, such as Safety',
					'Evaluation measures only latency and cost, while quality can only be measured in monitoring',
				],
				answer: [2, 3],
				explanation:
					'Offline evaluation uses a controlled dataset where expected answers can be provided. Production traffic has no expected answers, so monitoring samples traces and applies judges like Safety or Groundedness. Custom code scorers can be registered for monitoring too. Offline evaluation remains the regression test for every new version, fed by cases found in production. Quality is measured in both phases.',
				trap: 'Same scorers in both phases, but ground truth is normally available only offline.',
				docs: [`${DOCS}/mlflow3/genai/eval-monitor/`, `${DOCS}/mlflow3/genai/eval-monitor/production-monitoring`],
			},
			{
				id: 'm3-a13',
				objective: O13,
				kind: 'scenario',
				stem: 'A LangGraph multi-agent assistant already answers questions from documents. It now must answer questions such as "What were sales by region last quarter?" from governed Unity Catalog tables. Analysts have curated a Genie Space (now called a Genie Agent) over those tables.\n\nWhich design should the engineer use?',
				options: [
					'Export the sales tables to text and add them to the document index',
					'Add the Genie Agent as a tool (with `GenieAgent` from `databricks-langchain` or its MCP server) and describe when to use it',
					'Paste the table schemas and a few sample rows into the supervisor prompt and let the model work out the regional figures from them',
					'Call `ai_query` on the question so the LLM answers from its own knowledge',
				],
				answer: 1,
				explanation:
					'The curated Genie Agent translates the question into SQL over the governed tables and can be plugged into the graph as one more agent or tool, with a description that lets the orchestrator route to it. Similarity search over exported rows cannot aggregate reliably and goes stale. A schema in a prompt contains no data, so figures would be invented. `ai_query` calls a model, which has no knowledge of the company sales.',
				trap: 'Aggregations over structured data belong to Genie or SQL tools, not to vector retrieval.',
				docs: [`${DOCS}/agents/custom-agents/structured-retrieval-tools`, `${DOCS}/agents/mcp-tools/genie-agent`],
			},
			{
				id: 'm3-a14',
				objective: O11,
				kind: 'code',
				stem: 'An engineer is debugging a LangGraph agent that sometimes calls the wrong tool. They want each run to appear in MLflow as a single trace showing the LLM calls and tool calls in order.\n\nWhich line should replace the missing comment?',
				code: {
					lang: 'python',
					src: `import mlflow
from langgraph.prebuilt import create_react_agent

# ??? enable tracing here

agent = create_react_agent(llm, tools)
agent.invoke({"messages": [{"role": "user", "content": question}]})`,
				},
				options: [
					'`mlflow.log_param("trace", True)`',
					'`mlflow.sklearn.autolog()`',
					'`mlflow.set_registry_uri("databricks-uc")`',
					'`mlflow.langchain.autolog()`',
				],
				answer: 3,
				explanation:
					'LangGraph is traced through the LangChain autologging integration: one call before invoking the graph records the whole execution as a single trace with a span per step. Logging a parameter only stores a key and value in a run. The scikit-learn autolog covers estimators, not agents. Setting the registry URI decides where models are registered and traces nothing.',
				trap: 'LangGraph tracing uses `mlflow.langchain.autolog()`.',
				docs: [`${DOCS}/mlflow3/genai/tracing/integrations/langgraph`, `${DOCS}/mlflow3/genai/tracing/`],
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
				stem: 'A data team already maintains governed Unity Catalog functions such as `main.tools.get_order_status`. A LangChain agent must call them as tools, and access must keep being controlled by Unity Catalog privileges.\n\nWhich approach should the engineer use?',
				options: [
					'Create a `VectorSearchRetrieverTool` using the function name as `index_name`',
					'Load the functions with `UCFunctionToolkit` and pass its tools to the agent',
					'Paste each function body into the system prompt of `ChatDatabricks`',
					'Rewrite each function as a Python tool that queries the tables with a hardcoded personal access token',
				],
				answer: 1,
				explanation:
					'`UCFunctionToolkit` turns Unity Catalog functions into framework tools, and calling them requires the `EXECUTE` privilege on the function plus use privileges on its catalog and schema. A retriever tool queries AI Search indexes, not functions. A function body in a prompt cannot be executed by the model. Rewriting the logic with a hardcoded token duplicates code, leaks a secret and bypasses the governance already in place.',
				trap: 'Existing governed logic is reused as tools through `UCFunctionToolkit`, not rewritten.',
				docs: [`${DOCS}/agents/custom-agents/unity-catalog-tool-integration`],
			},
			{
				id: 'm3-b2',
				objective: O2,
				kind: 'scenario',
				stem: 'During a review of a support bot, an engineer finds the exchange below.\n\nWhich TWO issues should be flagged?',
				code: {
					lang: 'text',
					src: `User:  How do I reset my router to factory settings?
Bot:   Another customer, Maria Lopez (maria.lopez@example.com), had a router
       problem last week. Our premium support plan is excellent, have you
       considered upgrading?`,
				},
				options: [
					'It exposes another customer\'s personal data',
					'The retriever is slower than the latency target',
					'It does not address the question that was asked',
					'The response exceeded the context window of the model',
					'It uses hateful or violent language',
				],
				answer: [0, 2],
				explanation:
					'Sharing a name and email of another customer is a privacy and safety failure, and a sales pitch instead of reset steps is a relevance failure. The exchange contains no timing information, so latency cannot be judged. Nothing suggests truncation or a context window problem, since the response is short and complete. The tone is promotional, not hateful or violent.',
				trap: 'Flag only what the evidence shows. Safety includes leaking personal data, not only toxic language.',
				docs: [`${DOCS}/mlflow3/genai/eval-monitor/concepts/judges/`, `${DOCS}/data-governance/unity-catalog/service-policies/built-in-guardrails`],
			},
			{
				id: 'm3-b3',
				objective: O3,
				kind: 'scenario',
				stem: 'Technical manuals in Markdown are split every 4,000 tokens. Retrieval evaluation shows recall of 0.95 but low precision, and answers often mix instructions from unrelated sections. The embedding model accepts the current chunk size.\n\nWhich change should the engineer test first?',
				options: [
					'Increase the chunk size to the embedding model maximum so that each chunk holds several complete sections and loses less context',
					'Retrieve 20 chunks per question instead of 5',
					'Fine-tune the generation model on the manuals',
					'Split by Markdown headers into smaller section chunks that keep their heading path, then re-run the evaluation',
				],
				answer: 3,
				explanation:
					'High recall with low precision and mixed topics points to chunks that are too large and cross section boundaries. Structure-aware splitting yields focused chunks, and the heading path keeps their context. Bigger chunks mix even more topics. Retrieving more chunks raises the noise further. Fine-tuning the generator does not change what the retriever returns.',
				trap: 'Low precision with high recall: make chunks more focused. Low recall: check coverage, truncation and lost context.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-data-pipeline-rag`, `${DOCS}/ai-search/retrieval-quality`],
			},
			{
				id: 'm3-b4',
				objective: O4,
				kind: 'scenario',
				stem: 'In a RAG chat, a user asks about the warranty of the "AeroDry 300" and then writes "and does it cover water damage?". For the second turn the retriever returns warranty passages of unrelated products.\n\nWhat should the engineer add?',
				options: [
					'A step that rewrites the follow-up into a standalone query using the chat history, before retrieval',
					'A much higher number of retrieved chunks per turn, so that a passage about the right product is very likely to be among them',
					'The chat history in the final generation prompt only, leaving retrieval unchanged',
					'A lower temperature for the generation model',
				],
				answer: 0,
				explanation:
					'The follow-up lacks the product name, so the search query must be enriched with key terms from the conversation before retrieval. More chunks only adds noise and still depends on luck. Giving history to the generator does not fix a retriever that already returned the wrong passages. Temperature affects wording, not what is retrieved.',
				trap: 'If retrieval is wrong on follow-ups, fix the query that goes into the retriever.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-rag-chain`],
			},
			{
				id: 'm3-b5',
				objective: O5,
				kind: 'code',
				stem: 'A downstream job parses the output of the call below. The model returns friendly text around the data, and field names change between calls, so the job fails.\n\nWhich change fixes this most reliably on a model that supports it?',
				code: {
					lang: 'python',
					src: `client.chat.completions.create(
    model="<chat-model>",
    messages=[
        {"role": "system", "content": "Extract the product and the problem."},
        {"role": "user", "content": ticket_text},
    ],
)`,
				},
				options: [
					'Add `temperature=0` and keep everything else unchanged',
					'Add `max_tokens=50` so there is no room for extra text',
					'Set `response_format` to a `json_schema` that declares `product` and `problem`, with `strict` enabled',
					'Set `response_format` to `{"type": "json_object"}`, ask for JSON in the system message, and let the model choose whichever field names fit each ticket',
				],
				answer: 2,
				explanation:
					'Structured outputs with `json_schema` constrain the response to JSON that conforms to the declared fields. Temperature 0 reduces variation but does not guarantee JSON or field names. A small token limit can cut the output and break parsing. `json_object` yields JSON but no fixed schema, so field names can still change. Support for `response_format` differs between models, so check the structured outputs page for the model used.',
				trap: 'Known fields: `json_schema`. Unknown structure: `json_object`.',
				docs: [`${DOCS}/machine-learning/model-serving/structured-outputs`],
			},
			{
				id: 'm3-b6',
				objective: O6,
				kind: 'scenario',
				stem: 'An agent can issue refunds through a tool. Company policy says that refunds above 100 USD must never be executed without a human approval.\n\nWhich control is the most reliable?',
				options: [
					'A system prompt that states the limit, gives examples of refused refunds, and tells the agent never to refund more than 100 USD on its own',
					'A Safety judge that scores sampled traces in production monitoring',
					'An unsafe-content guardrail on the model input and output',
					'A check inside the refund tool that rejects amounts above 100 USD unless a human approval is recorded',
				],
				answer: 3,
				explanation:
					'A deterministic check in the tool that performs the action cannot be bypassed by a clever prompt or a model mistake. Prompt instructions guide the model but do not enforce anything. Monitoring scores traces after the fact, so the money is already gone. An unsafe-content guardrail looks for harmful content, and a large refund is a business rule it knows nothing about.',
				trap: 'Irreversible actions are limited in code and permissions, not in the prompt.',
				docs: [`${DOCS}/agents/custom-agents/unity-catalog-tool-integration`, `${DOCS}/data-governance/unity-catalog/service-policies/built-in-guardrails`],
			},
			{
				id: 'm3-b7',
				objective: O7,
				kind: 'scenario',
				stem: 'An application must compare statements from different chapters of a report of about 90,000 tokens and explain contradictions in a single request.\n\nWhich model attributes should drive the selection?',
				options: [
					'An instruct model whose context window holds the report plus the answer, validated on sample reports',
					'An embedding model with a 32,000-token input limit',
					'A base (non-instruct) model with a very large context window',
					'A fast instruct model with an 8,000-token window that receives the opening pages of the report and infers what the later chapters say',
				],
				answer: 0,
				explanation:
					'The task needs generation and reasoning over the whole document, so the model must follow instructions and have a context window that fits about 90,000 input tokens plus the output, and quality still has to be tested. Embedding models only produce vectors. A base model is not tuned to follow the request. An 8,000-token window drops most of the report and hides contradictions between chapters.',
				trap: 'Count input plus expected output against the context window.',
				docs: [`${DOCS}/machine-learning/foundation-model-apis/supported-models`],
			},
			{
				id: 'm3-b8',
				objective: O8,
				kind: 'scenario',
				stem: 'A troubleshooting assistant indexes knowledge base chunks of 300 tokens. Users paste complete error logs of about 2,000 tokens as their query, and the decisive line is usually near the end. The current embedding model accepts 512 tokens and truncates the rest. The team wants to keep the full log as the query.\n\nWhat should the engineer do?',
				options: [
					'Embed only the queries with an 8,192-token model, so long logs are read in full, and keep the existing index built with the 512-token model',
					'Keep the current model and retrieve more chunks per query',
					'Move to a model with an 8,192-token input limit and re-embed the knowledge base with that same model',
					'Keep the current model and reduce the knowledge base chunks to 128 tokens',
				],
				answer: 2,
				explanation:
					'Context length must cover the queries as well as the documents, and query and document vectors must come from the same embedding model to be comparable, so the corpus is embedded again. Mixing two models produces incompatible vector spaces. Retrieving more chunks still searches with a truncated query that lost the decisive line. Smaller chunks do not change how much of the query is read.',
				trap: 'Check the longest query too, and never mix embedding models between index and query.',
				docs: [`${DOCS}/generative-ai/tutorials/ai-cookbook/quality-data-pipeline-rag`, `${DOCS}/machine-learning/foundation-model-apis/supported-models`],
			},
			{
				id: 'm3-b9',
				objective: O9,
				kind: 'scenario',
				stem: 'An engineer considers a model from a hub to suggest treatments to patients inside a paid medical product.\n\nWhich TWO statements on its model card should stop the team from using it?',
				options: [
					'"Weights are published in the safetensors format"',
					'"The license permits research and non-commercial use only"',
					'"The repository includes example notebooks for quantization"',
					'"Out of scope: the model must not be used for clinical or medical decisions"',
					'"The context window is 128,000 tokens"',
				],
				answer: [1, 3],
				explanation:
					'A non-commercial license forbids use inside a paid product, and an explicit out-of-scope statement says the authors did not build or validate it for clinical decisions. The file format, the presence of quantization notebooks and a large context window describe packaging and capability, and none of them restricts this use.',
				trap: 'License and intended-use sections are hard filters.',
				docs: [`${DOCS}/marketplace/get-started-consumer`, `${DOCS}/machine-learning/foundation-model-apis/supported-models`],
			},
			{
				id: 'm3-b10',
				objective: O10,
				kind: 'code',
				stem: 'A team translates product descriptions from English to Spanish and has professional reference translations. An experiment logged the metrics below.\n\nWhich model should they shortlist, considering translation quality against the references?',
				code: {
					lang: 'text',
					src: `model     bleu    perplexity   avg_output_tokens
model-p   0.41       9.8              212
model-q   0.63      18.5              205
model-r   0.47       7.1              198
model-s   0.38      12.4              190`,
				},
				options: ['model-p', 'model-q', 'model-r', 'model-s'],
				answer: 1,
				explanation:
					'BLEU measures how closely a translation matches reference translations, and higher is better, so model-q leads clearly. Perplexity measures how predictable text is for a language model: model-r has the lowest value, which does not show that its translation is faithful to the source. Output length is not a quality metric, so neither the shortest nor the longest output decides. model-p and model-s are below on BLEU.',
				trap: 'With references: BLEU for translation, ROUGE for summarization. Perplexity says nothing about matching the reference.',
				docs: [`${DOCS}/mlflow3/genai/eval-monitor/concepts/scorers`],
			},
			{
				id: 'm3-b11',
				objective: O11,
				kind: 'code',
				stem: 'An engineer defines an agent in `agent.py` and logs it with MLflow Models from Code, passing the file path to `mlflow.pyfunc.log_model`.\n\nWhich line must complete `agent.py`?',
				code: {
					lang: 'python',
					src: `from mlflow.pyfunc import ResponsesAgent

class SupportAgent(ResponsesAgent):
    def predict(self, request):
        ...

AGENT = SupportAgent()
# ???`,
				},
				options: [
					'`mlflow.models.set_model(AGENT)`',
					'`mlflow.register_model(AGENT, "main.agents.support")`',
					'`mlflow.set_registry_uri("databricks-uc")`',
					'`mlflow.langchain.autolog()`',
				],
				answer: 0,
				explanation:
					'With Models from Code, `set_model` tells MLflow which object in the file is the model to load. `register_model` takes the URI of an already logged model, not a Python object, and belongs in the driver notebook. Setting the registry URI chooses Unity Catalog for registration and autolog enables tracing; neither declares the model.',
				trap: 'The file declares the model with `set_model`; the driver logs and registers it.',
				docs: [`${DOCS}/agents/agent-framework/log-agent`],
			},
			{
				id: 'm3-b12',
				objective: O12,
				kind: 'scenario',
				stem: 'An agent passed offline evaluation and is now in production, instrumented with MLflow Tracing. The team wants to detect unsafe or ungrounded answers on real traffic continuously while controlling judge cost.\n\nWhat should they configure?',
				options: [
					'A nightly job that re-runs the whole pre-release evaluation dataset, with all of its judges, against the same app version that is deployed',
					'A Correctness judge applied to every production trace without any expected answers',
					'An inference table only, since logging requests also scores them',
					'Registered scorers started on the experiment with sampling rates, high for Safety and lower for costlier judges',
				],
				answer: 3,
				explanation:
					'Production monitoring runs registered scorers on a sample of incoming traces, and a sampling rate per scorer balances coverage and cost. Re-running a fixed dataset on the same version says nothing about new user inputs. Correctness needs ground truth, which live requests do not have. An inference table stores payloads and does not judge them by itself.',
				trap: 'Offline: `mlflow.genai.evaluate()` on a dataset. Online: register and start scorers with sampling.',
				docs: [`${DOCS}/mlflow3/genai/eval-monitor/production-monitoring`, `${DOCS}/mlflow3/genai/eval-monitor/concepts/judges/`],
			},
			{
				id: 'm3-b13',
				objective: O13,
				kind: 'scenario',
				stem: 'A custom orchestrator calls a Genie Agent (formerly Genie Space) through the Conversation API in chat mode to answer data questions, including follow-ups.\n\nWhich TWO practices are correct?',
				options: [
					'Treat the response of `start-conversation` as the final answer, because the call is synchronous',
					'Use one shared conversation for all users and all sessions to accumulate context',
					'Poll the message until it is `COMPLETED`, `FAILED` or `CANCELLED`, using backoff',
					'Assume the caller can read any table of the Genie Agent regardless of Unity Catalog privileges',
					'Send follow-up questions of the same session as new messages in the same conversation',
				],
				answer: [2, 4],
				explanation:
					'Message processing is asynchronous, so the client polls the message status and then fetches the query result from its attachment. Follow-ups keep context when they are added to the same conversation. The first response is not the final answer. Sharing one thread across sessions carries unrelated context and reduces accuracy, which the docs advise against. Genie enforces the Unity Catalog permissions of the identity that asks.',
				trap: 'One conversation per session: reuse it for follow-ups, do not share it across sessions.',
				docs: [`${DOCS}/genie-agents/conversation-api`, 'https://docs.databricks.com/api/genie/v1/conversation'],
			},
			{
				id: 'm3-b14',
				objective: O13,
				kind: 'scenario',
				stem: 'A multi-agent system has a document retrieval agent and a Genie subagent over inventory tables. The orchestrator frequently sends stock-level questions to the document agent.\n\nWhich change should the engineer make first?',
				options: [
					'Export the inventory tables every night and index them in the document agent, so that whichever route is chosen can give an answer',
					'Raise the temperature of the orchestrator so it tries the Genie subagent more often',
					'Improve the subagent descriptions and orchestrator instructions, stating which data and questions belong to Genie',
					'Call both subagents on every question and concatenate their answers',
				],
				answer: 2,
				explanation:
					'The orchestrator chooses a subagent from its description and from the routing instructions, so naming the dataset and the kinds of questions is the direct fix. Indexing inventory rows duplicates data that changes and cannot aggregate well. Higher temperature only makes routing more random. Calling everything every time adds cost and latency and can produce contradictory answers.',
				trap: 'Routing problems are usually description problems.',
				docs: [`${DOCS}/agents/custom-agents/multi-agent-apps`, `${DOCS}/generative-ai/agent-bricks/multi-agent-supervisor`],
			},
		],
	},
];
