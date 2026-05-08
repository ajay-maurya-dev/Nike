import React from "react";
import Navbar from "./Navbar";

const Herosection = () => {
  const name = "STYLE TAKES OVER.";

  return (
    <div className="herosection min-h-screen w-full flex flex-wrap justify-between">
      <Navbar />
      <div className="w-40 bg-white h-full absolute top-0 left-0 opacity-20 text-[#322E2E] flex flex-col justify-center items-center">
        {/* <img src="Nike logo.png" alt="Nike Logo" srcset="" /> */}
        <div className="flex flex-col items-center text-3xl font-bold">
          {name.split("").map((letter, index) => (
            <span key={index}>{letter}</span>
          ))}
        </div>
      </div>
      <div className="text-left flex flex-col justify-center items-start w-full h-full px-10 py-10 md:px-20 lg:px-40 ">
        <h1 className="text-5xl font-bold text-white m-4 ml-4">Welcome to Nike</h1>
        <p className="text-white m-3 text-lg">
          Discover the latest sneakers and apparel from Nike.
        </p>
        <p className="text-3xl ml-4 font-bold text-white">$98</p>
        <button className="mt-6 ml-4 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-blue-300 transition duration-300">
          Shop Now
        </button>

          <img
            src="shoes.png"
            alt="Shoe"
            srcset=""
            width={700}
            className="-rotate-12 slide-bottom  p-2 absolute bottom-52 right-32"
          />
        <div className="flex justify-end items-end flex-row-reverse w-fit">
        </div> 
      </div>
    </div>
  );
};

export default Herosection;
