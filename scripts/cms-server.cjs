
const http = require("http");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { execFile } = require("child_process");

const GH_PATH = "C:\\Program Files\\GitHub CLI\\gh.exe";

const HOST = "127.0.0.1";
const PORT = 4179;
const ROOT = path.resolve(__dirname, "..");

const ALLOWED_ORIGIN = "http://localhost:5173";
const EXPECTED_GITHUB_USER = "intjodyssey";
const EXPECTED_REMOTE =
  "https://github.com/intjodyssey/study-hub-website.git";

const SESSION_TOKEN = crypto.randomBytes(32).toString("hex");

// Only these directories can be modified through CMS.
const ALLOWED_PREFIXES = [
  "src/data/",
  "src/content/",
  "public/media/",
];

// Existing Markdown chapter directories are explicitly supported.
const ALLOWED_TEXT_EXTENSIONS = [
  ".ts",
  ".tsx",
  ".json",
  ".md",
  ".mdx",
];

const MAX_BODY_SIZE = 5 * 1024 * 1024;

// Tracks only files successfully saved through this running CMS server.
const pendingFiles = new Set();

function send(res, status, data) {
  if (res.headersSent) return;

  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-CMS-Token",
    Vary: "Origin",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });

  res.end(JSON.stringify(data));
}

function run(command, args, cwd = ROOT) {
  return new Promise((resolve, reject) => {
    execFile(
      command,
      args,
      {
        cwd,
        timeout: 120000,
        maxBuffer: 10 * 1024 * 1024,
        windowsHide: true,
      },
      (error, stdout, stderr) => {
        if (error) {
          reject(new Error(stderr.trim() || error.message));
          return;
        }

        resolve(stdout.trim());
      }
    );
  });
}

function checkHost(req) {
  const host = req.headers.host;

  return (
    host === `${HOST}:${PORT}` ||
    host === `localhost:${PORT}`
  );
}

function checkOrigin(req) {
  return req.headers.origin === ALLOWED_ORIGIN;
}

function checkSession(req) {
  const token = req.headers["x-cms-token"];

  if (typeof token !== "string") {
    return false;
  }

  const supplied = Buffer.from(token);
  const expected = Buffer.from(SESSION_TOKEN);

  if (supplied.length !== expected.length) {
    return false;
  }

  return crypto.timingSafeEqual(supplied, expected);
}

async function verifyGitHubAccount() {
  const account = await run(GH_PATH, [
    "api",
    "user",
    "--jq",
    ".login",
  ]);

  if (
    account.toLowerCase() !==
    EXPECTED_GITHUB_USER.toLowerCase()
  ) {
    throw new Error(
      `GitHub account mismatch. Expected ${EXPECTED_GITHUB_USER}.`
    );
  }

  return account;
}

function safeFilePath(relativePath) {
  if (typeof relativePath !== "string") {
    throw new Error("Invalid file path.");
  }

  const normalized = relativePath.replace(/\\/g, "/");

  if (
    normalized.startsWith("/") ||
    normalized.includes("\0") ||
    normalized.includes(":") ||
    normalized.split("/").some(
      (part) =>
        part === ".." ||
        part === "." ||
        part.length === 0
    ) ||
    !ALLOWED_PREFIXES.some(
      (prefix) => normalized.startsWith(prefix)
    )
  ) {
    throw new Error("This file location is not allowed.");
  }

  const extension = path.extname(normalized).toLowerCase();

  if (!ALLOWED_TEXT_EXTENSIONS.includes(extension)) {
    throw new Error(
      "This file type cannot be saved through this endpoint."
    );
  }

  const target = path.resolve(ROOT, normalized);
  const relative = path.relative(ROOT, target);

  if (
    relative.startsWith("..") ||
    path.isAbsolute(relative)
  ) {
    throw new Error("Invalid file location.");
  }

  let current = ROOT;

  for (const part of relative.split(path.sep)) {
    current = path.join(current, part);

    if (fs.existsSync(current)) {
      const stats = fs.lstatSync(current);

      if (stats.isSymbolicLink()) {
        throw new Error("Symbolic links are not allowed.");
      }
    }
  }

  return {
    target,
    relative: normalized,
  };
}

async function ensureFileIsClean(relativePath) {
  const output = await run("git", [
    "status",
    "--porcelain",
    "--untracked-files=all",
    "--",
    relativePath,
  ]);

  if (output) {
    throw new Error(
      `File already has Git changes. Commit or restore it before CMS editing: ${relativePath}`
    );
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    let finished = false;

    req.on("data", (chunk) => {
      if (finished) return;

      body += chunk.toString("utf8");

      if (Buffer.byteLength(body, "utf8") > MAX_BODY_SIZE) {
        finished = true;
        reject(new Error("Request is too large."));
        req.destroy();
      }
    });

    req.on("end", () => {
      if (finished) return;

      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        reject(new Error("Invalid JSON request."));
      }
    });

    req.on("error", (error) => {
      if (!finished) {
        finished = true;
        reject(error);
      }
    });
  });
}

async function verifyRepository() {
  const branch = await run("git", [
    "branch",
    "--show-current",
  ]);

  if (branch !== "main") {
    throw new Error(
      "Publishing is only allowed from the main branch."
    );
  }

  const remote = await run("git", [
    "remote",
    "get-url",
    "origin",
  ]);

  const normalizedRemote = remote
    .replace(/\/$/, "")
    .replace(/\.git$/, "");

  const expectedRemote = EXPECTED_REMOTE
    .replace(/\/$/, "")
    .replace(/\.git$/, "");

  const sshRemote =
    "git@github.com:intjodyssey/study-hub-website";

  if (
    normalizedRemote !== expectedRemote &&
    normalizedRemote !== sshRemote
  ) {
    throw new Error(
      "Git origin does not match the Study Hub repository."
    );
  }
}

