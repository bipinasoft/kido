import React, { useState } from 'react';

const cards = [
  { en:'Apple', hi:'सेब', hint:'🍎'},
  { en:'Cat', hi:'बिल्ली', hint:'🐱'},
  { en:'Ball', hi:'गेंद', hint:'⚽'},
  { en:'Sun', hi:'सूरज', hint:'☀️'},
  { en:'Milk', hi:'दूध', hint:'🥛'}
];

export default function Flashcards({ markDone }){
  const [idx,setIdx] = useState(0);
  function next(){
    const nxt = (idx + 1) % cards.length;
    setIdx(nxt);
    if(typeof window !== 'undefined' && window.speechSynthesis){
      const u = new SpeechSynthesisUtterance(cards[nxt].en);
      u.lang = 'en-US';
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    }
    if(markDone) markDone();
  }
  return (
    <div style={{padding:20}}>
      <div style={{background:'#fff', borderRadius:10, padding:18, width:'80%'}}>
        <div style={{fontSize:72}}>{cards[idx].hint}</div>
        <h2>{cards[idx].en}</h2>
        <div style={{color:'#666'}}>हिंदी: {cards[idx].hi}</div>
        <div style={{marginTop:12}}>
          <button onClick={next}>Next →</button>
        </div>
      </div>
    </div>
  );
}
