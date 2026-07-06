function parseGitHubPrUrl(prUrl) {
  const regex = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)$/;
  const match = prUrl.match(regex);

  if (!match) {
    return null;
  }

  return {
    owner: match[1],
    repo: match[2],
    pullNumber: match[3],
  };
}

module.exports = parseGitHubPrUrl;