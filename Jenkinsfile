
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
                bat '''
                    if "%API_TEST_EMAIL%"=="" set "API_TEST_EMAIL=%API_TEST_USER_EMAIL%"
                    if "%API_TEST_EMAIL%"=="" set "API_TEST_EMAIL=%PARTNER_TEST_USER_EMAIL%"
                    if "%API_TEST_EMAIL%"=="" set "API_TEST_EMAIL=%PARTNER_TEST_EMAIL%"
                    if "%API_TEST_PASSWORD%"=="" set "API_TEST_PASSWORD=%API_TEST_USER_PASSWORD%"
                    if "%API_TEST_PASSWORD%"=="" set "API_TEST_PASSWORD=%PARTNER_TEST_USER_PASSWORD%"
                    if "%API_TEST_PASSWORD%"=="" set "API_TEST_PASSWORD=%PARTNER_TEST_PASSWORD%"
                    if "%API_BASE_URL%"=="" set "API_BASE_URL=https://partnertest.200m.website"
                    if "%API_TEST_EMAIL%"=="" (
                        echo ERROR: Configure API_TEST_EMAIL or PARTNER_TEST_USER_EMAIL in Jenkins.
                        exit /b 2
                    )
                    if "%API_TEST_PASSWORD%"=="" (
                        echo ERROR: Configure API_TEST_PASSWORD or PARTNER_TEST_USER_PASSWORD in Jenkins.
                        exit /b 2
                    )
                    npx newman run "postman/collections/Zeit200M API Testing.postman_collection.json" ^
                        -e "postman/environments/Zeit 200M.postman_environment.json" ^
                        --env-var "baseUrl=%API_BASE_URL%" ^
                        --env-var "email=%API_TEST_EMAIL%" ^
                        --env-var "password=%API_TEST_PASSWORD%"
                '''
            }
        }

        stage('Run Playwright UI Tests') {
            steps {
                bat '''
                    if "%PARTNER_TEST_USER_EMAIL%"=="" set "PARTNER_TEST_USER_EMAIL=%PARTNER_TEST_EMAIL%"
                    if "%PARTNER_TEST_USER_PASSWORD%"=="" set "PARTNER_TEST_USER_PASSWORD=%PARTNER_TEST_PASSWORD%"
                    if "%PARTNER_BASE_URL%"=="" set "PARTNER_BASE_URL=https://partnertest.200m.website"
                    if "%PARTNER_TEST_USER_EMAIL%"=="" (
                        echo ERROR: Configure PARTNER_TEST_USER_EMAIL or PARTNER_TEST_EMAIL in Jenkins.
                        exit /b 2
                    )
                    if "%PARTNER_TEST_USER_PASSWORD%"=="" (
                        echo ERROR: Configure PARTNER_TEST_USER_PASSWORD or PARTNER_TEST_PASSWORD in Jenkins.
                        exit /b 2
                    )
                    set "PARTNER_BASE_URL=%PARTNER_BASE_URL%"
                    npx playwright test --project=partner-chromium
                '''
            }
        }
    }
}
