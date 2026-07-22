import os
import tempfile
import streamlit as st
from rag_engine import load_pdfs, split_documents, build_vectorstore, build_qa_chain, ask_question
 
st.set_page_config(
    page_title="DocuMind — AI Research Assistant",
    page_icon="🔬",
    layout="wide",
    initial_sidebar_state="expanded",
)
 
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@500;700&display=swap');
    html, body, [class*="css"] { font-family: 'Inter', sans-serif; }
    .main { background: #0f1117; }
    .hero-title {
        font-family: 'Space Grotesk', sans-serif;
        font-size: 2.6rem;
        font-weight: 700;
        background: linear-gradient(135deg, #6ee7f7 0%, #a78bfa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0.2rem;
    }
    .hero-sub {
        color: #6b7280;
        font-size: 1rem;
        font-weight: 400;
        margin-bottom: 1.5rem;
    }
    .chat-user {
        background: #1e2130;
        border-left: 3px solid #a78bfa;
        border-radius: 0 10px 10px 0;
        padding: 0.9rem 1.1rem;
        margin: 0.5rem 0;
        color: #e2e8f0;
        font-size: 0.95rem;
    }
    .chat-ai {
        background: #111827;
        border-left: 3px solid #6ee7f7;
        border-radius: 0 10px 10px 0;
        padding: 0.9rem 1.1rem;
        margin: 0.5rem 0;
        color: #d1fae5;
        font-size: 0.95rem;
        line-height: 1.6;
    }
    .source-card {
        background: #1a1f2e;
        border: 1px solid #2d3748;
        border-radius: 8px;
        padding: 0.7rem 1rem;
        margin: 0.3rem 0;
        font-size: 0.82rem;
        color: #9ca3af;
    }
    .source-tag {
        display: inline-block;
        background: #312e81;
        color: #c4b5fd;
        border-radius: 4px;
        padding: 0.1rem 0.5rem;
        font-size: 0.75rem;
        font-weight: 600;
        margin-right: 0.4rem;
    }
    .badge-ready {
        background: #064e3b;
        color: #6ee7b7;
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
    }
    .badge-waiting {
        background: #1e1b4b;
        color: #a5b4fc;
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-size: 0.8rem;
    }
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
</style>
""", unsafe_allow_html=True)
 
# ─────────────────────────────────────────────
# Session state initialisation
# ─────────────────────────────────────────────
if "qa_chain" not in st.session_state:
    st.session_state.qa_chain = None
if "chat_history" not in st.session_state:
    st.session_state.chat_history = []
if "docs_processed" not in st.session_state:
    st.session_state.docs_processed = False
if "doc_names" not in st.session_state:
    st.session_state.doc_names = []
 
# ─────────────────────────────────────────────
# SIDEBAR
# ─────────────────────────────────────────────
with st.sidebar:
    st.markdown("### 🔬 DocuMind")
    st.markdown("---")
    st.markdown("**📄 Upload Documents**")
 
    uploaded_files = st.file_uploader(
        "Choose PDF files",
        type=["pdf"],
        accept_multiple_files=True,
        label_visibility="collapsed",
    )
 
    process_btn = st.button("⚡ Process Documents", use_container_width=True, type="primary")
 
    # ── Process uploaded PDFs ──
    if process_btn:
        if not uploaded_files:
            st.error("⚠️ Please upload at least one PDF.")
        else:
            try:
                with st.spinner("Reading PDFs…"):
                    tmp_paths = []
                    for f in uploaded_files:
                        tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".pdf")
                        tmp.write(f.read())
                        tmp.close()
                        tmp_paths.append(tmp.name)
                    docs = load_pdfs(tmp_paths)
 
                with st.spinner("Splitting into chunks…"):
                    chunks = split_documents(docs)
 
                with st.spinner("Building vector index… (first time downloads model ~90MB)"):
                    vectorstore = build_vectorstore(chunks)
 
                with st.spinner("Wiring up AI chain…"):
                    st.session_state.qa_chain = build_qa_chain(vectorstore)
                    st.session_state.docs_processed = True
                    st.session_state.doc_names = [f.name for f in uploaded_files]
                    st.session_state.chat_history = []
 
                st.success(f"✅ Ready! Indexed {len(chunks)} chunks from {len(uploaded_files)} file(s).")
 
            except Exception as e:
                st.error(f"❌ Error: {str(e)}")
 
    st.markdown("---")
 
    if st.session_state.docs_processed:
        st.markdown('<span class="badge-ready">● READY</span>', unsafe_allow_html=True)
        st.markdown("**Loaded files:**")
        for name in st.session_state.doc_names:
            st.markdown(f"- 📄 {name}")
    else:
        st.markdown('<span class="badge-waiting">○ Awaiting documents</span>', unsafe_allow_html=True)
 
    st.markdown("---")
    if st.button("🗑️ Clear Chat", use_container_width=True):
        st.session_state.chat_history = []
        st.rerun()
 
    with st.expander("ℹ️ How it works"):
        st.markdown("""
**RAG Pipeline:**
1. **Load** — PDFs parsed page-by-page
2. **Chunk** — Split into 800-char overlapping pieces
3. **Embed** — Each chunk → vector (local MiniLM model)
4. **Index** — Stored in FAISS for fast search
5. **Retrieve** — Your question finds top-3 chunks
6. **Generate** — AI answers using only those chunks
        """)
 
# ─────────────────────────────────────────────
# MAIN AREA
# ─────────────────────────────────────────────
st.markdown('<div class="hero-title">DocuMind</div>', unsafe_allow_html=True)
st.markdown('<div class="hero-sub">Ask anything about your documents — grounded answers, zero hallucination</div>', unsafe_allow_html=True)
 
chat_container = st.container()
with chat_container:
    if not st.session_state.chat_history:
        if st.session_state.docs_processed:
            st.info("📬 Documents indexed! Ask your first question below.")
        else:
            col1, col2, col3 = st.columns(3)
            with col1:
                st.markdown("""
**📤 Step 1**
Upload your PDFs in the sidebar
                """)
            with col2:
                st.markdown("""
**⚡ Step 2**
Click Process Documents
                """)
            with col3:
                st.markdown("""
**💬 Step 3**
Ask questions — AI answers from your docs
                """)
    else:
        for msg in st.session_state.chat_history:
            if msg["role"] == "user":
                st.markdown(f'<div class="chat-user">🧑 {msg["content"]}</div>', unsafe_allow_html=True)
            else:
                st.markdown(f'<div class="chat-ai">🤖 {msg["content"]}</div>', unsafe_allow_html=True)
                if msg.get("sources"):
                    with st.expander(f"📚 {len(msg['sources'])} source(s) used", expanded=False):
                        for src in msg["sources"]:
                            st.markdown(f"""
<div class="source-card">
  <span class="source-tag">Page {src['page']}</span>
  <strong>{src['source']}</strong><br/>
  <em>{src['snippet']}</em>
</div>
""", unsafe_allow_html=True)
 
# ── Question input ──
st.markdown("---")
col_input, col_btn = st.columns([5, 1])
with col_input:
    user_question = st.text_input(
        "Ask a question",
        placeholder="e.g. What is the main conclusion of this paper?",
        label_visibility="collapsed",
        disabled=not st.session_state.docs_processed,
    )
with col_btn:
    send = st.button("Send ➤", use_container_width=True, disabled=not st.session_state.docs_processed)
 
if send and user_question.strip():
    st.session_state.chat_history.append({"role": "user", "content": user_question})
    with st.spinner("Searching documents…"):
        try:
            result = ask_question(st.session_state.qa_chain, user_question)
        except Exception as exc:
            st.error(f"❌ {str(exc)}")
            st.session_state.chat_history.pop()
            st.stop()
    st.session_state.chat_history.append({
        "role": "assistant",
        "content": result["answer"],
        "sources": result["sources"],
    })
    st.rerun()
 
# ── Suggested questions ──
if st.session_state.docs_processed and not st.session_state.chat_history:
    st.markdown("**💡 Try asking:**")
    suggestions = [
        "Summarise the key points of this document",
        "What problem does this paper try to solve?",
        "List the main findings or conclusions",
        "What methodology was used?",
    ]
    cols = st.columns(2)
    for i, s in enumerate(suggestions):
        if cols[i % 2].button(s, key=f"sug_{i}"):
            st.session_state.chat_history.append({"role": "user", "content": s})
            with st.spinner("Searching…"):
                try:
                    result = ask_question(st.session_state.qa_chain, s)
                except Exception as exc:
                    st.error(f"❌ {str(exc)}")
                    st.session_state.chat_history.pop()
                    st.stop()
            st.session_state.chat_history.append({
                "role": "assistant",
                "content": result["answer"],
                "sources": result["sources"],
            })
            st.rerun()