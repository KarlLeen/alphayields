/* ALPHAYIELDS — charts.js : trust rings, sparklines, line charts */
function ringHTML(score,size){
  size=size||50;const r=size===50?21:Math.round(size*0.43),c=2*Math.PI*r,mid=size/2;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${mid}" cy="${mid}" r="${r}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="2.5"/>
    <circle class="p" cx="${mid}" cy="${mid}" r="${r}" fill="none" stroke="#A6ED45" stroke-width="2.5" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${c*(1-score/100)}"/>
  </svg><span class="v">${score}</span></div>`;
}
function sparkSVG(h,w,ht){
  w=w||110;ht=ht||30;
  const min=Math.min(...h),max=Math.max(...h),r=max-min||1;
  const pts=h.map((v,i)=>[i*(w/(h.length-1)),(ht-4)-((v-min)/r)*(ht-8)]);
  const d='M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L');
  return `<svg class="spark" viewBox="0 0 ${w} ${ht}"><path class="a" d="${d} L${w},${ht} L0,${ht} Z"/><path d="${d}"/></svg>`;
}
function lineChartSVG(el,hist,label){
  const min=Math.min(...hist)*.96,max=Math.max(...hist)*1.04,r=max-min;
  const pts=hist.map((v,i)=>[40+i*(830/(hist.length-1)),300-((v-min)/r)*250]);
  const d='M'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' L');
  const last=pts[pts.length-1];
  el.innerHTML=`
  <defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
   <stop offset="0" stop-color="#A6ED45" stop-opacity=".16"/><stop offset="1" stop-color="#A6ED45" stop-opacity="0"/></linearGradient></defs>
  ${[0.25,0.5,0.75].map(f=>`<line x1="40" y1="${300-250*f}" x2="870" y2="${300-250*f}" stroke="rgba(243,243,239,.05)"/>`).join('')}
  <path d="${d} L${last[0]},300 L40,300 Z" fill="url(#bg1)"/>
  <path d="${d}" fill="none" stroke="#A6ED45" stroke-width="2"/>
  <circle cx="${last[0]}" cy="${last[1]}" r="4" fill="#A6ED45"><animate attributeName="opacity" values="1;.4;1" dur="1.8s" repeatCount="indefinite"/></circle>
  <text x="40" y="30" fill="rgba(243,243,239,.3)" font-size="11" font-family="monospace" letter-spacing="2">${max.toFixed(1)}%</text>
  <text x="40" y="326" fill="rgba(243,243,239,.3)" font-size="11" font-family="monospace" letter-spacing="2">${min.toFixed(1)}%</text>
  <text x="${last[0]-70}" y="${last[1]-14}" fill="#A6ED45" font-size="12" font-family="monospace">${label}</text>`;
}
