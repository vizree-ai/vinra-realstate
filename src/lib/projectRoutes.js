export const projectRoutes = {
  "vinra kbr prime": "/kbr-prime",
  "vinra bmr velverde": "/BMR_velverde",
  "under the stars": "/under-the-stars",
  "vinra under the stars": "/under-the-stars",
};

export function getProjectLink(item) {
  const title = item?.title?.toLowerCase().trim();
  return projectRoutes[title] || item?.link || "#";
}
