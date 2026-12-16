/* MEGASTRUCTURE · diálogo livre com NPCs (texto + voz) */
(()=>{
const C=CITY,pick=(a)=>a[Math.random()*a.length|0];
const ATT={tired:'f',cheery:'k',paranoid:'m',preacher:'m',flat:'m',gruff:'c',sly:'c',kid:'f',drunk:'k',cold:'c',scholar:'k',kind:'k',bored:'c',scared:'f'};
const nz=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const INTENT=[
 ['bye',/\b(tchau|adeus|ate (mais|logo|breve)|flw|falou|xau|vou nessa|vou indo)\b/],
 ['thanks',/(obrigad|valeu|grato|agradec)/],
 ['insult',/(idiota|burro|otario|lixo|inutil|cala a boca|feio|trouxa|imbecil|bosta|merda)/],
 ['name',/(seu nome|quem (e|eh) (voce|vc)|como (voce |vc )?se chama|quem e voce|qual (e )?o seu nome)/],
 ['how',/(como (voce |vc )?(esta|vai|anda)|tudo bem|tudo certo|beleza|como tem passado)/],
 ['iri',/(\biri\b|meu irmao|minha irma|irma|desaparec|procuro (alguem|ela|ele)|mensagem cifrada)/],
 ['flat',/(terra plana|plana|curva|globo|redonda|teto|ceu)/],
 ['end',/(fim do mundo|apocalipse|profecia|sexta|ultimo dia|juizo)/],
 ['robots',/(robo|guardiao|guardioes|policia|guarda|maquina|sentinela|executor|cao[- ]cego|repress)/],
 ['sleep',/(dormir|quarto|cama|hotel|pernoite|descansar|hospedar)/],
 ['food',/(comida|fome|comer|sopa|ramen|bebida|beber)/],
 ['heal',/(curar|ferido|machucad|medico|remedio|doente|saude)/],
 ['car',/(carro|veiculo|dirigir|moto|hover|voador)/],
 ['buy',/(comprar|loja|vender|preco|mercadoria|armas?\b|armadura|trocar|negocio|tem algo|o que vende|catalogo)/],
 ['job',/(missao|trabalho|bico|emprego|precisa de (ajuda|alguem)|tarefa|servico|quest|algo pra fazer|posso ajudar|aceito)/],
 ['rumor',/(boato|noticia|fofoca|rumor|novidade|ouviu|sabe de algo|conte|historia|o que (esta )?acontec|me conta)/],
 ['money',/(dinheiro|drox|moeda|grana|esmola|dar|doar|pagar)/],
 ['city',/(cidade|aterro|lugar|onde (eu )?(estou|estamos)|bairro|regiao|mapa|como chego|direcao)/],
 ['weather',/(chuva|tempo|clima|frio|noite|escuro|luz)/],
 ['joke',/(piada|engracad|rir|humor)/],
 ['me',/(quem sou eu|me conhece|conhece (a )?mim|sabe quem eu sou)/],
 ['greet',/\b(oi|ola|eai|e ai|opa|salve|fala|bom dia|boa noite|boa tarde|hey|eae)\b/]];
const L={
 greet:{f:['...Oi. Pode falar baixo?','Ah. Gente nova. Olá.','Oi... o que você quer de mim?'],c:['Hm. Fala.','O que é?','Tá olhando o quê? Diz logo.'],k:['Olá, forasteiro! Seja bem-vindo ao Aterro!','Ora, uma cara nova! Chegue mais.','Boa noite! Ou dia, ninguém sabe aqui embaixo.'],m:['Você também sentiu? O ar está mudando.','Shhh... eles ouvem. Mas olá.','Finalmente alguém que ainda me ouve!']},
 how:{f:['Vivo. É o que dá pra dizer.','Cansado. Todo mundo aqui está.','Ainda respirando. Já é muito.'],c:['Estou onde sempre estou, não é?','Funcionando.','Não pago pra reclamar.'],k:['Melhor agora que alguém perguntou!','Levando, como todo mundo. A sopa ajuda.','Tudo certo, e com você?'],m:['Atento. Sempre atento.','Pior que ontem, melhor que amanhã. Ou o contrário.','Ninguém está bem. Só fingem.']},
 name:{f:['Pode me chamar de {me}.','{me}. Só isso.'],c:['{me}. E você, quem é?','Me chamam de {me}. Não gaste o nome.'],k:['Sou {me}! {role}, ao seu dispor.','{me}, muito prazer!'],m:['Eu sou {me}. Anote.','{me}. O nome que eles ainda não apagaram.']},
 city:{f:['O Aterro é onde tudo que cai acaba. Eu inclusive.','Aqui embaixo a luz é emprestada. Fique perto das ruas iluminadas.','Cuidado com {area}. Ninguém volta sorrindo de lá.'],c:['O Aterro é o fundo do poço. {area} está logo ali, e ninguém liga.','Cada bairro tem dono. Descubra de quem é o seu.','Ande rápido, com a mão perto da arma.'],k:['O Aterro é feio, mas é meu! {area} é um bom lugar pra começar.','Tem hotel, bar, mercado, de tudo um pouco. Siga as luzes de neon!','Já viu o Mercado Podre? Tem de tudo e nada presta!'],m:['O Aterro não é uma cidade. É um castigo com endereço.','As ruas mudam de lugar quando você pisca. Olha {area}.','Eles construíram em cima de nós. E continuam construindo.']},
 robots:{f:['Fale baixo! Os Guardiões escutam tudo.','Eles batem em quem olha demais. Eu não olho.','Vi um deles quebrar o braço de um homem por causa de uma tosse...'],c:['Latas de aço com cassetete. Não discuta, desvie.','Guardiões: ordem sem cérebro. Tem fraqueza nas juntas.','Se um te notar, corre ou atira primeiro.'],k:['Os Guardiões? Passo longe. Sorria e finja que não vê.','Dizem que vão trocar eles por modelos novos. Piora, né?','Já te falaram que eles odeiam barulho? Bem, evite.'],m:['Não são máquinas. São olhos do Auditor!','Eles estão em tudo! Nos cabos, nas luzes, nos sonhos!','Um dia os cabos vão cair e eles junto. Amém.']},
 flat:{f:['O céu? Nunca vi. Dizem que é um teto.','Plana, redonda... não faz diferença pra quem come lixo.'],c:['Terra plana? Aqui embaixo, é um buraco. Chega.','Teto, céu, tanto faz. Não dá pra comer.'],k:['Hehe, a Dona Lídia diria que é plana! Já falou com ela?','Eu acho que o mundo é um prato bem sujo.'],m:['PLANA! Você nunca viu a curva, viu? NUNCA! Eu provo, olha o horizonte do corredor!','Se fosse redonda, a água escorria. Pensa! O teto é só a tampa!','Eles inventaram a curva pra gente não procurar a beirada.']},
 end:{f:['Dizem que é sexta. Eu só queria que o turno acabasse antes.','Já ouvi tanta profecia... uma vai dar certo, né?'],c:['Todo dia é fim de mundo aqui. Nada muda.','Profeta bom é profeta que paga o próprio drink.'],k:['O Olavo marcou de novo! Essa é a décima segunda vez, hehe.','Se o mundo acabar sexta, tomo sopa quinta!'],m:['SEXTA! Os cabos vão cantar e o teto vai abrir! Arrependa-se!','Eu vi. Uma luz no fundo do corredor. O fim não é fogo, é silêncio.','O Auditor conta os dias. Falta pouco.']},
 job:{f:['Se achar trabalho, me conta. Eu aceito qualquer coisa.','Não tenho nada pra você... só medo.'],c:['Trabalho? Sempre tem. Pergunta pro bar, pro Bram, ou fale com mais gente.','Quer ganhar drox? Mate Guardiões e traga as peças.'],k:['Se quiser ajudar, converse com todo mundo! Sempre tem um bico por aí.','Hmm, deixa eu pensar... talvez eu precise de uma mãozinha!'],m:['Missão? A única: acordar!','Tem coisa grande vindo. Fique de olho.']},
 buy:{f:['Não tenho nada pra vender. Só o que está no corpo.','Procure o Mercado Podre. Eu só tenho trapos.'],c:['Armas? Fale com o Bram. Armadura? O Ravi. Eu não vendo nada.','Compra e venda é no Mercado. Aqui, não.'],k:['Olha, pergunte pros mercadores do Mercado Podre!','Se quiser comprar, tem o Bram e o Ravi, ótimos preços!'],m:['Tudo está à venda. Até o seu nome.','Compre cabos! Cabos são a verdade!']},
 sleep:{f:['O Hotel Poeira é o mais barato. A cama é dura, mas a porta tranca.','Se tiver sorte, o Teodoro dá quarto sem perguntar.'],c:['Hotel? Poeira. Fica ao lado da rodoviária.','Quer dormir? Aluga um quarto. Salva o progresso também.'],k:['Durma num hotel! Tem camas boas e você nunca perde seu lugar.','Poeira, Ninho... qualquer hotel serve!'],m:['Não durma em qualquer lugar! Dorme em quarto trancado.','Quem dorme vê. Quem vê é levado.']},
 food:{f:['Com fome é difícil pensar. A Tia Nilce vende sopa no mercado.','Sopa aguada já é banquete.'],c:['Come lá no ramen. Sopa fria cura qualquer coisa.','Comida? Cuida da vida primeiro.'],k:['Sopa! A Tia Nilce faz a melhor! E quentinha!','Uma tigela e você levanta!'],m:['Nem a comida é segura! Os cabos tocam em tudo!']},
 heal:{f:['Se estiver ferido, o Dr. Ferrugem atende na Clínica.','Dói? Descanse.'],c:['Clínica Ferrugem. Doutor ranzinza, mas bom.','Ferida aberta infecciona. Vai lá.'],k:['Vá à clínica! O doutor é carrancudo, mas tem mão boa.'],m:['Remédio é veneno disfarçado!']},
 car:{f:['Eu nunca tive carro. Só a calçada.','Os carros velhos andam, os novos flutuam. Nenhum é seguro.'],c:['Carro? Ferro-Velho do Zeca. Ele conserta tudo.','Os hovers são rápidos, mas os velhos aguentam mais batida.'],k:['O Zeca! Ele sempre sabe de um carro novo!','Já dirigiu um hover? É como flutuar na sopa!'],m:['Carros têm olhos! Nunca entre sem checar os cabos!']},
 rumor:{f:['Dizem que alguém sumiu perto da Forja Fria...','Ouvi falar de luzes no teto, na Cidadela.','Contam que tem uma antena que ainda funciona, lá nas ruínas.'],c:['Boatos custam drox. Mas hoje estou bonzinho: o Auditor manda nos Guardiões.','Escuta: a Delegacia 7 está recrutando... à força.'],k:['Ah, boato bom! Dizem que a Sé está escondendo algo atrás do altar!','Já ouviu? O Ravi achou uma arma antiga no Depósito 9!'],m:['Eles vão fechar as ruas na sexta!','O teto vai abrir! Vi uma fresta, juro!','O Auditor não dorme. Os cabos choram pra ele.']},
 money:{f:['Qualquer drox ajuda...','Eu aceito. Sem orgulho.'],c:['Dinheiro não compra paz, mas aluga silêncio.','Tá sobrando? Então me dá.'],k:['Hehe, um agrado sempre cai bem!'],m:['Dinheiro é cabo. Não prenda-se!']},
 iri:{f:['Iri...? O nome me é familiar. Alguém perguntou por ela antes.','Não sei de ninguém sumido... aqui todo mundo some.'],c:['Procurando gente? Pergunte à Madame Quartzo, no Cabo Solto.','Sumir é o esporte local.'],k:['Alguém procurando uma moça? Tente a Forja Fria ou a Madame Quartzo!'],m:['Ela foi levada! Eu vi uma luz branca! Os cabos a chamaram!']},
 weather:{f:['A chuva nunca para. Parece que o teto chora.','Frio. A gente se acostuma.'],c:['Chuva ácida disfarçada de água. Cuide da arma.','Escuro é escuro, mas pelo menos tem neon.'],k:['Chuva boa! Lava a sujeira por uns cinco minutos!'],m:['Não é chuva! É o teto vazando verdades!']},
 joke:{f:['Piada? Eu esqueci como rir.'],c:['Uma piada: o salário. Entendeu? Não? Normal.'],k:['Sabe por que o Guardião atravessou a rua? Porque o código mandou! Hehehe.','O que um cabo diz pro outro? "Estamos ligados!" Hahaha!'],m:['A piada é a Terra redonda!']},
 me:{f:['Você é novo. Dá pra ver.','Não sei. Mas já te vi chegando no ônibus.'],c:['Forasteiro. Fim da lista.','Alguém que não sabe onde se meteu.'],k:['Claro que sim! O forasteiro que chegou de ônibus!'],m:['Eu te vi nos cabos! Tem um símbolo na sua testa!']},
 thanks:{f:['De nada...','Não foi nada.'],c:['Hm. Quando precisar.','Tá.'],k:['Por nada, amigo!','Disponha!'],m:['O agradecimento é a moeda mais rara!']},
 insult:{f:['...Por que você me trata assim?','*se encolhe*'],c:['Respeito, forasteiro. Ou eu chamo os Guardiões.','Fala mais uma vez, aposto que não repete.'],k:['Ei! Sem ofensas, hein!','Nossa, que grosseria...'],m:['Os cabos ouviram isso. Todos eles.']},
 bye:{f:['Até... tente voltar inteiro.','Tchau.'],c:['Some.','Vai. E feche a porta.'],k:['Volte sempre! E leve um guarda-chuva!','Até mais! Cuidado com os Guardiões!'],m:['Vai. Lembre: sexta! SEXTA!','Os cabos te guiem. Ou te comam.']},
 fall:{f:['Não entendi... fale mais claro, por favor.','Hm... pode repetir? Estou com a cabeça longe.'],c:['Não entendi. Diga de novo, ou vá embora.','Fala direito.'],k:['Hehe, não peguei! Tenta de outro jeito!','Ih, me perdi. Pergunta sobre a cidade, os Guardiões, sono... tudo!'],m:['O que você disse? Os cabos zumbiram junto!','Não faz sentido... nem pra mim.']}};
function sty(npc,text){const s=npc.def.style;let t=text;
 switch(s){case'tired':t=pick(['*suspira* ','... ','Hm. ',''])+t;break;case'cheery':if(Math.random()<.5)t+=pick([' Hehe!',' ;)',' Ótimo, né?']);break;
  case'paranoid':if(Math.random()<.5)t='*olha pros lados* '+t;if(Math.random()<.4)t=t.replace(/\b(\w{5,})\b/,m=>m.toUpperCase());break;
  case'preacher':if(Math.random()<.6)t+=pick([' Amém.',' Os cabos ouvem.',' Arrependei-vos.']);break;case'flat':if(Math.random()<.5)t+=pick([' E eu provo!',' Abra os olhos!',' Não há curva!']);break;
  case'gruff':if(Math.random()<.5)t='Hmpf. '+t;break;case'sly':if(Math.random()<.5)t=pick(['Ora, ora... ','Hm, querido... ','Escuta, docinho: '])+t;if(Math.random()<.25)t+=' Tudo tem preço.';break;
  case'kid':if(Math.random()<.5)t='Ei, ei! '+t;if(Math.random()<.4)t+=' Tá?';break;case'drunk':t='*hic* '+t.replace(/s/g,(m,o)=>Math.random()<.2?'sh':m);break;
  case'cold':t=t.replace(/!/g,'.');break;case'scholar':if(Math.random()<.4)t='Interessante. '+t;break;case'kind':if(Math.random()<.4)t='Ah, meu bem... '+t;break;case'scared':if(Math.random()<.4)t+=' ...por favor, baixa a voz.';break}
 return t}
const fill=(t,n)=>{const A=C.areaHere?C.areaHere():'aqui';return t.replace('{me}',n.def.name).replace('{role}',n.def.role.toLowerCase()).replace('{area}',A)};
C.intentOf=txt=>{const t=nz(txt);for(const[k,re]of INTENT)if(re.test(t))return k;return null};
C.reply=(n,txt)=>{const d=n.def,att=ATT[d.style]||'c',it=C.intentOf(txt);n.rel=n.rel||0;
 const R={intent:it,act:null};let line=null;
 const named=d.named&&d.lines;
 if(it=='money'){R.act='give'}
 if(it=='job'||(!it&&/aceit|sim\b|topo|fechado/.test(nz(txt)))){const q=C.Q&&C.Q.offerFor(n);if(q){R.act='offer';R.q=q;line=C.Q.offerText(q)}else if(C.Q&&C.Q.activeFor(n)){line=C.Q.hintFor(n)}}
 if(it=='buy'){if(d.shop){R.act='shop';line=pick(['Dá uma olhada no que tenho.','Quer ver? Escolha com calma.'])}else if(d.food){R.act='food';line='Sopa quente, 8 drox. Quer?'}else if(d.trainer){R.act='train';line='Eu ensino habilidades. Gaste seus pontos.'}else if(d.car){line='Carros? Pegue um estacionado perto e leve. Se bater feio, volta aqui que eu conserto.'}}
 if(it=='sleep'&&d.rest){R.act='rest';line='Os quartos estão atrás do balcão. Escolha uma cama e durma. Salva seu progresso.'}
 if(it=='heal'&&d.heal){R.act='heal';line='Deita aí. São 15 drox pelo tratamento.'}
 if(it=='food'&&d.food){R.act='food';line='Sopa quente, 8 drox. Quer?'}
 if(!line&&it=='name'&&d.bio&&Math.random()<.5)line=fill(pick(L.name[att]),n)+' '+pick(d.bio);
 if(!line&&(it=='rumor'||it=='city')&&C.Q&&C.Q.rumor&&Math.random()<.5){const r=C.Q.rumor(n);if(r)line=r}
 if(!line){const k=it||'fall';const pool=L[k]?L[k][att]||L[k].c:L.fall.c;line=fill(pick(pool),n)}
 if(d.bio&&!it&&Math.random()<.25)line=pick(d.bio);
 R.text=sty(n,line);if(C.Q&&C.Q.onTalk&&!R.act){const t=C.Q.onTalk(n,it);if(t){R.text=t}}return R};
/* ---------- voz ---------- */
let VOZ=[],ttsOK=typeof speechSynthesis!='undefined';
const loadV=()=>{try{VOZ=speechSynthesis.getVoices().filter(v=>/pt/i.test(v.lang))}catch(e){}};if(ttsOK){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
C.voiceOn=true;
C.speak=(n,text,onend)=>{const clean=text.replace(/\*[^*]*\*/g,'').replace(/\.\.\./g,', ').trim();if(!clean)return;
 if(C.voiceOn&&ttsOK){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(clean);u.lang='pt-BR';if(VOZ.length){const h=[...(n.def.id||'x')].reduce((a,c)=>a+c.charCodeAt(0),0);u.voice=VOZ[h%VOZ.length]}u.pitch=Math.max(.1,Math.min(2,n.def.pitch||1));u.rate=Math.max(.6,Math.min(1.5,n.def.rate||1));u.volume=.95;if(onend)u.onend=onend;speechSynthesis.speak(u);return}catch(e){}}
 C.blips(n,clean)};
C.blips=(n,txt)=>{const p=220*(n.def.pitch||1);let i=0;const iv=setInterval(()=>{if(i>=txt.length||!C.dlg){clearInterval(iv);return}if(/[a-zA-Zà-ú]/.test(txt[i])&&i%2==0)SFX.blip(p*(1+(txt.charCodeAt(i)%5)*.08));i++},45)};
C.hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
/* ---------- interface do diálogo ---------- */
let el=null,box,nm,rl,tx,chips,inp,typing=0;
const mk=(t,css,p)=>{const e=document.createElement(t);if(css)e.style.cssText=css;if(p)p.appendChild(e);return e};
C.initTalk=()=>{if(el)return;el=mk('div','display:none;position:fixed;z-index:35;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom,0px));width:min(94vw,640px);background:linear-gradient(180deg,#0c1014f2,#0a0d10f8);border:1px solid #35e8ff88;box-shadow:0 0 22px #35e8ff33,inset 0 0 30px #00000088;color:#d8e6e8;font:14px monospace;padding:12px 14px;border-radius:2px',document.body);el.className='cui';
 if(document.documentElement.classList.contains('tch')){el.style.bottom='auto';el.style.top='calc(env(safe-area-inset-top,0px) + 8px)'}
 const hd=mk('div','display:flex;justify-content:space-between;align-items:baseline;gap:8px',el);nm=mk('b','color:#35e8ff;font-size:16px;letter-spacing:1px',hd);rl=mk('span','color:#8aa0a6;font-size:11px;flex:1;text-align:right',hd);const x=mk('button','background:none;border:1px solid #ff3a2f99;color:#ff6a5a;font:bold 12px monospace;padding:2px 9px',hd);x.textContent='✕';x.onclick=()=>C.endTalk();
 tx=mk('div','min-height:3.4em;max-height:28vh;overflow:auto;margin:8px 0;line-height:1.5;color:#f0f6f6;-webkit-user-select:text;user-select:text',el);chips=mk('div','display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px',el);
 const row=mk('form','display:flex;gap:6px',el);inp=mk('input','flex:1;min-width:0;font:16px monospace;background:#05080acc;color:#fff;border:1px solid #35e8ff88;padding:9px;border-radius:0',row);inp.placeholder='Digite sua fala…';inp.maxLength=140;inp.autocomplete='off';const sb=mk('button','background:#05080a;color:#35e8ff;border:1px solid #35e8ff;font:bold 12px monospace;padding:0 14px',row);sb.textContent='FALAR';sb.type='submit';
 row.onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;inp.value='';C.say(v)};['keydown','keyup','keypress'].forEach(ev=>inp.addEventListener(ev,e=>{e.stopPropagation();if(ev=='keydown'&&e.code=='Escape')C.endTalk()}));
 el.addEventListener('mousedown',e=>e.stopPropagation());el.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});el.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true})};
