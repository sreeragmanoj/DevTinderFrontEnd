import { useState, useEffect } from "react";
import axios from "axios"

export default function CitySearch({ onSelect }) {
    const [query, setQuery] = useState('')
    const [suggestions, setSuggestions] = useState([])
    let timer

    useEffect(() => {
      clearTimeout(timer)
        timer = setTimeout(() => {
            if (query.length > 2) fetchCities(query)
        }, 1000)
        return () => clearTimeout(timer)
    }, [query])

    async function fetchCities (namePrefix) {
        try{
            const res = await axios.get("http://localhost:3333/cities",{
                params: {namePrefix}
            })
            setSuggestions(res.data)
        } catch (err) {
            console.log(err)
        }
    }

    function handleSelect(city) {
        setQuery(city.name)
        setSuggestions("")
        onSelect(city)
    }
    return (
        <div className="relative w-64">
      <input
        type="text"
        className="border p-2 w-full rounded"
        placeholder="Start typing your city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {suggestions.length > 0 && (
        <ul className="absolute w-full bg-white border rounded shadow">
          {suggestions.map((city) => (
            <li
              key={city.name}
              className="p-2 hover:bg-gray-200 cursor-pointer"
              onClick={() => handleSelect(city)}
            >
              {city.name}, {city.region}
            </li>
          ))}
        </ul>
      )}
    </div>
    )
}