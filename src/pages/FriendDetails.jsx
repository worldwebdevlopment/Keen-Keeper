import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Phone, MessageCircle, Video, Clock, Archive, Trash2 } from "lucide-react";

const FriendDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [friend, setFriend] = useState(null);

  useEffect(() => {
    fetch("/data/friends.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((f) => f.id === parseInt(id));
        setFriend(found);
      });
  }, [id]);

  const addInteraction = (type) => {
    const entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      type,
      friendName: friend.name,
      title: `${type} with ${friend.name}`,
    };

    const timeline = JSON.parse(localStorage.getItem("timeline") || "[]");
    timeline.unshift(entry);
    localStorage.setItem("timeline", JSON.stringify(timeline));

    toast.success(`${type} logged!`);
  };

  if (!friend) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">

      
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <img
          src={friend.picture}
          alt={friend.name}
          className="w-24 h-24 rounded-full mx-auto object-cover"
        />

        <h2 className="mt-4 text-lg font-semibold">{friend.name}</h2>
        <p className="text-gray-500 text-sm mt-1">{friend.daysAgo}</p>

       
        <div className="mt-6 space-y-3">
          <button
            onClick={() => toast("Snoozed")}
            className="w-full flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50"
          >
            <Clock size={16} /> Snooze 2 Weeks
          </button>

          <button
            onClick={() => toast("Archived")}
            className="w-full flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50"
          >
            <Archive size={16} /> Archive
          </button>

          <button
            onClick={() => {
              toast.error("Deleted");
              navigate("/");
            }}
            className="w-full flex items-center justify-center gap-2 border rounded-lg py-2 text-red-500 hover:bg-red-50"
          >
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      
      <div className="md:col-span-2 space-y-6">

       
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h3 className="text-2xl font-bold">62</h3>
            <p className="text-gray-500 text-sm">Days Since Contact</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h3 className="text-2xl font-bold">30</h3>
            <p className="text-gray-500 text-sm">Goal (Days)</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <h3 className="text-lg font-semibold">Feb 27, 2026</h3>
            <p className="text-gray-500 text-sm">Next Due</p>
          </div>
        </div>

       
        <div className="bg-white p-5 rounded-xl shadow flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Relationship Goal</p>
            <h4 className="font-medium">
              Connect every <span className="font-bold">30 days</span>
            </h4>
          </div>

          <button className="border px-3 py-1 rounded-lg text-sm hover:bg-gray-100">
            Edit
          </button>
        </div>

       
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-600 mb-4">Quick Check-In</h3>

          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => addInteraction("Call")}
              className="flex flex-col items-center gap-2 border rounded-xl py-4 hover:bg-gray-50"
            >
              <Phone size={20} />
              <span className="text-sm">Call</span>
            </button>

            <button
              onClick={() => addInteraction("Text")}
              className="flex flex-col items-center gap-2 border rounded-xl py-4 hover:bg-gray-50"
            >
              <MessageCircle size={20} />
              <span className="text-sm">Text</span>
            </button>

            <button
              onClick={() => addInteraction("Video")}
              className="flex flex-col items-center gap-2 border rounded-xl py-4 hover:bg-gray-50"
            >
              <Video size={20} />
              <span className="text-sm">Video</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FriendDetails;