const chip=(label,fn)=>{const b=mk('button','background:#0a1418;color:#9ae8ff;border:1px solid #35e8ff66;font:12px monospace;padding:6px 10px;border-radius:14px',chips);b.type='button';b.textContent=label;b.onclick=e=>{e.stopPropagation();SFX.click();fn()}};
function typeOut(text){clearInterval(typing);let i=0;tx.textContent='';typing=setInterval(()=>{i+=2;tx.textContent=text.slice(0,i);tx.scrollTop=1e5;if(i>=text.length){clearInterval(typing)}},CFG&&CFG.chatType?1000/CFG.chatType*2:30)}
function npcSay(R){const n=C.dlg;if(!n)return;typeOut(n.def.name+': '+R.text);C.speak(n,R.text);C.lastR=R;buildChips(R)}
function buildChips(R){chips.innerHTML='';const n=C.dlg,d=n.def;
 if(R&&R.act=='offer'&&R.q)chip('✔ Aceitar: '+R.q.title,()=>{C.Q.accept(R.q);npcSay({text:'Combinado. Boa sorte, forasteiro.',act:null})});
 chip('Missão',()=>C.say('missão'));chip('Boatos',()=>C.say('boatos'));chip('Quem é você?',()=>C.say('qual o seu nome?'));
 if(d.shop)chip('🛒 Comprar',()=>doAct('shop'));if(d.food)chip('🍜 Sopa (8)',()=>doAct('food'));if(d.heal)chip('✚ Tratar (15)',()=>doAct('heal'));if(d.trainer)chip('★ Treinar',()=>doAct('train'));if(d.rest)chip('🛏 Quartos',()=>doAct('rest'));
 chip('Dar 5 drox',()=>doAct('give'));chip('Tchau',()=>C.endTalk())}
