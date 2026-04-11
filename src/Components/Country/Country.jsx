import React, { useState } from 'react';

const Country = ({ country,handleVisitedCountries, handleVisitedFlag }) => {
    const [visited,setVisited]=useState(false);

    const handleVisited =()=>{
        handleVisitedCountries(country)

        if(visited){
            setVisited(false);
        }
        else{
            setVisited(true);
        }
    }
    return (
        <div className={`rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300 ${visited?"bg-blue-400" :"bg-white "}`}>

            {/* 🔹 Flag */}
            <div className="w-full h-32 bg-gray-100">
                <img
                    src={country.flags.flags?.png}
                    alt={country.flags.flags?.alt}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* 🔹 Content */}
            <div className="p-4 space-y-2">

                {/* Name */}
                <h3 className="text-lg font-bold text-gray-800">
                    {country.name.common}
                </h3>

                {/* 🔥 Left → Right Text */}
                <div className="space-y-2 text-sm text-gray-700">

                    <p>
                        <span className="font-semibold">🏙 Capital: </span>
                        {country.capital.capital?.[0] || "N/A"}
                    </p>

                    <p>
                        <span className="font-semibold">👥 Population: </span>
                        {country.population.population?.toLocaleString()}
                    </p>

                    <p>
                        <span className="font-semibold">📏 Area: </span>
                        {country.area.area?.toLocaleString()} km²
                    </p>

                </div>

                {/* Tag */}
                <div className="text-left">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        country.area.area > 300000
                            ? "bg-green-100 text-green-600"
                            : "bg-blue-100 text-blue-600"
                    }`}>
                        {country.area.area > 300000 ? "🌍 Big Country" : "🌱 Small Country"}
                    </span>
                </div>
               <div className='flex justify-center gap-4'>
                 <button onClick={handleVisited} className={`btn border-none ${visited?"bg-green-600 text-white":"bg-gray-200"}`}>
                    {visited?"visited":"Not Visited"}
                 </button>
                 <button onClick={()=> {handleVisitedFlag(country.flags.flags?.png)}} className='btn'>Flag</button>
               </div>
            </div>
        </div>
    );
};

export default Country;