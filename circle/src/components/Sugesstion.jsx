import React, { useState, useEffect } from "react";
import { apiserivce } from "../services/apiservices";

export default function Suggestion() {
  const [suggestions, setSuggestions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(5);

  // Fetch data from API
  const fetchSuggestions = async () => {
    try {
     const response = await apiserivce.followsuggest();
console.log("RESPONSE:", response);


      
      setSuggestions(response.data.suggestions);

    } catch (error) {
      console.error("Error fetching suggestions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  // Filter logic
  const filteredSuggestions = suggestions.filter((user) =>
    user.name?.toLowerCase().includes(search.toLowerCase()) ||
    user.username?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-2xl  p-4 bg-white rounded-lg shadow">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-user-group text-blue-600"></i>
          <span className="text-gray-900 font-bold">
            Suggested Friends
          </span>
        </div>

        <div className="bg-gray-100 px-2 py-1 rounded-full text-xs font-bold">
          {filteredSuggestions.length}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <i className="fa-solid fa-magnifying-glass absolute left-3 top-3 text-gray-400"></i>
        <input
          type="text"
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none"
          placeholder="Search friends..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      <div className="space-y-4">
        {loading ? (
          <p>Loading...</p>
        ) : (
          filteredSuggestions.slice(0, limit).map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between  border border-gray-100 rounded-2xl"
            >
              <div className="flex items-center gap-3">
                <img
                  src={user.photo || "default-avatar.png"}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-bold text-sm text-gray-800">
                    {user.name}
                  </h4>

                  <p className="text-xs text-gray-500">
                    @{user.username || "no-username"}
                  </p>

                  <p className="text-[10px] text-gray-400 bg-gray-100 w-fit px-2 py-0.5 rounded-full mt-1">
                    {user.followersCount || 0} followers
                  </p>
                </div>
              </div>

              <button className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-100 transition">
                <i className="fa-solid fa-user-plus mr-1"></i> Follow
              </button>
            </div>
          ))
        )}
      </div>

    {limit < filteredSuggestions.length ? (
  <button
    onClick={() => setLimit(prev => prev + 5)}
    className="w-full text-center py-3 text-blue-900 font-bold mt-2 hover:bg-gray-50 rounded-lg"
  >
    View more
  </button>
) : (
  limit > 5 && (
    <button
      onClick={() => setLimit(5)}
      className="w-full text-center py-3 text-red-600 font-bold mt-2 hover:bg-gray-50 rounded-lg"
    >
      View less
    </button>
  )
)}


    </div>
  );
}