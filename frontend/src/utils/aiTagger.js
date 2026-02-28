export function aiTagger(text) {
  const lower = text.toLowerCase();

  if (lower.includes("road") || lower.includes("pothole"))
    return "Infrastructure";

  if (lower.includes("water"))
    return "Water Supply";

  if (lower.includes("electric"))
    return "Electricity";

  if (lower.includes("garbage"))
    return "Sanitation";

  return "General Civic Issue";
}