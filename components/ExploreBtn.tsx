"use client";

import Image from "next/image";

const ExploreBtn = () => {
  return (
    <button
      type="button"
      id="explore-btn"
      className="mt-7 mx-auto"
      onClick={() => console.log("button clicked!")}
    >
      <a href="#events">Explore events</a>
      <Image
        src="/icons/arrow-down.svg"
        alt="down arrow"
        width={24}
        height={24}
      />
    </button>
  );
};
export default ExploreBtn;
