import React from "react";
import Home from "./assets/pages/Home";
import Card from "./assets/pages/card";

function App(){
  return(
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-indigo-900">
      <Home/>
      <div className="mt-10">
        <Card/>
        </div>

        <h4 className="text-purple-200 text-center mt-20">Surround Yourself with the right minds.</h4>

    </div>
  )
}

export default App;