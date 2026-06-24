import React from "react";
import characters from "../data/data";

function Card() {
  return (
    <div className="p-10">
      <div className="flex flex-wrap justify-center gap-6">

        {characters.map((char) => (
          <div
            key={char.id}
            className="w-64 h-80 rounded-2xl flex flex-col items-center gap-4 p-5 
            bg-gradient-to-b from-gray-900 via-black to-gray-950 
            shadow-lg shadow-purple-900/30 border border-purple-500/20
            hover:scale-105 transition-transform duration-300"
          >
            {/* Image */}
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-purple-500 shadow-[0_0_12px_purple]">
              <img
                src={char.image}
                alt={char.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name */}
            <h2 className="text-white text-lg font-bold tracking-wide text-center">
              {char.name}
            </h2>

            {/* Description */}
            <h4 className="text-gray-400 text-xs text-center leading-snug">
              {char.desc}
            </h4>

            {/* Category */}
            <span className="text-purple-400 text-xs font-medium px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
             {char.emoji} {char.category}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Card;