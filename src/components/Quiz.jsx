import React, { useState } from 'react';

const quiz = [
  { q:'Which is a fruit?', options:['Ball','Apple','Cat'], a:1 },
  { q:'Which animal says meow?', options:['Dog','Cat','Sun'], a:1 },
  { q:'Which is used to play?', options:['Milk','Ball','Apple'], a:1 }
];

export default function Quiz({ markDone }){
  const [i,setI] = useState(0);
  const [score,setScore] = useState(0);
  function pick(optIndex){
    if(optIndex === quiz[i].a){
      setScore(s=>s+1);
      if(window.speechSynthesis){
        const u = new SpeechSynthesisUtterance('Great');
        u.lang = 'en-US';
        window.speechSynthesis.speak(u);
      }
    } else {
      if(window.speechSynthesis){
        const u = new SpeechSynthesisUtterance('Try again');
        u.lang = 'en-US';
        window.speechSynthesis.speak(u);
      }
    }
    if(markDone) markDone();
    const next = i + 1;
    if(next < quiz.length) setI(next);
    else {
      alert(`Quiz complete — score ${score + (optIndex===quiz[i].a?1:0)}/${quiz.length}`);
      setI(0); setScore(0);
    }
  }
  return (
    <div style={{padding:20}}>
      <div style={{background:'#fff', borderRadius:10, padding:18, width:'80%'}}>
        <h3>{quiz[i].q}</h3>
        {quiz[i].options.map((opt,ix)=>(
          <div key={ix} style={{margin:'10px 0'}}>
            <button onClick={()=>pick(ix)}>{opt}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
