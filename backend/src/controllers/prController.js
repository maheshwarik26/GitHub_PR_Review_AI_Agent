
const parseGitHubPrUrl = require("../utils/parseGitHubPrUrl");
const { generateAiReview } = require("../services/aiReviewService");
const { getPullRequestData } = require("../services/githubService");

function parsePullRequestUrl(req, res) {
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
}

async function reviewPullRequest(req, res) {
  try {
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

    const { owner, repo, pullNumber } = parsedUrl;
    const { pr, files } = await getPullRequestData(owner, repo, pullNumber);
    const aiReview = await generateAiReview(pr, files);

    res.json({
      pr: {
        title: pr.title,
        author: pr.user.login,
        state: pr.state,
        url: pr.html_url,
        createdAt: pr.created_at,
        updatedAt: pr.updated_at,
      },
      files: files.map((file) => ({
        filename: file.filename,
        status: file.status,
        additions: file.additions,
        deletions: file.deletions,
        changes: file.changes,
        patch: file.patch,
      })),
      aiReview,
    });
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: "Failed to fetch pull request data from GitHub",
      status: error.response?.status,
      details: error.response?.data?.message || error.message,
    });
  }
}

module.exports = {
  parsePullRequestUrl,
  reviewPullRequest,
};