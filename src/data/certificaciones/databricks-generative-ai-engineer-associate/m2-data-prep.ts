import type { QuestionRound } from '../types';

const O1 = 'Apply a chunking strategy for a given document structure and model constraints';
const O2 = 'Filter extraneous content in source documents that degrades quality of a RAG application';
const O3 = 'Choose the appropriate Python package to extract document content from provided source data and format';
const O4 = 'Define operations and sequence to write given chunked text into Delta Lake tables in Unity Catalog';
const O5 = 'Identify needed source documents that provide necessary knowledge and quality for a given RAG application';
const O6 = 'Use tools and metrics to evaluate retrieval performance';
const O7 = 'Design retrieval systems using advanced chunking strategies';
const O8 = 'Explain the role of re-ranking in the information retrieval process';

const DOCS = 'https://docs.databricks.com/aws/en';
const D_PIPELINE = `${DOCS}/agents/tutorials/ai-cookbook/quality-data-pipeline-rag`;
const D_MODELS = `${DOCS}/machine-learning/foundation-model-apis/supported-models`;
const D_PARSE = `${DOCS}/sql/language-manual/functions/ai_parse_document`;
const D_PREP = `${DOCS}/sql/language-manual/functions/ai_prep_search`;
const D_BINARY = `${DOCS}/query/formats/binary`;
const D_CREATE_INDEX = `${DOCS}/ai-search/create-ai-search`;
const D_CDF = `${DOCS}/tables/features/change-data-feed`;
const D_JUDGES = `${DOCS}/mlflow3/genai/eval-monitor/concepts/judges`;
const D_QUERY = `${DOCS}/ai-search/query-ai-search`;
const D_QUALITY = `${DOCS}/ai-search/retrieval-quality`;
const D_QUALITY_EVAL = `${DOCS}/ai-search/retrieval-quality-eval`;

