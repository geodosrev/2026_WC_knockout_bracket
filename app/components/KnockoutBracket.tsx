"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  buildBracket,
  getChampion,
  isBracketComplete,
  type Winners,
} from "../lib/bracket";
import { type Bracket, type KnockoutMatch, type Team } from "../data/teams";

type TreeNode = {
  match: KnockoutMatch;
  children?: TreeNode[];
};

function buildLeftHalf(bracket: Bracket): TreeNode {
  return {
    match: bracket.semiFinals[0],
    children: [
      {
        match: bracket.quarterFinals[0],
        children: [
          {
            match: bracket.roundOf16[0],
            children: [
              { match: bracket.roundOf32[1] },
              { match: bracket.roundOf32[4] },
            ],
          },
          {
            match: bracket.roundOf16[1],
            children: [
              { match: bracket.roundOf32[0] },
              { match: bracket.roundOf32[2] },
            ],
          },
        ],
      },
      {
        match: bracket.quarterFinals[1],
        children: [
          {
            match: bracket.roundOf16[4],
            children: [
              { match: bracket.roundOf32[10] },
              { match: bracket.roundOf32[11] },
            ],
          },
          {
            match: bracket.roundOf16[5],
            children: [
              { match: bracket.roundOf32[8] },
              { match: bracket.roundOf32[9] },
            ],
          },
        ],
      },
    ],
  };
}

function buildRightHalf(bracket: Bracket): TreeNode {
  return {
    match: bracket.semiFinals[1],
    children: [
      {
        match: bracket.quarterFinals[2],
        children: [
          {
            match: bracket.roundOf16[2],
            children: [
              { match: bracket.roundOf32[3] },
              { match: bracket.roundOf32[5] },
            ],
          },
          {
            match: bracket.roundOf16[3],
            children: [
              { match: bracket.roundOf32[6] },
              { match: bracket.roundOf32[7] },
            ],
          },
        ],
      },
      {
        match: bracket.quarterFinals[3],
        children: [
          {
            match: bracket.roundOf16[6],
            children: [
              { match: bracket.roundOf32[13] },
              { match: bracket.roundOf32[15] },
            ],
          },
          {
            match: bracket.roundOf16[7],
            children: [
              { match: bracket.roundOf32[12] },
              { match: bracket.roundOf32[14] },
            ],
          },
        ],
      },
    ],
  };
}

function MatchBox({
  match,
  onSelectWinner,
}: {
  match: KnockoutMatch;
  onSelectWinner: (matchId: string, winnerCode: string) => void;
}) {
  const { round, info, home, away, winner } = match;
  const header = info ? `${info.venue} - ${info.date}` : round;

  const rowClass = (team: Team | null) => {
    const isWinner = winner && team?.code === winner;
    const isLoser = winner && team?.code !== winner;
    const base =
      "flex items-center gap-2 px-3 py-1.5 text-sm cursor-pointer transition-colors";
    if (isWinner) return `${base} bg-green-100 font-semibold`;
    if (isLoser) return `${base} text-zinc-400 line-through`;
    return `${base} hover:bg-zinc-100`;
  };

  return (
    <div className="w-40 shrink-0 overflow-hidden rounded border border-zinc-300 bg-white shadow-sm">
      <div className="bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">
        {header}
      </div>
      <div className="divide-y divide-zinc-200">
        <div
          className={rowClass(home)}
          onClick={() => home && onSelectWinner(match.id, home.code)}
        >
          <span className="text-base leading-none">{home?.flag}</span>
          <span className="flex-1 truncate">{home?.name ?? "TBD"}</span>
        </div>
        <div
          className={rowClass(away)}
          onClick={() => away && onSelectWinner(match.id, away.code)}
        >
          <span className="text-base leading-none">{away?.flag}</span>
          <span className="flex-1 truncate">{away?.name ?? "TBD"}</span>
        </div>
      </div>
    </div>
  );
}

