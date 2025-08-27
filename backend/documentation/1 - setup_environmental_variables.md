Load environment variables and connect to the database using the following setup:

### 1. Load Environment Variables

Install the `dotenv` package if you haven't already:

```bash
npm install dotenv
```

At the top of your main entry file (e.g., `server.ts`), load the environment variables:

```ts
import { configDotenv } from "dotenv";
configDotenv({ debug: true, encoding: "utf8" });
```

- `configDotenv()` reads the `.env` file and loads its values into `process.env`.
- `debug: true` logs info about loading (e.g., if a variable is overwritten).
- `encoding: "utf8"` ensures the `.env` file is read correctly.

### 2. Define Environment Configuration

Create a clean, typed object to access your environment variables:

```ts
export const ENV = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI,
  NODE_ENV: process.env.NODE_ENV || "development",
  CLERK_PUBLISHABLE_KEY: process.env.CLERK_PUBLISHABLE_KEY,
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
  STREAM_API_KEY: process.env.STREAM_API_KEY,
  STREAM_SECRET_KEY: process.env.STREAM_SECRET_KEY,
  SENTRY_DSN: process.env.SENTRY_DSN,
  INNGEST_EVENT_KEY: process.env.INNGEST_EVENT_KEY,
  INNGEST_SIGNIN_KEY: process.env.INNGEST_SIGNIN_KEY,
};
```

Each value is pulled from `process.env`. Required fields like `MONGO_URI` have no fallback, so make sure they are set in `.env`. Optional or development-safe values (like `PORT` and `NODE_ENV`) include defaults.

### 3. Example .env File

Create a `.env` file in your project root:

```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/myapp
CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxx
STREAM_API_KEY=ak_test_xxxxxxxxx
STREAM_SECRET_KEY=secret_xxxxxxxxx
SENTRY_DSN=https://example@o123456.ingest.sentry.io/123456
INNGEST_EVENT_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx
INNGEST_SIGNIN_KEY=signkey-xvxxxxx
```

### 4. Connect to MongoDB

Use a library like `mongoose` to connect to the database:

```ts
import mongoose from "mongoose";

async function connectDB() {
  try {
    if (!ENV.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    await mongoose.connect(ENV.MONGO_URI);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error);
    process.exit(1);
  }
}

export { connectDB };
```

Call `connectDB()` when your server starts.

### Summary

- Use `dotenv` to load `.env` file values into `process.env`.
- Define `ENV` to safely access and structure environment variables.
- Validate required fields like `MONGO_URI`.
- Connect to MongoDB using `mongoose` and handle connection errors.
