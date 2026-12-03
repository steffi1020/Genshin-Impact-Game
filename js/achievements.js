GameData.achievements=[
 {id:'new_knight',name:'新任騎士',description:'完成序章'},
 {id:'assistant',name:'首席鍊金術士的助手',description:'加入調查小隊'},
 {id:'first_answer',name:'知識就是力量',description:'首次答對英文題目'},
 {id:'ten_answers',name:'熟能生巧',description:'答對10道不同英文題目'},
 {id:'romance',name:'比鍊金術更難解的心意',description:'達成戀愛結局'},
 {id:'secret',name:'首席鍊金術士的特別待遇',description:'達成秘密教學結局'},
 {id:'friend',name:'值得信賴的研究夥伴',description:'達成摯友結局'},
 {id:'failure',name:'騎士團不養閒人',description:'首次遭到辭退'},
 {id:'all_endings',name:'鍊金術士的全部可能性',description:'完成阿貝多全部四種結局'}
];
window.Achievements={unlock(id){const all=GameSave.get('achievements',{});if(all[id])return;all[id]=new Date().toISOString();GameSave.put('achievements',all);window.GameUI?.toast('成就解鎖：'+GameData.achievements.find(a=>a.id===id)?.name)},checkAnswers(state){const correct=Object.values(state.answers).filter(a=>a.finalCorrect).length;if(correct) this.unlock('first_answer');if(correct>=10)this.unlock('ten_answers')}};
