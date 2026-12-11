---
title: "A Public Backup Archive Exposing Logs, Keys and Internal Paths"
description: "A build artifact left on a download server contained application logs with secrets, internal paths and network details. A one-line wget was enough."
date: 2026-05-19
categories: [Writeups]
tags: [bugbounty, information-disclosure, secrets, reconnaissance]
author: MOZA
toc: true
severity: "High"
platform: "HackerOne"
---

## Summary

| Detail | Value |
|--------|-------|
| **Target** | REDACTED (a software vendor's download server) |
| **Weakness** | Sensitive information exposure through a backup file |
| **Severity** | High |
| **Status** | Closed as duplicate (the issue was valid; another researcher reported it first) |
| **Platform** | HackerOne |

## What I found

While going through the vendor's download and CI paths, I found a file named like `*backup.tar.gz` inside a plugin release directory. It required no authentication:

```bash
wget https://downloads.example.com/ci/plugin/stable/plugin-backup.tar.gz
```

I opened the archive locally and did not use anything inside it.

## What was inside

- application log files containing a signing key for tokens and a password;
- Docker configuration data;
- Git metadata with internal repository information;
- internal paths and network details.

## Impact

Anyone who found the URL could read secrets and learn how the internal build and deployment worked. Leaked keys can be used to forge tokens, and the paths and network data help an attacker plan further steps.

## Fix recommendations

- Remove the archive, and **rotate every secret** it contained, because the file may already have been downloaded.
- Stop shipping logs, `.git` folders and Docker data in release artifacts.
- Scan build output for secrets before publishing.
- Block directory listing and backup extensions on public download servers.

## Lessons learned

This was a report on a file that came back after an earlier fix, so it's a good reminder to re-test fixed issues. Recon wins like this one are not clever. They come from checking the boring places: CI paths, release folders and old artifacts.
