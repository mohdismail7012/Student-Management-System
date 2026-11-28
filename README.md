Student Management System
A full-stack Student Management System built with Spring Boot, MySQL,
HTML, CSS, and JavaScript, containerized with Docker and automated
using GitHub Actions CI/CD.
Project Overview
This project demonstrates a practical development and DevOps workflow:
- Build a REST API using Spring Boot.
- Store student records in MySQL.
- Use a browser-based frontend to manage student records.
- Containerize the frontend, backend, and database with Docker
  Compose.
- Run automated build and verification checks through GitHub Actions.
- Build and publish backend and frontend Docker images to Docker Hub
  after CI succeeds.
Technology Stack
  Area             Technology
  Backend          Java 21, Spring Boot
Backend build    Maven
API              Spring MVC / REST
Persistence      Spring Data JPA
Database         MySQL 8
Frontend         HTML, CSS, JavaScript
Web server       Nginx
Containers       Docker, Docker Compose
Source control   Git, GitHub
CI/CD            GitHub Actions
Image registry   Docker Hub
Features
- Create, view, update, and delete student records.
- Retrieve an individual student by ID through the API.
- Validate student input.
- Reject duplicate email addresses.
- Return structured HTTP errors for common failures.
Architecture
```mermaid
flowchart TD
    U[User's browser] --> F[Frontend: HTML CSS JavaScript]
    F -->|HTTP requests to localhost:8080| B[Spring Boot REST API]
    B -->|Spring Data JPA| D[(MySQL database)]
```
With Docker Compose, the frontend is exposed on host port 3000, the
backend on 8080, and MySQL on host port 3307 (container port
3306).
Repository Structure
Student-Management-System/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
├── backend/
│   ├── src/main/java/com/studentmanagement/
│   │   ├── controller/
│   │   ├── entity/
│   │   ├── exception/
│   │   ├── repository/
│   │   └── service/
│   ├── src/main/resources/application.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
Run Locally
Prerequisites
- Java 21
- MySQL 8
- Git
- Maven Wrapper (included in backend/)
1. Create the database and application user
Create a MySQL database named student_management and configure an
application user. The local configuration currently expects:
- Database: student_management
- Username: student_app
- Password: root
- Host: localhost
- Port: 3306
For any environment beyond a local learning setup, use a strong password
and keep credentials out of source control.
2. Start the backend
In Git Bash:
cd backend
./mvnw spring-boot:run
API URL: http://localhost:8080/api/students
3. Start the frontend
Open the frontend folder in VS Code and run index.html using Live
Server. The configured development origins include
http://127.0.0.1:5500 and http://localhost:5500.

The frontend JavaScript calls http://localhost:8080/api/students.
Run with Docker Compose
From the repository root:
docker compose up --build -d
Check container status and logs:
docker compose ps
docker compose logs -f
Open the frontend at http://localhost:3000.

The Compose configuration maps MySQL container port 3306 to host port
3307, allowing it to coexist with a locally installed MySQL server
using port 3306. The backend connects to the Compose database using
the service hostname mysql on port 3306.

Stop containers without deleting the database volume:
docker compose down
Do not use docker compose down -v unless you intentionally want to
delete the Compose database volume and its stored data.

REST API
Base URL: http://localhost:8080/api/students

  Method   Endpoint               Purpose
  GET      /api/students        Get all students
GET      /api/students/{id}   Get one student by ID
POST     /api/students        Create a student
PUT      /api/students/{id}   Update a student
DELETE   /api/students/{id}   Delete a student

Example JSON request:
{
  "firstName": "Aisha",
  "lastName": "Khan",
  "email": "aisha@example.com",
  "age": 21,
  "course": "Computer Science"
}
CI/CD Pipeline
The repository contains two GitHub Actions workflows:
- .github/workflows/ci.yml --- CI workflow.
- .github/workflows/cd.yml --- CD workflow.
Pipeline diagram
```mermaid
flowchart TD
    A[Push or pull request to main] --> B[CI workflow starts]
    B --> C[Checkout source]
    C --> D[Set up Java 21 and Maven cache]
    D --> E[Start MySQL 8.4 service]
    E --> F[Run Maven clean verify]
    F --> G[Build backend Docker image]
    G --> H[Build frontend Docker image]
    H --> I{CI completed successfully?}
    I -->|No| J[CD does not publish images]
    I -->|Yes| K[CD workflow_run event]
    K --> L[Checkout successful CI commit]
    L --> M[Authenticate to Docker Hub using GitHub Secrets]
    M --> N[Build and push backend image]
    N --> O[Build and push frontend image]
    O --> P[Images published to Docker Hub]
```
CI workflow
CI runs on pushes to main and pull requests targeting main. It
checks out the source, configures Java 21, starts a MySQL 8.4 service
for the job, and runs:
mvn -B -f backend/pom.xml clean verify
It then builds the backend and frontend Docker images. These image
builds validate that the Docker build contexts and Dockerfiles can
build; this workflow does not publish the images.
CD workflow
CD listens for completion of the CI workflow on main and proceeds
only when the completed CI run has a successful conclusion.

It checks out the exact commit tested by CI, logs in to Docker Hub, and
builds and pushes:
- mohdismail7012/student-management-backend:latest
- mohdismail7012/student-management-backend:<commit-sha>
- mohdismail7012/student-management-frontend:latest
- mohdismail7012/student-management-frontend:<commit-sha>
GitHub Actions secrets
Configure these under GitHub repository → Settings → Secrets and
variables → Actions:
  Secret name                         Value
  DOCKERHUB_USERNAME                Your Docker Hub username
DOCKERHUB_TOKEN                   Docker Hub access token with the
required repository permissions
Never put access tokens or passwords in this README, workflow files, or
committed source code.
View pipeline runs on GitHub
1. Open the GitHub repository.
2. Select the Actions tab.
3. Select CI to inspect checkout, Java setup, MySQL service, Maven
   verification, and Docker build steps.
4. Select CD to inspect Docker Hub login and image publishing.
5. Open a run and expand individual steps to inspect logs.
Deployment scope: The current CD workflow publishes container images
to Docker Hub. It does not yet deploy them to a cloud host or production
server.
View the diagrams in VS Code
1. Open README.md.
2. Press Ctrl + Shift + V to open Markdown Preview.
3. If Mermaid diagrams do not render in your VS Code setup, use a
   Mermaid-compatible Markdown preview extension or view the README on
   GitHub.
Branches
- main --- branch watched by the current CI/CD workflows.
- develop --- development branch.
The current workflows are configured for main; pushing only to
develop will not trigger these workflows unless their branch filters
are changed.
Troubleshooting
- If the frontend shows Failed to fetch, confirm the backend is
  running and reachable at http://localhost:8080/api/students.
- In Docker Compose, the backend connects to MySQL at mysql:3306,
  not localhost:3306.
- The browser-based frontend uses
  http://localhost:8080/api/students; do not change this browser URL
  to the Compose-only hostname backend.
- Restart the Compose stack with docker compose up -d.
- Preserve database data by using docker compose down without -v.
Learning Outcomes
This project provides hands-on practice with REST API development,
database integration, Git and GitHub, Dockerfiles, images, containers,
networks, volumes, Docker Compose, GitHub Actions CI, and Docker Hub
image publishing.
Maintainer: mohdismail7012