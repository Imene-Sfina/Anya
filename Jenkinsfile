pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Backend') {
            steps {
                sh 'docker build -t anya-backend:jenkins-${BUILD_NUMBER} ./backend'
            }
        }

        stage('Build Frontend') {
            steps {
                sh 'docker build -t anya-frontend:jenkins-${BUILD_NUMBER} ./frontend'
            }
        }

        stage('Verify Images') {
            steps {
                sh 'docker images'
            }
        }
    }
}
