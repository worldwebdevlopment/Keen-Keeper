import { useEffect, useState } from "react";
import TimelineEntry from "../components/TimelineEntry";

const Timeline = () => {
  const [entries, setEntries] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("timeline") || "[]");
    setEntries(data);
  }, []);

  const filteredEntries = filter === "All" 
    ? entries 
    : entries.filter(e => e.type === filter);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">Timeline</h1>
        
        <div className="flex gap-2 bg-white p-1 rounded-2xl shadow-sm">
          {["All", "Call", "Text", "Video"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-xl text-sm font-medium transition ${
                filter === f ? "bg-emerald-700 text-white" : "hover:bg-gray-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-20 text-gray-500 text-lg">
            No interactions yet.<br />Go to a friend's page and make a call, text or video call.
          </div>
        ) : (
          filteredEntries.map((entry) => (
            <TimelineEntry key={entry.id} entry={entry} />
          ))
        )}
      </div>
    </div>
  );
};

export default Timeline;