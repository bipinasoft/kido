import React, { useEffect, useRef } from 'react';

const FRENCH = ['bonjour','merci','fromage','pomme','chat','maison','eau','soleil','souris'];

export default function MouseGame({ onCheese }){
  const canvasRef = useRef(null);
  const stateRef = useRef({
    cols: 20,
    rows: 20,
    cell: 22,
    mouse: [{x:10,y:10}],
    dir: {x:1,y:0},
    cheese: {x:5,y:7},
    speed:8,
    lastMove: 0,
    running:true,
    score:0,
    frenchIndex:0
  });

  useEffect(()=>{
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function randPos(){
      return { x: Math.floor(Math.random()*stateRef.current.cols), y: Math.floor(Math.random()*stateRef.current.rows) };
    }

    function speak(word){
      if(window.speechSynthesis){
        const u = new SpeechSynthesisUtterance(word);
        u.lang = 'fr-FR';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    }

    function keyDown(e){
      const s = stateRef.current;
      if(e.key === 'ArrowUp' && s.dir.y !== 1) s.dir = {x:0,y:-1};
      if(e.key === 'ArrowDown' && s.dir.y !== -1) s.dir = {x:0,y:1};
      if(e.key === 'ArrowLeft' && s.dir.x !== 1) s.dir = {x:-1,y:0};
      if(e.key === 'ArrowRight' && s.dir.x !== -1) s.dir = {x:1,y:0};
      if(e.key.toLowerCase() === 'r'){ // restart
        s.mouse = [{x:10,y:10}]; s.dir = {x:1,y:0}; s.score=0; s.running=true;
      }
    }
    window.addEventListener('keydown', keyDown);

    function update(now){
      const s = stateRef.current;
      const interval = 1000 / s.speed;
      if(now - s.lastMove > interval){
        s.lastMove = now;
        const head = {...s.mouse[0]};
        head.x = (head.x + s.dir.x + s.cols) % s.cols;
        head.y = (head.y + s.dir.y + s.rows) % s.rows;
        s.mouse.unshift(head);
        // eat?
        if(head.x === s.cheese.x && head.y === s.cheese.y){
          s.score += 1;
          if(typeof onCheese === 'function') onCheese();
          // play french word
          const w = FRENCH[s.frenchIndex % FRENCH.length];
          s.frenchIndex++;
          speak(w);
          // respawn
          let p = randPos();
          while(s.mouse.some(m=>m.x===p.x && m.y===p.y)) p = randPos();
          s.cheese = p;
          s.speed = Math.min(14, s.speed + 0.3);
        } else {
          s.mouse.pop();
        }
        // self-collision check
        for(let i=1;i<s.mouse.length;i++){
          if(s.mouse[i].x === head.x && s.mouse[i].y === head.y){
            s.running = false;
            if(window.speechSynthesis){
              const u = new SpeechSynthesisUtterance('Oh no! Try again.');
              u.lang = 'en-US';
              window.speechSynthesis.speak(u);
            }
          }
        }
      }
      render();
      requestAnimationFrame(update);
    }

    function render(){
      const s = stateRef.current;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      // background
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      // grid
      ctx.globalAlpha = 0.06;
      for(let x=0;x<s.cols;x++){
        for(let y=0;y<s.rows;y++){
          ctx.fillRect(x*s.cell + 10, y*s.cell + 10, s.cell-1, s.cell-1);
        }
      }
      ctx.globalAlpha = 1;
      // cheese
      ctx.beginPath();
      const cx = 10 + s.cheese.x * s.cell + s.cell/2;
      const cy = 10 + s.cheese.y * s.cell + s.cell/2;
      ctx.fillStyle = '#FBBF24';
      ctx.arc(cx, cy, s.cell*0.35, 0, Math.PI*2);
      ctx.fill();
      // mouse body (snake)
      for(let i=0;i<s.mouse.length;i++){
        const m = s.mouse[i];
        const x = 10 + m.x * s.cell + s.cell/2;
        const y = 10 + m.y * s.cell + s.cell/2;
        ctx.beginPath();
        const r = s.cell*(0.45 - (i/s.mouse.length)*0.08);
        ctx.ellipse(x,y,r,r*0.85,0,0,Math.PI*2);
        ctx.fillStyle = i===0? '#6b7280' : '#94a3b8';
        ctx.fill();
      }
      ctx.fillStyle = '#111827';
      ctx.font = '16px sans-serif';
      ctx.fillText(`Score: ${s.score}`, 10, s.rows*s.cell + 36);
      if(!s.running){
        ctx.fillStyle = '#b91c1c';
        ctx.font = '28px sans-serif';
        ctx.fillText('Game Over! Press R to restart.', 12, s.rows*s.cell + 70);
      }
    }

    requestAnimationFrame(update);

    return ()=>{
      window.removeEventListener('keydown', keyDown);
    };
  },[onCheese]);

  return <div style={{padding:14}}>
    <div style={{marginBottom:8, color:'#374151'}}>Mouse & Cheese — use Arrow keys. Press R to restart.</div>
    <canvas ref={canvasRef} width={22*20 + 20} height={22*20 + 100} style={{borderRadius:10, boxShadow:'0 8px 20px rgba(2,6,23,0.08)'}} />
  </div>;
}
