# Backend Application

This is a production-ready Node.js application that utilizes Express and Nodemailer for sending emails.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Routes](#routes)
- [License](#license)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd backend-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables.

## Usage

To start the application, run:
```
npm start
```

The application will be running on `http://localhost:3000`.

## Configuration

The email configuration can be found in `src/config/email.js`. Make sure to update the SMTP settings and credentials in your `.env` file.

## Routes

The application has the following routes:

- `POST /send-email`: Sends an email using the Mailer service.

## License

This project is licensed under the MIT License.