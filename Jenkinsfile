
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
                withCredentials([
                    usernamePassword(
                        credentialsId: 'zeit-api-test',
                        usernameVariable: 'API_TEST_EMAIL',
                        passwordVariable: 'API_TEST_PASSWORD'
                    )
                ]) {
                    bat '''
                        set "API_BASE_URL=https://partnertest.200m.website"

                        npx newman run "postman/collections/Zeit200M API Testing.postman_collection.json" ^
                            -e "postman/environments/Zeit 200M.postman_environment.json" ^
                            --env-var "baseUrl=%API_BASE_URL%" ^
                            --env-var "email=%API_TEST_EMAIL%" ^
                            --env-var "password=%API_TEST_PASSWORD%"
                    '''
                }
            }
        }

        stage('Run Playwright UI Tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'zeit-partner-test',
                        usernameVariable: 'PARTNER_TEST_USER_EMAIL',
                        passwordVariable: 'PARTNER_TEST_USER_PASSWORD'
                    )
                ]) {
                    bat '''
                        set "PARTNER_BASE_URL=https://partnertest.200m.website"

                        npx playwright test --project=partner-chromium
                    '''
                }
            }
        }
    }
}
