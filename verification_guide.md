# Assignment 2 Verification Guide

This guide provides the commands and expected results to verify each task of the assignment.

## TASK 1: Docker Containerization
### Verify Docker Image Build
```bash
# Check if images are created
docker images | grep taskflow
```
**Expected Output:**
List containing `taskflow-backend` and `taskflow-frontend`.

### Verify Local Container Run
```bash
# Run backend locally
docker run -d --name test-backend -p 5000:5000 taskflow-backend
# Check if running
docker ps | grep test-backend
```
**Expected Output:**
A line showing the `test-backend` container with status `Up`.

---

## TASK 2: Multi-Container Setup (Docker Compose)
### Verify Compose Stack
```bash
docker-compose up -d
docker-compose ps
```
**Expected Output:**
```text
NAME                IMAGE               COMMAND                  SERVICE             STATUS              PORTS
taskflow-backend    taskflow-backend    "docker-entrypoint.s…"   backend             running             0.0.0.0:5000->5000/tcp
taskflow-frontend   taskflow-frontend   "/docker-entrypoint…"    frontend            running             0.0.0.0:3000->80/tcp
taskflow-mongo      mongo:6.0           "docker-entrypoint.s…"   mongo               running             0.0.0.0:27017->27017/tcp
```

---

## TASK 3: Kubernetes Deployment
### Verify Pods and Replicas
```bash
kubectl get pods -l app=backend
kubectl get pods -l app=frontend
```
**Expected Output:**
3 pods for each service (backend and frontend) with status `Running`.

---

## TASK 4: Persistent Storage
### Verify PV and PVC
```bash
kubectl get pv mongo-pv
kubectl get pvc mongo-pvc
```
**Expected Output:**
Status `Bound` for both PV and PVC.

### Verify Mount in MongoDB
```bash
kubectl exec -it $(kubectl get pods -l app=mongo -o jsonpath="{.items[0].metadata.name}") -- df -h /data/db
```
**Expected Output:**
Disk usage info showing `/data/db` is mounted.

---

## TASK 5: Application Scaling
### Verify HPA Configuration
```bash
kubectl get hpa
```
**Expected Output:**
```text
NAME           REFERENCE                       TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
backend-hpa    Deployment/backend-deployment   0%/70%    2         5         3          1m
frontend-hpa   Deployment/frontend-deployment  0%/70%    2         5         3          1m
```

---

## TASK 6: Access the Application
### Get Frontend URL (Minikube)
```bash
minikube service frontend-service --url
```
**Expected Output:**
A URL like `http://127.0.0.1:30001` which you can open in your browser.
