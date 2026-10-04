export type Lang = "pt" | "en";

export interface Translation {
  // Splash
  splashPrompt: string;
  // Menu
  menuTitle1: string;
  menuTitle2: string;
  menuSubtitle: string;
  menuNewGame: string;
  menuContinue: string;
  menuCopyright: string;
  menuLanguage: string;
  // Topbar
  topbarTitle: string;
  topbarSubtitle: string;
  dayLabel: string;
  restart: string;
  restartConfirm: string;
  // Periods
  periodMorning: string;
  periodAfternoon: string;
  periodEvening: string;
  periodNight: string;
  // Weather
  weatherSunny: string;
  weatherCloudy: string;
  weatherRain: string;
  weatherHeat: string;
  weatherCold: string;
  weatherSnow: string;
  // Tabs
  tabActions: string;
  tabCity: string;
  tabBag: string;
  tabShop: string;
  tabLife: string;
  // Stats panel
  statHealth: string;
  statHunger: string;
  statTemp: string;
  statSleep: string;
  statAlcohol: string;
  statStress: string;
  statDrugs: string;
  statMoney: string;
  // Sidebar
  sidebarStatus: string;
  sidebarLocation: string;
  sidebarDiary: string;
  // Action buttons
  actionCollect: string;
  actionBeg: string;
  actionFood: string;
  actionOddJob: string;
  actionSleep: string;
  whatToDoNow: string;
  // Recyclables
  recyclables: string;
  cargas: string;
  pet: string;
  cans: string;
  glass: string;
  sellAtJunkyard: string;
  // Inventory
  items: string;
  noItems: string;
  useBtn: string;
  drinkBtn: string;
  // Shop
  shop: string;
  // City map
  publicServices: string;
  publicHospital: string;
  hospitalDesc: string;
  neighborhoods: string;
  // Life tab
  rebuildLife: string;
  rebuildDesc: string;
  stepDocuments: string;
  stepDocumentsDesc: string;
  getDocuments: string;
  stepJob: string;
  stepJobDesc: string;
  workDay: string;
  stepApartment: string;
  stepApartmentDesc: string;
  rentApartment: string;
  rehabilitation: string;
  rehabDesc: string;
  enterRehab: string;
  noAddiction: string;
  daysClean: string;
  daysCleanMsg: string;
  done: string;
  // Badges
  badgeDocs: string;
  badgeJob: string;
  badgeRehab: string;
  badgeDaysClean: string;
  // Win / Game Over
  winTitle: string;
  winMsg1: string;
  winMsg2: string;
  winMsg3: string;
  winMsg4: string;
  playAgain: string;
  gameOverTitle: string;
  gameOverMsg1: string;
  gameOverMsg2: string;
  gameOverMsg3: string;
  restartBtn: string;
  // Event modal
  eventLogEmpty: string;
  // Footer
  footer: string;
  // Neighborhoods
  nCentro: string;
  nCentroDesc: string;
  nRodoviaria: string;
  nRodoviariaDesc: string;
  nParque: string;
  nParqueDesc: string;
  nResidencial: string;
  nResidencialDesc: string;
  nComercial: string;
  nComercialDesc: string;
  // Items
  itemPao: string;
  itemPaoDesc: string;
  itemMarmita: string;
  itemMarmitaDesc: string;
  itemBanana: string;
  itemBananaDesc: string;
  itemAgua: string;
  itemAguaDesc: string;
  itemCerveja: string;
  itemCervejaDesc: string;
  itemCachaca: string;
  itemCachacaDesc: string;
  itemCigarro: string;
  itemCigarroDesc: string;
  itemRemedio: string;
  itemRemedioDesc: string;
  itemCafe: string;
  itemCafeDesc: string;
  itemRoupa: string;
  itemRoupaDesc: string;
  itemCobertor: string;
  itemCobertorDesc: string;
  itemMochila: string;
  itemMochilaDesc: string;
  itemCarrinho: string;
  itemCarrinhoDesc: string;
  itemBicicleta: string;
  itemBicicletaDesc: string;
  itemDocumento: string;
  itemDocumentoDesc: string;
  itemCrack: string;
  itemCrackDesc: string;
  itemMaconha: string;
  itemMaconhaDesc: string;
  // Engine messages
  msgInitial: string;
  msgNoSpace: string;
  msgCollected: string;
  msgBegGain: string;
  msgBegIgnored: string;
  msgBegComplaint: string;
  msgBegNothing: string;
  msgFoundBread: string;
  msgFoundBanana: string;
  msgNoFood: string;
  msgRested: string;
  msgNoItem: string;
  msgUsedItem: string;
  msgDrankTooMuch: string;
  msgNoMoneyItem: string;
  msgBoughtItem: string;
  msgNoRecyclables: string;
  msgSoldRecyclables: string;
  msgMovedTo: string;
  msgOddJob: string;
  msgNewDay: string;
  msgAlreadyHasDocs: string;
  msgNeedMoneyDocs: string;
  msgGotDocs: string;
  msgNoJob: string;
  msgWorked: string;
  msgAlreadyHasApt: string;
  msgNeedJobApt: string;
  msgNeedMoneyApt: string;
  msgRentedApt: string;
  msgAlreadyInRehab: string;
  msgEnteredRehab: string;
  msgHospitalAttended: string;
  msgHospitalNotAttended: string;
  msgSalary: string;
  msgRehabProgress: string;
  msgRehabDone: string;
  msgColdNight: string;
  msgRobbed: string;
  msgSlept: string;
  msgDied: string;
  // Events
  evFestaPracaName: string;
  evFestaPracaDesc: string;
  evFestaPracaOpt1: string;
  evFestaPracaOpt2: string;
  evFestaPracaOpt3: string;
  evFestaPracaLog1: string;
  evFestaPracaLog2: string;
  evFestaPracaLog3: string;
  evChuvaForteName: string;
  evChuvaForteDesc: string;
  evChuvaForteOpt1: string;
  evChuvaForteOpt2: string;
  evChuvaForteOpt3: string;
  evChuvaForteLog1: string;
  evChuvaForteLog2a: string;
  evChuvaForteLog2b: string;
  evChuvaForteLog3: string;
  evOndaFrioName: string;
  evOndaFrioDesc: string;
  evOndaFrioOpt1: string;
  evOndaFrioOpt2: string;
  evOndaFrioLog1a: string;
  evOndaFrioLog1b: string;
  evOndaFrioLog2: string;
  evRouboName: string;
  evRouboDesc: string;
  evRouboOpt1: string;
  evRouboOpt2: string;
  evRouboOpt3: string;
  evRouboLog1a: string;
  evRouboLog1b: string;
  evRouboLog2: string;
  evRouboLog3: string;
  evOngSopaName: string;
  evOngSopaDesc: string;
  evOngSopaOpt1: string;
  evOngSopaOpt2: string;
  evOngSopaOpt3: string;
  evOngSopaLog1: string;
  evOngSopaLog2: string;
  evOngSopaLog3: string;
  evManifestacaoName: string;
  evManifestacaoDesc: string;
  evManifestacaoOpt1: string;
  evManifestacaoOpt2: string;
  evManifestacaoOpt3: string;
  evManifestacaoLog1: string;
  evManifestacaoLog2: string;
  evManifestacaoLog3: string;
  evFeiraName: string;
  evFeiraDesc: string;
  evFeiraOpt1: string;
  evFeiraOpt2: string;
  evFeiraOpt3: string;
  evFeiraLog1: string;
  evFeiraLog2: string;
  evFeiraLog3: string;
  evShowRuaName: string;
  evShowRuaDesc: string;
  evShowRuaOpt1: string;
  evShowRuaOpt2: string;
  evShowRuaLog1: string;
  evShowRuaLog2: string;
  evLixoExtraName: string;
  evLixoExtraDesc: string;
  evLixoExtraOpt1: string;
  evLixoExtraOpt2: string;
  evLixoExtraLog1: string;
  evLixoExtraLog2: string;
  evTraficanteName: string;
  evTraficanteDesc: string;
  evTraficanteOpt1: string;
  evTraficanteOpt2: string;
  evTraficanteOpt3: string;
  evTraficanteOpt4: string;
  evTraficanteLog1: string;
  evTraficanteLog2: string;
  evTraficanteLog3: string;
  evTraficanteLog4: string;
  evViciadoName: string;
  evViciadoDesc: string;
  evViciadoOpt1: string;
  evViciadoOpt2: string;
  evViciadoOpt3: string;
  evViciadoLog1: string;
  evViciadoLog2: string;
  evViciadoLog3: string;
  evCriseName: string;
  evCriseDesc: string;
  evCriseOpt1: string;
  evCriseOpt2: string;
  evCriseOpt3: string;
  evCriseLog1: string;
  evCriseLog2: string;
  evCriseLog3: string;
  evEmpregoName: string;
  evEmpregoDesc: string;
  evEmpregoOpt1: string;
  evEmpregoOpt2: string;
  evEmpregoLog1: string;
  evEmpregoLog2a: string;
  evEmpregoLog2b: string;
  evEmpregoLog3: string;
  // Paywall
  paywallTitle: string;
  paywallMsg1: string;
  paywallMsg2: string;
  paywallPrice: string;
  paywallBtn: string;
  paywallChecking: string;
  paywallAlreadyPaid: string;
  paywallAfterDay: string;
  paywallFreeTrial: string;
  // Police event
  evPoliciaName: string;
  evPoliciaDesc: string;
  evPoliciaOpt1: string;
  evPoliciaOpt2: string;
  evPoliciaOpt3: string;
  evPoliciaOpt4: string;
  evPoliciaLog1a: string;
  evPoliciaLog1b: string;
  evPoliciaLog2a: string;
  evPoliciaLog2b: string;
  evPoliciaLog3a: string;
  evPoliciaLog3b: string;
  evPoliciaLog4: string;
  // New character events
  evPolicialRondaName: string;
  evPolicialRondaDesc: string;
  evPolicialRondaOpt1: string;
  evPolicialRondaOpt2: string;
  evPolicialRondaOpt3: string;
  evPolicialRondaLog1: string;
  evPolicialRondaLog2: string;
  evPolicialRondaLog3: string;
  evBandidoName: string;
  evBandidoDesc: string;
  evBandidoOpt1: string;
  evBandidoOpt2: string;
  evBandidoOpt3: string;
  evBandidoLog1: string;
  evBandidoLog2: string;
  evBandidoLog3: string;
  evOngAssistenteName: string;
  evOngAssistenteDesc: string;
  evOngAssistenteOpt1: string;
  evOngAssistenteOpt2: string;
  evOngAssistenteOpt3: string;
  evOngAssistenteLog1: string;
  evOngAssistenteLog2: string;
  evOngAssistenteLog3: string;
  evViciadoDesesperadoName: string;
  evViciadoDesesperadoDesc: string;
  evViciadoDesesperadoOpt1: string;
  evViciadoDesesperadoOpt2: string;
  evViciadoDesesperadoOpt3: string;
  evViciadoDesesperadoLog1: string;
  evViciadoDesesperadoLog2: string;
  evViciadoDesesperadoLog3: string;
  evMoradoraSolidariaName: string;
  evMoradoraSolidariaSpeaker: string;
  evMoradoraSolidariaDesc: string;
  evMoradoraSolidariaOpt1: string;
  evMoradoraSolidariaOpt2: string;
  evMoradoraSolidariaOpt3: string;
  evMoradoraSolidariaLog1: string;
  evMoradoraSolidariaLog2: string;
  evMoradoraSolidariaLog3: string;
}