async function verifyCleanWorkingTree() {
  const status = await run("git", [
    "status",
    "--porcelain",
    "--untracked-files=all",
  ]);

  if (status) {
    throw new Error(
      "Your Git working tree contains existing changes. Commit or restore them before CMS publishing."
    );
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (!checkHost(req)) {
      send(res, 403, {
        error: "Request host is not allowed.",
      });
      return;
    }

    if (!checkOrigin(req)) {
      send(res, 403, {
        error: "Request origin is not allowed.",
      });
      return;
    }

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, X-CMS-Token",
        Vary: "Origin",
      });

      res.end();
      return;
    }

    const requestUrl = new URL(
      req.url,
      `http://${HOST}:${PORT}`
    );

    if (
      req.method === "GET" &&
      requestUrl.pathname === "/api/health"
    ) {
      send(res, 200, {
        success: true,
        message: "Study Hub CMS server is running.",
      });
      return;
    }

    if (
      req.method === "GET" &&
      requestUrl.pathname === "/api/session"
    ) {
      send(res, 200, {
        success: true,
        token: SESSION_TOKEN,
      });
      return;
    }

    if (
      req.method === "GET" &&
      requestUrl.pathname === "/api/auth"
    ) {
      const account = await verifyGitHubAccount();

      send(res, 200, {
        authenticated: true,
        account,
      });
      return;
    }

    if (!checkSession(req)) {
      send(res, 403, {
        error: "Invalid or missing CMS session token.",
      });
      return;
    }

    if (
      req.method === "POST" &&
      requestUrl.pathname === "/api/save"
    ) {
      await verifyGitHubAccount();

      const body = await readBody(req);

      const file = safeFilePath(body.file);

      if (typeof body.content !== "string") {
        send(res, 400, {
          error: "File content must be text.",
        });
        return;
      }

      if (
        Buffer.byteLength(body.content, "utf8") >
        MAX_BODY_SIZE
      ) {
        send(res, 413, {
          error: "File content is too large.",
        });
        return;
      }

      await ensureFileIsClean(file.relative);

      const directory = path.dirname(file.target);

      fs.mkdirSync(directory, {
        recursive: true,
      });

      // Recheck path components after directory creation.
      const checkedFile = safeFilePath(file.relative);

      fs.writeFileSync(checkedFile.target, body.content, {
        encoding: "utf8",
        flag: "w",
      });

      pendingFiles.add(file.relative);

      send(res, 200, {
        success: true,
        message: "File saved locally and queued for publishing.",
        file: file.relative,
      });

      return;
    }

    if (
      req.method === "POST" &&
      requestUrl.pathname === "/api/publish"
    ) {
      const body = await readBody(req);

      if (body.confirmPublish !== true) {
        send(res, 400, {
          error:
            "Explicit publishing confirmation is required.",
        });
        return;
      }

      if (pendingFiles.size === 0) {
        send(res, 200, {
          success: true,
          message: "No CMS changes to publish.",
        });
        return;
      }

      await verifyGitHubAccount();
      await verifyRepository();

      const stagedBefore = await run("git", [
        "diff",
        "--cached",
        "--name-only",
      ]);

      if (stagedBefore) {
        send(res, 409, {
          error:
            "Your Git staging area already contains staged changes. Commit or unstage them before publishing CMS content.",
        });
        return;
      }

      // Do not publish if unrelated working-tree changes exist.
      await verifyCleanWorkingTree();

      const files = [...pendingFiles].sort();

      for (const file of files) {
        safeFilePath(file);

        await run("git", [
          "add",
          "--",
          file,
        ]);
      }

      const staged = await run("git", [
        "diff",
        "--cached",
        "--name-only",
      ]);

      const stagedFiles = staged
        ? staged.split(/\r?\n/).filter(Boolean).sort()
        : [];

      if (
        stagedFiles.length !== files.length ||
        stagedFiles.some(
          (file, index) => file !== files[index]
        )
      ) {
        await run("git", [
          "reset",
          "--",
          ...stagedFiles,
        ]);

        throw new Error(
          "Staged files did not match the CMS publishing queue."
        );
      }

      await run("git", [
        "commit",
        "-m",
        "Update Study Hub CMS content",
      ]);

      await run("git", [
        "push",
        "origin",
        "main",
      ]);

      pendingFiles.clear();

      send(res, 200, {
        success: true,
        publishedFiles: files,
        message:
          "CMS changes pushed to GitHub. GitHub Pages deployment may take a few minutes.",
      });

      return;
    }

    send(res, 404, {
      error: "Endpoint not found.",
    });
  } catch (error) {
    console.error(
      "CMS server error:",
      error.message
    );

    send(res, 500, {
      error: error.message || "Unexpected server error.",
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log("--------------------------------------");
  console.log("Study Hub CMS Local Server");
  console.log(`Address: http://${HOST}:${PORT}`);
  console.log("GitHub account: intjodyssey");
  console.log("Session protection: enabled");
  console.log("CMS file-specific publishing: enabled");
  console.log("--------------------------------------");
});

server.on("error", (error) => {
  console.error(
    "CMS server failed to start:",
    error.message
  );
});
