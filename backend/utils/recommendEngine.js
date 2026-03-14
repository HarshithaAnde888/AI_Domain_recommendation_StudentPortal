/**
 * Simple Recommendation Engine
 * Input: program, year, interests
 * Output: list of domain names
 */

const recommendDomains = (program, year, interests) => {
  const recommendations = [];

  // Coding related
  if (interests.includes("coding")) {
    if (program === "BTech") recommendations.push("Web Development", "AI / ML");
    else recommendations.push("Web Development", "Data Science");
  }

  // Design related
  if (interests.includes("design")) {
    recommendations.push("UI/UX Design");
  }

  // Analytics / Math
  if (interests.includes("math")) {
    recommendations.push("Data Science");
    if (program === "BTech") recommendations.push("AI / ML");
  }

  // If no interest given
  if (recommendations.length === 0) {
    recommendations.push("Web Development");
  }

  // Return max 3 unique
  return [...new Set(recommendations)].slice(0, 3);
};

module.exports = recommendDomains;
