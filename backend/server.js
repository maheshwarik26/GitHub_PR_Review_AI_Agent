const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

function parseGitHubPrUrl(prUrl) {
  const regex = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)$/;

  const match = prUrl.match(regex);

  if(!match){
    return null;
  }

  return {
    owner: match[1],
    repo: match[2],
    pullNumber: match[3],
  };
}

app.get("/health", (req,res) => {
  res.json({
    status: "ok",
    message: "Server is running",
  });
});

app.post("/api/parse-pr-url", (req, res) => {
  const { prUrl } = req.body;

  if (!prUrl) {
    return res.status(400).json({
      error: "Pull request URL is required",
    });
  }

  const parsedUrl = parseGitHubPrUrl(prUrl);

  if (!parsedUrl) {
    return res.status(400).json({
      error: "Invalid GitHub pull request URL",
    });
  }

  res.json(parsedUrl);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});