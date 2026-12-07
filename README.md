# Freedom Tool Web UI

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
