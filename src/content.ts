// All copy on the page. Client projects are named by what they do.
export const NAV = [
  ['architecture', 'Architecture'], ['deployments', 'Deployments'], ['archive', 'Archive'], ['systems', 'Systems'], ['contact', 'Contact'],
] as const;
export const ROLE = 'AI Engineer (LLM, RAG & Prompt Engineering) & Full Stack Developer';
export const ABOUT = 'AI Engineer with an MCA and 2+ years of hands-on industry experience building LLM-powered features and integrating AI models into live business products.';
export const SLABS = [
  ['PROMPT', 'System instructions, few-shot examples and prompt chains.'],
  ['RETRIEVE', 'RAG adds similar past records and cites its sources.'],
  ['EVALUATE', 'Test datasets and benchmarks catch wrong answers and hallucinations.'],
  ['SAFEGUARD', 'JSON validation, retries with backoff, and automatic model fallback.'],
  ['LIVE', 'A real business system. People accept, edit or reject each result, and that feedback improves the next one.'],
] as const;

export interface Project {
  id: number; slug: string; short: string; title: string; sub: string; promise: string;
  /** Technologies on the page; the detail panel lists all of `tech`. */
  key: string[]; tech: string[]; detail: string[];
}
export interface ClientProject extends Project { problem: string; system: string; result: string; flow: string[]; schematic: string }
export interface PersonalProject extends Project { url: string }

