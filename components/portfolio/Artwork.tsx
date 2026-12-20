"use client";
import Image from "next/image";
import { useState } from "react";

const art = [
  ["trucks", "Trucks parked outside a garage at sunset"],
  ["suv", "Two SUVs on a tree-lined street"],
  ["roblox", "Sports cars in a garage"],
];

export function Artwork() {
  const [selected, setSelected] = useState(0);
  const [file, description] = art[selected];
  return (
    <figure className="artwork" aria-label="West Indies game artwork">
      <Image
        key={file}
        unoptimized
        width={768}
        height={432}
        src={"/images/projects/west-indies-" + file + ".png"}
        alt={description}
      />
      <div>
        {art.map(([name, label], index) => (
          <button
            key={name}
            aria-pressed={index === selected}
            aria-label={"Show artwork: " + label}
            onClick={() => setSelected(index)}
          >
            <Image
              unoptimized
              width={192}
              height={108}
              src={"/images/projects/west-indies-" + name + ".png"}
              alt=""
            />
          </button>
        ))}
      </div>
    </figure>
  );
}
