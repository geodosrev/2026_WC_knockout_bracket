"use client";

import { useEffect, useState } from "react";
import KnockoutBracket from "./components/KnockoutBracket";
import { type Winners } from "./lib/bracket";

const STORAGE_KEY = "wc2026-knockout-bracket";

type State = {
  winners: Winners;
  name: string;
};

const defaultState: State = {
  winners: {},
  name: "",
};

function loadState(): State {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<State>;
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

function saveState(state: State) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors (e.g. private mode)
  }
}

export default function Home() {
  const [state, setState] = useState<State>(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = loadState();
    if (saved !== defaultState) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(saved);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveState(state);
    }
  }, [state, isLoaded]);

  const handleSelectWinner = (matchId: string, winnerCode: string) => {
    setState((prev) => {
      const current = prev.winners[matchId];
      return {
        ...prev,
        winners: {
          ...prev.winners,
          [matchId]: current === winnerCode ? null : winnerCode,
        },
      };
    });
  };

  const handleUpdateName = (value: string) => {
    setState((prev) => ({ ...prev, name: value }));
  };

  const handleReset = () => {
    setState(defaultState);
  };

  return (
    <div className="min-h-full bg-background px-4 py-6 text-foreground">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">
            2026 FIFA World Cup Knockout Bracket
          </h1>
          <p className="mt-1 text-zinc-600">
            Pick your projected winners from the Round of 32 through the Final and third-place playoff.
          </p>
        </header>
        <KnockoutBracket
          winners={state.winners}
          name={state.name}
          onSelectWinner={handleSelectWinner}
          onUpdateName={handleUpdateName}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}
