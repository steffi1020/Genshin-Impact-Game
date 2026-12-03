(function(){
 function showWord(word){const key=word.toLowerCase().replace(/[^a-z]/g,''),d=GameData.dictionary[key];document.getElementById('word-popover')?.remove();const box=document.createElement('aside');box.id='word-popover';box.className='word-popover';box.innerHTML=`<button data-action="close-word" class="close">×</button><h3>${GameUI.esc(word)}</h3>${d?`<p>${d[0]} · ${d[1]}</p><small>${d[2]}</small>`:'<p>本地字典暫無此字，仍可聆聽發音。</p>'}<div><button data-action="speak-word" data-text="${GameUI.esc(word)}">🔊 英文發音</button></div>`;document.body.appendChild(box)}
 function startNew(){const s=GameEngine.getState();if(s&&!s.ending&&!confirm('開始新遊戲？目前進度如未手動存檔，可能被自動存檔覆蓋。'))return;GameUI.start()}
 function exportCsv(){const s=GameEngine.getState()||GameSave.load('auto')?.state;if(!s){GameUI.toast('尚無學習紀錄');return}const blob=new Blob([Learning.csv(s)],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='teyvat-learning-log.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 function routeAction(action,target){switch(action){
  case 'menu': GameUI.menu();break;case 'new':startNew();break;
  case 'begin':{const name=document.getElementById('player-name')?.value||'旅行者';GameEngine.setState(GameState.fresh(name));GameSave.save('auto',GameEngine.getState());break}
  case 'continue':{const b=GameSave.load('auto');if(!b){GameUI.toast('尚無可繼續的存檔');break}b.state.startedAt=Date.now()-(b.state.minutesPlayed||0)*60000;GameEngine.setState(b.state);break}
  case 'resume':{const s=GameEngine.getState();if(s)GameUI.renderNode(s);else GameUI.menu();break}
  case 'load':GameUI.saves('load');break;case 'save':if(GameEngine.getState())GameUI.saves('save');else GameUI.toast('請先開始遊戲');break;
  case 'gallery':GameUI.gallery();break;case 'achievements':GameUI.achievements();break;case 'journal':GameUI.journal();break;case 'settings':GameUI.settings();break;case 'about':GameUI.about();break;case 'log':GameUI.log();break;
  case 'auto':document.body.classList.toggle('auto-mode');GameUI.toast(document.body.classList.contains('auto-mode')?'自動播放已開啟':'自動播放已關閉');break;
  case 'skip':{let count=0,n;while((n=GameEngine.current())?.type==='line'&&count<200){GameEngine.advance();count++}GameUI.toast('已略過 '+count+' 句一般對話');break}
  case 'clear':GameUI.selected.splice(0);saveTokens();GameUI.paintTokens();break;
  case 'hint':{GameUI.hintUsed=true;const n=GameEngine.current(),o=n.options[GameEngine.getState().choices[n.id].index],s=GameEngine.getState();s.pendingHints=s.pendingHints||{};s.pendingHints['sentence:'+n.id]=true;s.hintCount=(s.hintCount||0)+1;GameSave.save('auto',s);GameUI.showFeedback('提示：第一個單字是「'+o.sentence.split(' ')[0]+'」。完整句子：'+o.sentence,true);break}
  case 'check-sentence':{const words=GameUI.selected.map(id=>GameUI.pool.find(t=>t.id===id)?.word).join(' ');if(!words){GameUI.showFeedback('請先選擇單字。',false);break}GameEngine.answerChoice(words,GameUI.hintUsed);break}
  case 'hint-question':{GameUI.hintUsed=true;const q=GameData.questions.find(q=>q.id===(GameUI.reviewId||GameEngine.current()?.questionId)),s=GameEngine.getState();if(!GameUI.reviewId&&s){s.pendingHints=s.pendingHints||{};s.pendingHints[q.id]=true;s.hintCount=(s.hintCount||0)+1;GameSave.save('auto',s)}GameUI.showFeedback('提示：'+q.explanation+' 正確答案：'+q.answer,true);break}
  case 'play-question':{const q=GameData.questions.find(q=>q.id===(GameUI.reviewId||GameEngine.current()?.questionId));GameAudio.speak(q.audio);break}
  case 'advance':GameEngine.advance();break;case 'csv':exportCsv();break;
  case 'fullscreen':{if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.().catch(()=>GameUI.toast('此環境不支援全螢幕'));break}
  case 'close-word':document.getElementById('word-popover')?.remove();break;case 'speak-word':GameAudio.speak(target.dataset.text);break;
 }}
 function saveTokens(){const s=GameEngine.getState(),n=GameEngine.current();if(!s||n?.type!=='choice')return;s.pendingTokens=s.pendingTokens||{};s.pendingTokens[n.id]=GameUI.selected.slice();GameSave.save('auto',s)}
 document.addEventListener('click',e=>{GameAudio.start();const target=e.target.closest('button');if(target?.dataset.word){showWord(target.dataset.word);return}if(target?.dataset.action){routeAction(target.dataset.action,target);return}
  if(target?.dataset.team){GameEngine.chooseTeam(target.dataset.team);return}if(target?.dataset.choice!=null){GameEngine.chooseOption(Number(target.dataset.choice));return}
  if(target?.dataset.tokenAdd){GameUI.selected.push(target.dataset.tokenAdd);saveTokens();GameUI.paintTokens();return}if(target?.dataset.tokenRemove){GameUI.selected.splice(GameUI.selected.indexOf(target.dataset.tokenRemove),1);saveTokens();GameUI.paintTokens();return}
  if(target?.dataset.answer!=null){const q=GameData.questions.find(q=>q.id===(GameUI.reviewId||GameEngine.current()?.questionId)),answer=q.options[Number(target.dataset.answer)];if(GameUI.reviewId){const good=Learning.normalize(answer)===Learning.normalize(q.answer);GameUI.showQuestionFeedback(q,good,{score:0});return}GameEngine.answerQuestion(answer,GameUI.hintUsed);return}
  if(target?.dataset.save){const slot=target.dataset.save;if(GameSave.load(slot)&&!confirm('覆蓋這個存檔？'))return;if(GameSave.save(slot,GameEngine.getState()))GameUI.toast('已儲存至欄位 '+slot);else GameUI.toast('無法儲存，請檢查瀏覽器儲存權限');GameUI.saves('save');return}
  if(target?.dataset.load){const box=GameSave.load(target.dataset.load);if(box){box.state.startedAt=Date.now()-(box.state.minutesPlayed||0)*60000;GameEngine.setState(box.state)}else GameUI.toast('存檔無法讀取或版本不相容');return}
  if(target?.dataset.delete){if(confirm('確定刪除存檔 '+target.dataset.delete+'？')){GameSave.del('save:'+target.dataset.delete);GameUI.saves('load')}return}
  if(target?.dataset.replay){GameUI.replay(target.dataset.replay);return}if(target?.dataset.review){const q=GameData.questions.find(q=>q.id===target.dataset.review);if(q)GameUI.showQuestion(q,true);return}
  const d=e.target.closest('.dialogue');if(d){if(GameUI.shown!==GameUI.fullText&&GameEngine.current()?.type==='line')GameUI.finishTyping();else GameEngine.advance()}
 });
 document.addEventListener('input',e=>{const key=e.target.dataset.setting;if(!key)return;const s=GameAudio.settings();s[key]=e.target.type==='checkbox'?e.target.checked:Number(e.target.value);GameSave.put('settings',s);GameAudio.sync()});
 document.addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(e.key==='Escape'){if(document.getElementById('word-popover'))document.getElementById('word-popover').remove();else GameUI.menu()}if(e.key===' '||e.key==='Enter'){if(e.target.tagName==='BUTTON')return;const d=document.querySelector('.dialogue');if(d){e.preventDefault();d.click()}}});
 GameAudio.init();GameAudio.sync();GameUI.menu();
})();
