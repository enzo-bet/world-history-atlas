// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  war: { n: "Wars", count: 904, min: 8, person: 0, f: ["Participants", "Location", "Part of"] },
  battle: { n: "Battles, sieges and campaigns", count: 3270, min: 10, person: 0, f: ["Part of", "Location", "Participants"] },
  revolt: { n: "Revolutions, rebellions and coups", count: 636, min: 8, person: 0, f: ["Location", "Part of"] },
  state: { n: "Empires and historical countries", count: 1000, min: 25, person: 0, f: ["Capital", "Government", "Replaced by"] },
  dynasty: { n: "Dynasties and royal houses", count: 419, min: 10, person: 0, f: ["Founded by", "Ruled"] },
  city: { n: "Ancient cities", count: 525, min: 10, person: 0, f: ["Civilisation", "Located in"] },
  period: { n: "Historical periods and ancient cultures", count: 697, min: 10, person: 0, f: ["Followed by", "Part of"] },
  treaty: { n: "Treaties and declarations", count: 1083, min: 8, person: 0, f: ["Signatories", "Signed in"] },
  dark: { n: "Massacres, genocides and assassinations", count: 386, min: 10, person: 0, f: ["Location", "Perpetrator"] },
  plague: { n: "Pandemics and famines", count: 90, min: 5, person: 0, f: ["Location", "Disease"] },
  ruler: { n: "Kings, queens and emperors", count: 1245, min: 30, person: 1, f: ["Position", "Dynasty"] },
  leader: { n: "Military leaders", count: 1044, min: 30, person: 1, f: ["Battles", "Rank"] },
  explorer: { n: "Explorers", count: 726, min: 20, person: 1, f: ["Known for"] },
  revolutionary: { n: "Revolutionaries", count: 215, min: 25, person: 1, f: ["Movement", "Party"] },
  historian: { n: "Historians and archaeologists", count: 1301, min: 25, person: 1, f: ["Notable work", "Field"] }
};
