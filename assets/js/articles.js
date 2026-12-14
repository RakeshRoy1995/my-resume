/* =====================================================================
   ARTICLES DATA — edit this list to add / remove articles.
   ---------------------------------------------------------------------
   title    : article title
   summary  : 1–2 sentence description
   topic    : "system-design" | "ai"
   source   : "linkedin" | "github" | "pdf"   (where the main link goes)
   url      : link to the LinkedIn post, GitHub repo/markdown, or PDF path
   links    : (optional) extra buttons, e.g. other-language versions:
              [{ label: "বাংলা version", url: "https://..." }]
   pdf      : (optional) PDF path when a LinkedIn/GitHub post also has a PDF
              put PDFs in assets/articals/ — write spaces as %20
   date     : "YYYY-MM-DD"
   readTime : minutes (optional)
   tags     : short keywords (optional)
   featured : true for ONE article to show as the large highlighted card
   ===================================================================== */
var ARTICLES = [
  {
    title: "Order Service Query Design: A Postgres Monolith at 8K Writes/min and 40K Reads/min",
    summary: "CPU hits 85% every morning as orders, payments, shipments and inventory join 6–8 tables at once. Teams rush to add Redis, read replicas, GraphQL or more indexes, but the real bottleneck is architectural. Compares CQRS, read replicas, denormalization, GraphQL + DataLoader and normal vs. materialized views, with SQL and code for application events and the outbox pattern.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/gkEpHqwW",
    pdf: "assets/articals/query-design-havey-write-reads.pdf",
    date: "2026-12-14",
    readTime: 7,
    tags: ["CQRS", "Outbox Pattern", "PostgreSQL", "Read Replicas", "Materialized Views", "Event-Driven"]
  },
  {
    title: "Rate Limiting: Why Token Bucket Wins in Production",
    summary: "100 requests/minute per API key, yet 180 requests slip through in 4 seconds because the fixed-window counter resets at 13:00:00. Compares Fixed Window, Sliding Window Log, Token Bucket and Leaky Bucket with worked examples, and explains why the most accurate option isn't always the best production choice.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/g5kbEWkH",
    pdf: "assets/articals/rate-limiting.pdf",
    date: "2026-12-14",
    readTime: 4,
    tags: ["Rate Limiting", "Token Bucket", "Sliding Window", "Leaky Bucket", "Redis", "API Design"]
  },
  {
    title: "How Modern Payment Systems Prevent Double Charges",
    summary: "A customer clicks \"Pay $499\", network retries fire three times, and they're charged $1,497. How do you make retries safe within one sprint? Compares a unique DB constraint, an Idempotency-Key, a Redis SETNX distributed lock and a SERIALIZABLE transaction, and shows why the external Stripe charge breaks the DB-only fixes.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/gMzXWeGe",
    pdf: "assets/articals/mordern-payment-system.pdf",
    date: "2026-12-14",
    readTime: 4,
    tags: ["Payments", "Idempotency", "FinTech", "Redis", "Distributed Locks", "API Design"]
  },
  {
    title: "Scaling an E-Commerce Platform: The Multi-Region Challenge",
    summary: "2M daily users, 30% in Europe facing 380ms latency, support tickets up 40%, and Black Friday 6 weeks away. How do you get European latency under 80ms without a database rewrite? Compares active-active, active-passive with read replicas, CDN + edge caching and eventual consistency, and explains why the fastest, lowest-risk path wins.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/gjpanfWr",
    pdf: "assets/articals/SCALING-e-commerce.pdf",
    date: "2026-12-14",
    readTime: 6,
    tags: ["Multi-Region", "Latency", "Read Replicas", "CDN", "AWS", "PostgreSQL"]
  },
  {
    title: "Monolith Migration Strategy: Extracting the Returns Domain",
    summary: "A 6-year-old, 500K-line monolith, 40 engineers, deploys every three weeks, and the Returns domain must become its own service with no feature freeze, no risky cutover and safe rollback at every step. Compares Strangler Fig, Branch by Abstraction, Big Bang Rewrite and Database-First, then lays out a phased Strangler Fig plan shifting traffic 5% → 25% → 50% → 100%.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/g8BYJf-c",
    links: [{ label: "বাংলা version", url: "https://lnkd.in/p/gzNuQbGA" }],
    pdf: "assets/articals/monolith-migration-strategy.pdf",
    date: "2026-12-14",
    readTime: 5,
    tags: ["Microservices", "Strangler Fig", "Monolith Migration", "Software Architecture", "API Gateway"]
  },
  {
    title: "Fast Reads vs. Fast Writes with Database Indexing",
    summary: "A 200M-row table, 8K Kafka events/sec, and P99 write latency climbing from 12ms to 140ms, while a dashboard query scans 40M rows. \"Just add an index\" isn't simple when every index taxes CPU, I/O, storage and write latency. Weighs composite, covering and partial indexes against a read replica: how do you speed up reads without hurting an already struggling write path?",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/g9H5Ad8Z",
    pdf: "assets/articals/fast-read-write.pdf",
    date: "2026-12-14",
    readTime: 3,
    tags: ["Database Indexing", "SQL", "B-tree", "Read Replicas", "Kafka", "Trade-offs"]
  },
  {
    title: "Why Do We Need RAG for AI?",
    summary: "Ask a plain LLM \"What is our company's latest HR leave policy?\" and it can't answer reliably. RAG fixes that: extract documents, chunk, embed, store in a vector database, retrieve, then answer grounded in your data. I built a small, free RAG pipeline with Python, LangChain, Ollama (Llama 3, nomic-embed-text) and ChromaDB, experimenting with recursive and semantic chunking, cosine similarity and chunk metadata.",
    topic: "ai",
    source: "linkedin",
    url: "https://lnkd.in/p/gfUqbunq",
    links: [{ label: "View Code", url: "https://github.com/RakeshRoy1995/Rag-vector-db-beginer" }],
    date: "2026-09-21",
    readTime: 3,
    tags: ["RAG", "LangChain", "Ollama", "ChromaDB", "Embeddings", "Python"]
  },
  {
    title: "Building a Structure-Aware Multimodal RAG Pipeline",
    summary: "Upload any PDF and ask questions about it. Instead of flattening everything into plain text, the pipeline extracts and classifies titles, headings, paragraphs, captions, images, tables and equations, keeps them as structured data, then chunks, embeds them with multimodal embeddings and stores them in a vector database for RAG retrieval.",
    topic: "ai",
    source: "linkedin",
    url: "https://lnkd.in/p/gADyf8Gy",
    links: [{ label: "View Code", url: "https://github.com/RakeshRoy1995/Rag-vector-db-beginer" }],
    date: "2026-12-14",
    readTime: 2,
    tags: ["Multimodal RAG", "PDF Parsing", "Hierarchical Chunking", "Multimodal Embeddings", "Vector Database"]
  },
  {
    title: "RAG Chunking Strategies: Fixed vs Recursive vs Semantic vs Multimodal",
    summary: "Good chunking means good answers. Compares four ways to split documents before embedding them, with real examples: fixed-size, recursive (paragraph → sentence → word), semantic (split where the meaning changes), and multimodal for PDFs with tables, figures and diagrams. There is no universal best strategy: it depends on the data.",
    topic: "ai",
    source: "linkedin",
    url: "https://lnkd.in/p/gv4gpaAb",
    links: [{ label: "View Code", url: "https://github.com/RakeshRoy1995/Rag-vector-db-beginer" }],
    pdf: "assets/articals/rag-chunk-strategy.pdf",
    date: "2026-12-14",
    readTime: 6,
    tags: ["RAG", "Chunking", "Semantic Search", "Multimodal AI", "Vector Database", "LangChain"]
  },
  {
    title: "BM25 Search in RAG – The Classic Algorithm That Still Beats Pure Vector Search",
    summary: "Vector search understands meaning and context, but it can miss exact terms, product names, codes and rare keywords. That's where BM25 still shines. Why pure semantic search isn't enough, and why the old algorithms are sometimes still the smartest choice.",
    topic: "ai",
    source: "linkedin",
    url: "https://lnkd.in/p/gFqj_Pd9",
    pdf: "assets/articals/BM25.pdf",
    date: "2026-12-14",
    readTime: 3,
    tags: ["RAG", "BM25", "Keyword Search", "Vector Search", "Hybrid Search"]
  },
  {
    title: "RAG: Similarity Search vs MMR — Why Diversity Matters",
    summary: "Why plain similarity search can send the LLM near-duplicate chunks, and how Maximal Marginal Relevance (MMR) picks results that are both relevant and diverse. Explained with a simple example: asking a 100-page PDF about data privacy, from chunking and embeddings to the vector database and retrieval.",
    topic: "ai",
    source: "linkedin",
    url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7510683773685055488/",
    date: "2026-09-29",
    readTime: 3,
    tags: ["RAG", "MMR", "Similarity Search", "Vector Database", "Embeddings"]
  },
  {
    title: "Learning RAG: What is Re-Ranking, and Why Does It Matter",
    summary: "Explains re-ranking in a RAG pipeline with an e-commerce return-policy example: vector search, BM25 keyword search, hybrid search, then a cross-encoder that scores each document against the query before the LLM answers. Better context, less noise sent to the model. Built with LangChain, ChromaDB, Hugging Face and Ollama (Llama 3).",
    topic: "ai",
    source: "linkedin",
    url: "https://www.linkedin.com/pulse/learning-rag-what-re-ranking-why-does-matter-rakesh-roy-dho7c/",
    date: "2026-10-11",
    readTime: 2,
    tags: ["RAG", "Re-Ranking", "Hybrid Search", "Cross-Encoder", "LangChain", "ChromaDB"]
  },
  {
    title: "The Saga Pattern: Handling Failures Across Microservices",
    summary: "An order is placed, money is charged, then inventory fails. What now? Without one shared transaction, Saga gives every step a compensating action and runs them in reverse on failure. No distributed locks, no 2PC. Compares choreography vs. orchestration and when to move from one to the other.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/gy8Ru3cz",
    links: [{ label: "বাংলা version", url: "https://lnkd.in/p/g54dxR5c" }],
    pdf: "assets/articals/saga-patteren-english.pdf",
    date: "2026-12-14",
    readTime: 3,
    tags: ["Saga Pattern", "Microservices", "Distributed Systems", "Eventual Consistency"]
  },
  {
    title: "I Built an AI Shopping Assistant That Answers from Real Product Data",
    summary: "An LLM tool-calling agent that looks up live product data before it answers, so it never makes up prices or stock. Built with LangGraph, FastAPI and Ollama (Qwen 2.5 7B) running fully locally. Includes lessons on making small models reliable: trimming tool output, splitting what the model sees from what the app gets, and wording data so it can't be misread.",
    topic: "ai",
    source: "linkedin",
    url: "https://lnkd.in/p/gFMbUBHk",
    links: [{ label: "View Code", url: "https://lnkd.in/gMy6xhYK" }],
    date: "2026-12-08",
    readTime: 3,
    tags: ["Agentic AI", "LangGraph", "Tool Calling", "FastAPI", "Ollama", "E-commerce"]
  },
  {
    title: "How to Scale an Application from 100 Users to 100 Million",
    summary: "Scaling isn't just about adding more servers. It's about identifying bottlenecks, choosing the right architecture, understanding trade-offs, and keeping the system reliable when things fail. Covers latency, throughput and capacity, the four scaling axes, read replicas, Redis caching, sharding, Kafka/RabbitMQ/BullMQ, circuit breakers and self-healing systems.",
    topic: "system-design",
    source: "linkedin",
    url: "https://lnkd.in/p/gwjRS8MT",
    links: [{ label: "বাংলা version", url: "https://lnkd.in/p/gZ_DYucc" }],
    pdf: "assets/articals/scaling%20an%20application%20from%20100%20users%20to%20100%20million.pdf",
    date: "2026-12-14",
    readTime: 5,
    tags: ["Scalability", "Microservices", "Caching", "Sharding", "Kafka", "Distributed Systems"],
    featured: true
  }
];
