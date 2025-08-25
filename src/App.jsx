// import axios from "axios";
// import React, { useState } from "react";
// import Answers from "./Components/Answers";

// const App = () => {
//   const [question, setQuestion] = useState("");
//   const [result, setResult] = useState([]);
//   const API_URI = import.meta.env.VITE_APP_URI;

//   const handleAskQuestion = async () => {
//     try {
//       const res = await axios.post(`${API_URI}`, {
//         contents: [
//           {
//             parts: [
//               {
//                 text: question,
//               },
//             ],
//           },
//         ],
//       });
//       let dataString = res?.data?.candidates?.[0]?.content?.parts?.[0]?.text;
//       dataString = dataString.split("* ");
//       dataString = dataString.map((item) => item.trim());
//       if (dataString) {
//         setResult([
//           ...result,
//           { type: "q", text: question },
//           { type: "a", text: dataString },
//         ]);
//         setQuestion("");
//       }
//     } catch (error) {
//       throw new Error("API is not working");
//     }
//   };
//   return (
//     <div className="grid grid-cols-5 h-screen text-center">
//       <div className="col-span-1 bg-zinc-800"></div>
//       <div className="col-span-4 p-10">
//         <div className="container h-110 mb-5">
//           <div className="text-zinc-300 max-h-[400px] overflow-y-auto pr-2">
//             <ul>
//               {result.map((item, index) =>
//                 <div key={index + Math.random()} className="item.type == 'q' ? 'text-right' : 'text-left'">
//                   {item.type === "q" ? (
//                     <li
//                       key={index + Math.random()}
//                       className="text-right mb-2  rounded-tl-3xl rounded-br-3xl rounded-bl-3xl"
//                     >
//                       <span className="bg-zinc-600 p-2 rounded-xl text-white inline-block">
//                         {item.text}
//                       </span>
//                     </li>
//                   ) : (
//                     <li
//                       key={index + Math.random()}
//                       className="text-left mb-2"
//                     >
//                       <Answers
//                         ans={item.text}
//                         totalResult={result.length}
//                         index={index} 
//                         type={item.type}
//                       />
//                     </li>
//                   )}
//                 </div>
//               )}
//             </ul>
//           </div>
//         </div>

//         <div className="bg-zinc-800 w-1/2 p-1 pr-5 text-white m-auto rounded-4xl border border-zinc-700 flex h-16">
//           <input
//             type="text"
//             value={question}
//             onChange={(event) => setQuestion(event.target.value)}
//             className="w-full h-full p-3 outline-none"
//             placeholder="Ask me anything"
//           />
//           <button onClick={handleAskQuestion}>Ask</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;


// import axios from "axios";
// import React, { useState, useEffect, useRef } from "react";
// import Answers from "./Components/Answers";

// const App = () => {
//   const [question, setQuestion] = useState("");
//   const [result, setResult] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const API_URI = import.meta.env.VITE_APP_URI;
//   const bottomRef = useRef(null);

//   const handleAskQuestion = async () => {
//     if (!question.trim()) return;

//     setLoading(true);

//     const updatedHistory = [...result, { type: "q", text: question }];
//     setResult(updatedHistory);
//     setQuestion("");

//     try {
//       const res = await axios.post(`${API_URI}`, {
//         contents: [
//           {
//             parts: [
//               {
//                 text: question,
//               },
//             ],
//           },
//         ],
//       });

//       let dataString = res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
//       dataString = dataString.split("* ").map((item) => item.trim());

//       setResult((prev) => [...prev, { type: "a", text: dataString }]);
//     } catch (error) {
//       setResult((prev) => [
//         ...prev,
//         { type: "a", text: ["❌ Something went wrong. Please try again."] },
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [result]);

//   return (
//     <div className="flex flex-col h-screen bg-zinc-900 text-white font-sans">
//       {/* Header */}
//       <header className="p-4 bg-zinc-800 shadow-md text-center text-xl font-semibold">
//         ChatGPT Clone
//       </header>

