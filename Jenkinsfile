pipeline {
    agent any

    environment {
        BASE_URL = 'https://www.saucedemo.com'
        SAUCE_USERNAME = 'standard_user'
        SAUCE_PASSWORD = credentials('sauce-password')
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Getting project from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('saucedemo-framework') {
                    bat 'node -v'
                    bat 'npm -v'
                    bat 'npm ci'
                }
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                dir('saucedemo-framework') {
                    bat 'npx playwright install'
                }
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                dir('saucedemo-framework') {
                    bat 'npx playwright test'
                }
            }
        }
    }

    post {
        always {
            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'saucedemo-framework/playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report',
                useWrapperFileDirectly: true
            ])
            archiveArtifacts artifacts: 'saucedemo-framework/playwright-report/**, saucedemo-framework/test-results/**',
                             allowEmptyArchive: true
        }
    }
}
