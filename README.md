# Helping Hands Server

A backend system for helping hands application built with Node.js, Express, and TypeScript.

## 🚀 Features

- TypeScript support
- Express.js framework
- RESTful API endpoints
- Environment configuration
- Error handling middleware
- Development tools integration (ESLint, Prettier, Husky)
- Docker support

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)
- Docker (optional, for containerization)

## 🛠️ Installation

1. Clone the repository:

    ```bash
    git clone [repository-url]
    cd helping_hands_server
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Create a `.env` file in the root directory and add your configuration:
    ```env
    PORT=3000
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=root
    DB_NAME=helping_hands
    JWT_SECRET=your-secret-key
    NODE_ENV=development
    ```

## 🚀 Usage

### Development

Run the server in development mode with hot-reload:

```bash
npm run dev
```

### Production Build

Build the TypeScript code:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

### Other Commands

- Lint the code:

    ```bash
    npm run lint
    ```

- Format the code:
    ```bash
    npm run format
    ```

## 🐳 Docker Support

Build the Docker image:

```bash
docker build -t helping-hands-server .
```

Run the Docker container:

```bash
docker run -p 3000:3000 helping-hands-server
```

## 🌐 API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check endpoint
- `GET /api/hello?name=YourName` - Get a personalized greeting
- `POST /api/echo` - Echo back the request body

## 🧪 Testing

Run tests:

```bash
npm test
```

## 📜 License

ISC

## 👤 Author

Anuranjan Srivastav
