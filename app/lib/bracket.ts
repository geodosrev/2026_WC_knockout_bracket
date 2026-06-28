import {
  getTeam,
  roundOf32Fixtures,
  type Bracket,
  type KnockoutMatch,
  type Round,
  type Team,
} from "../data/teams";

export type Winners = Record<string, string | null>;

const roundOf16Spec: { id: string; homeSlot: string; awaySlot: string }[] = [
  { id: "r16-1", homeSlot: "W74", awaySlot: "W77" },
  { id: "r16-2", homeSlot: "W73", awaySlot: "W75" },
  { id: "r16-3", homeSlot: "W76", awaySlot: "W78" },
  { id: "r16-4", homeSlot: "W79", awaySlot: "W80" },
  { id: "r16-5", homeSlot: "W83", awaySlot: "W84" },
  { id: "r16-6", homeSlot: "W81", awaySlot: "W82" },
  { id: "r16-7", homeSlot: "W86", awaySlot: "W88" },
  { id: "r16-8", homeSlot: "W85", awaySlot: "W87" },
];

const quarterFinalSpec: { id: string; homeSlot: string; awaySlot: string }[] = [
  { id: "qf-1", homeSlot: "W89", awaySlot: "W90" },
  { id: "qf-2", homeSlot: "W93", awaySlot: "W94" },
  { id: "qf-3", homeSlot: "W91", awaySlot: "W92" },
  { id: "qf-4", homeSlot: "W95", awaySlot: "W96" },
];

const semiFinalSpec: { id: string; homeSlot: string; awaySlot: string }[] = [
  { id: "sf-1", homeSlot: "W97", awaySlot: "W98" },
  { id: "sf-2", homeSlot: "W99", awaySlot: "W100" },
];

const sourceMap: Record<string, string> = {
  W73: "r32-1",
  W74: "r32-2",
  W75: "r32-3",
  W76: "r32-4",
  W77: "r32-5",
  W78: "r32-6",
  W79: "r32-7",
  W80: "r32-8",
  W81: "r32-9",
  W82: "r32-10",
  W83: "r32-11",
  W84: "r32-12",
  W85: "r32-13",
  W86: "r32-14",
  W87: "r32-15",
  W88: "r32-16",
  W89: "r16-1",
  W90: "r16-2",
  W91: "r16-3",
  W92: "r16-4",
  W93: "r16-5",
  W94: "r16-6",
  W95: "r16-7",
  W96: "r16-8",
  W97: "qf-1",
  W98: "qf-2",
  W99: "qf-3",
  W100: "qf-4",
  W101: "sf-1",
  W102: "sf-2",
  RU101: "sf-1",
  RU102: "sf-2",
};

function resolveTeam(
  slot: string,
  matchMap: Map<string, KnockoutMatch>
): Team | null {
  const sourceId = sourceMap[slot];
  if (!sourceId) return null;
  const source = matchMap.get(sourceId);
  if (!source || !source.winner) return null;

  if (!source.home || !source.away) return null;
  const isLoser = slot.startsWith("RU");
  if (isLoser) {
    return source.home.code === source.winner ? source.away : source.home;
  }
  return source.home.code === source.winner ? source.home : source.away;
}

export function buildBracket(winners: Winners): Bracket {
  const roundOf32: KnockoutMatch[] = roundOf32Fixtures.map((fixture) => ({
    id: fixture.id,
    round: "Round of 32" as Round,
    home: getTeam(fixture.home),
    away: getTeam(fixture.away),
    winner: winners[fixture.id] ?? null,
    info: fixture.info,
  }));

  const roundOf16: KnockoutMatch[] = roundOf16Spec.map((spec) => ({
    id: spec.id,
    round: "Round of 16" as Round,
    home: null,
    away: null,
    winner: winners[spec.id] ?? null,
  }));

  const quarterFinals: KnockoutMatch[] = quarterFinalSpec.map((spec) => ({
    id: spec.id,
    round: "Quarter-final" as Round,
    home: null,
    away: null,
    winner: winners[spec.id] ?? null,
  }));

  const semiFinals: KnockoutMatch[] = semiFinalSpec.map((spec) => ({
    id: spec.id,
    round: "Semi-final" as Round,
    home: null,
    away: null,
    winner: winners[spec.id] ?? null,
  }));

  const final: KnockoutMatch = {
    id: "final",
    round: "Final",
    home: null,
    away: null,
    winner: winners["final"] ?? null,
  };

  const thirdPlace: KnockoutMatch = {
    id: "third",
    round: "Third-place",
    home: null,
    away: null,
    winner: winners["third"] ?? null,
  };

  const allMatches = [
    ...roundOf32,
    ...roundOf16,
    ...quarterFinals,
    ...semiFinals,
    final,
    thirdPlace,
  ];
  const matchMap = new Map<string, KnockoutMatch>(allMatches.map((m) => [m.id, m]));

  for (const match of roundOf16) {
    const spec = roundOf16Spec.find((s) => s.id === match.id)!;
    match.home = resolveTeam(spec.homeSlot, matchMap);
    match.away = resolveTeam(spec.awaySlot, matchMap);
  }

  for (const match of quarterFinals) {
    const spec = quarterFinalSpec.find((s) => s.id === match.id)!;
    match.home = resolveTeam(spec.homeSlot, matchMap);
    match.away = resolveTeam(spec.awaySlot, matchMap);
  }

  for (const match of semiFinals) {
    const spec = semiFinalSpec.find((s) => s.id === match.id)!;
    match.home = resolveTeam(spec.homeSlot, matchMap);
    match.away = resolveTeam(spec.awaySlot, matchMap);
  }

  final.home = resolveTeam("W101", matchMap);
  final.away = resolveTeam("W102", matchMap);
  thirdPlace.home = resolveTeam("RU101", matchMap);
  thirdPlace.away = resolveTeam("RU102", matchMap);

  return {
    roundOf32,
    roundOf16,
    quarterFinals,
    semiFinals,
    final,
    thirdPlace,
  };
}

export function isBracketComplete(bracket: Bracket): boolean {
  const matches = [
    ...bracket.roundOf32,
    ...bracket.roundOf16,
    ...bracket.quarterFinals,
    ...bracket.semiFinals,
    bracket.final,
    bracket.thirdPlace,
  ];
  return matches.every((m) => m.home && m.away && m.winner);
}

export function getChampion(bracket: Bracket): Team | null {
  if (!bracket.final.winner || !bracket.final.home || !bracket.final.away)
    return null;
  return bracket.final.home.code === bracket.final.winner
    ? bracket.final.home
    : bracket.final.away;
}

export { type Team };