const pt: Translation = {
  splashPrompt: "Pressione o mouse ou tecle Enter",
  menuTitle1: "Mendigo",
  menuTitle2: "Simulator",
  menuSubtitle: "Simulador de Sobrevivência Urbana",
  menuNewGame: "Novo Jogo",
  menuContinue: "Continuar",
  menuCopyright: "© 2025 Zuba Play",
  menuLanguage: "Idioma",
  topbarTitle: "Mendigo Simulator",
  topbarSubtitle: "Simulador de Sobrevivência Urbana",
  dayLabel: "Dia",
  restart: "Recomeçar",
  restartConfirm: "Recomeçar do zero? Seu progresso será perdido.",
  periodMorning: "Manhã",
  periodAfternoon: "Tarde",
  periodEvening: "Entardecer",
  periodNight: "Noite",
  weatherSunny: "Ensolarado",
  weatherCloudy: "Nublado",
  weatherRain: "Chuva",
  weatherHeat: "Calor extremo",
  weatherCold: "Frio",
  weatherSnow: "Neve",
  tabActions: "Ações",
  tabCity: "Cidade",
  tabBag: "Mochila",
  tabShop: "Mercado",
  tabLife: "Vida",
  statHealth: "Saúde",
  statHunger: "Fome",
  statTemp: "Temp.",
  statSleep: "Sono",
  statAlcohol: "Álcool",
  statStress: "Estresse",
  statDrugs: "Drogas",
  statMoney: "Dinheiro",
  sidebarStatus: "Status",
  sidebarLocation: "Localização",
  sidebarDiary: "Diário",
  actionCollect: "Coletar",
  actionBeg: "Pedir",
  actionFood: "Comida",
  actionOddJob: "Bico",
  actionSleep: "Dormir",
  whatToDoNow: "O que fazer agora?",
  recyclables: "Recicláveis",
  cargas: "cargas",
  pet: "PET",
  cans: "Latas",
  glass: "Vidro",
  sellAtJunkyard: "Vender no ferro-velho",
  items: "Itens",
  noItems: "Você não tem nenhum item.",
  useBtn: "Usar",
  drinkBtn: "Beber",
  shop: "Mercado",
  publicServices: "Serviços Públicos",
  publicHospital: "Hospital Público",
  hospitalDesc: "Atendimento gratuito, mas pode ter muita fila. Às vezes você nem é atendido no mesmo dia.",
  neighborhoods: "Bairros",
  rebuildLife: "Reconstruir a Vida",
  rebuildDesc: "O objetivo final é sair das ruas. Cada passo é uma conquista.",
  stepDocuments: "1. Tirar Documentos",
  stepDocumentsDesc: "Segunda via dos documentos. Necessário para conseguir emprego formal.",
  getDocuments: "Tirar documentos (R$50)",
  stepJob: "2. Conseguir Emprego",
  stepJobDesc: "Trabalho formal de garçom. Precisa de documentos e saúde ≥ 50. Pode aparecer como oportunidade aleatória.",
  workDay: "Trabalhar o dia (salário + R$45)",
  stepApartment: "3. Alugar Apartamento",
  stepApartmentDesc: "Alugar um apartamento simples. Precisa de emprego e R$300. Este é o final: sair das ruas.",
  rentApartment: "Alugar apartamento (R$300)",
  rehabilitation: "Reabilitação",
  rehabDesc: "Tratamento contra o vício em drogas. 5 dias para se limpar. Reduz a dependência gradualmente.",
  enterRehab: "Entrar em reabilitação",
  noAddiction: "Sem dependência para tratar",
  daysClean: "dias longe das drogas",
  daysCleanMsg: "dias longe das drogas. Continue assim!",
  done: "Concluído",
  badgeDocs: "Docs",
  badgeJob: "Emprego",
  badgeRehab: "Reabilit.",
  badgeDaysClean: "d limpo",
  winTitle: "Parabéns! Você saiu das ruas!",
  winMsg1: "Você alugou um apartamento e trabalhou. Um novo começo.",
  winMsg2: "Sobreviveu",
  winMsg3: "dias até conseguir se reerguer.",
  winMsg4: "Obrigado por jogar Mendigo Simulator!",
  playAgain: "Jogar Novamente",
  gameOverTitle: "Fim da Linha",
  gameOverMsg1: "Você sobreviveu",
  gameOverMsg2: "dias nas ruas.",
  gameOverMsg3: "Cada dia na rua é uma batalha. Tente de novo?",
  restartBtn: "Recomeçar",
  eventLogEmpty: "Nada aconteceu ainda.",
  footer: "Mendigo Simulator · Um jogo sobre as dificuldades da vida nas ruas. Cada decisão importa.",
  nCentro: "Centro",
  nCentroDesc: "Muita polícia e movimento, mas onde mais se ganha dinheiro pedindo.",
  nRodoviaria: "Terminal Rodoviário",
  nRodoviariaDesc: "Muitas pessoas, muito lixo reciclável. Bom para coletar.",
  nParque: "Parque",
  nParqueDesc: "Calmo e seguro para dormir, mas pouco dinheiro e poucas garrafas.",
  nResidencial: "Bairro Residencial",
  nResidencialDesc: "Poucas garrafas, mas moradores às vezes dão comida.",
  nComercial: "Zona Comercial",
  nComercialDesc: "Muito lixo reciclável, mas segurança privada e risco de expulsão.",
  itemPao: "Pão",
  itemPaoDesc: "Reduz a fome um pouco.",
  itemMarmita: "Marmita",
  itemMarmitaDesc: "Reduz a fome bastante e recupera um pouco de saúde.",
  itemBanana: "Banana",
  itemBananaDesc: "Barata, mata um pouco da fome.",
  itemAgua: "Garrafa de água",
  itemAguaDesc: "Hidrata e reduz o estresse.",
  itemCerveja: "Cerveja",
  itemCervejaDesc: "Reduz estresse, mas aumenta a dependência alcoólica.",
  itemCachaca: "Cachaça",
  itemCachacaDesc: "Reduz muito o estresse, mas aumenta bastante a dependência.",
  itemCigarro: "Maço de cigarro",
  itemCigarroDesc: "Reduz o estresse rapidamente, mas faz mal à saúde.",
  itemRemedio: "Remédio",
  itemRemedioDesc: "Recupera saúde, mas não resolve a causa.",
  itemCafe: "Café",
  itemCafeDesc: "Acorde e reduza o sono.",
  itemRoupa: "Roupas quentes",
  itemRoupaDesc: "Proteção contra o frio. Dura vários dias.",
  itemCobertor: "Cobertor",
  itemCobertorDesc: "Essencial para dormir no frio sem perder vida.",
  itemMochila: "Mochila",
  itemMochilaDesc: "Aumenta sua capacidade de carga.",
  itemCarrinho: "Carrinho de coleta",
  itemCarrinhoDesc: "Capacidade muito maior. Coleta mais rápida.",
  itemBicicleta: "Bicicleta",
  itemBicicletaDesc: "Muda de bairro mais rápido e coleta mais.",
  itemDocumento: "Documentos",
  itemDocumentoDesc: "Segunda via dos documentos. Necessário para conseguir emprego formal.",
  itemCrack: "Pedra de crack",
  itemCrackDesc: "Reduz estresse e fome, mas vicia rápido e destrói a saúde.",
  itemMaconha: "Maconha",
  itemMaconhaDesc: "Reduz estresse e sono, mas aumenta a dependência.",
  msgInitial: "Você acorda no terminal rodoviário. Mais um dia para sobreviver.",
  msgNoSpace: "Você não tem mais espaço! Vá vender os recicláveis.",
  msgCollected: "Você coletou",
  msgBegGain: "Alguém te deu",
  msgBegIgnored: "As pessoas passam e te ignoram.",
  msgBegComplaint: "Alguém reclamou e pode chamar a polícia!",
  msgBegNothing: "Ninguém te deu nada dessa vez.",
  msgFoundBread: "Um morador solidário te deu um pão!",
  msgFoundBanana: "Você encontrou uma banana em uma lixeira.",
  msgNoFood: "Você não encontrou comida.",
  msgRested: "Você descansou no",
  msgNoItem: "Você não tem esse item.",
  msgUsedItem: "Você usou:",
  msgDrankTooMuch: "Você bebeu demais e desmaiou!",
  msgNoMoneyItem: "Você não tem dinheiro para",
  msgBoughtItem: "Você comprou:",
  msgNoRecyclables: "Você não tem recicláveis para vender.",
  msgSoldRecyclables: "Você vendeu",
  msgMovedTo: "Você foi para",
  msgOddJob: "Você fez um bico e ganhou",
  msgNewDay: "Um novo dia começa. Clima:",
  msgAlreadyHasDocs: "Você já tem seus documentos.",
  msgNeedMoneyDocs: "Você precisa de",
  msgGotDocs: "Você conseguiu a segunda via dos documentos! Agora pode buscar emprego formal.",
  msgNoJob: "Você não tem emprego formal. Consiga documentos primeiro.",
  msgWorked: "Você trabalhou o dia todo e ganhou",
  msgAlreadyHasApt: "Você já tem um apartamento!",
  msgNeedJobApt: "Você precisa de emprego formal para alugar um apartamento.",
  msgNeedMoneyApt: "Você precisa de",
  msgRentedApt: "VOCÊ ALUGOU UM APARTAMENTO! Você saiu das ruas. Um novo começo.",
  msgAlreadyInRehab: "Você já está em reabilitação.",
  msgEnteredRehab: "Você entrou no programa de reabilitação. É difícil, mas vale a pena.",
  msgHospitalAttended: "Você esperou",
  msgHospitalNotAttended: "Você esperou",
  msgSalary: "Você recebeu seu salário diário de",
  msgRehabProgress: "Reabilitação: dia",
  msgRehabDone: "Você completou a reabilitação! O vício foi superado.",
  msgColdNight: "Você passou a noite com frio e perdeu",
  msgRobbed: "Durante a noite, roubaram alguns dos seus recicláveis.",
  msgSlept: "Você dormiu e acordou no dia",
  msgDied: "Você não resistiu às condições da rua. Fim da linha.",
  evFestaPracaName: "Festa na praça",
  evFestaPracaDesc: "Há uma festa na praça! Muita gente, comida e música. Uma oportunidade rara.",
  evFestaPracaOpt1: "Pedir dinheiro entre a multidão",
  evFestaPracaOpt2: "Aproveitar a comida gratuita",
  evFestaPracaOpt3: "Coletar latinhas e garrafas deixadas",
  evFestaPracaLog1: "Você ganhou",
  evFestaPracaLog2: "Você comeu bem na festa. Que alívio!",
  evFestaPracaLog3: "Você coletou bastante reciclável após a festa!",
  evChuvaForteName: "Chuva forte",
  evChuvaForteDesc: "Uma chuva torrencial começou. Você está encharcado e com frio.",
  evChuvaForteOpt1: "Aguardar embaixo de um marquise",
  evChuvaForteOpt2: "Procurar abrigo rápido",
  evChuvaForteOpt3: "Continuar mesmo molhado",
  evChuvaForteLog1: "Você esperou a chuva passar, mas o frio aumentou.",
  evChuvaForteLog2a: "Seu cobertor ajudou contra a chuva!",
  evChuvaForteLog2b: "Sem proteção, você ficou doente com a chuva.",
  evChuvaForteLog3: "Você se arriscou na chuva e adoeceu.",
  evOndaFrioName: "Onda de frio",
  evOndaFrioDesc: "Uma onda de frio extremo atingiu a cidade. As noites serão brutais.",
  evOndaFrioOpt1: "Comprar roupas quentes (R$35) se puder",
  evOndaFrioOpt2: "Buscar abrigo no viaduto",
  evOndaFrioLog1a: "Você comprou roupas quentes a tempo!",
  evOndaFrioLog1b: "Sem dinheiro para roupas, você sofre com o frio.",
  evOndaFrioLog2: "O viaduto protegeu um pouco do vento gelado.",
  evRouboName: "Tentativa de roubo",
  evRouboDesc: "Outro morador de rua se aproxima e quer seus pertences!",
  evRouboOpt1: "Enfrentar e defender",
  evRouboOpt2: "Entregar alguns recicláveis",
  evRouboOpt3: "Fugir correndo",
  evRouboLog1a: "Você se defendeu, mas se machucou.",
  evRouboLog1b: "Você perdeu a briga e alguns recicláveis.",
  evRouboLog2: "Você deu alguns itens e evitou a violência.",
  evRouboLog3: "Você correu e escapou, mas ficou exausto.",
  evOngSopaName: "ONG distribuindo sopa",
  evOngSopaDesc: "Uma ONG está distribuindo sopa quente e cobertores para moradores de rua!",
  evOngSopaOpt1: "Pegar uma marmita de sopa",
  evOngSopaOpt2: "Pegar sopa e um cobertor",
  evOngSopaOpt3: "Conversar com os voluntários",
  evOngSopaLog1: "A sopa quente aqueceu o corpo e a alma.",
  evOngSopaLog2: "Você recebeu sopa e um cobertor novo!",
  evOngSopaLog3: "A conversa fez você se sentir humano de novo.",
  evManifestacaoName: "Manifestação na rua",
  evManifestacaoDesc: "Uma manifestação está acontecendo. As ruas estão cheias e a polícia está atenta.",
  evManifestacaoOpt1: "Pedir dinheiro entre os manifestantes",
  evManifestacaoOpt2: "Coletar recicláveis no chão",
  evManifestacaoOpt3: "Evitar a confusão",
  evManifestacaoLog1: "Você ganhou",
  evManifestacaoLog2: "Muitas garrafas no chão após a manifestação!",
  evManifestacaoLog3: "Você se manteve longe da confusão.",
  evFeiraName: "Feira de rua",
  evFeiraDesc: "Há uma feira de rua com barracas de comida e muita gente.",
  evFeiraOpt1: "Pedir dinheiro nas barracas",
  evFeiraOpt2: "Pegar frutas caídas",
  evFeiraOpt3: "Coletar caixas e garrafas",
  evFeiraLog1: "Você conseguiu",
  evFeiraLog2: "Você pegou bananas que estavam no chão.",
  evFeiraLog3: "A feira deixou muito reciclável para trás!",
  evShowRuaName: "Show na rua",
  evShowRuaDesc: "Um show de rua está acontecendo! Há um chapéu com dinheiro.",
  evShowRuaOpt1: "Cantar e tentar ganhar dinheiro",
  evShowRuaOpt2: "Só assistir e relaxar",
  evShowRuaLog1: "Você cantou e ganhou",
  evShowRuaLog2: "A música ajudou a esquecer os problemas.",
  evLixoExtraName: "Lixo extra",
  evLixoExtraDesc: "Passou o caminhão de lixo e deixou muitos recicláveis para trás!",
  evLixoExtraOpt1: "Coletar o máximo possível",
  evLixoExtraOpt2: "Coletar com calma",
  evLixoExtraLog1: "Você encheu tudo de recicláveis!",
  evLixoExtraLog2: "Você coletou uma boa quantidade.",
  evTraficanteName: "Traficante se aproxima",
  evTraficanteDesc: "Um traficante se aproxima e oferece drogas. 'Aqui amigão, a primeira é de graça. Melhora tudo, esquece a fome e o frio.'",
  evTraficanteOpt1: "Aceitar a pedra grátis (crack)",
  evTraficanteOpt2: "Aceitar maconha grátis",
  evTraficanteOpt3: "Recusar com firmeza",
  evTraficanteOpt4: "Recusar e denunciar depois",
  evTraficanteLog1: "A pedra aliviou tudo por um momento... mas algo mudou em você.",
  evTraficanteLog2: "A maconha acalmou um pouco, mas você sente que pode virar hábito.",
  evTraficanteLog3: "Você recusou. O traficante foi embora resmungando.",
  evTraficanteLog4: "Você recusou e pensou em denunciar, mas isso pode ser perigoso.",
  evViciadoName: "Viciado Insistente",
  evViciadoDesc: "Um viciado conhecido das ruas te oferece drogas. 'Irmão, isso aqui mata a fome, esquece o frio. Você precisa relaxar.'",
  evViciadoOpt1: "Aceitar para esquecer os problemas",
  evViciadoOpt2: "Recusar e se afastar",
  evViciadoOpt3: "Tentar ajudar o viciado",
  evViciadoLog1: "Por um momento você esqueceu tudo... mas o vício cresce.",
  evViciadoLog2: "Você se afastou do viciado. Boa escolha.",
  evViciadoLog3: "Você conversou com ele. Talvez tenha feito bem pra você também.",
  evCriseName: "Crise de abstinência",
  evCriseDesc: "Seu corpo grita por drogas. Você trem e suor frio escorre. A abstinência é brutal.",
  evCriseOpt1: "Resistir à vontade",
  evCriseOpt2: "Procurar a ONG de recuperação",
  evCriseOpt3: "Ceder e usar de novo",
  evCriseLog1: "Você resistiu à crise. A cada dia fica mais fácil.",
  evCriseLog2: "Você buscou ajuda na ONG de recuperação. É um passo enorme.",
  evCriseLog3: "Você cedeu. O alívio é temporário, o vício é pra sempre.",
  evEmpregoName: "Oportunidade de emprego",
  evEmpregoDesc: "Alguém te oferece um trabalho formal: garçom num boteco. Precisa de documentos e boa saúde. Será a saída das ruas?",
  evEmpregoOpt1: "Aceitar (precisa de documentos e saúde ≥ 50)",
  evEmpregoOpt2: "Recusar por enquanto",
  evEmpregoLog1: "Você conseguiu o emprego! Um salário fixo, uma chance real de sair das ruas!",
  evEmpregoLog2a: "Você não tem documentos",
  evEmpregoLog2b: "Sua saúde está baixa demais",
  evEmpregoLog3: "Você não se sente pronto ainda. Talvez outra hora.",
  paywallTitle: "Desbloqueie o jogo completo",
  paywallMsg1: "Você jogou o primeiro dia de graça. Para continuar sua jornada nas ruas, faça um pagamento único de:",
  paywallMsg2: "O pagamento desbloqueia o jogo para sempre — sem mensalidade, sem cobrança recorrente.",
  paywallPrice: "US$ 2,00",
  paywallBtn: "Pagar e desbloquear",
  paywallChecking: "Verificando pagamento...",
  paywallAlreadyPaid: "Já paguei",
  paywallAfterDay: "Dia 1 concluído",
  paywallFreeTrial: "Você pode jogar o primeiro dia gratuitamente.",
  evPoliciaName: "Polícia se aproximando!",
  evPoliciaDesc: "Um policial está vindo na sua direção. O que você faz?",
  evPoliciaOpt1: "Esconder-se",
  evPoliciaOpt2: "Fugir correndo",
  evPoliciaOpt3: "Fingir que está dormindo",
  evPoliciaOpt4: "Cooperar",
  evPoliciaLog1a: "Você se escondeu e o policial passou.",
  evPoliciaLog1b: "Ele te viu antes de você se esconder!",
  evPoliciaLog2a: "Você correu e conseguiu escapar.",
  evPoliciaLog2b: "Você foi pego! Perdeu alguns recicláveis e foi levado a outro bairro.",
  evPoliciaLog3a: "O policial achou que você estava dormindo e foi embora.",
  evPoliciaLog3b: "O policial não acreditou e acordou você.",
  evPoliciaLog4: "Você cooperou, recebeu uma advertência e foi levado a outro bairro.",
  evPolicialRondaName: "Policial na Ronda",
  evPolicialRondaDesc: "Um policial para você na ronda. 'Você não deveria estar aqui. Vamos conversar.'",
  evPolicialRondaOpt1: "Conversar com educação",
  evPolicialRondaOpt2: "Fingir que está indo embora",
  evPolicialRondaOpt3: "Questionar a abordagem",
  evPolicialRondaLog1: "O policial ouviu sua história e foi embora. Às vezes há empatia.",
  evPolicialRondaLog2: "Você fingiu ir embora e ele foi embora. Mas voltará.",
  evPolicialRondaLog3: "Você questionou e ele ficou irritado. Perdeu alguns recicláveis.",
  evBandidoName: "Bandido à Espreita",
  evBandidoDesc: "Um bandido surge de um beco. 'Tudo que você tem, agora. Não força.",
  evBandidoOpt1: "Entregar o dinheiro",
  evBandidoOpt2: "Entregar recicláveis e fugir",
  evBandidoOpt3: "Encarar e gritar por ajuda",
  evBandidoLog1: "Você entregou o dinheiro. Melhor vivo que rico.",
  evBandidoLog2: "Você jogou os recicláveis e correu. Escapou!",
  evBandidoLog3: "Você gritou e ele fugiu com medo de atenção. Mas o susto ficou.",
  evOngAssistenteName: "Assistente Social",
  evOngAssistenteDesc: "Uma assistente social se aproxima. 'Oi, sou da Assistência Social. Posso te ajudar com documentos e abrigo.'",
  evOngAssistenteOpt1: "Aceitar ajuda com documentos",
  evOngAssistenteOpt2: "Pedir informações sobre abrigo",
  evOngAssistenteOpt3: "Agradecer e recusar",
  evOngAssistenteLog1: "Ela te ajudou com os documentos! Que alívio burocrático.",
  evOngAssistenteLog2: "Ela te explicou como conseguir vaga no abrigo. Informação é poder.",
  evOngAssistenteLog3: "Você agradeceu. Nem todo mundo quer ajuda, e tudo bem.",
  evViciadoDesesperadoName: "Viciado Desesperado",
  evViciadoDesesperadoDesc: "Um viciado te encara com olhos vermelhos. 'Você tem algum trocado? Preciso muito. Qualquer coisa.",
  evViciadoDesesperadoOpt1: "Dar algum dinheiro",
  evViciadoDesesperadoOpt2: "Oferecer comida se tiver",
  evViciadoDesesperadoOpt3: "Dizer que não tem nada",
  evViciadoDesesperadoLog1: "Você deu algumas moedas. Ele agradeceu com lágrimas.",
  evViciadoDesesperadoLog2: "Você ofereceu comida. Ele aceitou com gratidão.",
  evViciadoDesesperadoLog3: "Você disse que não tinha. Ele foi embora murmurando.",
  evMoradoraSolidariaName: "Moradora Solidária",
  evMoradoraSolidariaSpeaker: "Vovozinha do Bairro",
  evMoradoraSolidariaDesc: "Uma moradora sai de casa com um prato. 'Você ai? Trouxe comida. Não é muito, mas é quentinha.'",
  evMoradoraSolidariaOpt1: "Aceitar a comida",
  evMoradoraSolidariaOpt2: "Pedir roupas quentes",
  evMoradoraSolidariaOpt3: "Conversar um pouco",
  evMoradoraSolidariaLog1: "A comida quente fez bem ao corpo e à alma.",
  evMoradoraSolidariaLog2: "Ela trouxe roupas quentes que não usava mais. Obrigado!",
  evMoradoraSolidariaLog3: "A conversa fez você se sentir lembrado. Você ainda existe.",
};

