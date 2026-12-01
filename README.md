## Project Resources

- [GitHub Repository](https://github.com/Imene-Sfina/Anya)
- [GitHub Actions – CI/CD](https://github.com/Imene-Sfina/Anya/actions)
- [Docker Images – GHCR](https://github.com/Imene-Sfina/Anya/packages)
- [Docker Compose](https://github.com/Imene-Sfina/Anya/blob/main/docker-compose.yml)
- [Monitoring Configuration](https://github.com/Imene-Sfina/Anya/tree/main/monitoring)
- [Prometheus Configuration](https://github.com/Imene-Sfina/Anya/blob/main/monitoring/prometheus/prometheus.yml)
- [Prometheus – JVM Memory Metrics](http://localhost:9090/graph?g0.expr=jvm_memory_used_bytes&g0.tab=0)
- [Grafana](http://localhost:3001)
- - [Jenkins CI/CD Pipeline](http://localhost:8081/job/Anya-CI-CD/)

## Prometheus Graphs

- [Spring Boot - JVM Heap Memory](http://localhost:9090/graph?g0.expr=jvm_memory_used_bytes%7Barea%3D%22heap%22%7D&g0.tab=0)
- [Spring Boot - HTTP Requests](http://localhost:9090/graph?g0.expr=rate%28http_server_requests_seconds_count%5B1m%5D%29&g0.tab=0)
- [MySQL - Active Connections](http://localhost:9090/graph?g0.expr=hikaricp_connections_active&g0.tab=0)
- [Spring Boot - JVM Threads](http://localhost:9090/graph?g0.expr=jvm_threads_live_threads&g0.tab=0)
