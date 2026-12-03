(function(){let bgm=null;const settings=()=>GameSave.get('settings',{bgm:0.35,voice:0.8,mute:false,speed:32,auto:2400,translation:true,reduced:false});
 function init(){bgm=document.getElementById('bgm');bgm.volume=settings().mute?0:settings().bgm;bgm.loop=true}
 function start(){if(!bgm)init();bgm.play().catch(()=>{});}
 function sync(){if(bgm)bgm.volume=settings().mute?0:settings().bgm;document.body.classList.toggle('reduced-motion',!!settings().reduced)}
 function speak(text){if(!('speechSynthesis'in window)){GameUI.toast('此瀏覽器不支援英文語音。');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=.88;u.volume=settings().mute?0:settings().voice;speechSynthesis.speak(u)}
 window.GameAudio={init,start,sync,speak,settings};
})();