const en: Translation = {
  splashPrompt: "Click or press Enter",
  menuTitle1: "Homeless",
  menuTitle2: "Simulator",
  menuSubtitle: "Urban Survival Simulator",
  menuNewGame: "New Game",
  menuContinue: "Continue",
  menuCopyright: "© 2025 Zuba Play",
  menuLanguage: "Language",
  topbarTitle: "Homeless Simulator",
  topbarSubtitle: "Urban Survival Simulator",
  dayLabel: "Day",
  restart: "Restart",
  restartConfirm: "Start over? Your progress will be lost.",
  periodMorning: "Morning",
  periodAfternoon: "Afternoon",
  periodEvening: "Dusk",
  periodNight: "Night",
  weatherSunny: "Sunny",
  weatherCloudy: "Cloudy",
  weatherRain: "Rain",
  weatherHeat: "Extreme Heat",
  weatherCold: "Cold",
  weatherSnow: "Snow",
  tabActions: "Actions",
  tabCity: "City",
  tabBag: "Bag",
  tabShop: "Market",
  tabLife: "Life",
  statHealth: "Health",
  statHunger: "Hunger",
  statTemp: "Temp.",
  statSleep: "Sleep",
  statAlcohol: "Alcohol",
  statStress: "Stress",
  statDrugs: "Drugs",
  statMoney: "Money",
  sidebarStatus: "Status",
  sidebarLocation: "Location",
  sidebarDiary: "Diary",
  actionCollect: "Collect",
  actionBeg: "Beg",
  actionFood: "Food",
  actionOddJob: "Odd Job",
  actionSleep: "Sleep",
  whatToDoNow: "What to do now?",
  recyclables: "Recyclables",
  cargas: "loads",
  pet: "PET",
  cans: "Cans",
  glass: "Glass",
  sellAtJunkyard: "Sell at junkyard",
  items: "Items",
  noItems: "You have no items.",
  useBtn: "Use",
  drinkBtn: "Drink",
  shop: "Market",
  publicServices: "Public Services",
  publicHospital: "Public Hospital",
  hospitalDesc: "Free care, but long waits. Sometimes you don't even get seen the same day.",
  neighborhoods: "Neighborhoods",
  rebuildLife: "Rebuild Your Life",
  rebuildDesc: "The ultimate goal is to get off the streets. Every step counts.",
  stepDocuments: "1. Get Documents",
  stepDocumentsDesc: "Second copy of your ID. Required to get a formal job.",
  getDocuments: "Get documents (R$50)",
  stepJob: "2. Get a Job",
  stepJobDesc: "Formal waiter job. Requires documents and health ≥ 50. May appear as a random opportunity.",
  workDay: "Work the day (salary + R$45)",
  stepApartment: "3. Rent an Apartment",
  stepApartmentDesc: "Rent a simple apartment. Requires a job and R$300. This is the ending: getting off the streets.",
  rentApartment: "Rent apartment (R$300)",
  rehabilitation: "Rehabilitation",
  rehabDesc: "Drug addiction treatment. 5 days to get clean. Reduces dependency gradually.",
  enterRehab: "Enter rehabilitation",
  noAddiction: "No addiction to treat",
  daysClean: "days off drugs",
  daysCleanMsg: "days off drugs. Keep it up!",
  done: "Done",
  badgeDocs: "Docs",
  badgeJob: "Job",
  badgeRehab: "Rehab",
  badgeDaysClean: "d clean",
  winTitle: "Congratulations! You got off the streets!",
  winMsg1: "You rented an apartment and went to work. A fresh start.",
  winMsg2: "You survived",
  winMsg3: "days before getting back on your feet.",
  winMsg4: "Thank you for playing Mendigo Simulator!",
  playAgain: "Play Again",
  gameOverTitle: "End of the Line",
  gameOverMsg1: "You survived",
  gameOverMsg2: "days on the streets.",
  gameOverMsg3: "Every day on the street is a battle. Try again?",
  restartBtn: "Restart",
  eventLogEmpty: "Nothing happened yet.",
  footer: "Homeless Simulator · A game about the hardships of life on the streets. Every decision matters.",
  nCentro: "Downtown",
  nCentroDesc: "Lots of police and foot traffic, but the best place to beg for money.",
  nRodoviaria: "Bus Terminal",
  nRodoviariaDesc: "Lots of people, lots of recyclable trash. Good for collecting.",
  nParque: "Park",
  nParqueDesc: "Calm and safe to sleep, but little money and few bottles.",
  nResidencial: "Residential Area",
  nResidencialDesc: "Few bottles, but residents sometimes give you food.",
  nComercial: "Commercial Zone",
  nComercialDesc: "Lots of recyclable trash, but private security and risk of being kicked out.",
  itemPao: "Bread",
  itemPaoDesc: "Reduces hunger a little.",
  itemMarmita: "Meal",
  itemMarmitaDesc: "Reduces hunger a lot and recovers some health.",
  itemBanana: "Banana",
  itemBananaDesc: "Cheap, takes the edge off hunger.",
  itemAgua: "Water Bottle",
  itemAguaDesc: "Hydrates and reduces stress.",
  itemCerveja: "Beer",
  itemCervejaDesc: "Reduces stress, but increases alcohol dependency.",
  itemCachaca: "Cachaça",
  itemCachacaDesc: "Greatly reduces stress, but heavily increases dependency.",
  itemCigarro: "Cigarette Pack",
  itemCigarroDesc: "Quickly reduces stress, but harms your health.",
  itemRemedio: "Medicine",
  itemRemedioDesc: "Recovers health, but doesn't fix the cause.",
  itemCafe: "Coffee",
  itemCafeDesc: "Wake up and reduce sleepiness.",
  itemRoupa: "Warm Clothes",
  itemRoupaDesc: "Protection against the cold. Lasts several days.",
  itemCobertor: "Blanket",
  itemCobertorDesc: "Essential to sleep in the cold without losing health.",
  itemMochila: "Backpack",
  itemMochilaDesc: "Increases your carrying capacity.",
  itemCarrinho: "Collection Cart",
  itemCarrinhoDesc: "Much larger capacity. Faster collecting.",
  itemBicicleta: "Bicycle",
  itemBicicletaDesc: "Move between neighborhoods faster and collect more.",
  itemDocumento: "Documents",
  itemDocumentoDesc: "Second copy of your ID. Required to get a formal job.",
  itemCrack: "Crack Rock",
  itemCrackDesc: "Reduces stress and hunger, but is highly addictive and destroys health.",
  itemMaconha: "Marijuana",
  itemMaconhaDesc: "Reduces stress and sleep, but increases dependency.",
  msgInitial: "You wake up at the bus terminal. Another day to survive.",
  msgNoSpace: "You have no more space! Go sell your recyclables.",
  msgCollected: "You collected",
  msgBegGain: "Someone gave you",
  msgBegIgnored: "People walk past and ignore you.",
  msgBegComplaint: "Someone complained and might call the police!",
  msgBegNothing: "Nobody gave you anything this time.",
  msgFoundBread: "A kind resident gave you some bread!",
  msgFoundBanana: "You found a banana in a trash can.",
  msgNoFood: "You couldn't find any food.",
  msgRested: "You rested at",
  msgNoItem: "You don't have that item.",
  msgUsedItem: "You used:",
  msgDrankTooMuch: "You drank too much and passed out!",
  msgNoMoneyItem: "You don't have money for",
  msgBoughtItem: "You bought:",
  msgNoRecyclables: "You have no recyclables to sell.",
  msgSoldRecyclables: "You sold",
  msgMovedTo: "You went to",
  msgOddJob: "You did an odd job and earned",
  msgNewDay: "A new day begins. Weather:",
  msgAlreadyHasDocs: "You already have your documents.",
  msgNeedMoneyDocs: "You need",
  msgGotDocs: "You got your second-copy documents! Now you can look for a formal job.",
  msgNoJob: "You don't have a formal job. Get documents first.",
  msgWorked: "You worked all day and earned",
  msgAlreadyHasApt: "You already have an apartment!",
  msgNeedJobApt: "You need a formal job to rent an apartment.",
  msgNeedMoneyApt: "You need",
  msgRentedApt: "YOU RENTED AN APARTMENT! You got off the streets. A new beginning.",
  msgAlreadyInRehab: "You are already in rehabilitation.",
  msgEnteredRehab: "You entered the rehabilitation program. It's hard, but worth it.",
  msgHospitalAttended: "You waited",
  msgHospitalNotAttended: "You waited",
  msgSalary: "You received your daily salary of",
  msgRehabProgress: "Rehabilitation: day",
  msgRehabDone: "You completed rehabilitation! The addiction is overcome.",
  msgColdNight: "You spent the night cold and lost",
  msgRobbed: "During the night, someone stole some of your recyclables.",
  msgSlept: "You slept and woke up on day",
  msgDied: "You couldn't survive the conditions of the street. End of the line.",
  evFestaPracaName: "Square Party",
  evFestaPracaDesc: "There's a party in the square! Lots of people, food and music. A rare opportunity.",
  evFestaPracaOpt1: "Beg for money in the crowd",
  evFestaPracaOpt2: "Enjoy the free food",
  evFestaPracaOpt3: "Collect cans and bottles left behind",
  evFestaPracaLog1: "You earned",
  evFestaPracaLog2: "You ate well at the party. What a relief!",
  evFestaPracaLog3: "You collected a lot of recyclables after the party!",
  evChuvaForteName: "Heavy Rain",
  evChuvaForteDesc: "A torrential rain started. You're soaked and cold.",
  evChuvaForteOpt1: "Wait under an awning",
  evChuvaForteOpt2: "Look for quick shelter",
  evChuvaForteOpt3: "Keep going even while wet",
  evChuvaForteLog1: "You waited for the rain to pass, but the cold increased.",
  evChuvaForteLog2a: "Your blanket helped against the rain!",
  evChuvaForteLog2b: "Without protection, you got sick from the rain.",
  evChuvaForteLog3: "You risked it in the rain and got sick.",
  evOndaFrioName: "Cold Snap",
  evOndaFrioDesc: "An extreme cold wave hit the city. The nights will be brutal.",
  evOndaFrioOpt1: "Buy warm clothes (R$35) if you can",
  evOndaFrioOpt2: "Seek shelter under the overpass",
  evOndaFrioLog1a: "You bought warm clothes in time!",
  evOndaFrioLog1b: "No money for clothes, you suffer in the cold.",
  evOndaFrioLog2: "The overpass shielded you a bit from the freezing wind.",
  evRouboName: "Robbery Attempt",
  evRouboDesc: "Another homeless person approaches and wants your belongings!",
  evRouboOpt1: "Fight back and defend yourself",
  evRouboOpt2: "Hand over some recyclables",
  evRouboOpt3: "Run away",
  evRouboLog1a: "You defended yourself, but got hurt.",
  evRouboLog1b: "You lost the fight and some recyclables.",
  evRouboLog2: "You handed over some items and avoided violence.",
  evRouboLog3: "You ran and escaped, but you're exhausted.",
  evOngSopaName: "NGO Handing Out Soup",
  evOngSopaDesc: "An NGO is distributing hot soup and blankets to the homeless!",
  evOngSopaOpt1: "Grab a bowl of soup",
  evOngSopaOpt2: "Get soup and a blanket",
  evOngSopaOpt3: "Chat with the volunteers",
  evOngSopaLog1: "The hot soup warmed body and soul.",
  evOngSopaLog2: "You got soup and a new blanket!",
  evOngSopaLog3: "The conversation made you feel human again.",
  evManifestacaoName: "Street Protest",
  evManifestacaoDesc: "A protest is underway. The streets are packed and police are alert.",
  evManifestacaoOpt1: "Beg for money among the protesters",
  evManifestacaoOpt2: "Collect recyclables off the ground",
  evManifestacaoOpt3: "Avoid the commotion",
  evManifestacaoLog1: "You earned",
  evManifestacaoLog2: "Lots of bottles on the ground after the protest!",
  evManifestacaoLog3: "You stayed away from the commotion.",
  evFeiraName: "Street Market",
  evFeiraDesc: "There's a street market with food stalls and lots of people.",
  evFeiraOpt1: "Beg for money at the stalls",
  evFeiraOpt2: "Pick up fallen fruit",
  evFeiraOpt3: "Collect boxes and bottles",
  evFeiraLog1: "You got",
  evFeiraLog2: "You picked up bananas that were on the ground.",
  evFeiraLog3: "The market left lots of recyclables behind!",
  evShowRuaName: "Street Show",
  evShowRuaDesc: "A street show is happening! There's a hat with money.",
  evShowRuaOpt1: "Sing and try to earn money",
  evShowRuaOpt2: "Just watch and relax",
  evShowRuaLog1: "You sang and earned",
  evShowRuaLog2: "The music helped you forget your problems.",
  evLixoExtraName: "Extra Trash",
  evLixoExtraDesc: "The garbage truck passed and left lots of recyclables behind!",
  evLixoExtraOpt1: "Collect as much as possible",
  evLixoExtraOpt2: "Collect at a relaxed pace",
  evLixoExtraLog1: "You loaded up on recyclables!",
  evLixoExtraLog2: "You collected a good amount.",
  evTraficanteName: "Dealer Approaches",
  evTraficanteDesc: "A dealer approaches and offers drugs. 'Here buddy, first one's free. Makes everything better, forget hunger and cold.'",
  evTraficanteOpt1: "Accept the free rock (crack)",
  evTraficanteOpt2: "Accept free marijuana",
  evTraficanteOpt3: "Refuse firmly",
  evTraficanteOpt4: "Refuse and report later",
  evTraficanteLog1: "The rock relieved everything for a moment... but something changed in you.",
  evTraficanteLog2: "The marijuana calmed you a bit, but you feel it could become a habit.",
  evTraficanteLog3: "You refused. The dealer walked off grumbling.",
  evTraficanteLog4: "You refused and thought about reporting, but that could be dangerous.",
  evViciadoName: "Insistent Addict",
  evViciadoDesc: "A known addict from the streets offers you drugs. 'Bro, this kills the hunger, forgets the cold. You need to relax.'",
  evViciadoOpt1: "Accept to forget your problems",
  evViciadoOpt2: "Refuse and walk away",
  evViciadoOpt3: "Try to help the addict",
  evViciadoLog1: "For a moment you forgot everything... but the addiction grows.",
  evViciadoLog2: "You walked away from the addict. Good choice.",
  evViciadoLog3: "You talked with him. Maybe it helped you too.",
  evCriseName: "Withdrawal Crisis",
  evCriseDesc: "Your body screams for drugs. You shake and cold sweat drips. Withdrawal is brutal.",
  evCriseOpt1: "Resist the urge",
  evCriseOpt2: "Seek out the recovery NGO",
  evCriseOpt3: "Give in and use again",
  evCriseLog1: "You resisted the crisis. Each day gets easier.",
  evCriseLog2: "You sought help at the recovery NGO. It's a huge step.",
  evCriseLog3: "You gave in. The relief is temporary, the addiction is forever.",
  evEmpregoName: "Job Opportunity",
  evEmpregoDesc: "Someone offers you a formal job: waiter at a bar. Requires documents and good health. Could this be your way off the streets?",
  evEmpregoOpt1: "Accept (requires documents and health ≥ 50)",
  evEmpregoOpt2: "Decline for now",
  evEmpregoLog1: "You got the job! A steady salary, a real chance to get off the streets!",
  evEmpregoLog2a: "You don't have documents",
  evEmpregoLog2b: "Your health is too low",
  evEmpregoLog3: "You don't feel ready yet. Maybe another time.",
  paywallTitle: "Unlock the full game",
  paywallMsg1: "You've played the first day for free. To continue your journey on the streets, make a one-time payment of:",
  paywallMsg2: "This unlocks the game forever — no subscription, no recurring charge.",
  paywallPrice: "US$ 2.00",
  paywallBtn: "Pay and unlock",
  paywallChecking: "Checking payment...",
  paywallAlreadyPaid: "I already paid",
  paywallAfterDay: "Day 1 completed",
  paywallFreeTrial: "You can play the first day for free.",
  evPoliciaName: "Police Approaching!",
  evPoliciaDesc: "An officer is walking toward you. What do you do?",
  evPoliciaOpt1: "Hide",
  evPoliciaOpt2: "Run away",
  evPoliciaOpt3: "Pretend to be sleeping",
  evPoliciaOpt4: "Cooperate",
  evPoliciaLog1a: "You hid and the officer walked past.",
  evPoliciaLog1b: "He spotted you before you could hide!",
  evPoliciaLog2a: "You ran and managed to escape.",
  evPoliciaLog2b: "You got caught! Lost some recyclables and were taken to another neighborhood.",
  evPoliciaLog3a: "The officer thought you were sleeping and left.",
  evPoliciaLog3b: "The officer didn't buy it and woke you up.",
  evPoliciaLog4: "You cooperated, got a warning, and were taken to another neighborhood.",
  evPolicialRondaName: "Officer on Patrol",
  evPolicialRondaDesc: "An officer stops you on patrol. 'You shouldn't be here. Let's have a talk.'",
  evPolicialRondaOpt1: "Talk politely",
  evPolicialRondaOpt2: "Pretend you're leaving",
  evPolicialRondaOpt3: "Question the stop",
  evPolicialRondaLog1: "The officer listened to your story and left. Sometimes there's empathy.",
  evPolicialRondaLog2: "You pretended to leave and he moved on. But he'll be back.",
  evPolicialRondaLog3: "You questioned him and he got annoyed. Lost some recyclables.",
  evBandidoName: "Mugger in the Alley",
  evBandidoDesc: "A thug steps out of an alley. 'Everything you've got. Now. Don't make it hard.'",
  evBandidoOpt1: "Hand over the money",
  evBandidoOpt2: "Throw recyclables and run",
  evBandidoOpt3: "Stand firm and yell for help",
  evBandidoLog1: "You handed over the money. Better alive than rich.",
  evBandidoLog2: "You tossed the recyclables and ran. You escaped!",
  evBandidoLog3: "You yelled and he fled, afraid of attention. But the scare lingered.",
  evOngAssistenteName: "Social Worker",
  evOngAssistenteDesc: "A social worker approaches. 'Hi, I'm from Social Services. I can help you with documents and shelter.'",
  evOngAssistenteOpt1: "Accept help with documents",
  evOngAssistenteOpt2: "Ask about shelter",
  evOngAssistenteOpt3: "Thank her and decline",
  evOngAssistenteLog1: "She helped you with your documents! What a bureaucratic relief.",
  evOngAssistenteLog2: "She explained how to get a shelter spot. Information is power.",
  evOngAssistenteLog3: "You thanked her. Not everyone wants help, and that's okay.",
  evViciadoDesesperadoName: "Desperate Addict",
  evViciadoDesesperadoDesc: "An addict stares at you with red eyes. 'Got any change? I really need it. Anything.'",
  evViciadoDesesperadoOpt1: "Give some money",
  evViciadoDesesperadoOpt2: "Offer food if you have it",
  evViciadoDesesperadoOpt3: "Say you have nothing",
  evViciadoDesesperadoLog1: "You gave him a few coins. He thanked you with tears.",
  evViciadoDesesperadoLog2: "You offered food. He accepted with gratitude.",
  evViciadoDesesperadoLog3: "You said you had nothing. He walked off muttering.",
  evMoradoraSolidariaName: "Kind Granny",
  evMoradoraSolidariaSpeaker: "Kind Granny",
  evMoradoraSolidariaDesc: "A resident steps out of her house with a plate. 'You there? I brought food. It's not much, but it's warm.'",
  evMoradoraSolidariaOpt1: "Accept the food",
  evMoradoraSolidariaOpt2: "Ask for warm clothes",
  evMoradoraSolidariaOpt3: "Chat for a while",
  evMoradoraSolidariaLog1: "The warm food did body and soul good.",
  evMoradoraSolidariaLog2: "She brought warm clothes she no longer wore. Thank you!",
  evMoradoraSolidariaLog3: "The conversation made you feel remembered. You still exist.",
};

