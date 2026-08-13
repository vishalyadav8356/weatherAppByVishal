import React from "react";
import Nav from "./components/Nav";
import Home from "./components/Home";

function App() {
  return (
   <div className="min-h-screen w-full bg-black lg:p-4 flex flex-col items-center justify-center">
  <div className=" sm:h-[750px] sm:w-[500px]  md:h-[700px] md:w-[400px] lg:h-[750px] lg:w-[450px] bg-gradient-to-b from-yellow-400 via-blue-400 via-70% via-white to-zinc-400 rounded-3xl shadow-lg overflow-hidden"  >
    <Nav />
    <div className="h-full w-full">
      <Home />
    </div>
  </div>
</div>

  );
}

export default App;