export const m2: QuestionRound[] = [
	{
		id: 'A',
		questions: [
			{
				id: 'm2-a1',
				objective: O1,
				kind: 'scenario',
				stem: 'A documentation team keeps product guides in Markdown. Each `##` section covers one procedure. Most sections have 200 to 400 tokens, and a few exceed 1,500 tokens. The embedding model is `databricks-bge-large-en`, which has a 512-token window.\n\nWhich chunking strategy fits best?',
				options: [
					'One chunk per document, so that no procedure is ever split across two different chunks',
					'Fixed chunks of 1,500 tokens with 200 tokens of overlap, ignoring the Markdown headers',
					'One chunk per sentence, so that every chunk stays far below the limit of the embedding model',
					'Split on headers, then split only oversized sections below 512 tokens with overlap, keeping the heading',
				],
				answer: 3,
				explanation:
					'Header-based splitting respects the structure (one procedure per chunk) and the second, recursive split keeps the few long sections inside the 512-token window, with overlap and the heading preserving context. A whole document or 1,500-token chunks exceed the window, so the text beyond it is not represented in the embedding. One chunk per sentence fits, but it destroys the context of each procedure.',
				trap: 'Check the embedding window first: any chunk above it loses content.',
				docs: [D_PIPELINE, D_MODELS],
			},
			{
				id: 'm2-a2',
				objective: O2,
				kind: 'scenario',
				stem: 'A RAG assistant indexes policy PDFs from a shared drive, parsed with `ai_parse_document`. Retrieved chunks are often filled with the repeated page header, footer and page number, and the top results frequently contain several near-identical copies of the same policy, some of them old drafts.\n\nWhich TWO preprocessing steps address these problems?',
				options: [
					'Increase the number of retrieved chunks so that useful ones are more likely to appear',
					'Drop `page_header`, `page_footer` and `page_number` elements from the parsed output before chunking',
					'Increase the chunk overlap so that headers are shared between neighbouring chunks',
					'Deduplicate near-identical documents, for example with MinHash, and keep the latest approved version',
					'Replace the generation model with one that has a larger context window',
				],
				answer: [1, 3],
				explanation:
					'`ai_parse_document` labels each element with a type, so page furniture can be removed before chunking. Near-duplicates can be found with locality-sensitive hashing such as MinHash, keeping the authoritative version. Retrieving more chunks or using a larger context window only sends more of the same noise to the model, and more overlap repeats the headers even more.',
				trap: 'Noise is removed in the data pipeline; retrieval and model settings only move it around.',
				docs: [D_PARSE, D_PIPELINE],
			},
			{
				id: 'm2-a3',
				objective: O3,
				kind: 'scenario',
				stem: 'The sources for a RAG application are HTML pages exported from an intranet. The article text is mixed with navigation menus, sidebars and scripts, and only the article body should be indexed.\n\nWhich Python package should the engineer use?',
				options: ['`BeautifulSoup`', '`pytesseract`', '`pypdf`', '`python-docx`'],
				answer: 0,
				explanation:
					'BeautifulSoup parses HTML, so the engineer can select the article element and discard navigation and script tags. `pytesseract` is OCR for images, `pypdf` reads PDF files and `python-docx` reads Word files; none of them parses HTML. The managed function `ai_parse_document` does not list HTML among its supported formats either.',
				trap: 'Choose by file format: HTML → BeautifulSoup, images → OCR, PDF → pypdf, Word → python-docx.',
				docs: [D_PIPELINE, D_PARSE],
			},
			{
				id: 'm2-a4',
				objective: O4,
				kind: 'scenario',
				stem: 'A DataFrame holds chunked text and the path of each source file. The team needs a Databricks AI Search index on a standard endpoint that computes the embeddings and picks up new and changed chunks on every sync.\n\nWhich sequence should the engineer follow?',
				options: [
					'Write the chunks as Parquet files to a Unity Catalog volume, then create a Delta Sync index that points to the volume',
					'Create a Direct Vector Access index, then load the DataFrame into the index with `saveAsTable`',
					'Add a unique chunk ID, write to a Unity Catalog Delta table with change data feed enabled, then create a Delta Sync index on it',
					'Write to a Delta table without any key, collect it to pandas and create the index from the DataFrame in memory',
				],
				answer: 2,
				explanation:
					'A Delta Sync index reads from a table in Unity Catalog, needs a primary key and, on standard endpoints, relies on the change data feed to process only what changed (tables with row tracking get it automatically). A volume with Parquet files is not an index source. A Direct Vector Access index is maintained by the application through the SDK or REST API, not with `saveAsTable`, and does not sync from a table. An in-memory DataFrame cannot be a source, and a primary key is required.',
				trap: 'Order: chunk ID → Delta table in UC → change data feed → endpoint and Delta Sync index.',
				docs: [D_CREATE_INDEX, D_CDF],
			},
			{
				id: 'm2-a5',
				objective: O6,
				kind: 'scenario',
				stem: 'A team has an evaluation dataset with user questions and the expected facts for each answer. Answers are often incomplete, and they want to measure whether the retriever returns all the information needed to produce those facts.\n\nWhich MLflow built-in judge should they use?',
				options: ['`RetrievalGroundedness`', '`RetrievalSufficiency`', '`RelevanceToQuery`', '`Safety`'],
				answer: 1,
				explanation:
					'`RetrievalSufficiency` compares the retrieved context with the ground truth and checks that it contains what is needed, so it requires expectations. `RetrievalGroundedness` checks that the response is supported by whatever was retrieved, even if something is missing. `RelevanceToQuery` judges whether the response addresses the question. `Safety` looks for harmful content.',
				trap: 'Sufficiency = did we retrieve everything (needs ground truth). Groundedness = did the model stick to what was retrieved.',
				docs: [D_JUDGES],
			},
			{
				id: 'm2-a6',
				objective: O8,
				kind: 'scenario',
				stem: 'In a RAG chatbot, traces show that the chunk that answers the question is almost always among the top 50 results from AI Search, but often not among the 5 chunks sent to the LLM. The application can tolerate about one extra second of latency.\n\nWhat should the engineer do?',
				options: [
					'Enable reranking, so a second-stage model reorders the candidates before the best 5 are returned',
					'Send all 50 retrieved chunks to the LLM in the prompt of every single request',
					'Re-index all the documents with twice the current overlap between consecutive chunks',
					'Move the index to a storage-optimized endpoint and keep the same query settings',
				],
				answer: 0,
				explanation:
					'Reranking is a second pass that scores each candidate against the query with a more precise model, which moves the right chunk into the few that reach the LLM, at a small latency cost. Sending 50 chunks raises cost and latency and adds distracting context. More overlap does not change how candidates are ordered. A storage-optimized endpoint is about capacity and cost, adds latency and does not improve ranking.',
				trap: 'Right document retrieved but ranked too low: rerank. Right document never retrieved: fix recall (chunking, hybrid search, filters).',
				docs: [D_QUERY, D_QUALITY],
			},
		],
	},
	{
		id: 'B',
		questions: [
			{
				id: 'm2-b1',
				objective: O5,
				kind: 'scenario',
				stem: 'A company is building an assistant that answers repair and warranty questions about the appliances it sells today. Several document collections are available.\n\nWhich TWO should the engineer include in the corpus?',
				options: [
					'The service manuals for the current product models',
					'Marketing brochures that describe the history and values of the brand',
					'The warranty terms currently in force',
					'Draft warranty proposals that the legal team has not approved',
					'Manuals of products that were discontinued and are no longer supported',
				],
				answer: [0, 2],
				explanation:
					'The corpus must contain the authoritative, current knowledge that the expected questions need: service manuals for repairs and the warranty terms in force. Brochures add text that does not answer either kind of question. Unapproved drafts and manuals of unsupported products can be retrieved and produce confident but wrong answers.',
				trap: 'More documents is not better: keep what is relevant, current and approved.',
				docs: [D_PIPELINE],
			},
			{
				id: 'm2-b2',
				objective: O7,
				kind: 'scenario',
				stem: 'In a RAG application over engineering standards, small chunks of about 200 tokens match user questions accurately, but the LLM often lacks the exceptions and conditions written in the surrounding paragraphs. Large chunks bring that context but retrieve much less precisely.\n\nWhich retrieval design solves both problems?',
				options: [
					'Use chunks of 100 tokens and retrieve a larger number of them for each question',
					'Index small child chunks and return the larger parent section of each match to the LLM',
					'Switch to semantic chunking and return only the chunk that matched the question',
					'Replace vector search with full-text keyword search over the large chunks',
				],
				answer: 1,
				explanation:
					'Parent-child (small-to-big) retrieval searches over small, precise units and hands the model the bigger section they belong to. Smaller chunks lose even more context, and there is no guarantee the neighbours are retrieved. Semantic chunking improves boundaries, but the unit that is matched is still the only unit returned. Keyword search changes how matching works, not how much context comes back.',
				trap: '"Search small, return big" is parent-child retrieval.',
				docs: [D_QUALITY],
			},
			{
				id: 'm2-b3',
				objective: O7,
				kind: 'scenario',
				stem: 'An index holds chunks from the annual reports of many subsidiaries and years. A chunk such as "Operating costs fell 8% compared with the previous period" does not say which company or year it refers to, so the assistant often answers with figures from the wrong report.\n\nWhat should the engineer change in the data pipeline?',
				options: [
					'Increase the overlap until neighbouring chunks of the same report are almost identical',
					'Replace the embedding model with one that produces vectors with fewer dimensions',
					'Add the report title and section to each chunk before embedding, and keep company and year as filter columns',
					'Concatenate the reports of all subsidiaries and years into one document before chunking',
				],
				answer: 2,
				explanation:
					'Contextual enrichment puts the missing information inside the text that is embedded, and metadata columns let the query filter to the right company and year. `ai_prep_search` can generate this context-enriched text. More overlap still may not include the company name and multiplies records. Fewer dimensions do not add information. One giant document removes the boundaries between reports.',
				trap: 'A chunk must make sense on its own: add title, section and filterable metadata.',
				docs: [D_QUALITY, D_PREP],
			},
			{
				id: 'm2-b4',
				objective: O1,
				kind: 'scenario',
				stem: 'An application uses an LLM with an 8,000-token context window. Instructions and the question of the user take up to 1,500 tokens, 1,000 tokens are reserved for the answer, and the retriever passes 10 chunks to the model.\n\nWhich is the largest of these chunk sizes that always fits?',
				options: ['256 tokens', '512 tokens', '800 tokens', '1,024 tokens'],
				answer: 1,
				explanation:
					'The space left for context is 8,000 − 1,500 − 1,000 = 5,500 tokens, or 550 per chunk. 512 is the largest option under that limit (5,120 tokens in total). 256 also fits but is not the largest. 800 tokens need 8,000 tokens of context and 1,024 need 10,240, both far above the 5,500 available.',
				trap: 'Context budget = window − instructions − question − reserved output, then divide by the number of chunks.',
				docs: [D_QUALITY],
			},
			{
				id: 'm2-b5',
				objective: O6,
				kind: 'scenario',
				stem: 'A compliance team searches regulations with a RAG tool. Missing even one applicable clause is a serious problem, while a few irrelevant results are acceptable. The team has a labeled set of the relevant clauses for each test question.\n\nWhich retrieval metric should drive their experiments?',
				options: ['Time to first token', 'Precision@k', 'Mean reciprocal rank (MRR)', 'Recall@k'],
				answer: 3,
				explanation:
					'Recall@k is the fraction of the known relevant documents that appear in the top k, which is what "do not miss any clause" means. Precision@k measures how clean the top k is, which matters less here. MRR only looks at the position of the first relevant result, so other missed clauses do not count. Time to first token is a latency metric.',
				trap: 'Cannot miss anything: recall. No junk at the top: precision. First good hit matters: MRR.',
				docs: [D_QUALITY, D_QUALITY_EVAL],
			},
			{
				id: 'm2-b6',
				objective: O3,
				kind: 'scenario',
				stem: 'A volume contains thousands of supplier documents. Some are digital PDFs, others are scans, and many include multi-column layouts and tables that must keep their structure. The team wants a single, managed way to extract the content at scale.\n\nWhich should the engineer use?',
				options: [
					'`ai_parse_document` over the files read as binary content',
					'`pypdf`, calling `extract_text` on every page of every file',
					'`BeautifulSoup` with its built-in HTML parser inside a Python UDF',
					'`python-docx`, iterating over the paragraphs and tables of each file',
				],
				answer: 0,
				explanation:
					'`ai_parse_document` is a managed function that handles PDFs and images, detects layout and returns tables as structured elements, and it runs over a binary column at scale. `pypdf` extracts the text layer of a PDF, so scanned pages come back empty and table structure is lost. BeautifulSoup parses HTML and `python-docx` reads Word files, neither of which is the format here.',
				trap: 'Scans plus tables plus scale: ai_parse_document. A plain text-based PDF: a light library is enough.',
				docs: [D_PARSE, D_BINARY],
			},
		],
	},
];
