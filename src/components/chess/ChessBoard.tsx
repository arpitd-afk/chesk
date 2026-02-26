"use client";

import { useState, useCallback, useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { Chess, Move } from "chess.js";

interface ChessBoardProps {
  onMove?: (move: Move, fen: string) => void;
  initialFen?: string;
  readOnly?: boolean;
  orientation?: "white" | "black";
}

export default function ChessBoard({
  onMove,
  initialFen = "start",
  readOnly = false,
  orientation = "white",
}: ChessBoardProps) {
  const [game, setGame] = useState(
    new Chess(initialFen === "start" ? undefined : initialFen),
  );

  // Sync with initialFen changes (e.g. when loading a specific lesson/game)
  useEffect(() => {
    if (initialFen === "start") {
      setGame(new Chess());
    } else {
      setGame(new Chess(initialFen));
    }
  }, [initialFen]);

  const makeAMove = useCallback(
    (move: any) => {
      try {
        const gameCopy = new Chess(game.fen());
        const result = gameCopy.move(move);

        if (result) {
          setGame(gameCopy);
          if (onMove) {
            onMove(result, gameCopy.fen());
          }
          return true;
        }
      } catch (e) {
        return false;
      }
      return false;
    },
    [game, onMove],
  );

  function onDrop(sourceSquare: string, targetSquare: string) {
    if (readOnly) return false;

    const move = makeAMove({
      from: sourceSquare,
      to: targetSquare,
      promotion: "q", // always promote to queen for simplicity in basic UI
    });

    return move;
  }

  return (
    <div className="w-full aspect-square max-w-[600px] shadow-2xl shadow-black/50 rounded-lg overflow-hidden border border-slate-700/30">
      <Chessboard
        options={{
          position: game.fen(),
          onPieceDrop: (args: any) =>
            onDrop(args.sourceSquare, args.targetSquare),
          boardOrientation: orientation,
          darkSquareStyle: { backgroundColor: "#2d3748" },
          lightSquareStyle: { backgroundColor: "#718096" },
          animationDurationInMs: 200,
        }}
      />
    </div>
  );
}
