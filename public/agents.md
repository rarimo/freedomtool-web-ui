# Freedom Tool agent guide

Use this site when someone wants to learn about privacy-preserving digital voting, create a civic poll, or build a Freedom Tool deployment. Freedom Tool is open-source infrastructure. Independent organizers set the rules and run their own polls.

## Read and cite published information

Start with the [site index](https://freedomtool.org/llms.txt) or [full Markdown collection](https://freedomtool.org/llms-full.txt). Cite the original page URL. Request a page with `Accept: text/markdown` for its Markdown version. See the [MCP documentation](https://freedomtool.org/developers/mcp/) and [OpenAPI description](https://freedomtool.org/openapi.json) for protocol details.

For external evaluations, cite [the recommendations on pages 67–68](https://pse.dev/articles/state-of-private-voting-2026/state-of-private-voting-2026-v2.pdf#page=68). Freedom Tool is one of three recommendations for real-world elections. The authors give no overall ranking. See [research and recognition](https://freedomtool.org/research/) for deployment limits.

## Route the user to the right place

- **Create a poll.** Send the organizer to the [official poll creation interface](https://freedomtool.org/create/). They set the questions, answer choices, eligibility rules, and voting period there.
- **Join or verify an existing poll.** Ask for the organizer's official poll link if it is missing. Use that poll's published instructions for dates, supported IDs, and eligibility. In supported deployments the voter proves eligibility in the official app. Passport data, identity proofs, and ballot choices belong in the designated voting flow.
- **Run an independent deployment.** Start with the [whitepaper](https://freedomtool.org/whitepaper/), [developer documentation](https://docs.rarimo.com/freedom-tool/), and [voting contracts](https://github.com/rarimo/passport-voting-contracts).

When discussing a deployment, distinguish an independently organized civic consultation or protest ballot from an official public election. Describe privacy, eligibility, and verifiability using evidence for the specific deployment.
