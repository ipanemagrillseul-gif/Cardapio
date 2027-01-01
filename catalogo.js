// Itens que o cliente pede. Preços vêm do precos.js. [id, coreano, inglês]
window.CARNES={S:["소세지","Sausage"],F:["닭고기","Chicken"],G:["갈릭토시살","Garlic Thick Skirt"],A:["안창살","Thin Skirt"],L:["등심","Top Sirloin"],C:["채끝 스테이크","Tenderloin Steak"],LS:["등심스테이크","Top Sirloin Steak"],T:["토시스테이크","Thick Skirt Steak"]};
// Sequência de carnes de cada menu (tela do churrasqueiro)
window.SEQ={jantar_rodizio:"S F G A L C",jantar_1curso:"S F G A L C",jantar_steak:"C LS T",jantar_especial:"S F G A L C LS T",
 almoco_rodizio:"S F G A L C",almoco_1curso:"S F G A L C",almoco_A:"C T",almoco_B:"C LS",almoco_especial:"S F G A L C LS T"};
const curso=(p,ko,en)=>[
 [p+"_especial",ko+" 슈하스코&스테이크 무한리필",en+" · Churrasco & Steak All You Can Eat"],
 [p+"_rodizio",ko+" 슈하스코 무한리필",en+" · Churrasco All You Can Eat"],
 [p+"_1curso",ko+" 슈하스코 기본코스",en+" · Churrasco 1 Course"]];
window.CATALOGO=[
 {aba:"churrasco",periodo:"almoco",t:"런치 슈하스코 · LUNCH CHURRASCO",i:curso("almoco","런치","Lunch")},
 {aba:"churrasco",periodo:"jantar",t:"디너 & 주말 · DINNER & WEEKEND",i:curso("jantar","디너","Dinner")},
 {aba:"steak",periodo:"almoco",t:"런치 스테이크 · LUNCH STEAK",i:[["almoco_A","런치A · 스테이크 2종","Lunch A · 2 Steaks"],["almoco_B","런치B · 스테이크 2종","Lunch B · 2 Steaks"]]},
 {aba:"steak",periodo:"jantar",t:"디너 스테이크 · DINNER STEAK",i:[["jantar_steak","디너 스테이크 기본코스","Dinner · Steak Menu 1 Course"]]},
 {aba:"kids",t:"키즈 · KIDS",i:[["kids_pre","키즈 (36개월~미취학)","Kids (36 months to preschool)"],["kids_primario","키즈 (초등학생)","Kids (elementary school)"]]},
 {aba:"drinks",t:"탄산음료 · SOFT DRINKS",i:[["bebida_guarana","과라나","Guarana"],["bebida_coca","코카콜라","Coca-Cola"],["bebida_coca_zero","제로콜라","Zero-Cola"],["bebida_sprite","스프라이트","Sprite"],["bebida_fanta_laranja","환타 오렌지","Fanta Orange"],["bebida_fanta_uva","환타 포도","Fanta Grape"]]},
 {aba:"drinks",t:"주스 · JUICES",i:[["bebida_suco_laranja","오렌지주스","Orange Juice"],["bebida_suco_manga","망고주스","Mango Juice"]]},
 {aba:"drinks",t:"맥주 · BEER",i:[["cerveja_kelly","켈리","Kelly"],["cerveja_cass","카스","Cass"],["cerveja_terra","테라","Terra"],["cerveja_budweiser","버드와이저","Budweiser"],["cerveja_stella","스텔라","Stella"],["cerveja_corona","코로나","Corona"],["cerveja_heineken","하이네켄","Heineken"],["cerveja_guinness","기네스","Guinness"]]},
 {aba:"drinks",t:"소주 · 칵테일 · SOJU & COCKTAIL",i:[["soju_chamisul","참이슬 후레쉬","Chamisul Fresh"],["soju_churum","처음처럼","Chum Churum"],["caipirinha","까이삐리냐","Caipirinha"]]},
 {aba:"wine",t:"잔 · 상그리아 · GLASS & SANGRIA",i:[["taca_amor","아모르 (잔)","Amor Cabernet Sauvignon (glass)"],["taca_trapiche","트라피체 (잔)","Trapiche Malbec (glass)"],["taca_gato","가또 네그로 (잔)","Gato Negro Chardonnay (glass)"],["sangria_taca","상그리아 (잔)","Sangria (glass)"],["sangria_garrafa","상그리아 (병)","Sangria (bottle)"]]},
 {aba:"wine",t:"레드 와인 · RED WINE",i:[["tinto_amor","아모르","Amor Cabernet Sauvignon"],["tinto_trapiche","트라피체 말벡","Trapiche Malbec"],["tinto_legrand","르 그랑 누아","Le Grand Noir"],["tinto_nerissimo","네리시모","Nerissimo Primitivo"],["tinto_oakcask","오크캐스크","Oak Cask Malbec"],["tinto_shannon","쉐넌 랜치","Shannon Ranch"],["tinto_paradis","샤토 빠라디","Ch. Paradis Casseuil"],["tinto_1865","1865","1865 Cabernet Sauvignon"]]},
 {aba:"wine",t:"화이트 · 스파클링 · WHITE & SPARKLING",i:[["branco_gato","가또 네그로 샤르도네","Gato Negro Chardonnay"],["branco_pumo","일 푸모","Il Pumo"],["espumante_moscato","문스트록 모스카토","Moonstruck Moscato"],["espumante_freixenet","꼬든 네그로 브뤼","Freixenet Brut"],["espumante_prose","프로세 블랑","P.rose Blanc"]]}];
window.MESAS=[...Array(16)].map((_,i)=>"T"+(i+1)).concat([...Array(9)].map((_,i)=>"R"+(i+1)));
window.MINUTOS=80;
