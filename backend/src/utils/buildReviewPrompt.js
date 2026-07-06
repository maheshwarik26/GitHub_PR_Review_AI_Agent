function buildReviewPrompt(pr, files) {
  const changedFiles = files
    .filter((file) => file.patch)
    .slice(0, 10)
    .map((file) => {
      return `
File: ${file.filename}
Status: ${file.status}
Additions: ${file.additions}
Deletions: ${file.deletions}

Patch:
${file.patch}
`;
    })
    .join("\n---\n");

  return `
You are an experienced code reviewer.

Review this GitHub pull request and return only valid JSON.

PR Title: ${pr.title}
PR Author: ${pr.user.login}
PR State: ${pr.state}

Changed files:
${changedFiles}

Return JSON in this exact shape:
{
  "summary": "Short summary of what this PR changes",
  "riskLevel": "low | medium | high",
  "issues": [
    {
      "type": "bug | security | performance | readability | testing",
      "file": "filename",
      "message": "Clear explanation of the issue",
      "suggestion": "How to improve it"
    }
  ],
  "testSuggestions": [
    "Suggested test case"
  ]
}

Rules:
- Do not invent issues.
- If the PR looks safe, keep issues as an empty array.
- Be practical and beginner-friendly.
- Return only JSON. No markdown.
`;
}

module.exports = buildReviewPrompt;