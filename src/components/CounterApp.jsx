//-------------------------------------Basic--------------------------------------------------------------------------

import React, { useState } from "react";

const CounterApp = () => {
  let [count, setDisplayCount] = useState(0);

  return (
    <>
      <div>
        <h1>Count:{count}</h1>
      </div>
      <div>
        <button onClick={() => setDisplayCount((count -= 1))}>-</button>
        <button onClick={() => setDisplayCount((count += 1))}>+</button>
        <button onClick={() => setDisplayCount(0)}>reset</button>
      </div>
    </>
  );
};

export default CounterApp;

//---------------------------------------------------------------------------------
// imports: useState etc...

// import { useState } from "react";

// const CounterApp = () => {
//   const [display, setDisplay] = useState(0);

//   let count = display;
//   const handleClick = (key) => {
//     if (key === "plus") {
//       count = count + 1;
//       setDisplay(count);
//       console.log("plus button pressed", count);
//     } else {

//       if (!key) {
//         count = 0;
//         setDisplay(count);
//       } else {
//         {
//           count > 0 ? (count = count - 1) : 0;
//         }
//         console.log("minus button pressed", count);
//         setDisplay(count);
//       }
//     }
//     // console.log(count);
//   };

//   return (
//     <>
//       <div>
//         <h1>Count:{display}</h1>
//       </div>
//       <div>
//         <button onClick={() => handleClick("minus")}>-</button>
//         <button onClick={() => handleClick("plus")}>+</button>
//         <button onClick={() => handleClick()}>reset</button>
//       </div>
//     </>
//   );
// };
// export default CounterApp;