//       {/* Chat Window */}
//       <main className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">
//         <ul className="space-y-4 max-w-3xl mx-auto">
//           {result.map((item, index) => (
//             <li
//               key={index}
//               className={`flex ${
//                 item.type === "q" ? "justify-end" : "justify-start"
//               }`}
//             >
//               <div
//                 className={`p-3 rounded-lg max-w-[80%] whitespace-pre-wrap ${
//                   item.type === "q"
//                     ? "bg-green-600 text-white rounded-br-none"
//                     : "bg-zinc-700 text-zinc-100 rounded-bl-none"
//                 }`}
//               >
//                 {item.type === "a" ? (
//                   <Answers
//                     ans={item.text}
//                     totalResult={result.length}
//                     index={index}
//                   />
//                 ) : (
//                   item.text
//                 )}
//               </div>
//             </li>
//           ))}
//           {loading && (
//             <li className="flex justify-start">
//               <div className="p-3 rounded-lg bg-zinc-700 text-zinc-300 max-w-[80%] animate-pulse">
//                 Typing...
//               </div>
//             </li>
//           )}
//           <div ref={bottomRef} />
//         </ul>
//       </main>

//       {/* Input Area */}
//       <footer className="p-4 bg-zinc-800 border-t border-zinc-700">
//         <div className="max-w-3xl mx-auto flex items-center gap-2">
//           <input
//             type="text"
//             value={question}
//             onChange={(e) => setQuestion(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter" && !e.shiftKey) {
//                 handleAskQuestion();
//               }
//             }}
//             className="flex-1 p-3 rounded-xl bg-zinc-700 text-white placeholder-zinc-400 outline-none"
//             placeholder="Ask me anything..."
//           />
//           <button
//             onClick={handleAskQuestion}
//             className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl font-medium"
//           >
//             Send
//           </button>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default App;

import axios from "axios";
import React, { useState, useEffect, useRef } from "react";
import Answers from "./Components/Answers";

const App = () => {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const API_URI = import.meta.env.VITE_APP_URI;
  const bottomRef = useRef(null);

  const handleAskQuestion = async () => {
    if (!question.trim()) return;

    const newResult = [...result, { type: "q", text: question }];
    setResult(newResult);
    setQuestion("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_URI}`, {
        contents: [
          {
            parts: [{ text: question }],
          },
        ],
      });

      let dataString = res?.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      dataString = dataString.split("* ").map((item) => item.trim());

      setResult([...newResult, { type: "a", text: dataString }]);
    } catch (error) {
      setResult([
        ...newResult,
        { type: "a", text: ["⚠️ Error: Unable to get response from the server."] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [result, loading]);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-zinc-900 to-zinc-800 text-white font-sans">
      {/* Header */}
      <header className="p-4 text-center bg-zinc-900 shadow-md text-2xl font-bold tracking-wide text-green-400 border-b border-zinc-700">
        AI Assistant 🤖
      </header>

      {/* Chat Window */}
      <main className="flex-1 overflow-y-auto px-4 py-6 custom-scrollbar">
        <ul className="space-y-5 max-w-3xl mx-auto">
          {result.map((item, index) => (
            <li
              key={index}
              className={`flex ${
                item.type === "q" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-3 rounded-xl shadow-md transition-all duration-300 text-sm md:text-base max-w-[80%] ${
                  item.type === "q"
                    ? "bg-green-600 text-white rounded-br-none hover:scale-[1.02]"
                    : "bg-zinc-700 text-zinc-100 rounded-bl-none hover:scale-[1.02]"
                }`}
              >
                {item.type === "a" ? (
                  <Answers
                    ans={item.text}
                    totalResult={result.length}
                    index={index}
                  />
                ) : (
                  item.text
                )}
              </div>
            </li>
          ))}
          {loading && (
            <li className="flex justify-start">
              <div className="px-4 py-3 rounded-xl bg-zinc-700 text-zinc-300 animate-pulse max-w-[80%] shadow-inner">
                Typing<span className="animate-bounce">...</span>
              </div>
            </li>
          )}
          <div ref={bottomRef} />
        </ul>
      </main>

      {/* Input Area */}
      <footer className="p-5 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto flex items-center gap-3 bg-zinc-800 border border-zinc-700 rounded-full px-5 py-3 shadow-lg transition-all duration-300 focus-within:ring-2 focus-within:ring-gray-500">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleAskQuestion();
              }
            }}
            className="flex-1 bg-transparent text-white placeholder-zinc-400 outline-none text-sm md:text-base"
            placeholder="Type your message here..."
          />
          <button
            onClick={handleAskQuestion}
            className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-full font-medium text-white transition-colors duration-300"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;

