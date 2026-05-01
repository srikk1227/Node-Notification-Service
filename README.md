# Node-Notification-Service

Node-Notification-Service is a Node.js microservice for sending outbound email notifications through AWS SES. It is designed to run separately from your main application and be discovered through a lightweight service-registry pattern.

## Overview

- Exposes an HTTP endpoint to send emails.
- Uses AWS SES as the active email provider.
- Periodically announces itself to a service registry.
- Includes a demo app in `example/` to show service registration and service-to-service calls.

## Project Structure

- `bin/www.js`: service entrypoint and registry heartbeat logic.
- `server/serviceHandler.js`: Express app and `/service` route.
- `server/mailer.js`: email send + failure alert flow.
- `server/mail.js`: builds the SES request payload.
- `config.js` and `config.yml`: runtime configuration.
- `example/app.js`: demo main app + mock service registry.

## Prerequisites

- Node.js
- AWS credentials with SES send permissions

## Configuration

This project reads configuration from both environment variables and `config.yml`.

### Environment Variables

- `APP_URL` (optional): Base URL of the service registry.
  - Default: `http://127.0.0.1:3000`
- `NODE_ENV` (optional): Use `dev` to suppress Slack error webhook alerts.
- `SLACK_WEBHOOK_URL` (optional): Slack incoming webhook for failure alerts.

### `config.yml`

- `application.from_addr`: sender email used for outgoing messages.

## API

### Notification Service Endpoint

- `POST /service`
- Content-Type: `application/json`
- Request body:

```json
{
  "email": "user@example.com",
  "title": "Welcome",
  "body": "Your account was created successfully."
}
```

- Success response: `201`

```json
{
  "message": "Successfully sent email"
}
```

- Error response: `500`

```json
{
  "error": "..."
}
```

## Run Locally

1) Install dependencies:

```bash
npm install
```

2) Start the notification service:

```bash
npm run start
```

3) (Optional) Start the demo app and mock registry:

```bash
node example/app.js
```

## Demo Flow (Optional)

The demo app in `example/app.js` registers this service and forwards simulated user registration events.

Send a `POST` request to `http://127.0.0.1:3000/register`:

```json
{
  "email": "youremail@gmail.com",
  "password": "examplepassword"
}
```

The demo app then calls the notification service internally at `POST /service`.

## Notes

- AWS region is set in code to `us-east-1`.
- Service announcement runs on a recurring interval after startup.
- Some packages in `package.json` are currently not used in the active runtime path.