function doAct(a){const n=C.dlg;if(!n)return;
 if(a=='shop'){const t=n.def.shop;C.endTalk();if(t)shopOpen(t)}
 else if(a=='food'){if(drox<8){SFX.deny();npcSay({text:'Sem drox, sem sopa. Sinto muito.'});return}drox-=8;P.hp=Math.min(MH(),P.hp+45);SFX.buy();npcSay({text:'Tome. Quentinha. +45 de vida.'});C.Q&&C.Q.event&&C.Q.event('buy','food')}
 else if(a=='heal'){C.heal(15,1);npcSay({text:P.hp>=MH()-1?'Pronto. Você está novo em folha, se é que isso existe aqui.':'Sem drox, sem cura.'})}
 else if(a=='train'){C.endTalk();C.fmenu(1,'skills')}
 else if(a=='rest'){C.endTalk();C.note('Escolha uma cama atrás do balcão e aperte E.')}
 else if(a=='give'){if(drox<5){SFX.deny();npcSay({text:'Você mal tem pra você, forasteiro.'});return}drox-=5;n.rel=(n.rel||0)+1;SFX.coin();C.xp(3,'gentileza');npcSay({text:sty(n,pick(['Obrigado. Mesmo. Não esqueço disso.','Que os cabos te protejam.','Ei... ninguém faz isso aqui. Valeu.']))})}}
