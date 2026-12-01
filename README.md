## Project Resources

- [GitHub Repository](https://github.com/Imene-Sfina/Anya)
- [GitHub Actions – CI/CD](https://github.com/Imene-Sfina/Anya/actions)
- [Docker Images – GHCR](https://github.com/Imene-Sfina/Anya/packages)
- [Docker Compose](https://github.com/Imene-Sfina/Anya/blob/main/docker-compose.yml)
- [Monitoring Configuration](https://github.com/Imene-Sfina/Anya/tree/main/monitoring)
- [Prometheus Configuration](https://github.com/Imene-Sfina/Anya/blob/main/monitoring/prometheus/prometheus.yml)
- [Prometheus – JVM Memory Metrics](http://localhost:9090/graph?g0.expr=jvm_memory_used_bytes&g0.tab=0)
- [Grafana Dashboard](http://localhost:3001/)
- [Jenkins CI/CD Pipeline](http://localhost:8081/job/Anya-CI-CD/)
- [Jenkins Last Successful Build](http://localhost:8081/job/Anya-CI-CD/lastSuccessfulBuild/)
- [Jenkins Build #1 Console Output](http://localhost:8081/job/Anya-CI-CD/1/console)

## Prometheus Graphs

- [Spring Boot - JVM Heap Memory](http://localhost:9090/graph?g0.expr=jvm_memory_used_bytes%7Barea%3D%22heap%22%7D&g0.tab=0)
- [Spring Boot - HTTP Requests](http://localhost:9090/graph?g0.expr=rate%28http_server_requests_seconds_count%5B1m%5D%29&g0.tab=0)
- [MySQL - Active Connections (HikariCP)](http://localhost:9090/graph?g0.expr=hikaricp_connections_active&g0.tab=0)
- [Spring Boot - JVM Threads](http://localhost:9090/graph?g0.expr=jvm_threads_live_threads&g0.tab=0)

## Jenkins CI/CD Pipeline

The project includes a Jenkins pipeline integrated with the GitHub repository to automate Docker image builds.

### Pipeline Stages

1. **Checkout:** Retrieves the source code from the GitHub repository.
2. **Build Backend:** Builds the Spring Boot backend Docker image.
3. **Build Frontend:** Builds the React frontend Docker image.
4. **Verify Images:** Lists and verifies the generated Docker images.

### Jenkins Build Result

- **Job Name:** `Anya-CI-CD`
- **Build Number:** `#1`
- **Build Status:** `SUCCESS`

### Generated Docker Images

- `anya-backend:jenkins-1`
- `anya-frontend:jenkins-1`

## CI/CD with GitHub Actions

GitHub Actions automates the project's CI/CD workflows.

- **Continuous Integration (CI):** Builds and verifies the React frontend and Spring Boot backend.
- **Continuous Delivery (CD):** Builds and publishes Docker images to GitHub Container Registry (GHCR).

### Published Docker Images

- `ghcr.io/imenesfina/anya-backend:latest`
- `ghcr.io/imenesfina/anya-frontend:latest`

## Monitoring with Prometheus and Grafana

The application uses Prometheus and Grafana to monitor Spring Boot application metrics.

### Monitored Metrics

1. **JVM Heap Memory:** Tracks Java heap memory usage.
2. **HTTP Requests:** Monitors the HTTP request rate.
3. **Database Connections:** Monitors active HikariCP database connections.
4. **JVM Threads:** Tracks the number of live JVM threads.

### Monitoring Tools

- **Prometheus:** Collects and stores application metrics.
- **Grafana:** Provides dashboards for visualizing application performance.
- **Spring Boot Actuator:** Exposes application health and Prometheus metrics.
