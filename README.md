# Freedom Tool Web UI

## Organizer guides

- [How to run a privacy-preserving civic consultation online](public/guides/privacy-preserving-civic-consultations/index.html)
- [Self-host Freedom Tool and reproduce a ballot tally](https://freedomtool.org/guides/self-host-freedom-tool/)
- [How zero-knowledge voter eligibility works](public/guides/zero-knowledge-voter-eligibility/index.html)
- [Privacy and security in a Freedom Tool ballot](public/guides/privacy-and-security/index.html)
- [Choosing an online voting tool for a civic ballot](public/guides/compare-online-voting-tools/index.html)

## Developer resources

- [Freedom Tool developer portal](https://freedomtool.org/developers/)
- [Freedom Tool API documentation](https://freedomtool.org/developers/api/) for public Ask endpoints and request examples.
- [Freedom Tool MCP server](https://freedomtool.org/developers/mcp/) for client setup and tool discovery.

The [Agent Skills collection](skills/) covers poll planning, deployment research, and voter guidance. Discover the skills from GitHub with `npx skills add rarimo/freedomtool-web-ui --list`, or install a particular skill with `npx skills add rarimo/freedomtool-web-ui --skill freedom-tool-poll-planning`. The website build publishes the same skill files and generates the [Agent Skills index](https://freedomtool.org/.well-known/agent-skills/index.json).

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/en/download/)
- [Yarn](https://yarnpkg.com/getting-started/install)

### Create a `.env` file

Create a `.env` file in the root of the project by copying the `.env-staging` file.

```bash
cp .env-staging .env
```

### Install dependencies

```bash
yarn install
```

### Start the development server

```bash
yarn start
```

### Build the project

```bash
yarn build
```

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
