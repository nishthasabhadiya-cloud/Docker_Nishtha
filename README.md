# Docker Full Stack Application

## Project Overview
This project is a full-stack student registration application built using Node.js, Express, Python, Flask, and Docker.

The frontend collects student information and sends it to the Flask backend. Docker Compose runs both services together.

## Technologies Used
- Python
- Flask
- Node.js
- Express.js
- Docker
- Docker Compose

## Project Structure

```text
Docker_Nishtha/
├── backend/
│   ├── Dockerfile
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── Dockerfile
│   ├── public/
│   │   └── index.html
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── docker-compose.yml
├── .gitignore
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
cd Docker_Nishtha
```

### 2. Build Docker images

```bash
docker compose build
```

### 3. Start the application

```bash
docker compose up
```

### 4. Open the application

Visit:

http://localhost:3000

## Docker Hub Images

Backend:
nishthasabhadiya/flask-backend:v1

Frontend:
nishthasabhadiya/node-frontend:v1

## Application Ports

- Frontend: 3000
- Backend: 5000

## Features

- Student registration form
- Node.js and Express frontend
- Flask backend
- Communication between frontend and backend
- Docker containerization
- Docker Compose integration