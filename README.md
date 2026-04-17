# Node.js REST API

A production-ready Node.js REST API with CI/CD pipeline.

## Features

- Express.js REST API
- Unit tests with Jest
- Docker containerization
- GitHub Actions CI/CD
- Clean folder structure

## Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd nodejs-rest-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Run Locally

Start the development server:
```bash
npm run dev
```

Or run the production server:
```bash
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

- `GET /health` - Health check endpoint
  - Response: `{ "status": "OK" }`

## Testing

Run unit tests:
```bash
npm test
```

## Docker

Build the Docker image:
```bash
docker build -t my-api .
```

Run the container:
```bash
docker run -p 3000:3000 my-api
```

## CI/CD Pipeline

The project includes a GitHub Actions workflow that:
1. Installs dependencies
2. Runs tests
3. Builds the Docker image
4. (Optional) Pushes to Docker Hub

The pipeline triggers on every push to the repository.

To enable Docker Hub push:
1. Set up Docker Hub repository
2. Add `DOCKER_USERNAME` and `DOCKER_PASSWORD` secrets in GitHub repository settings

## Deployment

### Render
1. Connect your GitHub repository to Render
2. Set build command: `npm install`
3. Set start command: `npm start`
4. Set environment variable: `PORT=10000` (or Render's default)

### AWS
1. Use AWS Elastic Beanstalk or ECS
2. Deploy the Docker image
3. Set environment variables as needed

### Railway
1. Connect GitHub repository
2. Railway will auto-detect Node.js
3. Set PORT environment variable if needed

## Environment Variables

- `PORT` - Server port (default: 3000)

## Project Structure

```
├── src/
│   ├── app.js                 # Main application file
│   ├── controllers/
│   │   └── healthController.js # Health endpoint controller
│   └── routes/
│       └── healthRoutes.js    # Health routes
├── tests/
│   └── health.test.js         # Unit tests
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions workflow
├── Dockerfile                 # Docker configuration
├── .dockerignore              # Docker ignore file
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```