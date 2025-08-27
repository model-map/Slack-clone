# TypeScript + Node.js Development Setup

This document describes how to set up a Node.js project with TypeScript using modern module and target settings (`ESNext` and `NodeNext`), with automatic compilation and live-reload during development.

---

## 1. Initialize Project

Create a new project and install the required tools:

```bash
npm init -y
npm install typescript @types/node --save-dev
npm install nodemon --save-dev
npx tsc --init
```

- `npm init -y` creates a default `package.json`.
- `typescript` enables TypeScript compilation.
- `@types/node` provides TypeScript support for Node.js APIs.
- `nodemon` automatically restarts your server when code changes.
- `tsc --init` generates the initial `tsconfig.json` configuration.

---

## 2. Configure TypeScript

Update `tsconfig.json` with modern Node.js settings:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"]
}
```

Key settings explained:

- `"target": "ESNext"` – Use the latest available JavaScript features.
- `"module": "NodeNext"` – Enables native ES modules in Node.js (`.mjs`, `.mts`, or package `"type": "module"`).
- `"moduleResolution": "NodeNext"` – Ensures imports are resolved correctly under Node.js module rules.
- `"rootDir": "./src"` – Source files are in the `src` folder.
- `"outDir": "./dist"` – Compiled output goes to `dist`.
- `"strict": true` – Enables strong type-checking.
- `"include": ["src"]"` – Only compile files in the `src` directory.

Also, make sure your `package.json` includes:

```json
"type": "module"
```

This tells Node.js to treat `.js` and `.ts` files as ES modules.

---

## 3. Project Structure

After setup, your project should look like this:

```
project-root/
│
├── src/
│   └── index.ts
│
├── dist/              # Generated during build
│
├── package.json
├── tsconfig.json
```

Example `src/index.ts`:

```ts
console.log("Hello from TypeScript with ES modules!");
```

Use `.ts` extensions in imports:

```ts
// Example: importing a module
import { greet } from "./greet.ts";
console.log(greet());
```

TypeScript supports `.ts` extensions in imports when `"allowImportingTsExtensions": true` is set (not required here if using `tsc` only for emit and type checking).

---

## 4. Add NPM Scripts

Add these scripts to `package.json`:

```json
"scripts": {
  "build": "tsc",
  "build:watch": "tsc -w",
  "dev": "nodemon dist/index.js",
  "start": "node dist/index.js"
}
```

- `build` – Compile all TypeScript files once.
- `build:watch` – Watch for changes and recompile automatically.
- `dev` – Run the compiled app with live reload.
- `start` – Start the production version.

---

## 5. Development Workflow

During development, run two commands in separate terminals:

### Step 1: Compile on change

```bash
npm run build:watch
```

This compiles `src/*.ts` to `dist/*.js` every time you save.

### Step 2: Run with auto-restart

```bash
npm run dev
```

`nodemon` watches the `dist` folder and restarts the server when compiled files change.

> This two-process setup ensures your TypeScript is compiled first, then executed with live reload.

---

## 6. Production Deployment

Build and run the compiled app:

```bash
npm run build
npm start
```

Only the `dist` folder is needed in production. Copy it and run `node index.js`.

---

## Optional: Single Command with Concurrently

To run both processes in one terminal, install `concurrently`:

```bash
npm install concurrently --save-dev
```

Update `package.json`:

```json
"scripts": {
  "build": "tsc",
  "build:watch": "tsc -w",
  "dev": "nodemon dist/index.js",
  "start": "node dist/index.js",
  "dev:watch": "concurrently \"npm run build:watch\" \"npm run dev\""
}
```

Now start development with:

```bash
npm run dev:watch
```

---
