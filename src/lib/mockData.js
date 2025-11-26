const timeAgoList = ["2h", "5h", "1d", "3d", "1w", "2w"];

function randomTimeAgo() {
  return timeAgoList[Math.floor(Math.random() * timeAgoList.length)];
}

function randomMetrics() {
  return {
    likes: Math.floor(Math.random() * 200),
    comments: Math.floor(Math.random() * 100),
    reposts: Math.floor(Math.random() * 80),
  };
}

export { randomMetrics, randomTimeAgo };
