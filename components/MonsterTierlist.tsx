'use client';

import { useState, useMemo } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

type TierListProps = {
  onComplete: () => void;
};

const TIERS = ["S", "A", "B", "C", "D", "E", "F"];
const DRINKS = [
  { id: "original", name: "Original", img: "/monster-original.png" },
  { id: "ultra", name: "Ultra", img: "/monster-ultra.png" },
  { id: "ultra-fiesta", name: "Ultra Red", img: "/monster-ultra-fiesta.png" },
  { id: "lando-norris", name: "Lando Norris", img: "/monster-lando-norris.png" },
  { id: "ultra-violet", name: "Ultra Violet", img: "/monster-ultra-violet.png" },
  { id: "mango-loco", name: "Mango Loco", img: "/monster-mango-loco.png" },
];

export default function MonsterTierList({ onComplete }: TierListProps) {
  const [tiers, setTiers] = useState<Record<string, string[]>>(
    TIERS.reduce((acc, tier) => ({ ...acc, [tier]: [] }), {})
  );
  const [pool, setPool] = useState(DRINKS.map(d => d.id));
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [prevRejectedHash, setPrevRejectedHash] = useState<string | null>(null);

  // Helper: create a hash from current tier order
  const tierHash = useMemo(() => {
    return JSON.stringify({ tiers, pool });
  }, [tiers, pool]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;

    // Remove from source
    if (source.droppableId === "pool") {
      setPool(prev => prev.filter(id => id !== draggableId));
    } else {
      setTiers(prev => ({
        ...prev,
        [source.droppableId]: prev[source.droppableId].filter(id => id !== draggableId),
      }));
    }

    // Add to destination
    if (destination.droppableId === "pool") {
      setPool(prev => [...prev, draggableId]);
    } else {
      setTiers(prev => ({
        ...prev,
        [destination.droppableId]: [...prev[destination.droppableId], draggableId],
      }));
    }
  };

  const handleSubmit = () => {
    if (prevRejectedHash === tierHash) return; // prevent re-submitting same order

    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const accepted = Math.random() > 0.5;
      setResult(accepted ? "✅ Tier list accepted!" : "❌ Tier list rejected!");
      setLoading(false);

      if (accepted) {
        setTimeout(onComplete, 2000);
      } else {
        setPrevRejectedHash(tierHash); // remember rejected order
      }
    }, 1500);
  };

  const getDrinkById = (id: string) => DRINKS.find(d => d.id === id)!;

  return (
    <div className="p-6 text-white max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4 text-center">Rank Monster Energy Flavors</h2>
      <p className="text-center mb-4 text-sm text-gray-300">
        Drag the drinks into your preferred tiers!
      </p>

      <DragDropContext onDragEnd={handleDragEnd}>
        {TIERS.map(tier => (
          <Droppable key={tier} droppableId={tier}>
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="mb-2 p-2 border rounded bg-gray-800 min-h-[64px]"
            >
              {/* Tier label on top */}
              <div className="font-bold mb-2">{tier}</div>
              {/* Draggable container below */}
              <div className="flex gap-2 flex-wrap">
                {tiers[tier].map((id, index) => {
                  const drink = getDrinkById(id);
                  return (
                    <Draggable key={id} draggableId={id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`w-16 h-16 rounded cursor-pointer border bg-green-600 flex items-center justify-center overflow-hidden ${
                            snapshot.isDragging ? "scale-110 shadow-2xl z-10" : ""
                          }`}
                          style={{ ...provided.draggableProps.style, margin: "0 4px 4px 0" }}
                        >
                          <img
                            src={drink.img}
                            alt={drink.name}
                            className="object-contain w-full h-full"
                          />
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            </div>
          )}
        </Droppable>
        ))}

        <Droppable droppableId="pool" direction="horizontal">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="flex gap-2 flex-wrap p-2 mt-4 border rounded bg-gray-700"
            >
              {pool.map((id, index) => {
                const drink = getDrinkById(id);
                return (
                  <Draggable key={id} draggableId={id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`w-16 h-16 rounded cursor-pointer border bg-green-600 flex items-center justify-center overflow-hidden ${
                          snapshot.isDragging ? "scale-110 shadow-2xl z-10" : ""
                        }`}
                      >
                        <img src={drink.img} alt={drink.name} className="object-contain w-full h-full" />
                      </div>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <div className="mt-6 text-center">
        <button
          onClick={handleSubmit}
          className={`px-6 py-2 rounded bg-blue-600 hover:bg-blue-700 cursor-pointer ${
            prevRejectedHash === tierHash ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={prevRejectedHash === tierHash || loading}
        >
          {loading ? "Analyzing..." : "Submit Tier List"}
        </button>
        {result && <p className="mt-4 font-bold text-lg">{result}</p>}
      </div>
    </div>
  );
}
