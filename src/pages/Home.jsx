import { useEffect, useState } from "react";
import SummaryCards from "../components/SummaryCards";
import FriendCard from "../components/FriendCard";

const Home = () => {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data/friends.json")
      .then((res) => res.json())
      .then((data) => {
        setFriends(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="bg-white py-12 md:py-16 text-center border-b px-4">
        
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Friends to keep close in your life
        </h1>

        <p className="text-gray-600 mt-3 text-sm md:text-lg max-w-2xl mx-auto">
          Your personal space for meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>

        <button className="mt-6 md:mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-6 md:px-8 py-3 rounded-2xl font-medium transition">
          + Add a Friend
        </button>
      </div>

     
      <SummaryCards />

      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12">
        
        <h2 className="text-xl md:text-2xl font-semibold mb-3 md:mb-8 text-gray-800 text-center md:text-left">
          Your Friends
        </h2>

       
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : friends.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No friends found
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {friends.map((friend) => (
              <FriendCard key={friend.id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;