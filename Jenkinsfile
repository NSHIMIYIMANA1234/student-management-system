pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    environment {
        IMAGE = 'nshimiyimana1/student-management-system'
        KUBECONFIG = '/var/jenkins_home/kube/config'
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

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds-new',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    sh '''
                        set +x

                        printf '%s' "$DOCKER_TOKEN" | docker login \
                          -u "$DOCKER_USER" --password-stdin

                        docker push "$IMAGE:$BUILD_NUMBER"
                        docker push "$IMAGE:latest"

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withCredentials([string(
                    credentialsId: 'k8s-deployer-token',
                    variable: 'K8S_TOKEN'
                )]) {
                    sh '''
                        set +x

                        kubectl config set-cluster docker-desktop \
                          --server=https://host.docker.internal:50546 \
                          --certificate-authority=/var/jenkins_home/kube/ca.crt \
                          --embed-certs=true

                        kubectl config set-credentials jenkins-deployer \
                          --token="$K8S_TOKEN"

                        kubectl config set-context jenkins-deployer-context \
                          --cluster=docker-desktop \
                          --user=jenkins-deployer \
                          --namespace=default

                        kubectl config use-context jenkins-deployer-context

                        echo "Deploying new Student Management System image..."

                        kubectl set image \
                          deployment/student-management-deployment \
                          student-management="$IMAGE:$BUILD_NUMBER"

                        kubectl rollout status \
                          deployment/student-management-deployment \
                          --timeout=180s

                        kubectl get pods
                        kubectl get deployment student-management-deployment
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Student Management System built, tested, pushed and deployed!'
        }

        failure {
            echo 'FAILED: Pipeline execution failed. Check Console Output.'
        }

        always {
            echo 'Student Management System CI/CD pipeline finished.'
        }
    }
}