export const translations: Record<Lang, Translation> = { pt, en };

// Map item IDs to translation keys
export const ITEM_NAME_KEYS: Record<string, keyof Translation> = {
  pao: "itemPao",
  marmita: "itemMarmita",
  banana: "itemBanana",
  agua: "itemAgua",
  cerveja: "itemCerveja",
  cachaca: "itemCachaca",
  cigarro: "itemCigarro",
  remedio: "itemRemedio",
  cafe: "itemCafe",
  roupa: "itemRoupa",
  cobertor: "itemCobertor",
  mochila: "itemMochila",
  carrinho: "itemCarrinho",
  bicicleta: "itemBicicleta",
  documento: "itemDocumento",
  crack: "itemCrack",
  maconha: "itemMaconha",
};

export const ITEM_DESC_KEYS: Record<string, keyof Translation> = {
  pao: "itemPaoDesc",
  marmita: "itemMarmitaDesc",
  banana: "itemBananaDesc",
  agua: "itemAguaDesc",
  cerveja: "itemCervejaDesc",
  cachaca: "itemCachacaDesc",
  cigarro: "itemCigarroDesc",
  remedio: "itemRemedioDesc",
  cafe: "itemCafeDesc",
  roupa: "itemRoupaDesc",
  cobertor: "itemCobertorDesc",
  mochila: "itemMochilaDesc",
  carrinho: "itemCarrinhoDesc",
  bicicleta: "itemBicicletaDesc",
  documento: "itemDocumentoDesc",
  crack: "itemCrackDesc",
  maconha: "itemMaconhaDesc",
};

// Map neighborhood IDs to translation keys
export const NEIGHBORHOOD_NAME_KEYS: Record<string, keyof Translation> = {
  centro: "nCentro",
  rodoviaria: "nRodoviaria",
  parque: "nParque",
  residencial: "nResidencial",
  comercial: "nComercial",
};

export const NEIGHBORHOOD_DESC_KEYS: Record<string, keyof Translation> = {
  centro: "nCentroDesc",
  rodoviaria: "nRodoviariaDesc",
  parque: "nParqueDesc",
  residencial: "nResidencialDesc",
  comercial: "nComercialDesc",
};

// Map weather to translation keys
export const WEATHER_KEYS: Record<string, keyof Translation> = {
  ensolarado: "weatherSunny",
  nublado: "weatherCloudy",
  chuva: "weatherRain",
  calor: "weatherHeat",
  frio: "weatherCold",
  neve: "weatherSnow",
};
