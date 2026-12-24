# Team Apex Gaming — Interactive Merch Assistant (Concept Demo)

A production-style, **Flow-First Hybrid Conversational AI** merch assistant built with **Google Cloud Dialogflow CX**, **Gemini Playbooks**, **Vertex AI Search (RAG)**, and a **Node.js Cloud Run webhook**, embedded in a minimalist editorial streetwear storefront.

**Live Demo:** https://varunjindam99.github.io/teamapex-merch-assistant-demo/

> **Disclaimer:** This is an independent interactive concept demo built to showcase automated e-commerce customer support for Indian esports apparel drops. All order tracking and return ticket records run on a sandbox backend.

---

## Architecture & Key Features

* **Flow-First Hybrid Design:** Deterministic Dialogflow CX Flows (`Merch_Advisor_Flow`, `Order_Tracker_Flow`, `Return_Prescreener_Flow`) handle ~80% of structured workflows to keep LLM latency and operating costs low, while a Gemini-powered Routine Playbook (`FAQ_Playbook`) handles open-ended store policy queries.
* **RAG-Grounded Store Policies:** Connected to **Vertex AI Search** (`TeamApex_KB_Store`) to answer shipping, prepaid-only, delivery timeline, and refusal-fee questions strictly from official store documentation—with zero hallucinated discounts or exceptions.
* **Mid-Conversation Context & Handoffs:** Flow-level `Start Page` routes allow seamless mid-chat switching, and `prefilled_order_number` carries order IDs directly from open-ended FAQ conversations into structured verification without re-prompting.
* **Automated 4-Gate Return Pre-Screener:** Instantly rejects ineligible claims (wrong size, >3 days post-delivery, missing sealed unboxing video) and generates formatted `APEX-RET-2026-XX` claim tickets with all mandatory proofs ready for `support@teamapex.gg`.
* **Domain Lock & Prompt-Injection Guardrails:** Few-shot Playbook anchoring blocks off-topic prompts (coding, trivia) and policy-override jailbreaks without triggering unnecessary RAG lookups.

---

## Sandbox Test Credentials

Click **Open Test Guide** in the top banner of the live demo—or test directly with these sandbox orders:

| Order ID | Email | Phone | Scenario |
| :--- | :--- | :--- | :--- |
| `#1001` | `rohan.sharma@example.com` | `9876543210` | Dispatched via BlueDart (Day 3) |
| `#1002` | `priya.nair@example.com` | `9123456789` | Processing (Day 2) |
| `#1003` | `aarav.patel@example.com` | `9988776655` | Delivered 2 days ago (Passes 3-day return check) |
| `#1004` | `kabir.verma@example.com` | `9001122334` | Delivered 6 days ago (Auto-rejected >3-day window) |

---

## Tech Stack

* **Conversational AI:** Google Cloud Dialogflow CX (Flows, Custom Entities, Regex Validation, Playbooks)
* **Knowledge Grounding:** Vertex AI Search + Google Cloud Storage
* **Backend Webhook:** Node.js on Google Cloud Run
* **Frontend Embed:** HTML, CSS, JavaScript + themed Dialogflow CX Messenger (`<df-messenger>`) hosted on GitHub Pages
