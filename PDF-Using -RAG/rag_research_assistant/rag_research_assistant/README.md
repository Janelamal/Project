# 🔬 DocuMind — AI-Powered Research Assistant (RAG System)

> Upload PDFs → Ask questions → Get grounded answers with page-level citations

Built with: **LangChain · Gemini 1.5 Flash · FAISS · HuggingFace Embeddings · Streamlit**

---

## 📐 Architecture

```
PDF Files
    │
    ▼
[PyPDFLoader]          ← Step 1: Read pages from PDF
    │
    ▼
[RecursiveTextSplitter] ← Step 2: Split into 800-char chunks
    │
    ▼
[MiniLM Embeddings]    ← Step 3: Convert text → vectors (FREE, local)
    │
    ▼
[FAISS Vector Store]   ← Step 4: Index vectors for fast search
    │
    ▼
[User Question]
    │
    ▼
[Similarity Search]    ← Step 5: Find top-4 relevant chunks
    │
    ▼
[Gemini 1.5 Flash]     ← Step 6: Generate answer from chunks only
    │
    ▼
[Answer + Sources]     ← Step 7: Show answer + which pages were used
```

---

## 🚀 Setup (Zero to Running in 10 Minutes)

### 1. Clone / download this project
```bash
git clone <your-repo-url>
cd rag_research_assistant
```

### 2. Create a virtual environment
```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Mac / Linux
source venv/bin/activate
```

### 3. Install dependencies
```bash
pip install -r requirements.txt
```

### 4. Get a FREE Gemini API key
1. Go to → https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click **"Create API Key"**
4. Copy the key

### 5. Add your API key
```bash
# Option A — .env file (recommended)
cp .env.example .env
# then open .env and paste your key

# Option B — paste directly in the app UI (easiest)
```

### 6. Run the app
```bash
streamlit run app.py
```

Open → http://localhost:8501

---

## 🎮 How to Use

1. Paste your **Gemini API key** in the sidebar
2. Upload one or more **PDF files**
3. Click **"⚡ Process Documents"** — wait ~30 seconds
4. Type any question in the chat box
5. See the **AI answer + which pages it used**

---

## 📁 Project Structure

```
rag_research_assistant/
│
├── app.py              ← Streamlit UI (frontend)
├── rag_engine.py       ← RAG pipeline (backend logic)
├── requirements.txt    ← Python dependencies
├── .env.example        ← API key template
└── README.md           ← This file
```

---

## 🔑 Key Concepts (for interviews)

| Term | What it means |
|------|--------------|
| **RAG** | Retrieval Augmented Generation — give the LLM only relevant context |
| **Embeddings** | Numbers that represent the meaning of text |
| **FAISS** | Facebook's library for fast vector similarity search |
| **Chunking** | Splitting docs into pieces so embeddings are focused |
| **Vector Store** | Database that stores and searches embeddings |
| **Hallucination** | When LLMs make up facts — RAG prevents this |

---

## 🚢 Deploy for Free (Streamlit Cloud)

1. Push code to GitHub
2. Go to → https://share.streamlit.io
3. Connect your GitHub repo
4. Set `GOOGLE_API_KEY` in Secrets
5. Click **Deploy** — get a live URL in 2 minutes!

---

## 💼 Resume Bullet Points

```
• Built an end-to-end RAG pipeline using LangChain and FAISS that enables 
  semantic search over user-uploaded PDF documents with zero hallucination

• Integrated Gemini 1.5 Flash LLM with conversational memory for 
  multi-turn Q&A, returning page-level citations for every answer

• Deployed interactive Streamlit app with vector indexing pipeline 
  processing 800-character overlapping chunks via MiniLM embeddings
```

---

## 🛠️ Possible Enhancements (future scope)

- [ ] Support DOCX, TXT, web URLs as input
- [ ] Add multi-language support
- [ ] Export chat history as PDF
- [ ] Switch between Gemini / OpenAI / local LLMs
- [ ] Add document comparison mode