function BracketNode({
  node,
  direction,
  onSelectWinner,
}: {
  node: TreeNode;
  direction: "left" | "right";
  onSelectWinner: (matchId: string, winnerCode: string) => void;
}) {
  const hasChildren = node.children && node.children.length > 0;

  if (direction === "left") {
    return (
      <div className="flex items-center">
        {hasChildren && (
          <div className="flex flex-col justify-center border-r border-zinc-300 pr-3">
            {node.children!.map((child, i) => (
              <div key={i} className="flex items-center py-1">
                <BracketNode
                  node={child}
                  direction="left"
                  onSelectWinner={onSelectWinner}
                />
                <div className="h-px w-6 bg-zinc-300" />
              </div>
            ))}
          </div>
        )}
        <div className="h-px w-6 bg-zinc-300" />
        <MatchBox match={node.match} onSelectWinner={onSelectWinner} />
      </div>
    );
  }

  return (
    <div className="flex items-center">
      <MatchBox match={node.match} onSelectWinner={onSelectWinner} />
      <div className="h-px w-6 bg-zinc-300" />
      {hasChildren && (
        <div className="flex flex-col justify-center border-l border-zinc-300 pl-3">
          {node.children!.map((child, i) => (
            <div key={i} className="flex items-center py-1">
              <div className="h-px w-6 bg-zinc-300" />
              <BracketNode
                node={child}
                direction="right"
                onSelectWinner={onSelectWinner}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function safeFileName(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function KnockoutBracket({
  winners,
  name,
  onSelectWinner,
  onUpdateName,
  onReset,
}: {
  winners: Winners;
  name: string;
  onSelectWinner: (matchId: string, winnerCode: string) => void;
  onUpdateName: (value: string) => void;
  onReset: () => void;
}) {
  const bracketRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const bracket = buildBracket(winners);
  const complete = isBracketComplete(bracket);
  const champion = getChampion(bracket);
  const leftHalf = buildLeftHalf(bracket);
  const rightHalf = buildRightHalf(bracket);

  const handleDownload = async () => {
    if (!bracketRef.current || !complete) return;

    const overflowEl = scrollRef.current;
    const bracketEl = bracketRef.current;
    const originalBracketWidth = bracketEl.style.width;
    const originalOverflowClass = overflowEl?.className;

    try {
      // Expand the bracket container so the full tree fits in the captured image.
      bracketEl.style.width = "fit-content";
      if (overflowEl) {
        overflowEl.className = overflowEl.className.replace(
          "overflow-x-auto",
          "overflow-visible"
        );
      }
      await new Promise((resolve) => requestAnimationFrame(resolve));

      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(bracketEl, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      const suffix = name ? `-${safeFileName(name)}` : "";
      link.download = `wc2026-knockout${suffix}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Failed to download bracket", error);
    } finally {
      bracketEl.style.width = originalBracketWidth;
      if (overflowEl && originalOverflowClass) {
        overflowEl.className = originalOverflowClass;
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <button
          onClick={handleDownload}
          disabled={!complete}
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Download PNG
        </button>
        <button
          onClick={onReset}
          className="rounded border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
        >
          Reset
        </button>
      </div>

      {!complete && (
        <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
          Pick a winner for every knockout match to unlock the download button.
        </div>
      )}

      {complete && champion && (
        <div className="rounded-lg bg-green-50 p-4">
          <p className="text-sm font-medium text-green-900">
            Champion:{" "}
            <span className="text-lg font-bold">{champion.flag} {champion.name}</span>
          </p>
        </div>
      )}

      <div
        ref={bracketRef}
        className="rounded-xl bg-white p-4"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-2">
          <div className="flex items-center gap-2">
            <Image
              alt="Dosu"
              src="/dosu-icon.svg"
              width={24}
              height={24}
              unoptimized
              className="h-6 w-6"
              style={{ filter: "brightness(0)" }}
            />
            <Image
              alt="Dosu"
              src="/dosu-wordmark.svg"
              width={60}
              height={20}
              unoptimized
              className="h-5 w-auto"
              style={{ filter: "brightness(0)" }}
            />
          </div>
          <div>
            <label
              htmlFor="bracket-name"
              className="mb-1 block text-sm font-bold text-zinc-700"
            >
              Your name
            </label>
            <input
              id="bracket-name"
              type="text"
              value={name}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Enter your name"
              className="w-full max-w-xs rounded border border-zinc-300 bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>
        {name && (
          <p className="mb-4 text-sm font-medium text-zinc-700">
            Bracket by: <span className="font-semibold">{name}</span>
          </p>
        )}

        <div ref={scrollRef} className="overflow-x-auto pb-4">
          <div className="flex min-w-fit items-center justify-center gap-0">
            <div className="flex items-center">
              <BracketNode
                node={leftHalf}
                direction="left"
                onSelectWinner={onSelectWinner}
              />
              <div className="h-px w-8 bg-zinc-300" />
            </div>
            <div className="flex flex-col items-center gap-3">
              <MatchBox
                match={bracket.final}
                onSelectWinner={onSelectWinner}
              />
              <MatchBox
                match={bracket.thirdPlace}
                onSelectWinner={onSelectWinner}
              />
            </div>
            <div className="flex items-center">
              <div className="h-px w-8 bg-zinc-300" />
              <BracketNode
                node={rightHalf}
                direction="right"
                onSelectWinner={onSelectWinner}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
