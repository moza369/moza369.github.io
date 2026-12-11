---
title: "Big Data & Data Engineering"
eyebrow: "Distributed Data Systems"
description: "Batch ETL, RFM feature pipelines, Spark MLlib clustering, and real-time Kafka Structured Streaming enrichment in containerized environments."
layout: "domain"
skill_anchor: "skill-big-data"
project_domains:
  - "data-bigdata"

hero_actions:
  - label: "Customer Segmentation Case Study"
    url: "/projects/customer-segmentation/"
    primary: true
  - label: "Data Science Showcase"
    url: "/data-science/"

highlights:
  - value: "541,909"
    label: "Raw Rows Processed"
  - value: "392,692"
    label: "Cleaned Valid Txns"
  - value: "Kafka + Spark"
    label: "Batch + Streaming"

pipeline:
  title: "Dual Batch & Streaming Pipeline Architecture"
  subtitle: "Separating heavy offline Spark MLlib clustering from low-latency Kafka transaction enrichment."
  steps:
    - title: "Batch ETL & Cleaning"
      desc: "PySpark DataFrames strip duplicates, null CustomerIDs, cancellations, and invalid quantities."
      tag: "PySpark · SparkSQL"
    - title: "RFM & MLlib Clustering"
      desc: "Compute Recency/Frequency/Monetary features, log-transform, standardize, and fit K-Means (K=2)."
      tag: "Spark MLlib"
    - title: "Parquet Persistence"
      desc: "Persist customer cluster assignments efficiently as columnar Parquet files for downstream joins."
      tag: "Parquet"
      highlight: true
    - title: "Stream Enrichment"
      desc: "Consume JSON events from Kafka topic customer-transactions and join with saved segments."
      tag: "Kafka · Structured Streaming"

pillars_title: "Data Engineering Capabilities"
pillars:
  - icon: "⚡"
    badge: "Practical Experience"
    title: "Distributed Batch Processing"
    desc: "End-to-end Spark DataFrame transformations, aggregations, SparkSQL queries, and RDD fundamentals across multi-hundred-thousand row transactional logs."
    tags: ["Apache Spark", "PySpark", "SparkSQL", "DataFrames", "RDDs"]
  - icon: "📡"
    badge: "Practical Experience"
    title: "Streaming Event Enrichment"
    desc: "Wiring Apache Kafka producers/topics to Spark Structured Streaming consumers to enrich live transaction JSON streams against precomputed Parquet segments."
    tags: ["Apache Kafka", "Structured Streaming", "Parquet"]
  - icon: "🐳"
    badge: "Practical Experience"
    title: "Reproducible Infrastructure"
    desc: "Running Spark, Kafka brokers, and Jupyter notebooks cleanly inside multi-service Docker Compose development environments."
    tags: ["Docker", "Docker Compose", "Jupyter"]

stack_strip:
  - "Apache Spark"
  - "PySpark"
  - "SparkSQL"
  - "Spark MLlib"
  - "Apache Kafka"
  - "Docker"
  - "Jupyter"

next_banner:
  eyebrow: "Interactive Charts & Lifecycle"
  title: "Data Science & Analytics Showcase"
  desc: "Inspect silhouette benchmarks, cluster profiles, distribution plots, and correlation heatmaps."
  url: "/data-science/"
---
