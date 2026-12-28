# SEO / GEO growth sprint — 28 December 2026

## Baseline (Google Search Console, 28 Nov – 25 Dec; compared with 31 Oct – 27 Nov)
- Clicks: 2,889 vs 871; impressions: 83,685 vs 22,213; CTR: 3.45% vs 3.92%; average position: 6.76 vs 7.47.
- GA4: 3,151 sessions, 2,628 active users, 65.63% engagement, zero recorded key events. This is a measurement gap to investigate, not evidence of zero sales.
- GA4 AI assistant report: ChatGPT 256 sessions, Gemini 12, Direct-classified 4; 199 sessions landed on the UGC NET Commerce notes hub. The report cannot distinguish AI Overviews from organic Google search traffic.

## Live priority page baseline (GSC page and live on-page reports)
| Path | Clicks | Impressions | Action |
| --- | ---: | ---: | --- |
| /cbse/class-11/microeconomics/concepts-of-cost-notes | 288 | 7,243 | Shorten search title and description without removing content |
| /cbse/class-11/microeconomics/supply-notes | 198 | 3,157 | Clarify theory-of-supply intent in snippet |
| /cbse/class-11/microeconomics/concept-of-revenue-notes | 107 | 2,794 | Replace generic questions with original solved questions and MCQs |
| /cbse/class-11/microeconomics/production-function-and-returns-to-a-factor-notes | 26 | 605 | Replace generic questions; focus title and description |
| /tools/apc-aps-calculator | 1 | 1,133 | Add five practice checks with explanations, edge cases and syllabus link |
| /tools/net-indirect-tax-calculator | 1 | 2,272 | Add five worked sign and conversion checks |
| /tools/proprietary-ratio-calculator | 7 | 4,239 | Monitor prior snippet/practice work; do not change again blindly |
| /tools/nfia-calculator | 5 | 3,166 | Monitor prior snippet/practice work |
| /ugc-net-commerce-notes | 350 | 1,878 | Protect high-CTR, high-AI-referral winner |

Also add original exam practice for Theory of Demand and Market Equilibrium. Content is shared by the React site and generated crawlable HTML. Existing URLs, free PDFs, premium offers, checkout, and robots policies are unchanged. No mass doorway pages, fake reviews, artificially updated dates, or guarantees of rank.

## Validation and measurement
1. Run full build and existing quality audits; check production preview for both mobile and desktop.
2. Compare the same date windows after rollout, ideally 28 settled days. Segment by query and device; monitor position and impressions alongside CTR. Low CTR on instant-answer formulas may be caused by search intent rather than the snippet.
3. Confirm file_download, demo enquiry and purchase event collection and designate only genuine conversion events as GA4 key events.
4. Next: prioritize UGC NET/GSET quality and exam study paths, complete CBSE and GSEB libraries, and measure Core Web Vitals with real field data once available.
5. GEO: maintain accurate free-resource inventory, visible original explanations and trusted syllabus sources; track AI referrals, not supposed citations or guaranteed AI rankings. Google Search does not use llms.txt as a ranking requirement.

References:
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Economics_SecP2_2026-27.pdf
