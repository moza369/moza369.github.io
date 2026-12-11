---
title: "Active Directory Security"
eyebrow: "Windows Domain & Infrastructure Labs"
description: "Active Directory architecture, domain enumeration, Kerberos authentication, LDAP & SMB, Group Policy, BloodHound analysis, Impacket, and domain attack paths."
layout: "domain"
skill_anchor: "skill-cybersecurity"

hero_actions:
  - label: "View HTB CPTS Progress"
    url: "/achievements/"
    primary: true
  - label: "Cybersecurity Overview"
    url: "/cybersecurity/"

highlights:
  - value: "98%"
    label: "HTB CPTS Path (Cert Pending)"
  - value: "100%"
    label: "HTB CWES Path (Cert Pending)"
  - value: "Lab Practice"
    label: "Structured Domain Scenarios"

pipeline:
  title: "Active Directory Assessment Workflow (Lab Methodology)"
  subtitle: "Structured lab progression practiced during the Hack The Box CPTS learning path — presented transparently without overclaiming production mastery."
  steps:
    - title: "Domain Enumeration"
      desc: "Map users, groups, computers, SPNs, and trust relationships via LDAP, SMB, and PowerShell."
      tag: "LDAP · SMB · PowerShell"
    - title: "Graph Analysis"
      desc: "Collect domain ACLs and sessions into BloodHound to visualize reachable privilege paths."
      tag: "BloodHound"
    - title: "Protocol & Auth Abuse"
      desc: "Analyze Kerberos ticket mechanics (TGT/TGS), weak delegation, or service misconfigurations."
      tag: "Kerberos · Impacket"
      highlight: true
    - title: "Host & Domain Escalation"
      desc: "Evaluate Windows privilege escalation vectors, GPO edit rights, and lateral path chaining."
      tag: "GPO · Win PrivEsc"

pillars_title: "Active Directory Core Areas"
pillars_subtitle: "Concepts and tools practiced across structured penetration testing labs."
pillars:
  - icon: "🏛️"
    badge: "Working Knowledge"
    title: "Active Directory Architecture"
    desc: "Forests, domains, Organizational Units (OUs), Domain Controllers, trust boundaries, and how identity hierarchies control access across Windows networks."
    tags: ["Forests & Domains", "OUs", "Trusts", "Domain Controllers"]
  - icon: "🔍"
    badge: "Working Knowledge"
    title: "Users, Groups, Computers & Enumeration"
    desc: "Enumerating domain objects, group memberships, SPNs, and object permissions cleanly using native PowerShell, LDAP queries, and SMB enumeration."
    tags: ["Domain Enumeration", "PowerShell", "Users & Groups", "ACLs"]
  - icon: "🎫"
    badge: "Working Knowledge"
    title: "Kerberos, LDAP & SMB"
    desc: "Understanding Kerberos TGT/TGS ticket exchanges, directory service queries over LDAP, SMB share/signing inspection, and common authentication pitfalls."
    tags: ["Kerberos", "LDAP", "SMB"]
  - icon: "🩸"
    badge: "Working Knowledge"
    title: "BloodHound & Impacket"
    desc: "Ingesting domain telemetry into BloodHound to trace multi-hop attack paths and executing controlled protocol interactions using Impacket utilities in labs."
    tags: ["BloodHound", "Impacket", "Domain Attack Paths"]
  - icon: "⚙️"
    badge: "Working Knowledge"
    title: "Group Policy Fundamentals"
    desc: "Understanding how GPOs propagate security policy across OUs and why overly permissive GPO modification rights create escalation paths."
    tags: ["GPOs", "Policy Inheritance", "Permissions"]
  - icon: "⬆️"
    badge: "Working Knowledge"
    title: "Windows Privilege Escalation"
    desc: "Investigating unquoted/weak service permissions, token privileges, scheduled tasks, and credential exposure to trace local-to-domain escalation paths."
    tags: ["Windows PrivEsc", "Services", "Tokens"]

stack_strip:
  - "Active Directory"
  - "Kerberos"
  - "LDAP"
  - "SMB"
  - "BloodHound"
  - "Impacket"
  - "PowerShell"

credentials:
  - issuer: "Hack The Box"
    title: "HTB CPTS (Certified Penetration Testing Specialist)"
    status: "98% · Path completed — certification pending"
  - issuer: "Hack The Box"
    title: "HTB CWES (Certified Web Exploitation Specialist)"
    status: "100% · Path completed — certification pending"

next_banner:
  eyebrow: "Back to Certifications"
  title: "Certifications & Learning Journey"
  desc: "Track exact progress percentages across HTB CWES, HTB CPTS, HTB AI Red Teamer, and IBM AI Engineering."
  url: "/achievements/"
---
