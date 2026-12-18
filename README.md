<div align="center">

# 🚦 ReleaseGuard

### Ship with confidence. Catch release issues before they reach users.

**A lightweight release monitoring and validation platform built with the MERN stack, Selenium, and CI/CD automation.**

<!-- Replace YOUR_GITHUB_USERNAME after publishing the repository -->
[![GitHub stars](https://img.shields.io/github/stars/Manvitha593/ReleaseGuard?style=for-the-badge)](https://github.com/Manvitha593/ReleaseGuard/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Manvitha593/ReleaseGuard?style=for-the-badge)](https://github.com/Manvitha593/ReleaseGuard/network/members)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![Built with MERN](https://img.shields.io/badge/Stack-MERN-3b9c74?style=for-the-badge)](#-technology-stack)

</div>

---

## 💡 What is ReleaseGuard?

A successful deployment is more than a green build. An application can be deployed and still return an unexpected response, fail its health check, or behave differently from what a release team expects.

**ReleaseGuard helps make release validation more visible and structured.**

It provides a place to record release information—such as the application name, version, target environment, expected HTTP status, commit identifier, and health-check URL—and validate the configured endpoint. The project also demonstrates how automated browser tests and a CI/CD workflow can support reliable software delivery.

> **Project focus:** release readiness, endpoint health validation, browser-based testing, and automated CI feedback.

## ✨ Features

- **Release registration** – record an application's release name, version, environment, expected HTTP status, commit ID, and health-check URL.
- **Health-check validation** – check the configured endpoint and compare its HTTP response with the expected status.
- **Release visibility** – view the release information and validation outcome in one interface.
- **Browser test automation** – use Selenium to exercise important application flows.
- **CI/CD integration** – run automated checks through a GitHub Actions workflow when code is pushed or a pull request is opened.
- **MERN architecture** – keep the user interface, API, and persistent data layer separated for maintainability.

*The exact checks and displayed outcomes depend on the current implementation and configured endpoint.*

## 🧰 Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API communication | REST API, Axios |
| Browser automation | Selenium |
| CI/CD | GitHub Actions |
| Development tools | Git, GitHub, VS Code, Postman, Code0 |

## 🏗️ Application Architecture

ReleaseGuard follows a simple client–server architecture.

```mermaid
flowchart TD
    A[User] --> B[React + Vite Frontend]
    B -->|HTTP / REST API| C[Express.js Backend]
    C --> D[Mongoose]
    D --> E[(MongoDB)]
    C --> F[Configured Application Health Endpoint]
    G[Selenium Tests] --> B
    H[GitHub Actions CI Workflow] --> G
    H --> I[Build and Test Results]
```

### Request flow

1. The user enters release details through the React interface.
2. The frontend sends the data to the Express API.
3. The backend validates and processes the request.
4. Mongoose communicates with MongoDB to persist release information.
5. The backend checks the configured health-check endpoint and evaluates the response against the expected HTTP status.
6. Selenium tests and the CI workflow provide automated checks on the application.

## 📁 Project Structure

```text
ReleaseGuard/
├── frontend/             # React + Vite user interface
├── backend/              # Node.js + Express API
│   ├── index.js          # Backend entry point
│   └── app.js            # Express application configuration
├── tests/                # Selenium / automated test scripts
├── .github/
│   └── workflows/        # GitHub Actions CI workflow
├── .gitignore
└── README.md
```

*The tree above highlights the main project areas. Keep it aligned with the actual repository if your folders or filenames differ.*

## ⚙️ Getting Started

### Prerequisites

Install the following before running the project:

- [Node.js LTS](https://nodejs.org/) and npm
- [Git](https://git-scm.com/)
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster, or a local MongoDB instance
- Google Chrome (for Selenium browser tests)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/ReleaseGuard.git
cd ReleaseGuard
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

Replace `your_mongodb_connection_string` with your MongoDB connection string. Do not commit your real `.env` file or database credentials.

Start the backend:

```bash
npm run dev
```

If your backend uses `node index.js` rather than a development script, run:

```bash
node index.js
```

The backend is expected to run at `http://localhost:5000`.

### 3. Configure and run the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

### 4. Run automated tests

From the directory containing the test package:

```bash
npm install
npm test
```

Make sure the application services required by the tests are running. Selenium tests require Google Chrome and a compatible browser driver/runtime configuration.

## 🧪 CI/CD Workflow

The repository includes a GitHub Actions workflow to automate checks. The workflow is intended to:

1. Check out the repository.
2. Set up the Node.js environment and install dependencies.
3. Build the frontend.
4. Start the backend and wait for it to become ready.
5. Execute the automated test suite.
6. Report the workflow result in GitHub Actions.

A successful workflow run provides a repeatable signal that the configured build and tests passed. It does not, by itself, guarantee that every production deployment is error-free.

**View the workflow:** `Actions` tab in this GitHub repository.

## 🖥️ Screenshots & Demonstration

Add screenshots from your running application to the `docs/screenshots/` folder and use the image links below. Suggested captures:

| Screenshot | What it should demonstrate |
|---|---|
| `release-dashboard.png` | Main ReleaseGuard screen |
| `release-details.png` | Entered release details |
| `health-check-result.png` | A successful or failed endpoint validation |
| `github-actions.png` | A completed CI workflow run |

```markdown
![ReleaseGuard dashboard]([docs/screenshots/release-dashboard.png](https://github.com/Manvitha593/ReleaseGuard/blob/main/screenshot/Screenshot%202026-12-18%20211902.png)
![Release details]([docs/screenshots/release-details.png](https://github.com/Manvitha593/ReleaseGuard/blob/main/screenshot/Screenshot%202026-12-18%20211837.png)
![Health check result]([docs/screenshots/health-check-result.png](https://github.com/Manvitha593/ReleaseGuard/blob/main/screenshot/Screenshot%202026-12-18%20211808.png)
![GitHub Actions workflow](docs/screenshots/github-actions.png)
```

**Demo video:** [Add your short screen-recording link here]

> Tip: A 60–90 second recording is enough: show the dashboard, register a sample release, run its health check, and finish by showing the Selenium/Actions result. Use a test endpoint and never reveal credentials.

## 🤖 AI-Assisted Development: How I Used Code0

Code0 was used as an **AI development assistant throughout the software development lifecycle**. Rather than relying on it only to generate code, I used it to understand the existing codebase, plan implementation work, investigate issues, and review the final changes.

### Four stages of Code0-assisted development

| Stage | How Code0 supported the work | Development value |
|---|---|---|
| **1. Repository exploration** | Examined the repository structure and existing frontend/backend files to understand how the application was organized. | Reduced time spent manually navigating an unfamiliar codebase. |
| **2. Feature mapping & planning** | Helped connect the project requirements to the existing components, API responsibilities, and implementation steps. | Made the development work more structured and helped identify where changes belonged. |
| **3. Debugging & testing** | Assisted in investigating implementation and test issues, including the backend startup/readiness problem encountered in the CI workflow. | Supported faster troubleshooting and a more systematic testing process. |
| **4. Code review & verification** | Helped review the implemented changes and reason through test/workflow results before final verification. | Encouraged checking the overall implementation rather than stopping when code was generated. |

### Specific tasks performed with Code0

- **Understanding the codebase:** explored the frontend and backend directories and identified the key files and responsibilities.
- **Mapping requirements to implementation:** connected ReleaseGuard's release information and health-check flow to the relevant frontend and backend areas.
- **Investigating CI failures:** used Code0's assistance to examine the GitHub Actions backend-readiness issue and the workflow's startup/wait logic.
- **Testing workflow behavior:** reviewed the Selenium test execution and the CI run results to understand whether the automated checks completed successfully.
- **Reviewing implementation:** used Code0 to inspect the project changes and support final verification.

**Key learning:** AI-assisted development is most effective when the developer remains responsible for understanding the code, checking generated suggestions, running tests, and verifying the actual result. Code0 supported the workflow; the final implementation and verification remained developer responsibilities.

## 🔭 Future Improvements

- Add authentication and role-based access for release teams.
- Support multiple applications and deployment environments.
- Maintain release history with a comparison of previous health-check results.
- Add scheduled health checks and notifications for failures.
- Integrate deployment-provider APIs and richer release analytics.

## 🎯 Why ReleaseGuard?

ReleaseGuard brings together three practical software engineering concerns:

- **Application development:** a full-stack MERN application with a clear frontend/backend separation.
- **Quality assurance:** Selenium-based browser automation for repeatable checks.
- **DevOps practices:** a CI/CD workflow that connects code changes with automated build and test feedback.

The project is a learning-focused prototype that demonstrates how these practices can work together in a single workflow.

## 👩‍💻 Author

**[Your Name]**

B.Tech – Computer Science and Engineering

- GitHub:https://github.com/Manvitha593
- LinkedIn: www.linkedin.com/in/sri-manvitha-lekkala-b06423310

---

<div align="center">

**Built to make release validation more visible, repeatable, and reliable.**

⭐ If you find this project useful, consider giving it a star!

</div>
