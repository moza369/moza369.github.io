---
title: "Business Logic: Inflating Reaction Counts Through the API"
description: "The UI allows one reaction per user, but the API accepted the same reaction dozens of times and several different ones on the same post."
date: 2025-08-22
categories: [Writeups]
tags: [bugbounty, business-logic, api]
author: MOZA
toc: true
severity: "Medium"
platform: "HackerOne"
---

## Summary

| Detail | Value |
|--------|-------|
| **Target** | REDACTED (a media site with community posts) |
| **Weakness** | Business logic flaw, missing server-side limit |
| **Severity** | Medium |
| **Status** | Closed as duplicate (the issue was valid; another researcher reported it first) |
| **Platform** | HackerOne |

## The idea

A button that "only lets you react once" is a rule in the front end. The question is whether the server enforces it too.

## Steps

1. Capture the request that sends a reaction. It carries a client identifier in the query string and in a cookie.
2. Replay it 20+ times with the same emoji.
3. Each call returned `201 Created`, and the post's counter went up each time.
4. Repeat with other emojis. All of them accumulated on the same post from the same user.

## Impact

- Engagement numbers can be faked, which misleads the site's analytics and advertisers.
- Any post can be spammed with reactions.
- It shows that the one-reaction rule exists only in the browser.

## Fix recommendations

- Store one reaction per user and post on the server, and reject or replace duplicates.
- Rate-limit the endpoint per account and per IP.
- Don't trust a client-supplied identifier. Tie reactions to the authenticated session.

## Lessons learned

Business logic bugs are often low severity, but they are easy to find and a good habit: read every UI limit, then try to break it with the API directly.
