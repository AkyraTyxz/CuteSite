(() => {
  "use strict";
  const bank = window.quizBank, gifts = window.giftBank, total = gifts.length;
  const key = "isadora-minigames-v2";
  const $ = id => document.getElementById(id);
  const stage = $("quiz-stage"), modal = $("gift-modal");
  const dayFormat = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit"});
  const today = () => {const parts=Object.fromEntries(dayFormat.formatToParts(new Date()).map(x=>[x.type,x.value]));return parts.year+"-"+parts.month+"-"+parts.day;};
  function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  // A ordem dos desafios é sorteada uma única vez, evitando repetições.
  // Um grupo de perguntas só é consumido após o resgate.
  function fresh(){
    const easy=[0,3,4,8,10,11,17,18,21,22,23,24,25,26,28,29];
    const medium=[1,5,6,7,9,12,13,14,15,16,19,27,30,31,32,33];
    const special=[48,49,50,51,52,53,54,55];
    const prior=new Set([...easy,...medium,...special]);
    const hard=bank.map(q=>q.id).filter(id=>!prior.has(id));
    return {deck:[...shuffle(easy),...shuffle(medium),...shuffle(hard),...shuffle(special)],claims:[],giftOrder:shuffle(gifts.map((_,i)=>i)),active:null,best:null};
  }
  function load(){try{const raw=localStorage.getItem(key);if(!raw)return null;const x=JSON.parse(raw);if(x.deck?.length===bank.length&&new Set(x.deck).size===bank.length&&Array.isArray(x.claims)&&x.claims.length<=total)return x;}catch{}return null;}
  let state=load()||fresh();
  function save(){try{localStorage.setItem(key,JSON.stringify(state));$("storage-notice").hidden=true;}catch{$("storage-notice").hidden=false;}}
  // Todas as 14 recompensas são garantidas após os 14 desafios.
  // Embaralha somente a ordem da entrega e conserva essa ordem entre visitas.
  function ensureGiftOrder(){
    const remaining=gifts.map((_,i)=>i).filter(i=>!state.claims.some(c=>c.gift===i));
    const valid=Array.isArray(state.giftOrder)&&new Set(state.giftOrder).size===total&&state.giftOrder.length===total&&state.giftOrder.every(i=>Number.isInteger(i)&&i>=0&&i<total);
    if(!valid)state.giftOrder=[...state.claims.map(c=>c.gift),...shuffle(remaining)];
  }
  ensureGiftOrder();
  save();
  let mode="home", spinning=false;
  function text(tag, cls, text){const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=text;return n;}
  function button(label, action, cls="game-primary"){const b=text("button",cls,label);b.type="button";b.addEventListener("click",action);return b;}
  function stageClear(){stage.replaceChildren();}
  function progress(){
    const count=state.claims.length;
    $("game-progress-label").textContent=count===total?"Jornada concluída ♡":count+" de "+total+" desafios concluídos";
    $("game-progress-number").textContent=count+"/"+total;
    $("game-progress-fill").style.width=(count/total*100)+"%";
    $("game-progress-fill").parentElement.setAttribute("aria-valuenow",count);
    $("gift-count").textContent=count+"/"+total;
    $("gift-list").replaceChildren();
    if(!count)$("gift-list").append(text("p","game-note","Suas recompensas aparecerão aqui."));
    state.claims.forEach((claim,i)=>{
      const row=text("div","gift-history-row", "");
      row.append(text("span","",gifts[claim.gift][0]),button("Ver comprovante",()=>showGift(claim,i),"game-light"));
      $("gift-list").append(row);
    });
  }
  function locked(){return state.claims.some(c=>c.date>=today());}
  function home(){
    mode="home";progress();stageClear();
    if(state.claims.length>=total){
      stage.append(text("h4","quiz-question","Você completou nossa pequena jornada! ♡"),text("p","game-description","Todos os 14 desafios e presentes foram concluídos. Você pode rever os comprovantes abaixo e brincar no jogo da memória sempre que quiser."));
    }else if(locked()){
      stage.append(text("p","quiz-step","RECOMPENSA DE HOJE RESGATADA"),text("h4","quiz-question","Até amanhã! ♡"),text("p","game-description","O próximo quiz será liberado à meia-noite, no horário de Brasília."),button("Ver recompensa de hoje",()=>showGift(state.claims.at(-1),state.claims.length-1),"game-light"));
    }else if(state.active?.passed){
      stage.append(text("h4","quiz-question","Você acertou as quatro perguntas!"),text("p","game-description","Gire a roleta para revelar o presente de hoje. Cada recompensa aparece apenas uma vez."),button("Abrir roleta ♡",chooseGift));
    }else{
      stage.append(text("p","quiz-step","DESAFIO "+(state.claims.length+1)+" DE "+total),text("h4","quiz-question","Pronta para o quiz de hoje?"),text("p","game-description","Responda quatro perguntas. Se errar, pode tentar novamente quantas vezes quiser no mesmo dia."),button(state.active?"Continuar quiz ♡":"Começar quiz ♡",begin));
    }
  }
  function begin(){
    if(locked()||state.claims.length>=total){home();return;}
    if(state.active?.passed){chooseGift();return;}
    if(!state.active)state.active={index:0,passed:false,options:null};
    save();question();
  }
  function getQuestion(){return bank[state.deck[state.claims.length*4+state.active.index]];}
  function answersFor(q){
    if(q.answers[0]!=="@days")return shuffle(q.answers.map((label,i)=>({label,correct:i===0})));
    const count=Math.max(0,Math.floor((Date.now()-new Date("2026-03-01T20:00:00-03:00").getTime())/86400000));
    const distractors=new Set();for(const n of [count-7,count+5,count-3,count+12,count+1])if(n>=0&&n!==count&&distractors.size<3)distractors.add(n);
    return shuffle([{label:count+" dias",correct:true},...[...distractors].map(n=>({label:n+" dias",correct:false}))]);
  }
  function question(){
    mode="question";if(locked()){home();return;}
    const active=state.active,q=getQuestion();
    if(!active.options || (q.answers[0]==="@days" && active.optionsDate!==today())){active.options=answersFor(q);active.optionsDate=today();save();}
    stageClear();stage.append(text("p","quiz-step","DESAFIO "+(state.claims.length+1)+" · PERGUNTA "+(active.index+1)+" DE 4"),text("h4","quiz-question",q.question));
    const grid=text("div","quiz-answers",""),feedback=text("p","game-feedback",""),actions=text("div","quiz-actions","");
    let answered=false;
    const next=button(active.index===3?"Concluir quiz →":"Próxima pergunta →",()=>{
      if(!answered)return;
      if(next.dataset.correct!=="true"){state.active={index:0,passed:false,options:null};save();question();return;}
      if(active.index===3){active.passed=true;active.options=null;save();home();return;}
      active.index++;active.options=null;save();question();
    });next.disabled=true;
    active.options.forEach((opt,i)=>{
      const b=button("",()=>{
        if(answered)return;answered=true;
        Array.from(grid.children).forEach((el,j)=>{el.disabled=true;if(active.options[j].correct)el.classList.add("is-correct");});
        if(!opt.correct)b.classList.add("is-wrong");
        feedback.textContent=opt.correct?"Resposta certa! ♡":"Não foi dessa vez. Você pode refazer o mesmo quiz sem nenhum bloqueio.";
        next.dataset.correct=String(opt.correct);next.disabled=false;
        if(!opt.correct)next.textContent="Tentar novamente ↻";
      },"quiz-answer");
      b.append(text("span","",String.fromCharCode(65+i)),document.createTextNode(opt.label));grid.append(b);
    });
    actions.append(button("Voltar",()=>home(),"game-light"),next);stage.append(grid,feedback,actions);
  }
  const wheelColors=["#e8b8ca","#f5d7df","#cdbde8","#f7e3d2","#dfb5d8","#d6e0ee","#f1c9d7"];
  function chooseGift(){
    if(spinning)return;
    if(locked()||!state.active?.passed){home();return;}
    mode="gifts";stageClear();
    const available=gifts.map((_,i)=>i).filter(i=>!state.claims.some(c=>c.gift===i));
    if(!available.length){home();return;}
    stage.append(text("p","quiz-step","QUIZ CONCLUÍDO"),text("h4","quiz-question","Roleta de recompensas ♡"),text("p","game-description","Gire para descobrir o presente de hoje. Os "+total+" presentes serão revelados ao longo da jornada, sem repetir."));
    const wheelArea=text("div","reward-wheel-area","");
    const wheel=text("div","reward-wheel","");
    const step=360/available.length;
    const colors=available.map((_,i)=>wheelColors[i%wheelColors.length]);
    wheel.style.background="conic-gradient("+colors.map((color,i)=>color+" "+(i*step)+"deg "+((i+1)*step)+"deg").join(",")+")";
    wheel.setAttribute("aria-hidden","true");
    available.forEach((id,i)=>{
      const angle=(i+.5)*step, radius=available.length===1?31:37;
      const label=text("div","wheel-segment-label",String(i+1));
      label.style.left=(50+radius*Math.sin(angle*Math.PI/180))+"%";
      label.style.top=(50-radius*Math.cos(angle*Math.PI/180))+"%";
      wheel.append(label);
    });
    const hub=text("span","wheel-hub","♡"),pointer=text("span","wheel-pointer","");
    wheelArea.append(wheel,hub,pointer);
    const feedback=text("p","wheel-feedback",available.length+" presente"+(available.length===1?"":"s")+" restante"+(available.length===1?"":"s"));
    feedback.setAttribute("aria-live","polite");
    const spin=button("Girar roleta ♡",()=>revealGift(available,wheel,spin,back,feedback));
    const back=button("Voltar",home,"game-light");
    const actions=text("div","wheel-actions","");actions.append(spin,back);
    const legend=text("div","wheel-legend","");
    available.forEach((id,i)=>{
      const item=text("div","wheel-legend-item","");
      const num=text("span","wheel-legend-num",String(i+1));num.style.background=colors[i];
      item.append(num,text("span","",gifts[id][0]));legend.append(item);
    });
    stage.append(wheelArea,feedback,actions,legend);
  }
  function revealGift(available,wheel,spin,back,feedback){
    if(spinning)return;
    state=load()||state;ensureGiftOrder();
    if(locked()||!state.active?.passed){home();return;}
    const gift=state.giftOrder.find(id=>!state.claims.some(c=>c.gift===id));
    const index=available.indexOf(gift);
    if(index<0){chooseGift();return;}
    spinning=true;spin.disabled=true;back.disabled=true;
    feedback.textContent="Revelando seu presente…";
    // Salvar antes da animação garante que atualizar a página não permite resgatar novamente.
    const claim={gift,date:today(),code:Math.random().toString(36).slice(2,8).toUpperCase()};
    state.claims.push(claim);state.active=null;save();
    const angle=(index+.5)*360/available.length;
    wheel.style.transform="rotate("+(1440+(360-angle)%360)+"deg)";
    const delay=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?80:2900;
    setTimeout(()=>{spinning=false;home();showGift(claim,state.claims.findIndex(c=>c.code===claim.code));},delay);
  }
  function showGift(claim,i){
    $("gift-icon").textContent=gifts[claim.gift][1];$("gift-name").textContent=gifts[claim.gift][0];
    $("gift-number").textContent="Recompensa "+(i+1)+"/14 · "+claim.date.split("-").reverse().join("/")+" · "+claim.code;
    if(!modal.open)modal.showModal();
  }
  modal.querySelectorAll(".gift-close,.gift-done").forEach(b=>b.addEventListener("click",()=>modal.close()));
  // Atualiza outra aba e a mudança de data sem perder a pergunta em andamento.
  window.addEventListener("storage",e=>{if(e.key===key){state=load()||state;ensureGiftOrder();if(!spinning)home();}});
  let lastDay=today();
  setInterval(()=>{if(lastDay!==today()){lastDay=today();if(mode==="home")home();}},1000);
  const tabs=[$("tab-quiz"),$("tab-memory")];
  function selectTab(selected){tabs.forEach((tab,i)=>{const active=tab===selected;tab.setAttribute("aria-selected",String(active));tab.tabIndex=active?0:-1;$(i===0?"quiz-game":"memory-game").hidden=!active;});}
  tabs.forEach(tab=>{tab.addEventListener("click",()=>selectTab(tab));tab.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();const other=tabs.find(t=>t!==tab);selectTab(other);other.focus();}});});selectTab(tabs[0]);
  // Memória independente do quiz e das recompensas.
  let memoryGeneration=0,first=null,blocked=false,moves=0,pairs=0;
  function startMemory(){
    const generation=++memoryGeneration;first=null;blocked=false;moves=0;pairs=0;
    $("memory-moves").textContent="Jogadas: 0";$("memory-pairs").textContent="Pares: 0/8";$("memory-result").textContent="";
    const photos=shuffle(Array.from({length:37},(_,i)=>i+1)).slice(0,8);
    const deck=shuffle([...photos,...photos]);
    $("memory-grid").replaceChildren();
    deck.forEach((photo,i)=>{
      const card=button("",()=>{
        if(generation!==memoryGeneration||blocked||card===first||card.classList.contains("matched"))return;
        card.classList.add("revealed");card.setAttribute("aria-label","Carta "+(i+1)+" revelada");
        if(!first){first=card;return;}
        const previous=first;first=null;moves++;$("memory-moves").textContent="Jogadas: "+moves;
        if(previous.dataset.photo===card.dataset.photo){
          [previous,card].forEach(c=>{c.classList.add("matched");c.disabled=true;c.setAttribute("aria-label","Par encontrado");});pairs++;$("memory-pairs").textContent="Pares: "+pairs+"/8";
          if(pairs===8){state.best=state.best===null?moves:Math.min(state.best,moves);save();$("memory-result").textContent="Todos os pares encontrados! ♡ Melhor marca: "+state.best+" jogadas.";}
        }else{blocked=true;setTimeout(()=>{if(generation!==memoryGeneration)return;[previous,card].forEach(c=>{c.classList.remove("revealed");c.setAttribute("aria-label","Carta escondida");});blocked=false;},850);}
      },"memory-card");
      card.dataset.photo=photo;card.setAttribute("aria-label","Carta "+(i+1)+" escondida");
      const img=document.createElement("img");img.src="assets/fotos/foto-"+String(photo).padStart(2,"0")+".jpeg";img.alt="";img.loading="lazy";card.append(img);$("memory-grid").append(card);
    });
  }
  $("memory-restart").addEventListener("click",startMemory);
  startMemory();home();
})();
