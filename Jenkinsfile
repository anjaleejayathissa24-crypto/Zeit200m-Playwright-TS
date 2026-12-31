
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Chromium') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Newman API Tests') {
            steps {
                bat 'npx newman run "postman/collections/Zeit200M API Testing.postman_collection.json" -e "postman/environments/Zeit 200M.postman_environment.json"'
            }
        }

        stage('Run Playwright UI Tests') {
            steps {
                bat 'npx playwright test --project=partner-chromium'
            }
        }
    }
}
