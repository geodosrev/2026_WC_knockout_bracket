export type Team = {
  name: string;
  code: string;
  flag: string;
  fifaRanking: number;
};

export type Round =
  | "Round of 32"
  | "Round of 16"
  | "Quarter-final"
  | "Semi-final"
  | "Final"
  | "Third-place";

export type MatchInfo = {
  date: string;
  venue: string;
};

export type KnockoutMatch = {
  id: string;
  round: Round;
  home: Team | null;
  away: Team | null;
  winner: string | null;
  info?: MatchInfo;
};

export type Bracket = {
  roundOf32: KnockoutMatch[];
  roundOf16: KnockoutMatch[];
  quarterFinals: KnockoutMatch[];
  semiFinals: KnockoutMatch[];
  final: KnockoutMatch;
  thirdPlace: KnockoutMatch;
};

const teams: Record<string, Team> = {
  MEX: { name: "Mexico", code: "MEX", flag: "🇲🇽", fifaRanking: 14 },
  RSA: { name: "South Africa", code: "RSA", flag: "🇿🇦", fifaRanking: 60 },
  CAN: { name: "Canada", code: "CAN", flag: "🇨🇦", fifaRanking: 30 },
  SUI: { name: "Switzerland", code: "SUI", flag: "🇨🇭", fifaRanking: 19 },
  BRA: { name: "Brazil", code: "BRA", flag: "🇧🇷", fifaRanking: 6 },
  MAR: { name: "Morocco", code: "MAR", flag: "🇲🇦", fifaRanking: 7 },
  NED: { name: "Netherlands", code: "NED", flag: "🇳🇱", fifaRanking: 8 },
  JPN: { name: "Japan", code: "JPN", flag: "🇯🇵", fifaRanking: 18 },
  GER: { name: "Germany", code: "GER", flag: "🇩🇪", fifaRanking: 10 },
  PAR: { name: "Paraguay", code: "PAR", flag: "🇵🇾", fifaRanking: 41 },
  CIV: { name: "Ivory Coast", code: "CIV", flag: "🇨🇮", fifaRanking: 33 },
  NOR: { name: "Norway", code: "NOR", flag: "🇳🇴", fifaRanking: 31 },
  FRA: { name: "France", code: "FRA", flag: "🇫🇷", fifaRanking: 3 },
  SWE: { name: "Sweden", code: "SWE", flag: "🇸🇪", fifaRanking: 38 },
  ECU: { name: "Ecuador", code: "ECU", flag: "🇪🇨", fifaRanking: 23 },
  ENG: { name: "England", code: "ENG", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", fifaRanking: 4 },
  COD: { name: "DR Congo", code: "COD", flag: "🇨🇩", fifaRanking: 46 },
  USA: { name: "USA", code: "USA", flag: "🇺🇸", fifaRanking: 17 },
  BIH: { name: "Bosnia & Herzegovina", code: "BIH", flag: "🇧🇦", fifaRanking: 64 },
  BEL: { name: "Belgium", code: "BEL", flag: "🇧🇪", fifaRanking: 9 },
  SEN: { name: "Senegal", code: "SEN", flag: "🇸🇳", fifaRanking: 15 },
  POR: { name: "Portugal", code: "POR", flag: "🇵🇹", fifaRanking: 5 },
  CRO: { name: "Croatia", code: "CRO", flag: "🇭🇷", fifaRanking: 11 },
  ESP: { name: "Spain", code: "ESP", flag: "🇪🇸", fifaRanking: 2 },
  AUT: { name: "Austria", code: "AUT", flag: "🇦🇹", fifaRanking: 24 },
  ARG: { name: "Argentina", code: "ARG", flag: "🇦🇷", fifaRanking: 1 },
  CPV: { name: "Cape Verde", code: "CPV", flag: "🇨🇻", fifaRanking: 67 },
  ALG: { name: "Algeria", code: "ALG", flag: "🇩🇿", fifaRanking: 28 },
  COL: { name: "Colombia", code: "COL", flag: "🇨🇴", fifaRanking: 13 },
  GHA: { name: "Ghana", code: "GHA", flag: "🇬🇭", fifaRanking: 73 },
  AUS: { name: "Australia", code: "AUS", flag: "🇦🇺", fifaRanking: 27 },
  EGY: { name: "Egypt", code: "EGY", flag: "🇪🇬", fifaRanking: 29 },
};

export function getTeam(code: string): Team {
  const team = teams[code];
  if (!team) throw new Error(`Unknown team code: ${code}`);
  return team;
}

export const roundOf32Fixtures: {
  id: string;
  home: string;
  away: string;
  info: MatchInfo;
}[] = [
  { id: "r32-1", home: "RSA", away: "CAN", info: { date: "June 28", venue: "Los Angeles" } },
  { id: "r32-2", home: "GER", away: "PAR", info: { date: "June 29", venue: "Boston" } },
  { id: "r32-3", home: "NED", away: "MAR", info: { date: "June 29", venue: "Monterrey" } },
  { id: "r32-4", home: "BRA", away: "JPN", info: { date: "June 29", venue: "Houston" } },
  { id: "r32-5", home: "FRA", away: "SWE", info: { date: "June 30", venue: "New York" } },
  { id: "r32-6", home: "CIV", away: "NOR", info: { date: "June 30", venue: "Dallas" } },
  { id: "r32-7", home: "MEX", away: "ECU", info: { date: "June 30", venue: "Mexico City" } },
  { id: "r32-8", home: "ENG", away: "COD", info: { date: "July 1", venue: "Atlanta" } },
  { id: "r32-9", home: "USA", away: "BIH", info: { date: "July 1", venue: "San Francisco" } },
  { id: "r32-10", home: "BEL", away: "SEN", info: { date: "July 1", venue: "Seattle" } },
  { id: "r32-11", home: "POR", away: "CRO", info: { date: "July 2", venue: "Toronto" } },
  { id: "r32-12", home: "ESP", away: "AUT", info: { date: "July 2", venue: "Los Angeles" } },
  { id: "r32-13", home: "SUI", away: "ALG", info: { date: "July 2", venue: "Vancouver" } },
  { id: "r32-14", home: "ARG", away: "CPV", info: { date: "July 3", venue: "Miami" } },
  { id: "r32-15", home: "COL", away: "GHA", info: { date: "July 3", venue: "Kansas City" } },
  { id: "r32-16", home: "AUS", away: "EGY", info: { date: "July 3", venue: "Dallas" } },
];

