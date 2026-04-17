import { Link } from "react-router-dom";

const FriendCard = ({ friend }) => {
  const getStatusStyle = (status) => {
    if (status === "On Track") {
      return "bg-green-100 text-green-700 border border-green-200";
    } else if (status === "Almost Due") {
      return "bg-yellow-100 text-yellow-700 border border-yellow-200";
    } else {
      return "bg-red-100 text-red-700 border border-red-200";
    }
  };

  return (
    <Link to={`/friends/${friend.id}`} className="block">
      <div className="bg-white rounded-3xl shadow hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
        
        <div className="flex justify-center pt-6">
          <img
            src={friend.picture}
            alt={friend.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
          />
        </div>


        <div className="text-center px-5 pb-6">
          <h3 className="font-semibold text-lg mt-4 text-gray-900">{friend.name}</h3>
          <p className="text-gray-500 text-sm">{friend.daysAgo}</p>

          
          <div className="mt-4">
            <span className="inline-block bg-gray-100 text-gray-600 text-xs font-medium px-4 py-1 rounded-full">
              {friend.tag}
            </span>
          </div>

          
          <div className={`mt-4 mx-auto w-fit px-5 py-1.5 text-xs font-semibold rounded-2xl ${getStatusStyle(friend.status)}`}>
            {friend.status}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FriendCard;