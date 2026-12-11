---
title: "About"
description: "About Mohamed Zahir — Background, academic path, learning philosophy, and journey from security to AI Engineering & Data Science"
date: 2024-01-01
layout: "about"
name: "Mohamed Zahir"
handle: "@M0ZA369"
role: "AI Engineering · Data Science · Generative AI · Big Data · Cybersecurity"
---

## Background & Philosophy

I'm **Mohamed Zahir**, a Master's student in **Artificial Intelligence and Emerging Technologies (MIATE)** at the Faculty of Applied Sciences of Nador, Morocco, with a foundational degree in Software Engineering (**Génie Logiciel**).

I learn primarily by **building and testing systems end-to-end**. Rather than stopping at textbook theory or isolated notebooks, I prefer implementing full workflows — whether that means integrating multi-detector computer vision models into an interactive prototype, processing transactional datasets in PySpark, running multimodal LLMs locally, or probing how web applications and APIs fail under adversarial input.

This site serves as an engineering notebook: a structured record of projects, analytical work, security findings, and continuous technical growth.

<div class="about-two-col">
  <div class="about-col-block">
    <h2>Education</h2>
    <div class="about-timeline">
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <h3>Master's — Artificial Intelligence and Emerging Technologies (MIATE)</h3>
          <p class="timeline-meta">Faculty of Applied Sciences of Nador · Dec 2025 – Jul 2027</p>
          <p class="timeline-desc">Machine Learning, Deep Learning, NLP, Computer Vision, Generative and Agentic AI, AI Model Security and AI for Cybersecurity.</p>
          <details class="master-modules"><summary>Master modules</summary>{{ range .Site.Data.master.semesters }}<p><strong>{{ .name }}:</strong> {{ delimit .modules ", " }}.</p>{{ end }}</details>
        </div>
      </div>
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <h3>Licence Sciences et Techniques — Génie Logiciel</h3>
          <p class="timeline-meta">Faculty of Sciences and Technology of Errachidia</p>
          <p class="timeline-desc">Core Software Engineering degree covering algorithms, relational databases, web architectures, and backend development.</p>
        </div>
      </div>
    </div>
  </div>

  <div class="about-col-block">
    <h2>Path &amp; Evolution</h2>
    <div class="about-timeline">
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <h3>01 · Security Curiosity &amp; CTFs</h3>
          <p class="timeline-meta">Early Foundation</p>
          <p class="timeline-desc">Started exploring how systems break through CTFs, web testing, bug bounty programs, and responsible vulnerability disclosure.</p>
        </div>
      </div>
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <h3>02 · Software Engineering &amp; Infrastructure Labs</h3>
          <p class="timeline-meta">Undergraduate + HTB CWES &amp; CPTS Paths</p>
          <p class="timeline-desc">Combined software development with structured offensive security training across Web/API exploitation and Active Directory labs.</p>
        </div>
      </div>
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <h3>03 · AI Engineering, Data Science &amp; AI Security</h3>
          <p class="timeline-meta">Current Focus (Master MIATE)</p>
          <p class="timeline-desc">Focused on AI Engineering, Data Science, Big Data, and Generative AI — leveraging my security background to explore AI Security &amp; AI Red Teaming.</p>
        </div>
      </div>
    </div>
  </div>
</div>
