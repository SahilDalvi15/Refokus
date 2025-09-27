import React from "react";

function Footer() {
  return (
    <div className="w-full">
      <div className="max-w-screen-xl mx-auto py-10 flex gap-32">
        <div className="basis-1/2">
          <h1 className="text-[11.5rem] font-semibold leading-none tracking-tight">
            refokus.
          </h1>
        </div>
        <div className="basis-1/2 flex gap-4">
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500 capitalize">socials</h4>
            {["instagram", "twitter (x?)", "LinkedIn"].map((item, index)=> <a key={index} className="block mt-2 capitalize text-zinc-600">{item}</a>)}
          </div>
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500 capitalize">socials</h4>
            {["instagram", "twitter (x?)", "LinkedIn"].map((item, index)=> <a key={index} className="block mt-2 capitalize text-zinc-600">{item}</a>)}
          </div>
          <div className="basis-1/2 flex flex-col items-end">
            <p className="text-right">Refokus is a pioneering digital agency driven by design and empowered by technology</p>
            <button className="bg-blue-700 rounded-full px-5 py-2 mt-4">Enterprise Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
