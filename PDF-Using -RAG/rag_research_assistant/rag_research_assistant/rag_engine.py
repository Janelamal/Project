import os
from dotenv import load_dotenv

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

load_dotenv()


def load_pdfs(pdf_paths: list) -> list:
    all_docs = []
    for path in pdf_paths:
        loader = PyPDFLoader(path)
        all_docs.extend(loader.load())
    if not all_docs:
        raise ValueError("No readable text found in uploaded PDFs.")
    return all_docs


def split_documents(docs: list) -> list:
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=100,
    )
    chunks = splitter.split_documents(docs)
    if not chunks:
        raise ValueError("Could not split documents into chunks.")
    return chunks


def build_vectorstore(chunks: list) -> FAISS:
    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2",
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True},
    )
    return FAISS.from_documents(chunks, embeddings)


def build_qa_chain(vectorstore: FAISS) -> dict:
    llm = ChatOpenAI(
        model="openrouter/free",
        api_key=os.getenv("OPENROUTER_API_KEY"),
        base_url="https://openrouter.ai/api/v1",
        temperature=0.3,
    )

    retriever = vectorstore.as_retriever(search_kwargs={"k": 3})

    return {
        "retriever": retriever,
        "llm": llm,
        "chat_history": []
    }


def ask_question(chain_data: dict, question: str) -> dict:
    retriever = chain_data["retriever"]
    llm = chain_data["llm"]
    chat_history = chain_data.get("chat_history", [])

    # Step 1 — retrieve relevant chunks
    docs = retriever.invoke(question)
    context = "\n\n".join([d.page_content for d in docs])

    # Step 2 — build prompt with history
    messages = [
        ("system", f"""You are a helpful research assistant. 
Answer using ONLY the context below. 
If the answer is not in the context, say 'I could not find this in the uploaded documents.'

Context:
{context}"""),
    ]

    # Add chat history
    for msg in chat_history[-6:]:  # last 3 exchanges
        if isinstance(msg, HumanMessage):
            messages.append(("human", msg.content))
        elif isinstance(msg, AIMessage):
            messages.append(("assistant", msg.content))

    messages.append(("human", question))

    prompt = ChatPromptTemplate.from_messages(messages)
    chain = prompt | llm | StrOutputParser()
    answer = chain.invoke({})

    # Update history
    chain_data["chat_history"].extend([
        HumanMessage(content=question),
        AIMessage(content=answer),
    ])

    # Build sources
    sources = []
    for doc in docs:
        meta = doc.metadata or {}
        sources.append({
            "page": int(meta.get("page", 0)) + 1,
            "source": os.path.basename(meta.get("source", "Unknown")),
            "snippet": doc.page_content[:200] + "...",
        })

    return {"answer": answer, "sources": sources}