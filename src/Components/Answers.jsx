// import React, { useEffect, useState } from "react";
// import { checkHeading, replaceHeading } from "../helper";

// const Answers = ({ ans , index, totalResult}) => {

// const [heading, setHeading] = useState(false)
// const [answer, setAnswer] = useState(ans)

//     useEffect(()=>{
//         if(checkHeading(ans)){
//             setHeading(true)
//             setAnswer(replaceHeading(ans))
//         }
//     }, [])

   
//     return (
//     <div>
// {
//     index == 0 && totalResult > 1 ? <span className="pt-2 text-xl block">{answer}</span> : 
//     heading ? <span className="pt-2 text-lg block">{answer}</span> : 
//     <span className="pl-5">{answer}</span>
// }
           

//        </div>
//     )
// }
// export default Answers

// ./Components/Answers.jsx


import React from "react";
import ReactMarkdown from "react-markdown";

const Answers = ({ ans }) => {
  return (
    <div className="prose prose-invert text-zinc-200 text-sm md:text-base">
      {Array.isArray(ans)
        ? ans.map((item, i) => <ReactMarkdown key={i}>{item}</ReactMarkdown>)
        : <ReactMarkdown>{ans}</ReactMarkdown>}
    </div>
  );
};

export default Answers;
