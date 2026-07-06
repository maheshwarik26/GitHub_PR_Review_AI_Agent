const express = require("express");
const {
  parsePullRequestUrl,
  reviewPullRequest,
} = require("../controllers/prController");

const router = express.Router();

router.post("/parse-pr-url", parsePullRequestUrl);
router.post("/review-pr", reviewPullRequest);

module.exports = router;