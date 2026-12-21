# OpenHarness

OpenHarness is an open-source learning application developed as a student project.

The project aims to make it easier to learn topics, understand concepts and practise problem-solving in one place.

It is based on [LearnHarness](https://github.com/learnharness/learnharness). The existing learning features and application structure are used as the foundation. The project focuses on adapting the interface, improving the user experience and making selected changes for OpenHarness.

## Features

### Teaching

Teaching mode helps users understand a topic through explanations and questions.

It can check what the user already knows before introducing new concepts.

### Practice

Practice mode allows users to solve questions and review explanations.

### Knowledge Graph

The knowledge graph shows concepts and their connections. It helps users explore how different topics are related.

### Notes and Files

Users can work with notes and supported files during learning sessions.

### Model Providers

OpenHarness supports different model providers, based on their available integrations.

It also supports configured API keys and local model endpoints where available.

### Plugins

The plugin system allows additional tools to be used within the application.

### Background Agents

Background agents can perform supported tasks while a learning session is active.

Available functions depend on the configured providers and enabled tools.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js

The project uses the existing LearnHarness architecture and adapts it for OpenHarness.

## Getting Started

### Requirements

Install the following before running the project:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd OpenHarness
```

Install the dependencies:

```bash
npm ci
```

### Run the development server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

Keep the terminal running while using the application.

### Production build

To create a production build, run:

```bash
npm run build
```

## Model Setup

Open the Settings window and go to **Models & Providers**.

Select a provider and enter the required configuration.

The available models depend on the provider, credentials and network access.

Do not add API keys or other private credentials to source files.

## Demo Data

OpenHarness includes a script for creating a separate demo profile.

Before using it, read:

`docs/implementation/SEEDED-DEMO-PROFILE.md`

Use the documented command and a temporary data directory. Do not reset your regular application data.

## Development Status

OpenHarness is under active development.

The project currently uses LearnHarness as its functional foundation. Some features and integrations still require further testing.

The interface is being adapted to the OpenHarness design system. Design previews are separate from the running application and are not production screens.

The current version is intended for local development and demonstration. It is not ready for public deployment.

## Project Structure

- `app/` — application routes and pages.
- `components/` — reusable interface components.
- `core-plugins/` — built-in plugin bundles.
- `plugins/` — plugin source projects.
- `public/` — static files and assets.
- `scripts/` — development and build scripts.
- `docs/` — project documentation.
- `design/` — UI/UX previews and design references.

## License

OpenHarness includes code from LearnHarness, which is licensed under AGPL-3.0-only.

The upstream license and notices are retained in the repository.

Read the `LICENSE` file before modifying or distributing the project.

## Contributions

Contributions are welcome.

Before making changes:

1. Check the existing implementation.
2. Read the relevant documentation.
3. Keep changes focused.
4. Run the available checks.
5. Describe your changes clearly when submitting a pull request.
