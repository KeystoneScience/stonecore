# Wikipedia “Signs of AI Writing” — Field Guide Summary

Source: [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (retrieved 26 October 2025). The page was compiled by WikiProject AI Cleanup as advisory guidance for spotting undisclosed large-language-model (LLM) output on Wikipedia. It is descriptive, not prescriptive—surface tells should prompt deeper verification rather than automatic removal. The G15 speedy-deletion criterion applies only to the small subset of objective indicators noted in the official policy; everything else below warrants human judgment.

## Core Principles
- **LLMs regress to the mean.** They smooth away specific detail in favor of statistically common, generic statements that inflate importance or notability.
- **Surface symptoms indicate deeper risks.** Puffery, broken markup, or odd citations often mask policy violations such as synthesis, unverifiable claims, or fabricated references.
- **Detection tools are insufficient.** Automated AI detectors (e.g., GPTZero) show nontrivial error rates; editors must corroborate with sourcing and context checks.

## Content-Level Patterns
- **Symbolism and exaggerated importance.** “Stands as a testament,” “plays a vital role,” or conservation grandiosity applied to mundane facts.
- **Notability name-dropping.** Lists of outlets (“featured in Forbes, Fortune…”) to echo Wikipedia’s notability language without real context.
- **Superficial analyses.** Participial phrases that ascribe meaning (“highlighting…,” “underscoring…”) to inert facts or events.
- **Promotional tone.** Puffery such as “rich cultural tapestry,” “seamlessly connects,” or travel-brochure language.
- **Editorializing disclaimers.** Didactic phrases (“It’s important to note…”) that inject advice or safety tips in wikivoice.
- **Formulaic section wrap-ups.** “In summary/Overall…” conclusions or outline-style future-prospect sections atypical for neutral prose.
- **Improper list treatment.** Leads that capitalize list titles or treat broad article topics as proper nouns.

## Language & Grammar Tells
- **Negative parallelisms.** Repetitive “not only… but also…” or mirrored negation structures.
- **Outlines of negatives.** Sentences stacked with chained negations.
- **Rule of three.** Fixed three-part adjective strings (“innovative, inclusive, impactful”) used rhythmically.
- **Weasel attributions.** Vagueness like “Industry observers note…” or “Some critics argue…” without inline sourcing.
- **Elegant variation.** Over-varied synonyms that sound unnatural in encyclopedic tone.
- **False ranges.** Generic ranges (“spanning from local to global…”) that slide over specifics.

## Style & Formatting Clues
- **Title-case headings** where sentence case is expected.
- **Excessive boldface** beyond allowed first-instance bolding.
- **Inline header lists** (pseudo-headings produced with bold/list syntax).
- **Emojis** in headings or lists.
- **Em dash overuse** in place of commas/parentheses, especially in formulaic emphasis.
- **Curly quotes/apostrophes** pasted from Markdown-rich environments.
- **Email-style subject lines** in talk-page or request messages.

## User-Directed Communication
- **Chatty collaboration scripts.** “Let me know if you need anything else” or “Of course!” in discussions.
- **Knowledge-cutoff disclaimers.** “As of my last update…” or speculation about missing sources.
- **Prompt refusals.** Phrases like “I’m unable to provide that.”
- **Leftover templates.** Placeholder text or instruction remnants (“[Insert statistics here]”).

## Markup Artifacts
- **Markdown leakage.** Lists, tables, or emphasis using Markdown instead of wikitext.
- **Broken wikitext.** Misnested templates, malformed tables, or literal HTML entities.
- **Trace tokens.** Strings such as `turn0search0`, `contentReference`, `oaicite`, `oai_citation`, `attached_file`, `attributableIndex`.
- **Non-existent categories** copied from prompts or hallucinated metadata.

## Citation Issues
- **Broken external links** or 404s typical of hallucinated URLs.
- **Invalid DOIs/ISBNs** that fail to resolve.
- **Reference misuse.** In-text citations that don’t match the reference list, or named refs declared but never used.
- **Tracking parameters** like `utm_source=` in pasted URLs.

## Miscellaneous Signals
- **Abrupt cut-offs** mid-sentence from token limits or copy errors.
- **Style mismatches.** Sudden shift in register, grammar, or national variety (e.g., U.S. to U.K. English).
- **Temporal discrepancies.** Content predating November 2022 (ChatGPT launch) but written in obvious LLM voice.
- **Verbose edit summaries** resembling prompt instructions.
- **“Submission statements.”** AFC drafts beginning with meta introductions (“Here is the article you requested…”).
- **Pre-declined AFC templates** or other machine-added tags.
- **Category/see-also anomalies** like irrelevant or overly broad links.

## Ineffective Indicators (Per Page)
- Shared human behaviors (e.g., occasional em dash use) are not conclusive on their own.
- Absence of these signs does not prove human authorship; polished AI text may lack obvious artifacts.

## Recommended Response Workflow
1. **Validate sources.** Spot-check citations for existence, relevance, and accuracy.
2. **Assess policy impact.** Look for neutrality issues, original research, or unverifiability.
3. **Tag or escalate.** Use WikiProject AI Cleanup resources or speedy-deletion criterion G15 when the objective indicators are present.
4. **Document findings.** Summarize concerns on talk pages to aid other reviewers.

The guide’s intent is to equip editors with practical heuristics while emphasizing that credible sourcing and policy compliance remain the ultimate standards. Human review and transparent collaboration are essential to keep Wikipedia’s content reliable amid increasing AI-assisted submissions. 

