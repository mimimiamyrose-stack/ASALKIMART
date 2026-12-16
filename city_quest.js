/* MEGASTRUCTURE · missões (120 de campanha + bicos infinitos), XP, habilidades */
(()=>{
const C=CITY,pick=C.pick;const Q={};C.Q=Q;
const NPCLM={keko:'rodov',teodoro:'hotel',quartzo:'bar',bram:'mercado',ravi:'mercado',wu:'mercado',nilce:'mercado',olavo:'praca',lidia:'praca',ferrugem:'clinica',zeca:'ferro',irma:'se',ruan:'antena',iri:'cidadela'};
const INLM={forja:'forja',se:'se',delegacia:'delegacia',dele:'delegacia',deposito:'deposito',biblio:'biblio',cidadela:'cidadela',antena:'antena',elevador:'elevador',rodov:'rodov',praca:'praca'};
const NAMEOF={keko:'Keko',teodoro:'Seu Teodoro',quartzo:'Madame Quartzo',bram:'Bram',ravi:'Ravi',wu:'Oráculo Wu',nilce:'Tia Nilce',olavo:'Profeta Olavo',lidia:'Dona Lídia',ferrugem:'Dr. Ferrugem',zeca:'Zeca',irma:'Irmã Calada',ruan:'Capitão Ruan',iri:'Iri'};
const G=(lm,txt,r)=>({t:'goto',lm,r:r||26,txt}),TK=(npc,txt,line)=>({t:'talk',npc,txt:txt||'Fale com '+NAMEOF[npc],line}),KL=(n,txt,o)=>Object.assign({t:'kill',n,txt:txt||'Destrua '+n+' robôs'},o||{}),IN=(id,txt,line)=>({t:'interact',id,txt,line}),EN=(kind,lm,txt)=>({t:'enter',kind,lm,txt}),SL=txt=>({t:'sleep',txt:txt||'Durma numa cama de hotel'}),DR=(m,txt)=>({t:'drive',m,txt:txt||'Dirija '+m+' metros'}),BY=(what,txt)=>({t:'buy',what,txt}),LV=n=>({t:'level',n,txt:'Chegue ao nível '+n}),SV=(sec,lm,txt,r)=>({t:'survive',sec,lm,r:r||34,txt:txt||'Sobreviva '+sec+' segundos'}),CU=id=>({t:'cut',id,txt:''}),EX=(n,txt)=>({t:'explore',n,txt:txt||'Explore '+n+' quarteirões novos'});
const XS=(k,txt,lm)=>({t:'x',k,txt,lm});
const A=[]; // [ato,título,descrição,...passos]
const m=(act,title,desc,...steps)=>A.push({act,title,desc,steps});
/* ===== ATO I — CHEGADA ===== */
m(1,'Fim da Linha','O ônibus partiu. Você está sozinho no Aterro, o último andar da megaestrutura.',CU('bus'),G('rodov','Saia da plataforma da rodoviária',14),XS('walk','Siga a seta até o Hotel Poeira','hotel'),TK('teodoro','Fale com a recepção do hotel',"Chegou tarde. Todo mundo chega tarde aqui. Só sobrou o 3012, no último andar: trinta andares de vista pra uma cidade que ninguém quer ver. Toma a chave. O elevador fica à esquerda e, se ele parar, não grite: ninguém vem."),XS('lift','Pegue o elevador até o 30º andar','hotel'),XS('door','Abra a porta do quarto 3012'),XS('smoke','Fume um cigarro na varanda'),XS('back','Volte para dentro: começou a chover'),XS('bed','Descanse na cama'),XS('out','Desça e explore a cidade','hotel'));
m(1,'Um Garoto Esperto','Um menino rouba sua atenção — e quase sua carteira.',TK('keko','Fale com o garoto Keko','Ei, forasteiro! Quer um guia? Cinco drox... brincadeira. Vi você entrando no Hotel Poeira ontem. O Seu Teodoro não faz perguntas, né?'));
m(1,'Procura-se Teto','Sem cama, você não dura uma noite no Aterro.',G('hotel','Vá ao Hotel Poeira'),EN('hotel','hotel','Entre no Hotel Poeira'));
m(1,'Seu Teodoro','O recepcionista parece dormir de olhos abertos.',TK('teodoro','Fale com Seu Teodoro no balcão','Quarto 2, no fundo. A cama é sua. Durma — e o progresso é salvo. Não é caridade: é o único jeito de saber quem ainda está vivo.'));
m(1,'Primeira Noite','Deite-se e deixe a megaestrutura zumbir.',SL('Durma numa cama do Hotel Poeira'));
m(1,'Estômago Vazio','Sopa quente é o que separa os fortes dos fracos.',G('mercado','Vá ao Mercado Podre'),TK('nilce','Fale com a Tia Nilce','Sopa de cabo com legumes, oito drox. Coma. Você tem cara de quem veio de longe e esqueceu de jantar.'),BY('food','Compre uma sopa (8 drox)'));
m(1,'Ferro e Pólvora','Quem anda desarmado no Aterro vira exemplo.',TK('bram','Fale com Bram, o mercador de armas','Hm. Mãos limpas. Isso muda rápido. Quando tiver drox, volte. Enquanto isso... leve isto: cuidado com os Guardiões.'));
m(1,'Pele de Aço','Uma armadura pode ser a diferença entre voltar e virar sucata.',TK('ravi','Fale com Ravi, o armeiro','Armadura! Tenho placas, tenho tudo! Dizem que a Furtiva engana sensores, a Pesada aguenta tiro. Escolha com carinho!'));
m(1,'A Mensagem','Iri deixou uma mensagem antes de sumir. O endereço leva a um bar.',G('bar','Vá ao Bar Cabo Solto'),CU('quartzo'),TK('quartzo','Fale com Madame Quartzo','Sua irmã esteve aqui. Eu a vi na Forja Fria, depois sumiu. Faça-me um favor e eu conto o resto: aprenda a se defender antes.'));
m(1,'Primeiro Sangue','Os Guardiões patrulham as ruas. Treine neles.',KL(3,'Destrua 3 robôs Guardiões'));
m(1,'Ouvindo as Ruas','Os loucos da praça falam muito. Alguns falam verdades.',G('praca','Vá à Praça dos Cegos'),TK('olavo','Fale com o Profeta Olavo','SEXTA! Os cabos vão cantar! Mas escuta: o teto tem uma fresta. Quem sumiu, foi pra cima. Ou pra Forja.'),TK('lidia','Fale com Dona Lídia','Plana, querido! Não há curva! E vi sua irmã passar: tinha um cartão metálico no pescoço.'));
m(1,'Curativo','Ferido e sem remédio, a cidade vence.',G('clinica','Vá à Clínica Ferrugem'),TK('ferrugem','Fale com o Dr. Ferrugem','Eu a tratei: queimadura de cabo. Pediu que ninguém soubesse. Disse que ia à Forja pegar "o que é nosso".'));
m(1,'Pé na Estrada','Carros ajudam em um bairro sem fim.',DR(150,'Dirija qualquer carro por 150 metros (E para entrar)'));
m(1,'Zeca do Ferro-Velho','Zeca conhece cada carro e cada peça do Aterro.',G('ferro','Vá ao Ferro-Velho do Zeca'),TK('zeca','Fale com Zeca','Carros? Tenho velhos que andam e hovers que flutuam. Pega um lá fora, devolve inteiro. Ou não. Hehe.'));
m(1,'Cães de Sucata','Cães-Cegos rondam o ferro-velho e mordem tudo.',KL(4,'Destrua 4 robôs perto do ferro-velho',{lm:'ferro',r:90}));
m(1,'Rastros de Iri','As pistas levam à Forja Fria.',G('forja','Vá à Forja Fria'));
m(1,'Portão Frio','A Forja é vigiada por Guardiões.',EN('factory','forja','Entre na Forja Fria'),KL(3,'Neutralize os robôs da Forja',{lm:'forja',r:60}));
m(1,'O Armário 14','Iri trabalhou aqui. Deixou algo no armário 14.',IN('forja_term','Acesse o terminal da Forja','Registro: "Funcionária 14 — transferida à Delegacia 7. Acesso revogado." Havia um alerta de segurança anexado.'),IN('forja_locker','Abra o armário 14','Dentro: um cartão de acesso rachado e uma foto sua e de Iri, crianças.'));
m(1,'Cartão Rachado','Madame Quartzo reconhece o cartão.',G('bar','Volte ao Cabo Solto'),TK('quartzo','Mostre o cartão a Madame Quartzo','Esse cartão abre a Delegacia 7. Por dentro. Mas antes, precisamos de gente do nosso lado. Vá à Sé dos Cabos. Fale com a Irmã.'));
m(1,'Testemunha','Algo acontece na praça. Os Guardiões não pedem licença.',G('praca','Vá à Praça dos Cegos',30),CU('repress'));
m(1,'Intervir','Você pode ficar olhando ou agir.',KL(2,'Derrube os robôs que agridem civis',{lm:'praca',r:70}));
m(1,'Poeira no Bolso','Nível 3 abre portas.',LV(3));
m(1,'Dívida do Garoto','Keko quer pagar o favor.',TK('keko','Volte a Keko','Vi coisas na Delegacia. Muitos Guardiões, e um cheiro de metal quente. Cuidado, forasteiro.'));
m(1,'Estoque de Sopa','Um bom viajante nunca fica sem comida.',BY('food','Compre mais uma sopa'),TK('bram','Volte a Bram','Você sobreviveu. Impressionante. Tem desconto na primeira peça.'));
m(1,'Último Teto do Dia','Feche o primeiro ato dormindo em segurança.',G('hotel','Volte ao Hotel Poeira'),SL('Durma no hotel e salve'));
/* ===== ATO II — OS QUE ESPERAM ===== */
m(2,'O Chamado','Uma visão atravessa a cidade: os cabos cantam.',CU('prophet'),G('se','Vá à Sé dos Cabos'));
m(2,'Irmã Calada','A líder fala baixo para que os cabos escutem.',EN('temple','se','Entre na Sé dos Cabos'),TK('irma','Fale com a Irmã Calada','Sua irmã esteve entre nós. Sentiu o chamado. O altar guarda o que ela deixou. Mas os Guardiões vêm.'));
m(2,'Voz nos Cabos','O terminal do altar ainda pulsa.',IN('se_term','Acesse o arquivo do altar','Fragmento: "Auditor — Protocolo de Silêncio. Meta: 100% da cidade em obediência até o fim da década."'));
m(2,'Prova de Fé','A Sé é atacada por Guardiões.',KL(4,'Defenda a Sé dos Cabos',{lm:'se',r:70}));
m(2,'Cofre das Ofertas','Os fiéis guardam mais que oração.',IN('se_cofre','Abra o cofre de ofertas','Drox, velas e um mapa antigo marcando uma antena nas ruínas.'));
m(2,'Terra Plana?','Dona Lídia insiste: o mapa prova que o mundo é plano.',G('praca','Vá à Praça dos Cegos'),TK('lidia','Mostre o mapa a Dona Lídia','O mapa é plano! Viu? Eu avisei! ...e a antena marcada lá é a que sobrou do tempo da superfície.'));
m(2,'Sexta-Feira','Olavo jura que o fim é sexta.',TK('olavo','Fale com o Profeta Olavo','Eu vi o teto abrir! O Auditor controla a luz! Vá à antena. Ligue pro mundo de cima!'));
m(2,'Ao Pé da Antena','As ruínas guardam a antena.',G('antena','Vá à Torre Antena',30));
m(2,'Capitão Ruan','Um ex-programador dos Guardiões esconde-se entre ferros.',TK('ruan','Fale com o Capitão Ruan','Eu escrevi o primeiro código dos Guardiões. Achei que ia proteger. Agora querem silenciar o mundo. Preciso do rádio.'));
m(2,'Código Velho','O rádio ainda tem fôlego.',IN('antena_rad','Ligue o rádio da antena','Chiado... e uma voz de criança: "Aqui embaixo, aqui embaixo."'));
m(2,'Defender a Antena','O sinal atrai Guardiões.',SV(45,'antena','Defenda a antena por 45 segundos'));
m(2,'Peças Faltando','Ruan precisa de componentes do Depósito 9.',G('deposito','Vá ao Depósito 9',30));
m(2,'Caixote Um','A primeira caixa está no fundo do depósito.',EN('warehouse','deposito','Entre no Depósito 9'),IN('deposito_c1','Abra o caixote 1','Capacitores velhos, bons o bastante.'));
m(2,'Caixote Dois','Mais peças.',IN('deposito_c2','Abra o caixote 2','Um sintonizador quase intacto.'));
m(2,'Caixote Três','A última peça.',IN('deposito_c3','Abra o caixote 3','O cristal do oscilador. Perfeito.'));
m(2,'Segurança do Depósito','Os robôs notaram o roubo.',KL(5,'Destrua os robôs do depósito',{lm:'deposito',r:60}));
m(2,'Terminal Frio','O terminal tem logs do Auditor.',IN('deposito_term','Acesse o terminal do depósito','Log: "Remessa de unidades Executor — destino: Cidadela Cinza."'));
m(2,'Peças para Ruan','Entregue o material.',G('antena','Volte à Torre Antena'),TK('ruan','Entregue as peças a Ruan','Perfeito. Dá pra emitir um sinal curto. Preciso de tempo. Enquanto isso, a Quartzo pode ter novidades.'));
m(2,'Informante','A Madame sabe mais do que diz.',G('bar','Vá ao Cabo Solto'),TK('quartzo','Fale com Madame Quartzo','O Auditor é uma IA presa na Cidadela. Guardiões são os braços dela. E sua irmã foi levada pra lá — viva, quando saiu da Delegacia.'));
m(2,'Gasolina de Cabo','Um carro de fuga pode salvar vidas.',DR(300,'Dirija 300 metros'));
m(2,'Hover de Zeca','Zeca tem um modelo novo.',G('ferro','Vá ao ferro-velho'),TK('zeca','Fale com Zeca','Peguei esse hover num leilão de sucata. Voa baixo, mas aguenta uma batida. Leva.'));
m(2,'Quatro Rodas, Zero Freio','Teste o hover nas ruas.',DR(500,'Dirija 500 metros'));
m(2,'Eco da Antena','O sinal volta, mas distorcido.',G('antena','Volte à antena'),IN('antena_rad','Escute o retorno','"...Iri... Cidadela... a luz está quebrada... procurem o núcleo..."'));
m(2,'Vozes do Teto','Mais loucos, mais verdades.',G('praca','Vá à Praça dos Cegos'),TK('olavo','Fale com Olavo','Eles vão fechar as ruas! O corredor da Delegacia vira ratoeira!'));
m(2,'Agitadores','Os Guardiões reprimem quem fala demais.',KL(4,'Proteja os pregadores da praça',{lm:'praca',r:80}));
m(2,'Panfletos','A cidade precisa saber.',EX(4,'Espalhe a notícia: explore 4 quarteirões novos'));
m(2,'Doutor Ferrugem','O médico vai ajudá-lo mais do que pensa.',G('clinica','Vá à Clínica Ferrugem'),TK('ferrugem','Fale com o Dr. Ferrugem','Posso falsificar um atestado pra você entrar na Delegacia como detento transferido. Será doloroso.'));
m(2,'Tratamento Pesado','Prepare-se para o pior.',BY('food','Compre uma sopa'),LV(5));
m(2,'Bram Confia','Bram oferece sua melhor peça.',G('mercado','Vá ao Mercado Podre'),TK('bram','Fale com Bram','Pegue isso. Não é presente: é investimento. Atire primeiro, pergunte depois.'));
m(2,'Treino com Wu','O Oráculo ensina técnicas que valem mais que armas.',TK('wu','Fale com o Oráculo Wu','Seu corpo aprende. Gaste seus pontos de habilidade no menu — vale cada drox.'));
m(2,'Pedágio de Ferro','Guardiões bloqueiam o caminho da Delegacia.',G('delegacia','Aproxime-se da Delegacia 7',40));
m(2,'Reconhecimento','Observe a Delegacia sem ser notado.',KL(3,'Elimine os batedores da Delegacia',{lm:'delegacia',r:70}));
m(2,'Sombra Furtiva','Fique fora da vista.',EX(3,'Contorne a Delegacia: explore 3 quarteirões novos'));
m(2,'Noite Quente','Recupere-se antes do próximo passo.',G('hotel','Volte ao Hotel Poeira'),SL());
m(2,'Fim do Ato II','Mais perguntas do que respostas.',TK('quartzo','Fale com Madame Quartzo','A Delegacia é o próximo passo. Entre pela frente com o cartão, saia pelos fundos. Se sobreviver, venha me contar.'));
/* ===== ATO III — O AUDITOR ===== */
m(3,'Delegacia 7','Hora de entrar na toca do lobo.',CU('raid'),EN('precinct','delegacia','Entre na Delegacia 7'));
m(3,'Sala de Registros','Os arquivos guardam o destino de Iri.',IN('delegacia_term','Acesse o terminal de registros','Detenta 14: transferida à Cidadela. Motivo: "tentativa de acesso ao núcleo".'));
m(3,'Guardas na Porta','Os robôs da Delegacia reagem.',KL(5,'Abata os guardas da Delegacia',{lm:'delegacia',r:60}));
m(3,'Arquivo de Provas','Algo ficou guardado para provar o que o Auditor faz.',IN('dele_arquivo','Abra o arquivo de provas','Gravações, nomes, datas. E um diário assinado "Iri".'));
m(3,'Os Presos','Liberte quem estava injustamente trancado.',TK('keko','Fale com os detentos (Keko vai ajudar)','Eles dizem que ela foi levada à Cidadela. Corra!'));
m(3,'Fuga em Alta Velocidade','Guardiões perseguem você.',DR(400,'Fuja dirigindo por 400 metros'));
m(3,'Ruan Precisa','O Capitão tem um plano.',G('antena','Vá à antena'),TK('ruan','Fale com Ruan','Eu sei como desligar parte do Auditor: dois terminais, um em cada ponta da cidade. Primeiro, o da Biblioteca Soterrada.'));
m(3,'Biblioteca Soterrada','Subterrâneo, empoeirado, perigoso.',G('biblio','Vá à Biblioteca Soterrada',30),EN('library','biblio','Entre na Biblioteca'));
m(3,'Estantes Caídas','Nada fácil de atravessar.',KL(3,'Elimine os Cães-Cegos',{lm:'biblio',r:60,kind:'cao'}));
m(3,'Terminal Danificado','Reviva o terminal.',IN('biblio_term','Reative o terminal','O terminal dá um bipe: "Protocolo de Desligamento — parte 1 de 2 reconhecida."'));
m(3,'Microfichas','Registros do Auditor antes da corrupção.',IN('biblio_cofre','Abra o cofre de microfichas','Um nome: "Dr. Mara Quinto — criadora da IA Auditor". Seu pai.'));
m(3,'Estudioso','Alguém aqui sabe mais.',TK('ruan','Compartilhe a descoberta com Ruan','Seu pai... ele criou o Auditor para proteger a cidade. Se a IA corrompeu, só o núcleo pode consertá-la.'));
m(3,'Segundo Terminal','O outro terminal fica na Cidadela, nos fundos.',G('cidadela','Aproxime-se da Cidadela Cinza',50));
m(3,'Perímetro','A Cidadela é vigiada por dezenas de robôs.',KL(6,'Abata os robôs do perímetro',{lm:'cidadela',r:90}));
m(3,'Hora de Reforçar','Você precisa de equipamento melhor.',LV(8));
m(3,'Compras','Bram e Ravi têm novidades.',G('mercado','Vá ao Mercado Podre'),TK('bram','Fale com Bram'),TK('ravi','Fale com Ravi'));
m(3,'Carros Blindados','Zeca tem um truque.',G('ferro','Vá ao ferro-velho'),TK('zeca','Fale com Zeca','Blindagem improvisada. Sem frescura. Pode bater à vontade.'));
m(3,'Travessia','A Cidadela fica longe.',DR(600,'Dirija 600 metros'));
m(3,'Vigília Noturna','Descanse antes da invasão.',G('ninho','Vá ao Hotel Ninho',30),SL('Durma no Hotel Ninho'));
m(3,'Sinal de Fumaça','A Sé pode ajudar.',G('se','Vá à Sé dos Cabos'),TK('irma','Fale com a Irmã Calada','Os cabos estão inquietos. Eles sentem o Auditor desmoronar. Leve minha bênção e meus fiéis estarão aqui.'));
m(3,'Aliados','Reúna seus aliados na praça.',G('praca','Vá à Praça dos Cegos'),TK('olavo','Fale com Olavo','É SEXTA! Hoje! O fim é hoje!'),TK('lidia','Fale com Lídia','Hoje a curva cai! Vá!'));
m(3,'Ruas Fechadas','Guardiões bloqueiam as ruas.',KL(6,'Abra caminho pela avenida',{lm:'praca',r:110}));
m(3,'Lealdade','Quartzo quer ver você antes.',G('bar','Vá ao Cabo Solto'),TK('quartzo','Fale com Madame Quartzo','Tome. Um transmissor. Quando entrar na Cidadela, aperte. Vamos te dar cobertura.'));
m(3,'Plano de Invasão','Ruan repassa o plano.',G('antena','Vá à antena'),TK('ruan','Fale com Ruan','Dois terminais, o núcleo, um elevador. Se algo der errado... corra.'));
m(3,'Defesa Final da Antena','Sua base é atacada.',SV(60,'antena','Defenda a antena por 60 segundos'));
m(3,'Pulso de Ferro','Resistência e fôlego.',LV(10));
m(3,'Reforços do Auditor','Executores aparecem pela cidade.',KL(2,'Destrua 2 robôs Executores',{kind:'executor'}));
m(3,'Voo Baixo','Domine o hover.',DR(800,'Dirija 800 metros'));
m(3,'O Pátio','A frente da Cidadela é um campo minado de robôs.',G('cidadela','Chegue ao pátio da Cidadela',30),KL(5,'Abata os robôs do pátio',{lm:'cidadela',r:60}));
m(3,'A Porta','Entre na toca.',EN('citadel','cidadela','Entre na Cidadela Cinza'));
m(3,'Corredor Vermelho','Cada passo é vigiado.',KL(6,'Elimine os guardas do saguão',{lm:'cidadela',r:60}));
m(3,'Terminal da Cidadela','O segundo terminal.',IN('cidadela_term','Acesse o console da Cidadela','Desligamento parte 2 de 2 aceito. O núcleo ficou vulnerável.'));
m(3,'O Diário de Iri','Você finalmente a encontra.',CU('iri'),TK('iri','Fale com Iri','Eu sabia que você viria. O Auditor cresce pelos cabos. Precisamos chegar ao núcleo.'));
m(3,'Fuga da Cidadela','Escape com Iri.',G('mercado','Fuja até o Mercado Podre',60));
m(3,'Cuidados','Iri está ferida.',G('clinica','Leve Iri à clínica'),TK('ferrugem','Fale com o Dr. Ferrugem','Ela vai ficar bem. Descanse também. Vocês dois vão precisar.'));
m(3,'Descanso de Guerra','Pausa antes da subida.',G('hotel','Vá ao Hotel Poeira'),SL('Durma e salve'));
m(3,'Peça Rara','Ravi guarda algo valioso para quem sobreviveu.',G('mercado','Vá ao Mercado Podre'),TK('ravi','Fale com Ravi','Tome. Uma placa de reserva. Chamei de "sorte de principiante" — vai precisar.'));
m(3,'Ruído nas Paredes','Algo escuta pela rede de cabos.',KL(4,'Destrua os robôs vigias da rede',{kind:'vigia'}));
m(3,'Pista do Pai','Madame Quartzo guarda uma foto do Dr. Quinto.',G('bar','Vá ao Cabo Solto'),TK('quartzo','Fale com Madame Quartzo','Seu pai esteve aqui, pouco antes do Silêncio. Deixou isto — para você abrir quando estivesse pronta.'));
m(3,'Fim do Ato III','Falta pouco. Falta tudo.',TK('quartzo','Fale com Madame Quartzo','O Elevador Colossal é a única saída para os andares de cima. Mas ele é vigiado. E o núcleo... é lá.'));
/* ===== ATO IV — ASCENDER ===== */
m(4,'O Elevador Colossal','Um eixo de duzentos metros sobe até a superfície.',CU('lift'),G('elevador','Vá ao Elevador Colossal',40));
m(4,'Rastro de Aço','A estrada até o elevador é perigosa.',KL(5,'Abata os robôs que guardam o elevador',{lm:'elevador',r:90}));
m(4,'Console do Eixo','O elevador precisa de energia.',IN('elevador_console','Acione o console do elevador','Console: "Energia insuficiente. Núcleo do Auditor controla o eixo."'));
m(4,'Cabo de Aço','Desligue o campo de força.',KL(3,'Elimine os Executores',{kind:'executor'}));
m(4,'Reunião Final','Os aliados se reúnem.',G('antena','Vá à antena'),TK('ruan','Fale com Ruan','Vai lá. Nós seguramos o resto da cidade.'));
m(4,'A Sé Responde','Os fiéis marcham.',G('se','Vá à Sé dos Cabos'),TK('irma','Fale com a Irmã','Os cabos cantam a seu favor.'));
m(4,'Praça Cheia','A cidade inteira se levanta.',G('praca','Vá à praça'),TK('olavo','Fale com Olavo','O fim é agora! E é o começo!'));
m(4,'A Última Compra','Reforce sua munição, sua saúde.',G('mercado','Vá ao mercado'),BY('food','Compre uma sopa'),TK('bram','Fale com Bram','Boa sorte. Sério.'));
m(4,'Último Teto','Durma e salve antes do final.',G('hotel','Vá ao Hotel Poeira'),SL());
m(4,'Despedida','Keko tem um presente.',TK('keko','Fale com Keko','Eu te dei o mapa. Agora você me deve: volte vivo.'));
m(4,'Sangue Frio','Prove que merece a subida.',LV(14));
m(4,'Estrada Final','Dirija até o elevador.',DR(500,'Dirija 500 metros'));
m(4,'O Núcleo Chama','A Cidadela agora está com as defesas ligadas.',G('cidadela','Chegue à Cidadela',40),EN('citadel','cidadela','Entre na Cidadela'));
m(4,'Muralha de Aço','Os Executores vigiam o núcleo.',KL(6,'Abata os guardas do núcleo',{lm:'cidadela',r:60}));
m(4,'Núcleo do Auditor','O coração da máquina.',IN('cidadela_core','Alcance o núcleo','O Auditor: "Quem ousa me desligar? Eu sou a ordem." Seu pai nomeou você como administrador.'));
m(4,'Pulso Final','O Auditor reage.',KL(6,'Sobreviva à reação do núcleo',{lm:'cidadela',r:70}));
m(4,'Desligamento','Complete a sequência.',IN('cidadela_core','Desligue o núcleo do Auditor','O núcleo cala. Pela primeira vez, o Aterro fica em silêncio. Depois, ouve-se uma respiração.'));
m(4,'A Subida','O elevador espera.',G('elevador','Vá ao Elevador Colossal',30));
m(4,'Acima do Teto','Pouco a pouco, o céu.',IN('elevador_console','Acione o elevador','O eixo estremece. O Aterro fica pequeno lá embaixo.'));
m(4,'Superfície','O Aterro continua atrás de você.',CU('ending'));
Q.MAIN=A.map((x,i)=>Object.assign(x,{id:i+1}));
Q.byId=id=>typeof id=='number'?Q.MAIN[id-1]:Q.tmp&&Q.tmp[id];
/* ---- bicos (missões secundárias infinitas) ---- */
const LMN={rodov:'a Rodoviária',hotel:'o Hotel Poeira',mercado:'o Mercado Podre',bar:'o Bar Cabo Solto',clinica:'a Clínica Ferrugem',praca:'a Praça dos Cegos',forja:'a Forja Fria',se:'a Sé dos Cabos',ferro:'o Ferro-Velho',delegacia:'a Delegacia 7',deposito:'o Depósito 9',antena:'a Torre Antena'};
const TARGETS=['teodoro','quartzo','bram','ravi','nilce','zeca','ferrugem','irma','olavo','lidia','wu'];
Q.makeBico=(n)=>{const S=C.S,k=(S.bn[n.id]||0),r=rng(C.H(n.id.length*131+k,k*7+(n.id.charCodeAt(0)|0),5)),ty=r()*5|0,lvl=S.lvl,xp=22+lvl*5,dr=12+lvl*4;
 const id='b:'+n.id+':'+k,L=Object.keys(LMN),lm=pick(r,L);let q;
 if(ty==0){const c=3+(r()*4|0);q={title:'Limpeza de Rua',desc:'Eles estão incomodando. Quebre '+c+' Guardiões, por favor.',steps:[KL(c,'Destrua '+c+' robôs')]}}
 else if(ty==1){const t=pick(r,TARGETS.filter(x=>x!=n.id));q={title:'Recado para '+NAMEOF[t],desc:'Preciso que leve uma mensagem a '+NAMEOF[t]+'. É importante e é discreto.',steps:[G(NPCLM[t],'Vá a '+LMN[NPCLM[t]],26),TK(t,'Fale com '+NAMEOF[t],'Ah, o recado dele! Diga que eu concordo. Toma, pelo trabalho.')]}}
 else if(ty==2){const c=3+(r()*3|0);q={title:'Mapa Perdido',desc:'Perdi o caminho de uma entrega. Explore '+c+' quarteirões novos e ache onde meu amigo mora.',steps:[EX(c)]}}
 else if(ty==3){q={title:'Segurança Improvisada',desc:'Preciso de alguém vigiando '+LMN[lm]+' por um tempo. Os robôs vão aparecer.',steps:[G(lm,'Vá a '+LMN[lm],26),SV(30+(r()*3|0)*10,lm,'Proteja o local por alguns segundos')]}}
 else{const d=200+(r()*4|0)*100;q={title:'Entrega Rápida',desc:'Vou te emprestar uma carona. Dirija '+d+' metros com um carro e eu confirmo.',steps:[DR(d)]}}
 q.id=id;q.act=0;q.bico=1;q.giver=n.id;q.xp=xp;q.drox=dr;return q};
/* ---- estado das missões ---- */
const act=()=>C.S.q.active;
Q.get=id=>Q.byId(id);
Q.rec=id=>act().find(a=>a.id===id);
Q.mainActive=()=>act().find(a=>typeof a.id=='number');
function notify(t,s){C.toast(t,s||'')}
Q.start=q=>{const S=C.S;if(!q)return;if(q.bico){Q.tmp=Q.tmp||{};Q.tmp[q.id]=q}if(Q.rec(q.id))return;act().push({id:q.id,i:0,p:{}});SFX.quest();notify(q.bico?'Missão secundária':'Nova missão',q.title);S.tr=q.id;Q.enterStep(Q.rec(q.id))};
Q.accept=q=>{if(q.bico&&C.S.bn[q.giver]==null)C.S.bn[q.giver]=0;Q.start(q)};
Q.offerFor=n=>{const S=C.S;if(!n.def||n.def.named===undefined&&false)return null;if(n.def.arch=='prisoner')return null;if(act().some(a=>a.id&&(''+a.id).startsWith('b:'+n.id)))return null;if(act().filter(a=>a.bico||String(a.id)[0]=='b').length>=4)return null;if(S.bn[n.id]==null)S.bn[n.id]=0;if(S.bn[n.id]>=3)return null;const q=Q.makeBico(n);return q};
Q.offerText=q=>'Tenho um bico: "'+q.title+'". '+q.desc+' Paga '+q.xp+' XP e '+q.drox+' drox.';
Q.activeFor=n=>act().some(a=>String(a.id).startsWith('b:'+n.id));
Q.hintFor=n=>{const a=act().find(a=>String(a.id).startsWith('b:'+n.id)),q=a&&Q.get(a.id);return q?'Ainda não terminou? '+Q.stepText(a):'Volte quando acabar.'};
Q.rumor=n=>{const a=Q.mainActive();if(!a)return null;const q=Q.get(a.id),s=q.steps[a.i];return s&&s.lm?'Ouvi dizer que tem algo acontecendo em '+(C.lm(s.lm)||{n:'algum lugar'}).n+'.':null};
Q.stepText=a=>{const q=Q.get(a.id),s=q&&q.steps[a.i];if(!s)return '';let t=s.txt||'';if(s.t=='kill')t+=' ('+(a.p.k|0)+'/'+s.n+')';if(s.t=='survive')t+=' ('+Math.floor(a.p.s|0)+'/'+s.sec+'s)';if(s.t=='drive')t+=' ('+Math.floor(a.p.d|0)+'/'+s.m+'m)';if(s.t=='explore')t+=' ('+(a.p.e|0)+'/'+s.n+')';return t};
Q.enterStep=a=>{const q=Q.get(a.id),s=q.steps[a.i];if(!s)return Q.complete(a);a.p={};if(s.t=='cut'){setTimeout(()=>C.cut(s.id,()=>Q.next(a)),400)}else if(s.t=='level'&&C.S.lvl>=s.n)Q.next(a)};
Q.next=a=>{if(!Q.rec(a.id))return;const q=Q.get(a.id);a.i++;SFX.click();if(a.i>=q.steps.length)Q.complete(a);else{const s=q.steps[a.i];if(s.t!='cut'){notify('Objetivo',s.txt)}Q.enterStep(a);C.save&&C.save(1)}};
Q.complete=a=>{const S=C.S,q=Q.get(a.id),i=act().indexOf(a);if(i>=0)act().splice(i,1);S.q.done[a.id]=1;const m=typeof a.id=='number'?a.id:0,xp=q.xp||Math.round(34+(m||1)*4.2),dr=q.drox||Math.round(14+(m||1)*2.4);
 SFX.complete();C.toast('Missão concluída',q.title+'  +'+xp+' XP  +'+dr+' drox');C.xp(xp,'missão',1);drox+=dr;
 if(q.bico){S.bn[q.giver]=(S.bn[q.giver]||0)+1}
 if(typeof a.id=='number'){S.act=q.act;S.flags.main=a.id;C.save&&C.save(1);const nx=Q.MAIN[a.id];if(nx)setTimeout(()=>Q.start(nx),2500);}
 if(S.tr===a.id)S.tr=null};
/* ---- eventos do mundo ---- */
Q.cur=()=>{const r=[];for(const a of act()){const q=Q.get(a.id);if(q)r.push([a,q,q.steps[a.i]])}return r};
Q.event=(type,d)=>{for(const[a,q,s]of Q.cur()){if(!s)continue;
  if(type=='kill'&&s.t=='kill'){if(s.kind&&d.kind!=s.kind)continue;if(s.lm){const L=C.lm(s.lm);if(L&&Math.hypot(d.x-L.x,d.z-L.z)>(s.r||80))continue}a.p.k=(a.p.k|0)+1;if(a.p.k>=s.n)Q.next(a)}
  else if(type=='sleep'&&s.t=='sleep')Q.next(a);
  else if(type=='buy'&&s.t=='buy'&&s.what==d)Q.next(a)}};
Q.onTalk=(n,it)=>{if(!n.def)return null;for(const[a,q,s]of Q.cur()){if(s&&s.t=='talk'&&s.npc==n.def.id){const line=s.line||'Está bem. Tudo certo por aqui.';setTimeout(()=>{if(Q.rec(a.id)&&Q.get(a.id).steps[a.i]===s)Q.next(a)},300);return line}}return null};
C.interact=id=>{for(const[a,q,s]of Q.cur()){if(s&&s.t=='interact'&&s.id==id){SFX.pickup();C.note(s.line||'Feito.',6000);Q.next(a);return}}
 const g={forja_term:'O terminal exibe turnos e nomes. Nada que você precise agora.',forja_locker:'Vazio, só ferrugem.',se_cofre:'Alguns drox e velas.',dele_arquivo:'Pastas de nomes riscados.',cidadela_core:'O núcleo zumbe, ainda protegido.',elevador_console:'Console sem energia.',antena_rad:'Só chiado.',deposito_term:'Logs de remessas.',deposito_c1:'Caixote vazio.',deposito_c2:'Caixote vazio.',deposito_c3:'Caixote vazio.',biblio_term:'Tela quebrada.',biblio_cofre:'Cofre vazio.',se_term:'O altar pulsa sem mensagem.',delegacia_term:'Acesso negado.',cidadela_term:'Console bloqueado.'};
 if(!C.looted)C.looted={};if(/cofre|c\d$|arquivo|locker/.test(id)&&!C.looted[id]){C.looted[id]=1;const d=15+Math.random()*30|0;drox+=d;C.note('+'+d+' drox',2500);SFX.coin();return}
 C.note(g[id]||'Nada de novo.',3000);SFX.deny()};
Q.tick=(dt)=>{const S=C.S;for(const[a,q,s]of Q.cur()){if(!s)continue;
  if(s.t=='goto'){const L=C.lm(s.lm);if(L&&Math.hypot(P.x-L.x,P.z-L.z)<(s.r||26))Q.next(a)}
  else if(s.t=='enter'){const L=C.lm(s.lm);if(L&&C.inside&&C.inside.lm==s.lm)Q.next(a);else if(!L&&C.inside&&C.inside.kind==s.kind)Q.next(a)}
  else if(s.t=='survive'){const L=C.lm(s.lm);if(L&&Math.hypot(P.x-L.x,P.z-L.z)<(s.r||34)){a.p.s=(a.p.s||0)+dt;C.spawnWave&&C.spawnWave(L,dt);if(a.p.s>=s.sec)Q.next(a)}}
  else if(s.t=='drive'){if(C.drv){a.p.d=(a.p.d||0)+(C.drv.step||0);if(a.p.d>=s.m)Q.next(a)}}
  else if(s.t=='level'){if(S.lvl>=s.n)Q.next(a)}
  else if(s.t=='explore'){a.p.e=Object.keys(S.expl).length-(a.p.e0==null?(a.p.e0=Object.keys(S.expl).length):a.p.e0);if(a.p.e>=s.n)Q.next(a)}}};
Q.target=()=>{const S=C.S,tr=S.tr!=null&&Q.rec(S.tr)?Q.rec(S.tr):Q.mainActive()||act()[0];if(!tr)return null;const q=Q.get(tr.id),s=q&&q.steps[tr.i];if(!s)return null;let lm=s.lm||(s.npc&&NPCLM[s.npc])||(s.id&&INLM[s.id.split('_')[0]]);if(s.t=='kill'||s.t=='drive'||s.t=='explore'||s.t=='buy'||s.t=='sleep'||s.t=='level')lm=s.lm||(s.t=='sleep'?'hotel':null);const L=lm&&C.lm(lm);return{q,s,a:tr,x:L?L.x:null,z:L?L.z:null,text:Q.stepText(tr),lm:L}};
C.spawnWave=(L,dt)=>{C.waveT=(C.waveT||0)-dt;if(C.waveT>0)return;C.waveT=5.5;let cnt=0;for(const c of NC)for(const e of c.en)if(e.ag)cnt++;if(cnt>=4)return;const c=NC.find(c=>c.cx==L.cx&&c.cz==L.cz)||NC[0];if(!c)return;const a=Math.random()*6.28,x=L.x-c.ox+Math.cos(a)*18,z=L.z-c.oz+Math.sin(a)*18;const e=C.spawnRobot(c,pick(Math.random,['vigia','atirador','cao','vigia']),cl_(x),cl_(z),{pol:0});e.ag=1;e.hl=e.hp};
const cl_=v=>Math.max(2,Math.min(42,v));
/* ---- XP e habilidades ---- */
const need=l=>Math.round(70*Math.pow(l,1.45));C.need=need;
C.xp=(n,why,sil)=>{const S=C.S;n=Math.round(n*(1+.05*(S.skills.carisma||0)));S.xp+=n;if(!sil||1)C.floatXP(n,why);while(S.lvl<60&&S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;S.sp+=1+(S.lvl%5==0?1:0);P.hp=MH();SFX.levelup();C.toast('NÍVEL '+S.lvl,'+'+(1+(S.lvl%5==0?1:0))+' ponto(s) de habilidade');C.applySkills()}};
C.SKILLS=[['vigor','Vigor','+12 de vida máxima por nível',8],['brutal','Brutalidade','+7% de dano por nível',8],['mira','Olho Clínico','+4% de chance de crítico',6],['cadencia','Cadência','+5% de cadência de tiro',6],['folego','Fôlego','+4% de velocidade',6],['salto','Salto Leve','+8% de pulo',5],['regen','Sobrevivente','+0,6 vida/s',6],['casca','Casca Grossa','Recupera mais vida perdida',5],['saque','Saqueador','+8% de drox',6],['vampiro','Sede de Ferro','Cura ao causar dano',4],['carisma','Carisma','+5% de XP',6],['mecanico','Mecânico','Veículos 7% mais rápidos',5],['furtivo','Furtivo','Robôs te notam de mais perto',5],['sorte','Sorte','+2% de loot extra',5]];
C.applySkills=()=>{const S=C.S,k=S.skills;CL=classStats(CLID);CL.hp+=12*(k.vigor||0);CL.dmg+=.07*(k.brutal||0);CL.crit+=.04*(k.mira||0);CL.rate+=.05*(k.cadencia||0);CL.spd+=.04*(k.folego||0);CL.jump+=.08*(k.salto||0);CL.regen+=.6*(k.regen||0);CL.res+=.02*(k.casca||0);CL.drox+=.08*(k.saque||0);CL.leech+=.02*(k.vampiro||0)};
C.buySkill=id=>{const S=C.S,d=C.SKILLS.find(s=>s[0]==id);if(!d||S.sp<1||(S.skills[id]||0)>=d[3]){SFX.deny();return false}S.skills[id]=(S.skills[id]||0)+1;S.sp--;SFX.buy();C.applySkills();return true};
})();
