import React from 'react';

export default function ProgressTracker({ stats = { minutes:0, activities:{} } }){
  return (
    <div>
      <div style={{fontSize:13, color:'#111827'}}>Today</div>
      <div style={{fontWeight:700}}>{stats.minutes || 0} minutes</div>
      <div style={{marginTop:8, fontSize:13}}>Activities</div>
      <pre style={{fontSize:12, whiteSpace:'pre-wrap'}}>{JSON.stringify(stats.activities || {}, null, 2)}</pre>
    </div>
  );
}
