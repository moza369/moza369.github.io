---
title: "Generative AI & AI Agents"
eyebrow: "Core Specialization"
description: "Building local-first multimodal LLM interfaces and diffusion workflows while actively studying RAG architectures, AI agents, and LLM security."
layout: "domain"
skill_anchor: "skill-genai"
project_domains:
  - "genai"

hero_actions:
  - label: "View LocalMind AI"
    url: "/projects/localmind-ai/"
    primary: true
  - label: "AI Security Focus"
    url: "/cybersecurity/"

highlights:
  - value: "Local-First"
    label: "Ollama · LLaVA 7B · Whisper"
  - value: "3 Modalities"
    label: "Text · Image · Audio"
  - value: "2 Badges"
    label: "Google Cloud GenAI & LLMs"

pipeline:
  title: "Multimodal Local Inference Flow (LocalMind AI)"
  subtitle: "Connecting browser inputs through FastAPI to specialized local vision, audio, and language runtimes without external model APIs."
  steps:
    - title: "Multimodal Input"
      desc: "User submits text chat, image uploads, or recorded/uploaded audio via web UI."
      tag: "HTML · JS · Jinja2"
    - title: "FastAPI Router"
      desc: "Backend routes each modality to its dedicated preprocessing & inference service."
      tag: "Python · FastAPI"
    - title: "Speech-to-Text"
      desc: "Audio files are transcribed locally into clean text before entering prompt context."
      tag: "OpenAI Whisper"
    - title: "Local VLM / LLM"
      desc: "Ollama executes LLaVA 7B locally for grounded text and image reasoning."
      tag: "Ollama · LLaVA 7B"
      highlight: true

pillars_title: "Honest Capability Breakdown"
pillars_subtitle: "Clear distinction between applications already implemented and concepts currently under study."
pillars:
  - icon: "🖥️"
    badge: "Built & Tested"
    title: "Local LLMs & Multimodal Pipelines"
    desc: "Hands-on FastAPI backend orchestration with Ollama, LLaVA 7B vision-language inference, OpenAI Whisper transcription, and prompt-driven Stable Diffusion + ControlNet interior redesign."
    tags: ["Ollama", "LLaVA 7B", "Whisper", "Stable Diffusion", "ControlNet"]
  - icon: "🔤"
    badge: "Working Knowledge"
    title: "Transformers & Prompt Engineering"
    desc: "Practical prompt structuring for vision/text workflows plus foundational understanding of Transformer attention mechanisms and Hugging Face model ecosystems."
    tags: ["Transformers", "Prompt Engineering", "Hugging Face"]
  - icon: "📚"
    badge: "Currently Learning"
    title: "RAG & AI Agent Architectures"
    desc: "Studying document ingestion, chunking, embedding retrieval, tool-calling interfaces, permission boundaries, and defending RAG/agents against prompt injection."
    tags: ["RAG Fundamentals", "AI Agents", "Tool Validation", "RAG Security"]

stack_strip:
  - "Ollama"
  - "LLaVA 7B"
  - "OpenAI Whisper"
  - "FastAPI"
  - "Hugging Face"
  - "Stable Diffusion"
  - "ControlNet"

credentials:
  - issuer: "Google Cloud"
    title: "Introduction to Generative AI"
    url: "/images/achievements/intro to gen ai.pdf"
    link_label: "Certificate PDF"
  - issuer: "Google Cloud"
    title: "Introduction to Large Language Models"
    url: "/images/achievements/intro to llm.pdf"
    link_label: "Certificate PDF"
  - issuer: "IBM / Coursera"
    title: "IBM AI Engineering Professional Certificate"
    status: "15% · In progress"

next_banner:
  eyebrow: "Intersection with Security"
  title: "Cybersecurity & AI Security"
  desc: "See how my security background connects with prompt injection, RAG security, and AI Red Teaming."
  url: "/cybersecurity/"
---