export const CLIENT: ClientProject[] = [
  { id: 1, slug: 'purchase-order-ai', short: 'Purchase Order AI', title: 'PURCHASE ORDER AI', sub: 'AI Purchase Order Automation',
    promise: 'A customer’s order email becomes a sales order, automatically.',
    problem: 'Orders arrive as emails and PDFs. Every customer uses a different layout.',
    system: 'Two prompts turn each order into strict JSON, guided by the 3 most similar past orders.',
    result: 'The sales order is created in CIN7. Each human correction improves the next one.',
    flow: ['PO EMAIL OR PDF', 'EXTRACT AND STRUCTURE', 'MATCH AGAINST 3 PAST ORDERS', 'CIN7 SALES ORDER'],
    schematic: 'A PO email or PDF is extracted by Gemini Flash, with Pro as the fallback, using the 3 most similar orders. It is structured as strict JSON and becomes a CIN7 sales order. Human corrections feed back into the stored orders.',
    key: ['Python', 'FastAPI', 'Gemini 2.5 Flash/Pro', 'AWS Lambda', 'MongoDB Atlas Vector Search'],
    tech: ['Python', 'FastAPI', 'Gemini 2.5 Flash/Pro', 'gemini-embedding-001', 'AWS Lambda', 'MongoDB Atlas Vector Search', 'React', 'MS Graph API', 'CIN7 API'],
    detail: ['End-to-end LLM pipeline reading customer PO emails and PDFs and creating CIN7 sales orders automatically.', 'Two-stage prompt chain with strict JSON schemas and a dynamic per-customer PromptBuilder.', 'RAG dynamic few-shot retrieval: the top 3 similar confirmed orders.', 'Semantic product matching and dry-run evaluation benchmarks.', 'Human-correction learning loop with automatic Flash-to-Pro model fallback.'] },
  { id: 2, slug: 'unified-inbox', short: 'Unified Inbox', title: 'UNIFIED INBOX', sub: 'Unified Messaging & AI Productivity App',
    promise: 'Email and WhatsApp, answered from one place.',
    problem: 'Work is spread across Gmail, Outlook, IMAP mailboxes and WhatsApp.',
    system: 'One workspace reads every channel, then drafts, summarizes and labels.',
    result: 'A reply drafted in the user’s tone, and a task pulled out of the message.',
    flow: ['GMAIL, OUTLOOK, IMAP, WHATSAPP', 'ONE WORKSPACE', 'SUMMARIZE AND LABEL', 'REPLY AND ACTION ITEM'],
    schematic: 'Gmail, Outlook, IMAP and WhatsApp feed one workspace. It produces replies in your tone, thread summaries, action items as JSON, auto-labeling and semantic search.',
    key: ['Node.js', 'MongoDB Atlas Vector Search', 'Google Gemini', 'Redis', 'Matrix Synapse'],
    tech: ['Node.js', 'Express.js', 'MongoDB Atlas Vector Search', 'Google Gemini', 'OpenAI', 'Redis', 'BullMQ', 'Socket.io', 'Matrix Synapse', 'Unipile API', 'Stripe', 'AWS S3, Lambda, EventBridge', 'Docker'],
    detail: ['Unified workspace for Email (Gmail, Outlook, IMAP) and WhatsApp (self-hosted Matrix Synapse).', 'AI smart replies in the user’s tone and thread summarization.', 'Structured JSON action-item extraction.', 'Vector-powered auto-labeling with few-shot learning, and semantic search with keyword fallback.', 'Privacy-safe BullMQ LLM queues.'] },
  { id: 3, slug: 'industry-intelligence', short: 'Industry Intelligence', title: 'INDUSTRY INTELLIGENCE', sub: 'AI-Assisted Industry Intelligence Platform',
    promise: 'Industry news, matched to the right companies and mills.',
    problem: 'The same mill appears under different names. These three are one mill.',
    system: 'Each name passes up to three gates: exact match, close spelling, then meaning.',
    result: 'Premium subscribers ask a question and get an answer that cites its sources.',
    flow: ['RAW NAME', 'EXACT, THEN FUZZY', 'THEN EMBEDDING', 'ONE MATCHED RECORD'],
    schematic: 'A raw name is tried against an exact match, then a fuzzy match on close spelling, then an embedding match in pgvector. A name that fails all three goes to human review.',
    key: ['Next.js 15', 'NestJS 11', 'PostgreSQL', 'pgvector', 'AWS ECS, ECR, S3, SES, CloudFront'],
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'NestJS 11', 'Prisma', 'PostgreSQL', 'pgvector', 'Stripe', 'Razorpay', 'AWS ECS, ECR, S3, SES, CloudFront', 'Docker', 'GitHub Actions'],
    detail: ['Subscription intelligence platform for the pulp & paper industry.', 'AI-assisted news writing with entity extraction.', 'Premium RAG chat with source citations (pgvector).', 'Multi-tier entity matching: exact, then fuzzy, then embedding.', 'AI bulk spreadsheet mapping, personalized weekly digests via SES, and 10-role RBAC.'] },
  { id: 4, slug: 'document-assistant', short: 'Document Assistant', title: 'AI-POWERED DOCUMENT ASSISTANT', sub: 'Microsoft Word Add-in',
    promise: 'An AI assistant that works inside Microsoft Word.',
    problem: 'Writers need AI that knows the document and doesn’t send them to another window.',
    system: 'The document is split into chunks, and each task has its own prompt.',
    result: 'Edits and comments appear in the document itself.',
    flow: ['WORD DOCUMENT', 'SPLIT INTO CHUNKS', 'ONE PROMPT PER TASK', 'EDITS AND COMMENTS'],
    schematic: 'A chunk of the Word document goes to the model. Separate prompts return inline edits, comments, summaries and chat.',
    key: ['React', 'Node.js', 'Express.js', 'OpenAI API', 'MongoDB'],
    tech: ['React', 'Node.js', 'Express.js', 'OpenAI API', 'MongoDB', 'JWT'],
    detail: ['Real-time AI assistant inside Microsoft Word.', 'Context-aware inline edits, comments, summaries and chat.', 'Document chunking pipelines and task-specific prompts.', 'Side-by-side prompt evaluation and feedback tracking.'] },
  { id: 5, slug: 'debt-collection-saas', short: 'Debt Collection SaaS', title: 'SELF-SERVE DEBT COLLECTION SAAS', sub: 'From uploaded invoice to payment link',
    promise: 'An invoice goes in. A payment link comes out.',
    problem: 'Uploaded invoices have to become clean debtor records before anyone can follow up.',
    system: 'AWS Bedrock reads the invoice into fixed fields. If it is unsure, the field stays blank.',
    result: 'Email and SMS follow up, and a Stripe Connect link takes the payment.',
    flow: ['UPLOADED INVOICE', 'EXTRACT, NEVER GUESS', 'EMAIL AND SMS FOLLOW-UP', 'PAYMENT LINK'],
    schematic: 'Fields are read from an invoice, and an uncertain due date is left blank. The debtor record merges duplicates, email and SMS workflows follow up, and a Stripe Connect payment link closes the case.',
    key: ['Express', 'TypeScript', 'PostgreSQL', 'AWS Bedrock', 'Stripe Connect'],
    tech: ['Express', 'TypeScript', 'PostgreSQL', 'Vite', 'AWS Bedrock', 'Stripe Connect'],
    detail: ['Automated invoice data extraction via AWS Bedrock with strict JSON schemas and no guessing on uncertain fields.', 'Smart debtor deduplication.', 'Configurable email and SMS follow-up workflows.', 'Stripe Connect payment links.', 'Full CRUD audit logging.'] },
];

