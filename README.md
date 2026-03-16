# TaskFlow - Collaborative Task Management Application

## Project Overview
TaskFlow is a premium, full-stack Task Management application designed to demonstrate modern containerization and deployment practices. It features a responsive React frontend, a robust Node.js/Express backend, and a persistent MongoDB database.

### Key Features
- **Modern UI/UX**: Built with React and Vite, featuring a premium dark theme and glassmorphism.
- **Kanban Board**: Interactive task tracking with status management (To Do, In Progress, Done).
- **Secure Authentication**: JWT-based login and registration system.
- **Productivity Stats**: Visual dashboard with task counts and progress tracking.

---

## Tools and Technologies Used
- **Frontend**: React, Vite, React Router, Axios, CSS (Vanilla)
- **Backend**: Node.js, Express, Mongoose, JWT, BcryptJS
- **Database**: MongoDB
- **Containerization**: Docker, Docker Compose
- **Orchestration**: Kubernetes (Minikube / Managed K8s)

---

## Application Architecture
The application follows a standard three-tier architecture:
1. **Frontend**: Client-side React app served via Nginx.
2. **Backend**: REST API handling logic and database interactions.
3. **Database**: Persistent storage for user and task data.

---

## Docker Build and Run Instructions

### 1. Build and Run Individual Containers
Build the backend:
```bash
cd backend
docker build -t taskflow-backend .
docker run -p 5000:5000 taskflow-backend
```

Build the frontend:
```bash
cd frontend
docker build -t taskflow-frontend .
docker run -p 3000:80 taskflow-frontend
```

---

## Docker Compose Setup
Run the entire stack with a single command:
```bash
docker-compose up -d
```
Access the application at: `http://localhost:3000`

---

## Kubernetes Deployment Steps

### 1. Persistent Storage
Apply the Persistent Volume and Claim:
```bash
kubectl apply -f k8s/mongo-pv.yaml
kubectl apply -f k8s/mongo-pvc.yaml
```

### 2. Database Service
Deploy MongoDB:
```bash
kubectl apply -f k8s/mongo-deployment.yaml
```

### 3. Backend & Frontend Deployment
Deploy the application services:
```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml
```

### 4. Horizontal Pod Autoscaling (HPA)
Enable automatic scaling:
```bash
kubectl apply -f k8s/backend-hpa.yaml
kubectl apply -f k8s/frontend-hpa.yaml
```

### 5. Access the Application
Get the service URL:
```bash
minikube service frontend-service --url
# or access via node port 30001
```

---

## Verification and Validation

### 1. Docker & Docker Compose
To verify the multi-container setup:
- **Command**: `docker-compose ps`
- **Expected Output**: All three services (`backend`, `frontend`, `mongo`) should be in the `running` state.

### 2. Kubernetes Pods
To verify application scaling and replicas:
- **Command**: `kubectl get pods`
- **Expected Output**: You should see at least 3 replicas for `backend` and `frontend`, plus 1 `mongo` pod.

### 3. Persistent Storage
To verify the database storage:
- **Command**: `kubectl get pvc`
- **Expected Output**: `mongo-pvc` status should be `Bound`.

### 4. Scaling (HPA)
To verify the Horizontal Pod Autoscaler:
- **Command**: `kubectl get hpa`
- **Expected Output**: Shows `backend-hpa` and `frontend-hpa` with MinPods: 2, MaxPods: 5, and Target CPU: 70%.

For a detailed step-by-step verification, refer to [verification_guide.md](./verification_guide.md).
