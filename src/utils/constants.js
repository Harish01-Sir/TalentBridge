export const JOBS_API =
  "https://corsproxy.io/?url=https://findwork.dev/api/jobs/";

export const JOBS_HEADERS = {
    Authorization:"Token 2f17f26a6a5c96ae791a6f73f42e5641943bfc81"
}

export const getLogo = (job) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      job.company_name || "Company"
    )}&background=10B981&color=fff`;
  };

export const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);

  const days = Math.floor(seconds / (3600 * 24));
  if (days > 0) return `${days} days ago`;

  const hours = Math.floor(seconds / 3600);
  if (hours > 0) return `${hours} hours ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes > 0) return `${minutes} minutes ago`;

  return "Just now";
};