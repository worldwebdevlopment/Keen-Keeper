import { Phone, MessageCircle, Video } from "lucide-react";

const TimelineEntry = ({ entry }) => {
  const getIcon = () => {
    if (entry.type === "Call") return <Phone className="text-blue-600" size={28} />;
    if (entry.type === "Text") return <MessageCircle className="text-green-600" size={28} />;
    return <Video className="text-purple-600" size={28} />;
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow flex gap-6 items-start">
      <div className="mt-1">{getIcon()}</div>
      <div className="flex-1">
        <div className="flex justify-between">
          <h3 className="font-semibold text-lg">{entry.title}</h3>
          <p className="text-sm text-gray-500">
            {new Date(entry.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TimelineEntry;