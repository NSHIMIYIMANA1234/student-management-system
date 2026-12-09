
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    environment {
        IMAGE = 'student-management-system'
    }
    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build \
                      -t "$IMAGE:$BUILD_NUMBER" \
                      -t "$IMAGE:latest" .
                '''
            }
        }

        // stage('Push to Docker Hub') {
        //     steps {
        //         withCredentials([usernamePassword(
        //             credentialsId: 'dockerhub-creds-new',
        //             usernameVariable: 'DOCKER_USER',
        //             passwordVariable: 'DOCKER_TOKEN'
        //         )]) {
        //             sh '''
        //                 set +x

        //                 printf '%s' "$DOCKER_TOKEN" | docker login \
        //                   -u "$DOCKER_USER" --password-stdin

        //                 docker push "$IMAGE:$BUILD_NUMBER"
        //                 docker push "$IMAGE:latest"

        //                 docker logout
        //             '''
        //         }
        //     }
        // }
    }

    post {
        success {
            echo 'SUCCESS: Student Management System pipeline completed!'
            echo 'Docker image successfully pushed to Docker Hub.'
        }

        failure {
            echo 'FAILED: Pipeline execution failed. Check Console Output.'
        }

        always {
            echo 'Student Management System CI/CD pipeline finished.'
        }
    }
}
