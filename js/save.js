(function(){
 const prefix='teyvat-heart-v1:';let available=true;try{localStorage.setItem(prefix+'probe','1');localStorage.removeItem(prefix+'probe')}catch(e){available=false}
 const get=(key,fallback)=>{try{const raw=localStorage.getItem(prefix+key);return raw?JSON.parse(raw):fallback}catch(e){return fallback}};
 const put=(key,value)=>{try{localStorage.setItem(prefix+key,JSON.stringify(value));return true}catch(e){available=false;return false}};
 const del=key=>{try{localStorage.removeItem(prefix+key);return true}catch(e){return false}};
 const valid=s=>s&&s.version===GameData.settings.version&&GameData.storyById[s.nodeId]&&s.affection&&s.answers&&s.choices;
 const save=(slot,state)=>put('save:'+slot,{version:GameData.settings.version,savedAt:new Date().toISOString(),state:JSON.parse(JSON.stringify(state))});
 const load=slot=>{const box=get('save:'+slot,null);return box&&valid(box.state)?box:null};
 const meta=()=>({unlocked:get('unlocked',{}),achievements:get('achievements',{}),endings:get('endings',{})});
 window.GameSave={get,put,del,save,load,meta,valid,isAvailable:()=>available};
})();
