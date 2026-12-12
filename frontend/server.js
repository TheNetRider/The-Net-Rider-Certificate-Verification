
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distPath = path.join(__dirname, "dist");
const indexPath = path.join(distPath, "index.html");

// Automatically build Vite frontend when the server starts
try {
  console.log("Building React + Vite frontend...");

  execFileSync("npm", ["run", "build"], {
    cwd: __dirname,
    stdio: "inherit"
  });

  console.log("Frontend build completed!");
} catch (error) {
  console.error("Frontend build failed:", error);
  process.exit(1);
}

// Check that production HTML exists
if (!existsSync(indexPath)) {
  console.error("Error: dist/index.html not found!");
  process.exit(1);
}

// Serve frontend files
app.use(express.static(distPath));

// React Router fallback
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return next();
  }

  res.sendFile(indexPath);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`The Net Rider frontend is running on port ${PORT}`);
});