C.say=txt=>{const n=C.dlg;if(!n)return;SFX.click();typeOut('Você: '+txt);setTimeout(()=>{if(C.dlg!==n)return;const R=C.reply(n,txt);if(R.act&&R.act!='offer'&&R.act!='give'&&!R.text){doAct(R.act);return}npcSay(R);if(R.act=='food'||R.act=='heal'||R.act=='shop'||R.act=='train')buildChipsFocus(R.act)},420)};
function buildChipsFocus(a){}
C.talk=n=>{C.initTalk();if(C.dlg)return;C.dlg=n;n.talking=true;for(const k in K)K[k]=0;fire=0;jx=jy=0;
 el.style.display='block';nm.textContent=n.def.name;rl.textContent=n.def.role+(n.def.named?'':'');document.body.classList.add('talking');
 const first=!n.met;n.met=1;let R=null;const qt=C.Q&&C.Q.onTalk&&C.Q.onTalk(n,'greet');
 if(qt)R={text:qt};else{R=C.reply(n,'oi');if(!n.def.named&&n.def.sign)R.text=sty(n,pick(['Você aí! Leia a placa e abra os olhos!','Pare! Você precisa saber a verdade!']))}
 npcSay(R);if(!/(Android|iPhone|iPad)/i.test(navigator.userAgent))setTimeout(()=>inp.focus(),50);
 document.exitPointerLock&&document.exitPointerLock();CITY.talkOpen=1};
C.endTalk=()=>{if(!C.dlg)return;C.dlg.talking=false;C.dlg=null;C.hush();clearInterval(typing);el.style.display='none';document.body.classList.remove('talking');CITY.talkOpen=0;inp.blur();if(!touch&&on)try{const p=R.domElement.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}};
})();
