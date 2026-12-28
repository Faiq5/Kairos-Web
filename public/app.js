const Q=[
 {s:"Fun fact",q:"How many hearts does an octopus have?",o:["One","Two","Three"],a:2,w:"Three! Two pump blood through the gills, and the third pumps it around the rest of the body."},
 {s:"Maths",q:"What is 15% of 80?",o:["10","12","15"],a:1,w:"Split it up: 10% of 80 is 8, and 5% is half of that, 4. Together that makes 12."},
 {s:"English sounds",q:"Which word has the same vowel sound as “sheep”?",o:["ship","seat","shop"],a:1,w:"“Sheep” and “seat” share a long vowel. “Ship” has a shorter, more relaxed one."},
 {s:"Science",q:"Why do you see lightning before you hear thunder?",o:["Light travels much faster than sound","Thunder happens much later","Your eyes are closer to the sky"],a:0,w:"Both start together. Light reaches you almost at once, while sound takes about 3 seconds per kilometre."},
 {s:"Coding",q:"x = 3, then x = x + 2. What is x now?",o:["3","32","5"],a:2,w:"In code, = means “store this value”. The computer works out 3 + 2 and stores 5 in x."}];
const $=id=>document.getElementById(id);let i=0,score=0,last=-1;
const G=[
 ["A new word","“Fernweh” is a German word for the longing to be somewhere far away."],
 ["A space secret","On Venus, one day is longer than one year."],
 ["A memory trick","Close the page and say what you just learned out loud. Recalling beats rereading."],
 ["A study shortcut","Ten minutes on several days usually beats one long session."],
 ["A body fact","Your body has no muscles inside your fingers. Muscles in your hand and forearm move them."]];
function gift(){
  const box=document.createElement("button");box.type="button";box.className="gift";
  box.innerHTML='<span class="box" aria-hidden="true"><i></i></span><span>You earned a gift. Tap to open it.</span>';
  box.onclick=()=>{
    let n;do{n=Math.floor(Math.random()*G.length)}while(n===last);last=n;
    const card=document.createElement("div");card.className="prize";
    const h=document.createElement("strong"),t=document.createElement("p");h.textContent=G[n][0];t.textContent=G[n][1];card.append(h,t);
    for(let k=0;k<18;k++){const c=document.createElement("i");c.className="bit";c.style.setProperty("--x",(Math.random()*260-130)+"px");c.style.setProperty("--y",(-40-Math.random()*110)+"px");card.append(c)}
    $("opts").replaceChildren(card);
  };
  $("opts").replaceChildren(box);
}
function show(){
  const q=Q[i];$("subject").textContent=q.s;$("count").textContent=`${i+1} of ${Q.length}`;
  $("bar").style.width=`${i/Q.length*100}%`;$("question").textContent=q.q;$("why").textContent="";$("next").hidden=true;
  $("opts").replaceChildren(...q.o.map((t,n)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>pick(n);return b}));
}
function pick(n){
  const q=Q[i],all=[...$("opts").children],ok=n===q.a;
  all.forEach(b=>b.disabled=true);all[q.a].classList.add("right");
  if(ok)score++;else all[n].classList.add("wrong");
  $("why").textContent=(ok?"Correct. ":"Not yet. ")+q.w;
  $("bar").style.width=`${(i+1)/Q.length*100}%`;
  $("next").textContent=i===Q.length-1?"See my result":"Next question";$("next").hidden=false;
}
$("next").onclick=()=>{
  if(i<Q.length-1){i++;show();return}
  if(i===Q.length-1){i++;
    $("subject").textContent="Done";$("count").textContent="";$("question").textContent=`You got ${score} out of ${Q.length}.`;
    $("opts").replaceChildren();$("why").textContent="You have already started learning. Play again, or pick a tool below.";$("next").textContent="Play again";gift();return}
  i=0;score=0;show();
};
show();
