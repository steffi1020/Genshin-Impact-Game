(function(){
 const clamp=n=>Math.max(0,Math.min(100,n));
 const fresh=name=>({version:GameData.settings.version,playerName:(name||'旅行者').trim().slice(0,24)||'旅行者',team:null,route:null,nodeId:GameData.story[0].id,chapter:'序章',scene:'jean_office',affection:{albedo:GameData.settings.initialAffection},english:0,choices:{},answers:{},pendingHints:{},pendingTokens:{},hintCount:0,completed:{},history:[],startedAt:Date.now(),minutesPlayed:0,ending:null});
 const ending=s=>{const a=(s.affection&&s.affection.albedo||0)>=GameData.settings.affectionThreshold,e=s.english>=GameData.settings.englishThreshold;return a?(e?'romance':'secret'):(e?'friend':'failure')};
 window.GameState={fresh,clamp,ending};
})();
