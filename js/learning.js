(function(){
 const normalize=s=>String(s).toLowerCase().replace(/[.,!?;:’']/g,'').replace(/\s+/g,' ').trim();
 const tokenize=s=>String(s).replace(/[.!?]+$/,'').split(/\s+/).filter(Boolean).map((word,i)=>({id:'t'+i,word}));
 const shuffle=arr=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const correct=(tokens,selected,answer)=>normalize(selected.map(id=>tokens.find(t=>t.id===id)?.word||'').join(' '))===normalize(answer);
 function record(state,question,answer,isCorrect,hintUsed,review){
   hintUsed=!!(hintUsed||state.pendingHints?.[question.id]);
   const id=question.id, prev=state.answers[id],attempt=(prev?.attempts||0)+1;
   if(!prev)state.answers[id]={attempts:0,firstCorrect:isCorrect,hintUsed:false,finalCorrect:false,score:0,wrong:0,chapter:question.chapter,type:question.type,question:question.prompt,correctAnswer:question.answer,records:[]};
   const a=state.answers[id];a.attempts=attempt;a.hintUsed ||= !!hintUsed;if(!isCorrect)a.wrong++;
   let score=0;
   if(isCorrect&&!a.finalCorrect){a.finalCorrect=true;if(!review){score=a.firstCorrect&&!a.hintUsed?GameData.settings.firstTryScore:(a.hintUsed?GameData.settings.hintScore:GameData.settings.retryScore);a.score=score;state.english=GameState.clamp(state.english+score)}}
   a.records.push({timestamp:new Date().toISOString(),player_name:state.playerName,route:state.route||'',chapter:question.chapter,question_id:id,question_type:question.type,question:question.prompt,user_answer:String(answer),correct_answer:question.answer,is_correct:isCorrect,attempt_number:attempt,hint_used:!!hintUsed,score});
   return {score,attempt,done:a.finalCorrect};
 }
 const csvCell=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 const csv=state=>{const cols=['timestamp','player_name','route','chapter','question_id','question_type','question','user_answer','correct_answer','is_correct','attempt_number','hint_used','score'];const rows=Object.values(state.answers).flatMap(a=>a.records||[]);return '\ufeff'+[cols.join(','),...rows.map(r=>cols.map(c=>csvCell(r[c])).join(','))].join('\r\n')};
 window.Learning={normalize,tokenize,shuffle,correct,record,csv};
})();