const POHA_TECH = ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'GSAP'];
const VAULT_TECH = ['Next.js 16', 'TypeScript', 'MongoDB', 'Clerk', 'Web Crypto API'];
export const POHA: PersonalProject = { id: 6, slug: 'the-asli-poha-wala', short: 'The Asli Poha Wala', title: 'THE ASLI POHA WALA', sub: 'Website for a poha shop in Kanpur', url: 'https://theaslipohawala.in/',
  promise: 'One switch turns the whole menu from flavour to fitness.', key: POHA_TECH, tech: POHA_TECH,
  detail: ['Swad Mode and Fitness Mode: one switch changes what every dish tells you.', 'Menu with category filters, and a pre-order form with pick-up times.', 'Browser and accessibility tests at 1440, 768 and 390 px.', 'Sitemap, robots.txt and llms.txt, so search engines and AI agents can read the menu.'] };
export const VAULT: PersonalProject = { id: 7, slug: 'securvault', short: 'SecurVault', title: 'SECURVAULT', sub: 'End-to-end encrypted secrets manager', url: 'https://secur-vault-zeta.vercel.app/',
  promise: 'Passwords and .env files, encrypted before they leave the browser.', key: VAULT_TECH, tech: VAULT_TECH,
  detail: ['Secret values are encrypted in the browser with AES-GCM. The key comes from a master password through PBKDF2.', 'Projects with sub-projects, such as staging and production.', 'Three access levels, and access that can end on a chosen day.', 'Version history: compare two versions word by word before restoring one.', '.env import and export, and an audit log.'] };
export const ALL: Project[] = [...CLIENT, POHA, VAULT];

export type Kind = 'ai' | 'realtime' | 'performance' | 'backend';
export const FILTERS: [Kind | 'all', string][] = [['all', 'All'], ['ai', 'AI'], ['realtime', 'Real-time'], ['performance', 'Performance'], ['backend', 'Backend']];
export const ARCHIVE: { name: string; desc: string; stack: string; kinds: Kind[] }[] = [
  { name: 'AI-Powered Contract Management System', desc: 'Clause classification, grounded contract Q&A chat and version control.', stack: 'Vite, NestJS, AWS S3', kinds: ['ai'] },
  { name: 'Debt Collection Client & Admin Portal', desc: 'Dual-frontend portal, bulk Excel updates, RBAC and fact-restricted LLM case summaries.', stack: 'NestJS, Vite, AWS S3', kinds: ['ai'] },
  { name: 'Real-Time Audio & Video Platform', desc: 'UDP audio and video streaming. 25% faster response times, 40% faster CI/CD deployments, 99.98% uptime.', stack: 'React, Next.js, Express, MongoDB', kinds: ['realtime', 'performance'] },
  { name: 'Real-Time Trading Platform', desc: 'Tradier and Tradovate integration, WebSocket market streams and automated webhook order execution.', stack: 'Vite, Express.js, Tailwind CSS', kinds: ['realtime'] },
  { name: 'Payload CMS Performance Optimization', desc: 'Drastically reduced TTFB, FCP and LCP via SSR, caching, CDN tuning and bundle optimization.', stack: 'Next.js, Payload CMS', kinds: ['performance'] },
  { name: 'Odoo Integrated Combined Backend', desc: 'Unified API for 2 mobile apps and 1 web app with multi-level referral and commission algorithms.', stack: 'Node.js, Express, MongoDB', kinds: ['backend'] },
];
// In phone order; the desktop floor plan places each room by its name.
export const SKILLS: [room: string, title: string, items: string[]][] = [
  ['gen', 'GENERATIVE AI & LLMS', ['OpenAI GPT', 'Google Gemini (2.5 Flash/Pro)', 'Anthropic Claude', 'AWS Bedrock', 'LangChain']],
  ['prompt', 'PROMPT ENGINEERING & EVALUATION', ['System instructions', 'Few-shot prompting', 'Prompt chaining', 'Structured JSON output', 'Prompt templates', 'Test datasets', 'Evaluation benchmarks', 'Hallucination reduction', 'Accept/edit/reject feedback loops']],
  ['rag', 'RAG & VECTOR SEARCH', ['gemini-embedding-001', 'MongoDB Atlas Vector Search', 'PostgreSQL pgvector', 'Dynamic few-shot retrieval', 'Semantic search with keyword fallback', 'Source-cited Q&A']],
  ['lang', 'LANGUAGES & FRAMEWORKS', ['TypeScript', 'JavaScript', 'Python', 'SQL', 'React 19', 'Next.js 15 (App Router)', 'Vite', 'Node.js', 'Express.js', 'NestJS', 'FastAPI', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'MongoDB', 'Redis', 'BullMQ', 'Socket.io']],
  ['cloud', 'CLOUD, DEVOPS & TESTING', ['AWS Lambda', 'ECS', 'ECR', 'S3', 'SES', 'CloudFront', 'EventBridge', 'Docker', 'GitHub Actions CI/CD', 'Vercel', 'Jest', 'Playwright', 'Postman', 'Swagger']],
];
