---
title: "Cybersecurity & Application Security"
eyebrow: "Security Background & AI Security"
description: "Independent web and API vulnerability research, responsible bug bounty disclosures, CTF problem solving, recon automation, and emerging AI Security."
layout: "domain"
skill_anchor: "skill-cybersecurity"
project_domains:
  - "cybersecurity"
show_security_articles: true

hero_actions:
  - label: "All Security Writeups"
    url: "/writeups/"
    primary: true
  - label: "Active Directory Section"
    url: "/active-directory/"

highlights:
  - value: "9"
    label: "Disclosed Writeups"
  - value: "6+"
    label: "CTF Writeups & Certs"
  - value: "CWES 100%"
    label: "Path Completed (Pending Exam)"

pillars_title: "Security Practice & Research Areas"
pillars:
  - icon: "🌐"
    badge: "Practical Experience"
    title: "Web & API Security Testing"
    desc: "Finding authentication bypasses, broken object-level authorization (IDOR/BOLA), HTTP verb tampering, CSRF chains, SVG stored XSS, and SQL injection in real-world targets."
    tags: ["OWASP Top 10", "Auth & IDOR", "API Testing", "Burp Suite"]
  - icon: "🐞"
    badge: "Independent Research"
    title: "Bug Bounty & Responsible Disclosure"
    desc: "Documented public and private program findings with clear reproduction reasoning, fix-bypass analysis (e.g., AWS Firehose credentials bypass), and anonymized writeups."
    tags: ["Bug Bounty", "Fix Bypass", "Responsible Disclosure"]
  - icon: "⚙️"
    badge: "Tooling & Automation"
    title: "Reconnaissance & CTFs"
    desc: "Built Ciora to automate HackerOne scope parsing and subdomain enumeration, while practicing web/JWT/GraphQL exploitation across NahamCon, BroncoCTF, BugForge, and Root-Me."
    tags: ["Ciora", "Nuclei", "Subfinder", "GraphQL", "JWT"]
  - icon: "🤖"
    badge: "In Progress (12%)"
    title: "AI Security & Red Teaming"
    desc: "Applying offensive security methodology to LLM-powered systems — studying prompt injection, indirect injection, jailbreaks, system prompt/data leakage, tool abuse, and RAG security."
    tags: ["Prompt Injection", "RAG Security", "Tool Abuse", "HTB AI Red Teamer"]

taxonomy_title: "Vulnerability & Tooling Coverage"
taxonomy_subtitle: "Representative areas practiced across labs, CTFs, and bug bounty research (full matrix on Technical Skills)."
taxonomy:
  - title: "Web & API Vulnerability Classes"
    status: "Practical Experience"
    items: ["IDOR / BOLA", "SQL Injection", "XSS & Stored SVG XSS", "CSRF", "SSRF", "HTTP Verb Tampering", "JWT / OAuth", "GraphQL Security", "Business Logic", "XXE / SSTI", "File Upload"]
  - title: "Offensive & Recon Tooling"
    status: "Practical & Working"
    items: ["Burp Suite", "Nmap", "Nuclei", "ffuf", "Gobuster", "Amass", "Subfinder", "SQLmap", "Metasploit", "Wireshark", "Hashcat", "Ghidra (Learning)"]
  - title: "LLM & AI Attack Surfaces"
    status: "Currently Learning"
    items: ["Direct Prompt Injection", "Indirect Prompt Injection", "Jailbreaks", "System Prompt Leakage", "Data Leakage", "Tool Abuse", "RAG Security", "AI Red Teaming"]

credentials:
  - issuer: "Hack The Box"
    title: "HTB CWES (Certified Web Exploitation Specialist)"
    status: "100% · Path completed — cert pending"
  - issuer: "Wiz"
    title: "Bug Bounty Masterclass"
    url: "/images/achievements/moza-bug-bounty-masterclass-certificate-by-wiz.png"
    link_label: "Certificate"
  - issuer: "Hack The Box"
    title: "HTB AI Red Teamer"
    status: "12% · In progress"

next_banner:
  eyebrow: "Infrastructure & Windows Security"
  title: "Active Directory Security"
  desc: "Explore AD architecture, domain enumeration, Kerberos, LDAP/SMB, BloodHound, and attack paths tied to HTB CPTS."
  url: "/active-directory/"
---
