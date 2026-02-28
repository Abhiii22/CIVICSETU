module.exports = (desc) => {
  const text = desc.toLowerCase();
  if (text.includes("garbage")) return "Sanitation";
  if (text.includes("road")) return "Infrastructure";
  if (text.includes("water")) return "Water";
  return "General";
};