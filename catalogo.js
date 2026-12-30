// Itens que o cliente pode pedir. Preços vêm do precos.js. [id, coreano, inglês]
window.CATALOGO = [
 ["고기 · MEAT", [["carne_sausage","소세지","Sausage"],["carne_chicken","닭고기","Chicken"],["carne_garlic_skirt","갈릭토시살","Garlic Thick Skirt"],["carne_thin_skirt","안창살","Thin Skirt"],["carne_sirloin","등심","Top Sirloin"],["carne_tenderloin","채끝 스테이크","Tenderloin Steak"],["carne_sirloin_steak","등심스테이크","Top Sirloin Steak"],["carne_thick_skirt","토시스테이크","Thick Skirt Steak"]]],
 ["탄산음료 · SOFT DRINKS", [["bebida_guarana","과라나","Guarana"],["bebida_coca","코카콜라","Coca-Cola"],["bebida_coca_zero","제로콜라","Zero-Cola"],["bebida_sprite","스프라이트","Sprite"],["bebida_fanta_laranja","환타 오렌지","Fanta Orange"],["bebida_fanta_uva","환타 포도","Fanta Grape"]]],
 ["주스 · JUICES", [["bebida_suco_laranja","오렌지주스","Orange Juice"],["bebida_suco_manga","망고주스","Mango Juice"]]],
 ["맥주 · BEER", [["cerveja_kelly","켈리","Kelly"],["cerveja_cass","카스","Cass"],["cerveja_terra","테라","Terra"],["cerveja_budweiser","버드와이저","Budweiser"],["cerveja_stella","스텔라","Stella"],["cerveja_corona","코로나","Corona"],["cerveja_heineken","하이네켄","Heineken"],["cerveja_guinness","기네스","Guinness"]]],
 ["소주 · 칵테일 · SOJU & COCKTAIL", [["soju_chamisul","참이슬 후레쉬","Chamisul Fresh"],["soju_churum","처음처럼","Chum Churum"],["caipirinha","까이삐리냐","Caipirinha"]]],
 ["글라스 와인 · GLASS OF WINE", [["taca_amor","아모르 (잔)","Amor Cabernet Sauvignon (glass)"],["taca_trapiche","트라피체 (잔)","Trapiche Malbec (glass)"],["taca_gato","가또 네그로 (잔)","Gato Negro Chardonnay (glass)"],["sangria_taca","상그리아 (잔)","Sangria (glass)"],["sangria_garrafa","상그리아 (병)","Sangria (bottle)"]]],
 ["레드 와인 · RED WINE", [["tinto_amor","아모르","Amor Cabernet Sauvignon"],["tinto_trapiche","트라피체 말벡","Trapiche Malbec"],["tinto_legrand","르 그랑 누아","Le Grand Noir"],["tinto_nerissimo","네리시모","Nerissimo Primitivo"],["tinto_oakcask","오크캐스크","Oak Cask Malbec"],["tinto_shannon","쉐넌 랜치","Shannon Ranch"],["tinto_paradis","샤토 빠라디","Ch. Paradis Casseuil"],["tinto_1865","1865","1865 Cabernet Sauvignon"]]],
 ["화이트 · 스파클링 · WHITE & SPARKLING", [["branco_gato","가또 네그로 샤르도네","Gato Negro Chardonnay"],["branco_pumo","일 푸모","Il Pumo"],["espumante_moscato","문스트록 모스카토","Moonstruck Moscato"],["espumante_freixenet","꼬든 네그로 브뤼","Freixenet Brut"],["espumante_prose","프로세 블랑","P.rose Blanc"]]]
];
window.MESAS = [...Array(16)].map((_,i)=>"T"+(i+1)).concat([...Array(9)].map((_,i)=>"R"+(i+1)));
