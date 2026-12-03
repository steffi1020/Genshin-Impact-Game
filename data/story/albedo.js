(function(){
 const nodes=[]; let chapter='', bg='jean_office';
 const C=(name,scene)=>{chapter=name;bg=scene};
 const L=(speaker,en,zh,actors)=>nodes.push({id:'s'+nodes.length,type:'line',chapter,background:bg,speaker,en,zh,actors:actors||[speaker]});
 const Q=id=>nodes.push({id:'s'+nodes.length,type:'question',chapter,background:bg,questionId:id,actors:['albedo']});
 const O=(prompt,options)=>nodes.push({id:'s'+nodes.length,type:'choice',chapter,background:bg,prompt,actors:['albedo'],options:options.map((o,i)=>({id:i,label:o[0],sentence:o[1],affection:o[2],reply:o[3],replyZh:o[4]}))});
 C('序章','jean_office');
 L('jean','Congratulations. You passed the Knights of Favonius entrance assessment.','恭喜你通過西風騎士團的初始騎士考核。');
 L('jean','Now I would like to know where you hope to serve. Every department needs people willing to learn.','現在我想知道你希望加入哪個部門。每個部門都需要願意學習的人。');
 nodes.push({id:'s'+nodes.length,type:'team',chapter,background:bg,actors:['jean']});
 L('jean','The Investigation Team it is. Albedo and Sucrose are examining some unusual materials.','那就是調查小隊了。阿貝多與砂糖正在研究一些特殊材料。');
 L('jean','Your first assignment is to assist them. You may find the research notes are written in English.','你的第一項任務是協助他們。研究筆記可能是英文寫的。');
 C('第一章・首席鍊金術士','alchemy_lab');
 L('sucrose','Oh! You must be the new assistant. Please come in.','啊！你一定是新來的助手。請進。',['sucrose','albedo']);
 L('albedo','Welcome. I am Albedo. We have several samples to catalogue before sunset.','歡迎。我是阿貝多。日落前我們要整理幾份樣本。',['sucrose','albedo']);
 L('albedo','Could you help me organize these research notes?','你能幫我整理這些研究筆記嗎？',['sucrose','albedo']);
 O('你想如何回應阿貝多？',[
  ['我很樂意協助你。','I would be happy to help you.',10,'Then let us begin together.','那我們一起開始吧。'],
  ['我需要先了解研究內容。','I need to understand the research first.',2,'A sensible request. I will explain the method.','合理的要求。我會說明方法。'],
  ['抱歉，我現在沒有時間。','I am sorry but I have no time.',-7,'I see. We will work around your schedule.','我明白了。我們會配合你的時間。']]);
 L('albedo','The word sample means a small part we study. Take a look at the blue bottle.','sample 指用來研究的一小部分。看看那個藍色瓶子。');
 Q('q_lab_vocab');
 L('sucrose','I wrote the labels, but I am worried I mixed up the bottles.','標籤是我寫的，但我擔心弄混了瓶子。',['sucrose','albedo']);
 L('albedo','We can verify them by checking the notes. In research, a small detail matters.','我們可以核對筆記。在研究中，小細節很重要。',['sucrose','albedo']);
 Q('q_lab_grammar');
 L('albedo','Good. The first page is complete. Tomorrow we will compare the results.','很好。第一頁完成了。明天我們會比較結果。');
 C('第二章・鍊金術助手的日常','library');
 L('albedo','The library has an older record of this experiment. Lisa has agreed to help us find it.','圖書館有這項實驗的舊紀錄。麗莎答應幫我們找。',['albedo','lisa']);
 L('lisa','The book is on the upper shelf, dear. Handle the pages gently.','書在上層架子，親愛的。翻頁時請輕一點。',['albedo','lisa']);
 L('albedo','Some phrases are unfamiliar even to me. Let us read the evidence, not guess at it.','有些詞句連我也不熟悉。我們讀證據，不靠猜測。');
 O('你會怎麼建議？',[
  ['我們一起檢查每個細節。','Let us check every detail together.',10,'Agreed. Your patience is useful here.','同意。你的耐心在這裡很有幫助。'],
  ['我先去找另一本書。','I will find another book first.',1,'That may provide a helpful comparison.','那或許能提供有用的對照。'],
  ['這些筆記太麻煩了。','These notes are too much trouble.',-7,'They are difficult, but still worth reading.','它們很難，但仍值得讀。']]);
 Q('q_daily_read');
 C('第二章・鍊金術助手的日常','good_hunter');
 L('sucrose','We have been working all morning. Could we take a break at Good Hunter?','我們工作一整個早上了。能去獵鹿人休息一下嗎？',['sucrose','albedo']);
 L('albedo','A break may improve our concentration. I will bring the notes.','休息能讓我們更專注。我會帶上筆記。',['sucrose','albedo']);
 Q('q_daily_situation');
 L('albedo','You noticed the changed temperature in Sucrose’s report. That was helpful.','你注意到砂糖報告裡溫度的變化。很有幫助。');
 L('sucrose','I almost missed it. Thank you.','我差點漏掉了。謝謝你。',['sucrose','albedo']);
 C('第三章・雪山上的研究','dragonspine');
 L('albedo','Dragonspine is beautiful, but the wind changes quickly. Stay near the marked path.','龍脊雪山很美，但風向變得很快。請沿著標記的路走。');
 L('albedo','Our samples react to cold. We need evidence from the mountain, not just the laboratory.','樣本會對寒冷產生反應。我們需要雪山上的證據，而不只是實驗室資料。');
 O('面對雪山調查，你如何回應？',[
  ['我會留意安全，也幫你記錄。','I will stay careful and record the results.',10,'A careful partner is exactly what this work needs.','這項工作正需要謹慎的夥伴。'],
  ['我只負責記錄資料。','I will only record the data.',1,'Then I will handle the samples.','那樣本交給我處理。'],
  ['我想自己先走。','I want to go ahead alone.',-8,'That is risky. Please stay within sight.','那很危險。請待在視線範圍內。']]);
 Q('q_mountain_listen');
 C('第三章・雪山上的研究','albedo_camp');
 L('albedo','The second sample changed color. The first did not. Let us write that down precisely.','第二份樣本變色了，第一份沒有。我們要精確記錄。');
 Q('q_mountain_vocab');
 L('klee','Albedo! I brought a drawing for the camp. Is the snow making your work difficult?','阿貝多！我帶了畫給營地。雪有讓你的工作變難嗎？',['klee','albedo']);
 L('albedo','Thank you, Klee. The drawing makes this place warmer already.','謝謝妳，可莉。這幅畫已經讓這裡溫暖一些了。',['klee','albedo']);
 L('albedo','We should return before the light fades. I would like to review the results with you tomorrow.','天黑前該回去了。我想明天和你一起檢視結果。');
 C('第四章・風中的心意','mondstadt_street');
 L('kaeya','Back from the mountain? Albedo rarely asks the same assistant to review a report twice.','從雪山回來了？阿貝多很少請同一位助手一起檢視報告兩次。',['kaeya','albedo']);
 L('albedo','Kaeya, the data benefits from a consistent observer.','凱亞，資料需要一致的觀察者。',['kaeya','albedo']);
 L('kaeya','Of course. I was speaking about the data.','當然。我說的就是資料。',['kaeya','albedo']);
 C('第四章・風中的心意','windrise');
 L('albedo','This place helps me think. I come here when a result has more than one possible meaning.','這裡有助於我思考。當結果有多種解釋時，我會來這裡。');
 L('albedo','I have learned that working with someone can change how a familiar place feels.','我發現與某個人共事，會改變熟悉的地方帶來的感受。');
 O('你如何回應這份信任？',[
  ['和你一起工作讓我很珍惜這段時光。','I value the time we spend working together.',12,'I am glad you said that. I feel the same.','很高興你這麼說。我也有同樣的感受。'],
  ['研究成果才是最重要的。','The research result matters most to me.',0,'The results are important, yes.','是的，結果很重要。'],
  ['我不想談工作以外的事。','I do not want to discuss anything else.',-8,'Understood. I will respect that.','明白。我會尊重你的想法。']]);
 Q('q_wind_grammar');
 L('albedo','The formal appointment assessment is tomorrow. Jean will review your English report.','正式任職考核在明天。琴會審閱你的英文報告。');
 L('albedo','Whatever the result, I want you to know that I noticed your effort.','無論結果如何，我希望你知道，我看見了你的努力。');
 C('第五章・正式任職考核','knights_hq');
 L('jean','Your report must explain the evidence clearly. This is the final step before a permanent appointment.','你的報告必須清楚解釋證據。這是正式任職前的最後一步。',['jean','albedo']);
 L('albedo','Read both observations carefully. The difference between the samples is the key.','仔細讀兩份觀察紀錄。樣本間的差異是關鍵。',['jean','albedo']);
 Q('q_exam_read');
 Q('q_exam_listen');
 Q('q_exam_situation');
 O('提交前，你要對阿貝多說什麼？',[
  ['謝謝你一直信任我。','Thank you for trusting me all this time.',12,'Your work earned that trust.','你的工作值得這份信任。'],
  ['報告已經完成了。','The report is ready now.',0,'Then let us submit it.','那我們提交吧。'],
  ['別再給我建議了。','Please stop giving me advice.',-8,'Very well. I will leave the decision to you.','好吧。我把決定交給你。']]);
 L('jean','I have reached a decision. Your work and your English report both matter to the Knights.','我已經做出決定。你的工作與英文報告對騎士團都很重要。',['jean','albedo']);
 nodes.push({id:'s'+nodes.length,type:'ending',chapter:'終章・屬於你的答案',background:'knights_hq',actors:['jean','albedo']});
 nodes.forEach((n,i)=>{if(i<nodes.length-1)n.next=nodes[i+1].id});
 GameData.story=nodes; GameData.storyById=Object.fromEntries(nodes.map(n=>[n.id,n]));
})();
