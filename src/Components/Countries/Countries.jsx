import React, { use, useState } from 'react';
import Country from '../Country/Country';

const Countries = ({fetchUser}) => {
    const [countriesVisited,setCountriesVisited] = useState([]);
    const [visitedFlag,setVisitedFlag]=useState([]);
    const [search,setSearch]=useState("");

    const handleVisitedCountries = (country)=>{
        const existis = countriesVisited.find(c => c.ccn3 === country.ccn3);

        if(!existis){
            setCountriesVisited([...countriesVisited,country]);
        }
        
    }

    const handleVisitedFlag = (flag)=>{
        if(!visitedFlag.includes(flag)){
            setVisitedFlag([...visitedFlag,flag]);
        }
    }

    const result = use(fetchUser);
    const countries = result.countries;
    const filterCountries = countries.filter(country=>
        country.name.common.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <input 
            type='text'
            value={search}
            placeholder='Search here country'
            onChange={(e)=> setSearch(e.target.value)}
            className='text-center drop-shadow-sm mb-2'></input>

           <h2 className="text-3xl font-bold text-indigo-600 mb-4">Total Countries:{countries.length}</h2>
           <p className='text-3xl font-bold text-indigo-600 mb-4'>Total Visited Countries:{countriesVisited.length}</p>
           <ol className="list-decimal list-inside space-y-1 text-gray-700">
            {countriesVisited.map(country=>
                <li key={country.ccn3}>{country.name.common}</li>
            )}
           </ol>
           <div className='flex gap-4 mt-4 mb-4'>
            {
                visitedFlag.map(flag=><img src={flag} 
                    className="w-20 shadow-md rounded-md hover:scale-105 transition-transform duration-200"/>)
            }
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
             {
            filterCountries.map(country =>
            <Country key={country.ccn3} country={country}
            handleVisitedCountries ={handleVisitedCountries}
             handleVisitedFlag = {handleVisitedFlag}
            >

            </Country>)
           }
           </div>
        </div>
    );
};

export default Countries;