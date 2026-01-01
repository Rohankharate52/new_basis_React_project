

                                               // heading is not a h1 tag is object

/* 
 <div id ="parent"> 
   <div id ="child"> 
     <h1 > i am h1 tag</h1>
     <h2 > i am h1 </h2>
      </div>

      <div id=child2>
      <h1 > i am tag </h1>
      <h2 > i am tag</h2>
      </div>

 </div>

 Reactlement(Object) => HTML(brower undestadn);

*/
 


import React from "react";
import React from "react-dom";

const parent = React.createElement("div",{ id:"parent"},[
    React.createElement("div",{id:"child"},[
        React.createElement("h1",{},"i am h1 tag"),
        React.createElement("h2",{},"i am h2 tag"),

    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h1",{},"i am h1 tag"),
        React.createElement("h2",{},"i am h2 tag"),

    ]),
]);





  const heading = React.createElement(         // this is  only retern a object to you 
    "h1",                                  // 
    {id: "heading", xyz: "abc"},           // attribut
    "Hello World from react ");                         // children


  const root = ReactDOM.createRoot(document.getElementById("root"));

  root.render(heading);
  