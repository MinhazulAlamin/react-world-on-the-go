import React, { useState } from 'react';
import './Country.css';

const Country = ({country, handleVisitedCountries, handleVisitedFlag }) => {
    const [Visited, setVisited] = useState(false);
    // console.log(country.area.area)
    // console.log(handleVisitedCountries);
    const handleVisited = () => {
        // Basic System
        // if(Visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }

        // Second System
        // setVisited(Visited ? false : true)

        // Third System
        setVisited(!Visited);
        handleVisitedCountries(country);
    }

    return (
        <div className={`country ${Visited && 'country-visited'}` }>
        {/* <div className={`country ${Visited && 'country-visited'  : 'country-not-visited'}` }> */}
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : 'Small Country'}</p>
            <button onClick={handleVisited}>
                {Visited ? 'Visited' : 'Not Visited'}
            </button>
            <button onClick={() => { handleVisitedFlag(country?.flags?.flags?.png) }}>Add Visited Flag</button>
        </div>
    );
};

export default Country;