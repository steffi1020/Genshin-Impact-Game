const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');const memory=new Map();const localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)};
const ctx=vm.createContext({window:{},localStorage,Date,Math,console,setTimeout,clearTimeout,setInterval,clearInterval});ctx.window=ctx;
for(const file of ['data/settings.js','data/characters.js','data/questions/albedo.js','data/endings/albedo.js','data/story/albedo.js','js/state.js','js/learning.js','js/save.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
const {GameData,GameState,Learning,GameSave}=ctx;
test('single HTML entry and all referenced assets exist',()=>{
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.equal((html.match(/<html/g)||[]).length,1);assert.equal(fs.readdirSync(root).filter(x=>x.endsWith('.html')).length,1);
 for(const n of GameData.story)assert.ok(fs.existsSync(path.join(root,'assets/backgrounds',n.background+'.png')),n.background);
 for(const c of Object.values(GameData.characters))if(c.image)assert.ok(fs.existsSync(path.join(root,'assets/characters',c.image)),c.image);
 for(const e of Object.values(GameData.endings))if(e.cg)assert.ok(fs.existsSync(path.join(root,'assets/cg',e.cg)),e.cg);
 assert.ok(fs.existsSync(path.join(root,'assets/audio/mondstadt_bgm.mp3')));
});
test('story and question IDs are unique; jumps resolve; unopened teams remain safe',()=>{
 const ids=GameData.story.map(n=>n.id),qids=GameData.questions.map(q=>q.id);assert.equal(new Set(ids).size,ids.length);assert.equal(new Set(qids).size,qids.length);
 for(const n of GameData.story){if(n.next)assert.ok(GameData.storyById[n.next],n.id);if(n.type==='question')assert.ok(qids.includes(n.questionId));}
 assert.equal(GameData.teams.filter(t=>t.available).length,1);assert.equal(GameData.teams.find(t=>t.id==='investigation').available,true);
 assert.equal(GameData.characters.sebastian.image,null);
});
test('sentence sorting handles normalization and repeated words by token ID',()=>{
 assert.equal(Learning.normalize(' I   would be HAPPY to help you. '),'i would be happy to help you');
 const tokens=Learning.tokenize('I know that I know.');assert.notEqual(tokens[0].id,tokens[3].id);
 assert.equal(Learning.correct(tokens,tokens.map(t=>t.id),'I know that I know.'),true);
 assert.equal(Learning.correct(tokens,[tokens[0].id,tokens[1].id],'I know that I know.'),false);
});
test('wrong answers do not lower affection and each question scores once',()=>{
 const s=GameState.fresh('測試'),a=s.affection.albedo,q=GameData.questions[0];
 Learning.record(s,q,'wrong',false,false,false);assert.equal(s.affection.albedo,a);assert.equal(s.english,0);
 Learning.record(s,q,q.answer,true,false,false);assert.equal(s.english,GameData.settings.retryScore);
 Learning.record(s,q,q.answer,true,false,false);assert.equal(s.english,GameData.settings.retryScore);
 assert.equal(s.answers[q.id].attempts,3);assert.equal(s.answers[q.id].wrong,1);
});
test('all four endings reachable only from independently tunable scores',()=>{
 for(const [aff,eng,expected] of [[80,70,'romance'],[80,69,'secret'],[79,70,'friend'],[79,69,'failure']]){const s=GameState.fresh('x');s.affection.albedo=aff;s.english=eng;assert.equal(GameState.ending(s),expected)}
 const choiceNodes=GameData.story.filter(n=>n.type==='choice');assert.ok(GameData.settings.initialAffection+choiceNodes.reduce((v,n)=>v+Math.max(...n.options.map(o=>o.affection)),0)>=80);
 assert.ok(GameData.settings.initialAffection+choiceNodes.reduce((v,n)=>v+Math.min(...n.options.map(o=>o.affection)),0)<80);
 const total=choiceNodes.length+GameData.questions.length;assert.ok(total*GameData.settings.firstTryScore>=70);assert.ok(total*GameData.settings.retryScore<70);
});
test('three save slots, restore without score changes, version and damaged data',()=>{
 const s=GameState.fresh('小騎士');s.english=9;s.nodeId=GameData.story[10].id;
 for(const slot of ['1','2','3'])assert.equal(GameSave.save(slot,s),true);
 for(const slot of ['1','2','3']){const restored=GameSave.load(slot).state;assert.equal(restored.english,9);assert.equal(restored.nodeId,s.nodeId)}
 localStorage.setItem('teyvat-heart-v1:save:2','not-json');assert.equal(GameSave.load('2'),null);
 const old={version:'0.0.1',state:{...s,version:'0.0.1'}};localStorage.setItem('teyvat-heart-v1:save:3',JSON.stringify(old));assert.equal(GameSave.load('3'),null);
});
test('CG and achievements persist separately from save slots',()=>{
 GameSave.put('unlocked',{romance:'2026-01-01'});GameSave.put('achievements',{romance:'2026-01-01'});GameSave.del('save:1');assert.equal(GameSave.meta().unlocked.romance,'2026-01-01');assert.equal(GameSave.meta().achievements.romance,'2026-01-01');
 assert.equal(GameData.endings.romance.cg,'albedo1.png');assert.equal(GameData.endings.secret.cg,'albedo2.png');assert.equal(GameData.endings.friend.cg,'albedo3.png');assert.equal(GameData.endings.failure.cg,null);
});
test('CSV has UTF-8 BOM and escapes quotes, commas, newline',()=>{
 const s=GameState.fresh('小,騎士');const q={...GameData.questions[0],prompt:'a,"b"\nc'};Learning.record(s,q,'a,"b"\nc',false,false,false);const csv=Learning.csv(s);assert.ok(csv.startsWith('\ufefftimestamp,'));assert.ok(csv.includes('"小,騎士"'));assert.ok(csv.includes('"a,""b""\nc"'));
});
test('four complete story paths reach their matching endings',()=>{
 ctx.Achievements={unlock(){},checkAnswers(){}};ctx.GameUI={renderNode(){},showSentence(){},showChoiceReply(){},showQuestionFeedback(){},renderEnding(){},showFeedback(){}};
 vm.runInContext(fs.readFileSync(path.join(root,'js/engine.js'),'utf8'),ctx,{filename:'js/engine.js'});
 for(const [choice,firstTry,expected] of [[0,true,'romance'],[0,false,'secret'],[2,true,'friend'],[2,false,'failure']]){
   ctx.GameEngine.setState(GameState.fresh('測試'));let steps=0;
   while(ctx.GameEngine.current()?.type!=='ending'&&steps++<200){const n=ctx.GameEngine.current();if(n.type==='line'){ctx.GameEngine.advance();continue}if(n.type==='team'){ctx.GameEngine.chooseTeam('investigation');continue}if(n.type==='choice'){ctx.GameEngine.chooseOption(choice);const sentence=n.options[choice].sentence;if(!firstTry)ctx.GameEngine.answerChoice('incorrect sentence',false);ctx.GameEngine.answerChoice(sentence,false);ctx.GameEngine.advance();continue}if(n.type==='question'){const q=GameData.questions.find(q=>q.id===n.questionId);if(!firstTry)ctx.GameEngine.answerQuestion('incorrect answer',false);ctx.GameEngine.answerQuestion(q.answer,false);ctx.GameEngine.advance();continue}assert.fail('Unexpected node '+n.type)}
   assert.ok(steps<200);ctx.GameEngine.finish();assert.equal(ctx.GameEngine.getState().ending,expected);
 }
});
test('all scripts initialize a menu without fetch or module loading',()=>{
 const elements={app:{innerHTML:''},bgm:{volume:0,loop:false,play:()=>Promise.resolve()},toast:{textContent:'',classList:{add(){},remove(){}}},'english-text':{innerHTML:''}};
 ctx.document={getElementById:id=>elements[id],addEventListener(){},body:{classList:{toggle(){},contains(){return false}}}};
 for(const file of ['js/achievements.js','js/audio.js','js/ui.js','js/app.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx,{filename:file});
 assert.ok(elements.app.innerHTML.includes('開始遊戲'));assert.ok(elements.app.innerHTML.includes('學習日誌'));
 assert.ok(elements.app.innerHTML.includes("url('./assets/backgrounds/mondstadt.png')"));
 GameSave.put('settings',{bgm:.35,voice:.8,mute:false,speed:1,auto:2400,translation:true,reduced:false});
 const state=GameState.fresh('測試');ctx.GameUI.renderNode(state);assert.ok(elements.app.innerHTML.includes("url('./assets/backgrounds/jean_office.png')"));
 state.nodeId=GameData.story.find(n=>n.background==='alchemy_lab').id;ctx.GameUI.renderNode(state);assert.ok(elements.app.innerHTML.includes("url('./assets/backgrounds/alchemy_lab.png')"));
});
