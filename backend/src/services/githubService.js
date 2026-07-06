const axios = require("axios");
const { GITHUB_TOKEN } = require("../config/env");

function getGitHubHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
  };

  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }

  return headers;
}

async function getPullRequestData(owner, repo, pullNumber) {
  const prResponse = await axios.get(
    `https://api.github.com/repos/${owner}/${repo}/pulls/${pullNumber}`,
    {
      headers: getGitHubHeaders(),
    }
  );

  const filesResponse = await axios.get(
    `https://api.github.com/repos/${owner}/${repo}/pulls/${pullNumber}/files`,
    {
      headers: getGitHubHeaders(),
    }
  );

  return {
    pr: prResponse.data,
    files: filesResponse.data,
  };
}

module.exports = {
  getPullRequestData,
};