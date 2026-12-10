// ==UserScript==
// @name         ABA Sprites for Pokémon Showdown
// @namespace    https://github.com/joeythegoon/abapicrepo
// @version      1.0.0
// @description  Replaces Pokémon Showdown battle sprites with ABA's 64x64 sprites (static, pixel-perfect).
// @match        https://play.pokemonshowdown.com/*
// @match        https://replay.pokemonshowdown.com/*
// @match        https://smogtours.psim.us/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=pokemonshowdown.com
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
    'use strict';

    // ---- Settings -------------------------------------------------------
    // Whole-number scale only: 1 = natural 64x64, 2 = 128x128, 4 = 256x256.
    const SCALE = 1;
    // Where the sprites live (the public ABA repo on GitHub).
    const BASE = 'https://raw.githubusercontent.com/joeythegoon/abapicrepo/main/';
    // Show the artist credit line in the Pokémon tooltip (Dropbox sprites only).
    const SHOW_CREDITS = true;
    // ---------------------------------------------------------------------

    // v2 folder -> which files it has (1 front, 2 shiny front, 4 back, 8 shiny back).
    const FOLDERS = {"abomasnow":15,"abomasnow-mega":15,"abra":15,"absol":15,"absol-mega":15,"absol-mega-z":15,"accelgor":15,"aegislash":15,"aegislash-blade":15,"aerodactyl":15,"aerodactyl-mega":15,"aggron":15,"aggron-mega":15,"aipom":15,"alakazam":15,"alakazam-mega":15,"alcremie":15,"alcremie-gmax":15,"alomomola":15,"altaria":15,"altaria-mega":15,"amaura":15,"ambipom":15,"amoonguss":15,"ampharos":15,"ampharos-mega":15,"annihilape":15,"anorith":15,"appletun":15,"appletun-gmax":15,"applin":15,"araquanid":15,"arbok":15,"arboliva":15,"arcanine":15,"arcanine-hisui":15,"arceus":15,"arceus-bug":15,"arceus-dark":15,"arceus-dragon":15,"arceus-electric":15,"arceus-fairy":15,"arceus-fighting":15,"arceus-fire":15,"arceus-flying":15,"arceus-ghost":15,"arceus-grass":15,"arceus-ground":15,"arceus-ice":15,"arceus-poison":15,"arceus-psychic":15,"arceus-rock":15,"arceus-steel":15,"arceus-water":15,"archaludon":15,"archen":15,"archeops":15,"arctibax":15,"arctovish":15,"arctozolt":15,"ariados":15,"armaldo":15,"armarouge":15,"aromatisse":15,"aron":15,"arrokuda":15,"articuno":15,"articuno-galar":15,"audino":15,"audino-mega":15,"aurorus":15,"avalugg":15,"avalugg-hisui":15,"axew":15,"azelf":15,"azumarill":15,"azurill":15,"bagon":15,"baltoy":15,"banette":15,"banette-mega":15,"barbaracle":15,"barbaracle-mega":15,"barboach":15,"barraskewda":15,"basculegion":15,"basculegion-f":15,"basculin":15,"basculin-blue-striped":12,"bastiodon":15,"baxcalibur":15,"baxcalibur-mega":15,"bayleef":15,"beartic":15,"beautifly":15,"beedrill":15,"beedrill-mega":15,"beheeyem":15,"beldum":15,"bellibolt":15,"bellossom":15,"bellsprout":15,"bergmite":15,"bewear":15,"bibarel":15,"bidoof":15,"binacle":15,"bisharp":15,"blacephalon":15,"blastoise":15,"blastoise-mega":15,"blaziken":15,"blaziken-mega":15,"blipbug":15,"blissey":15,"blitzle":15,"boldore":15,"boltund":15,"bombirdier":15,"bonsly":15,"bouffalant":15,"bounsweet":15,"braixen":15,"brambleghast":15,"bramblin":15,"braviary":15,"braviary-hisui":15,"breloom":15,"brionne":15,"bronzong":15,"bronzor":15,"brute-bonnet":15,"bruxish":15,"budew":15,"buizel":15,"bulbasaur":15,"buneary":15,"bunnelby":15,"burmy":15,"burmy-sandy":1,"burmy-trash":1,"butterfree":15,"butterfree-gmax":15,"buzzwole":15,"cacnea":15,"cacturne":15,"calyrex":15,"calyrex-ice":15,"calyrex-shadow":15,"camerupt":15,"camerupt-mega":15,"capsakid":15,"carbink":15,"carkol":15,"carnivine":15,"carracosta":15,"carvanha":15,"cascoon":15,"castform":15,"castform-rainy":12,"castform-snowy":12,"castform-sunny":12,"caterpie":15,"celebi":15,"celesteela":15,"centiskorch":15,"centiskorch-gmax":15,"ceruledge":15,"cetitan":15,"cetoddle":15,"chandelure":15,"chandelure-mega":15,"chansey":15,"charcadet":15,"charizard":15,"charizard-mega-x":15,"charizard-mega-y":15,"charjabug":15,"charmander":15,"charmeleon":15,"chatot":15,"cherrim":15,"cherrim-sunshine":12,"cherubi":15,"chesnaught":15,"chesnaught-mega":15,"chespin":15,"chewtle":15,"chi-yu":15,"chien-pao":15,"chikorita":15,"chimchar":15,"chimecho":15,"chimecho-mega":15,"chinchou":15,"chingling":15,"cinccino":15,"cinderace":15,"clamperl":15,"clauncher":15,"clawitzer":15,"claydol":15,"clefable":15,"clefable-mega":15,"clefairy":15,"cleffa":15,"clobbopus":15,"clodsire":15,"cloyster":15,"coalossal":15,"coalossal-gmax":15,"cobalion":15,"cofagrigus":15,"combee":15,"combusken":15,"comfey":15,"conkeldurr":15,"copperajah":15,"copperajah-gmax":15,"corphish":15,"corsola":15,"corsola-galar":15,"corviknight":15,"corvisquire":15,"cosmoem":15,"cosmog":15,"cottonee":15,"crabominable":15,"crabominable-mega":15,"crabrawler":15,"cradily":15,"cramorant":15,"cranidos":15,"crawdaunt":15,"cresselia":15,"croagunk":15,"crobat":15,"crocalor":15,"croconaw":15,"crustle":15,"cryogonal":15,"cubchoo":15,"cubone":15,"cufant":15,"cursola":15,"cutiefly":15,"cyclizar":15,"cyndaquil":15,"dachsbun":15,"darkrai":15,"darkrai-mega":15,"darmanitan":15,"darmanitan-galar":15,"dartrix":15,"darumaka":15,"darumaka-galar":15,"decidueye":15,"decidueye-hisui":15,"dedenne":15,"deerling":15,"deerling-autumn":15,"deerling-summer":15,"deerling-winter":15,"deino":15,"delcatty":15,"delibird":15,"delphox":15,"delphox-mega":15,"deoxys":15,"deoxys-attack":15,"deoxys-defense":15,"deoxys-speed":15,"dewgong":15,"dewott":15,"dewpider":15,"dhelmise":15,"dialga":15,"dialga-origin":15,"diancie":15,"diancie-mega":15,"diggersby":15,"diglett":15,"diglett-alola":15,"dipplin":15,"ditto":15,"dodrio":15,"doduo":15,"dolliv":15,"dondozo":15,"donphan":15,"dottler":15,"doublade":15,"dracovish":15,"dracozolt":15,"dragalge":15,"dragalge-mega":15,"dragapult":15,"dragonair":15,"dragonite":15,"dragonite-mega":15,"drakloak":15,"drampa":15,"drampa-mega":15,"drapion":15,"dratini":15,"drednaw":15,"drednaw-gmax":15,"dreepy":15,"drifblim":15,"drifloon":15,"drilbur":15,"drizzile":15,"drowzee":15,"druddigon":15,"dubwool":15,"ducklett":15,"dudunsparce":15,"dugtrio":15,"dugtrio-alola":15,"dunsparce":15,"duosion":15,"duraludon":15,"duraludon-gmax":15,"durant":15,"dusclops":15,"dusknoir":15,"duskull":15,"dustox":15,"dwebble":15,"eelektrik":15,"eelektross":15,"eelektross-mega":15,"eevee":15,"eiscue":15,"eiscue-noice":15,"ekans":15,"eldegoss":15,"electabuzz":15,"electivire":15,"electrike":15,"electrode":15,"electrode-hisui":15,"elekid":15,"elgyem":15,"emboar":15,"emboar-mega":15,"emolga":15,"empoleon":15,"enamorus":15,"enamorus-incarnate":15,"enamorus-therian":15,"entei":15,"escavalier":15,"espathra":15,"espeon":15,"espurr":15,"eternatus":15,"excadrill":15,"excadrill-mega":15,"exeggcute":15,"exeggutor":15,"exeggutor-alola":15,"exploud":15,"falinks":15,"falinks-mega":15,"farfetchd":15,"farfetchd-galar":15,"farigiraf":15,"fearow":15,"feebas":15,"fennekin":15,"feraligatr":15,"feraligatr-mega":15,"ferroseed":15,"ferrothorn":15,"fezandipiti":15,"fidough":15,"finizen":15,"finneon":15,"flaaffy":15,"flabebe":15,"flamigo":15,"flapple":15,"flapple-gmax":15,"flareon":15,"fletchinder":15,"fletchling":15,"flittle":15,"floatzel":15,"floette":15,"floette-eternal":15,"floette-eternal-mega":15,"floragato":15,"florges":15,"flutter-mane":15,"flygon":15,"fomantis":15,"foongus":15,"forretress":15,"fraxure":15,"frigibax":15,"frillish":15,"froakie":15,"frogadier":15,"froslass":15,"froslass-mega":15,"frosmoth":15,"fuecoco":15,"furfrou":15,"furret":15,"gabite":15,"gallade":15,"gallade-mega":15,"galvantula":15,"garbodor":15,"garbodor-gmax":15,"garchomp":15,"garchomp-mega":15,"garchomp-mega-z":15,"gardevoir":15,"gardevoir-mega":15,"garganacl":15,"gastly":15,"gastrodon":15,"gastrodon-east":15,"genesect":15,"gengar":15,"gengar-mega":15,"geodude":15,"geodude-alola":15,"gholdengo":15,"gible":15,"gigalith":15,"gimmighoul":12,"girafarig":15,"giratina":15,"giratina-origin":15,"glaceon":15,"glalie":15,"glalie-mega":15,"glameow":15,"glastrier":15,"gligar":15,"glimmet":15,"glimmora":15,"glimmora-mega":15,"gliscor":15,"gloom":15,"gogoat":15,"golbat":15,"goldeen":15,"golduck":15,"golem":15,"golem-alola":15,"golett":15,"golisopod":15,"golisopod-mega":15,"golurk":15,"golurk-mega":15,"goodra":15,"goodra-hisui":15,"goomy":15,"gorebyss":15,"gossifleur":15,"gothita":15,"gothitelle":15,"gothorita":15,"gouging-fire":15,"gourgeist":15,"gourgeist-large":12,"gourgeist-small":12,"gourgeist-super":12,"grafaiai":15,"granbull":15,"grapploct":15,"graveler":15,"graveler-alola":15,"great-tusk":15,"greavard":15,"greedent":15,"greninja":15,"greninja-ash":15,"greninja-mega":15,"grimer":15,"grimer-alola":15,"grimmsnarl":15,"grookey":15,"grotle":15,"groudon":15,"groudon-primal":15,"grovyle":15,"growlithe":15,"growlithe-hisui":15,"grubbin":15,"grumpig":15,"gulpin":15,"gumshoos":15,"gurdurr":15,"guzzlord":15,"gyarados":15,"gyarados-mega":15,"hakamo-o":15,"happiny":15,"hariyama":15,"hatenna":15,"hatterene":15,"hattrem":15,"haunter":15,"hawlucha":15,"hawlucha-mega":15,"haxorus":15,"heatmor":15,"heatran":15,"heatran-mega":15,"heliolisk":15,"helioptile":15,"heracross":15,"heracross-mega":15,"herdier":15,"hippopotas":15,"hippowdon":15,"hitmonchan":15,"hitmonlee":15,"hitmontop":15,"ho-oh":15,"honchkrow":15,"honedge":15,"hoopa":15,"hoopa-unbound":15,"hoothoot":15,"hoppip":15,"horsea":15,"houndoom":15,"houndoom-mega":15,"houndour":15,"houndstone":15,"huntail":15,"hydrapple":15,"hydreigon":15,"hypno":15,"igglybuff":15,"illumise":15,"impidimp":15,"incineroar":15,"indeedee":15,"infernape":15,"inkay":15,"inteleon":15,"iron-boulder":15,"iron-bundle":15,"iron-crown":15,"iron-hands":15,"iron-jugulis":15,"iron-leaves":15,"iron-moth":15,"iron-thorns":15,"iron-treads":15,"iron-valiant":15,"ivysaur":15,"jangmo-o":15,"jellicent":15,"jigglypuff":15,"jirachi":15,"jolteon":15,"joltik":15,"jumpluff":15,"jynx":15,"kabuto":15,"kabutops":15,"kadabra":15,"kakuna":15,"kangaskhan":15,"kangaskhan-mega":15,"karrablast":15,"kartana":15,"kecleon":15,"keldeo":15,"keldeo-resolute":15,"kilowattrel":15,"kingambit":15,"kingdra":15,"kingler":15,"kingler-gmax":15,"kirlia":15,"klang":15,"klawf":15,"kleavor":15,"klefki":15,"klink":15,"klinklang":15,"koffing":15,"komala":15,"kommo-o":15,"koraidon":15,"krabby":15,"kricketot":15,"kricketune":15,"krokorok":15,"krookodile":15,"kubfu":15,"kyogre":15,"kyogre-primal":15,"kyurem":15,"kyurem-black":15,"kyurem-white":15,"lairon":15,"lampent":15,"landorus":12,"landorus-incarnate":15,"landorus-therian":15,"lanturn":15,"lapras":15,"lapras-gmax":15,"larvesta":15,"larvitar":15,"latias":15,"latias-mega":15,"latios":15,"latios-mega":15,"leafeon":15,"leavanny":15,"lechonk":15,"ledian":15,"ledyba":15,"lickilicky":15,"lickitung":15,"liepard":15,"lileep":15,"lilligant":15,"lilligant-hisui":15,"lillipup":15,"linoone":15,"linoone-galar":15,"litleo":15,"litten":15,"litwick":15,"lokix":15,"lombre":15,"lopunny":15,"lopunny-mega":15,"lotad":15,"loudred":15,"lucario":15,"lucario-mega":15,"lucario-mega-z":15,"ludicolo":15,"lugia":15,"lumineon":15,"lunala":15,"lunatone":15,"lurantis":15,"luvdisc":15,"luxio":15,"luxray":15,"lycanroc":12,"lycanroc-dusk":15,"lycanroc-midday":1,"lycanroc-midnight":15,"mabosstiff":15,"machamp":15,"machamp-gmax":15,"machoke":15,"machop":15,"magby":15,"magcargo":15,"magearna":15,"magearna-mega":15,"magearna-original-mega":15,"magikarp":15,"magmar":15,"magmortar":15,"magnemite":15,"magneton":15,"magnezone":15,"makuhita":15,"malamar":15,"malamar-mega":15,"mamoswine":15,"manaphy":15,"mandibuzz":15,"manectric":15,"manectric-mega":15,"mankey":15,"mantine":15,"mantyke":15,"maractus":15,"mareanie":15,"mareep":15,"marill":15,"marowak":15,"marowak-alola":15,"marshadow":15,"marshtomp":15,"maschiff":15,"masquerain":15,"maushold":15,"mawile":15,"mawile-mega":15,"medicham":15,"medicham-mega":15,"meditite":15,"meganium":15,"meganium-mega":15,"melmetal":15,"meloetta":15,"meloetta-pirouette":15,"meltan":15,"meowscarada":15,"meowstic":15,"meowstic-mega":15,"meowth":15,"meowth-alola":15,"meowth-galar":15,"mesprit":15,"metagross":15,"metagross-mega":15,"metang":15,"metapod":15,"mew":15,"mewtwo":15,"mewtwo-mega-x":15,"mewtwo-mega-y":15,"mienfoo":15,"mienshao":15,"mightyena":15,"milcery":15,"milotic":15,"miltank":15,"mime-jr-":15,"mimikyu":15,"minccino":15,"minior":15,"minior-blue":15,"minior-green":15,"minior-indigo":15,"minior-meteor":15,"minior-orange":15,"minior-violet":15,"minior-yellow":15,"minun":15,"miraidon":15,"misdreavus":15,"mismagius":15,"moltres":15,"moltres-galar":15,"monferno":15,"morelull":15,"morgrem":15,"morpeko":15,"mothim":15,"mr-mime":15,"mr-mime-galar":15,"mr-rime":15,"mudbray":15,"mudkip":15,"mudsdale":15,"muk":15,"muk-alola":15,"munchlax":15,"munkidori":15,"munna":15,"murkrow":15,"musharna":15,"nacli":15,"naclstack":15,"naganadel":15,"natu":15,"necrozma":15,"necrozma-dawn-wings":15,"necrozma-dusk-mane":15,"necrozma-ultra":15,"nickit":15,"nidoking":15,"nidoqueen":15,"nidoran-f":15,"nidoran-m":15,"nidorina":15,"nidorino":15,"nihilego":15,"nincada":15,"ninetales":15,"ninetales-alola":15,"ninjask":15,"noctowl":15,"noibat":15,"noivern":15,"nosepass":15,"numel":15,"nuzleaf":15,"nymble":15,"obstagoon":15,"octillery":15,"oddish":15,"ogerpon":15,"ogerpon-cornerstone":15,"ogerpon-hearthflame":15,"ogerpon-wellspring":15,"oinkologne":15,"oinkologne-f":15,"okidogi":15,"omanyte":15,"omastar":15,"onix":15,"oranguru":15,"orbeetle":15,"orbeetle-gmax":15,"oricorio":15,"oricorio-pau":12,"oricorio-pom-pom":12,"oricorio-sensu":12,"orthworm":15,"oshawott":15,"overqwil":15,"pachirisu":15,"palafin":15,"palkia":15,"palkia-origin":15,"palossand":15,"palpitoad":15,"pancham":15,"pangoro":15,"panpour":15,"pansage":15,"pansear":15,"paras":15,"parasect":15,"passimian":15,"patrat":15,"pawmi":15,"pawmo":15,"pawmot":15,"pawniard":15,"pecharunt":15,"pelipper":15,"perrserker":15,"persian":15,"persian-alola":15,"petilil":15,"phanpy":15,"phantump":15,"pheromosa":15,"phione":15,"pichu":15,"pichu-spiky-eared":12,"pidgeot":15,"pidgeot-mega":15,"pidgeotto":15,"pidgey":15,"pidove":15,"pignite":15,"pikachu":15,"pikachu-alola-cap":12,"pikachu-belle":15,"pikachu-cosplay":15,"pikachu-hoenn-cap":12,"pikachu-kalos-cap":12,"pikachu-libre":15,"pikachu-original-cap":12,"pikachu-partner-cap":12,"pikachu-phd":15,"pikachu-pop-star":15,"pikachu-rock-star":15,"pikachu-sinnoh-cap":12,"pikachu-unova-cap":12,"pikipek":15,"piloswine":15,"pincurchin":15,"pineco":15,"pinsir":15,"pinsir-mega":15,"piplup":15,"plusle":15,"poipole":15,"politoed":15,"poliwag":15,"poliwhirl":15,"poliwrath":15,"poltchageist":15,"polteageist":15,"ponyta":15,"ponyta-galar":15,"poochyena":15,"popplio":15,"porygon":15,"porygon-z":15,"porygon2":15,"primarina":15,"primeape":15,"prinplup":15,"probopass":15,"psyduck":15,"pumpkaboo":15,"pumpkaboo-large":12,"pumpkaboo-small":12,"pumpkaboo-super":12,"pupitar":15,"purrloin":15,"purugly":15,"pyroar":15,"pyroar-mega":15,"pyukumuku":15,"quagsire":15,"quaquaval":15,"quaxly":15,"quaxwell":15,"quilava":15,"quilladin":15,"qwilfish":15,"qwilfish-hisui":15,"raboot":15,"rabsca":15,"raging-bolt":15,"raichu":15,"raichu-alola":15,"raichu-mega-x":15,"raichu-mega-y":15,"raikou":15,"ralts":15,"rampardos":15,"rapidash":15,"rapidash-galar":15,"raticate":15,"raticate-alola":15,"rattata":15,"rattata-alola":15,"rayquaza":15,"rayquaza-mega":15,"regice":15,"regidrago":15,"regieleki":15,"regigigas":15,"regirock":15,"registeel":15,"relicanth":15,"rellor":15,"remoraid":15,"reshiram":15,"reuniclus":15,"revavroom":15,"rhydon":15,"rhyhorn":15,"rhyperior":15,"ribombee":15,"rillaboom":15,"riolu":15,"roaring-moon":15,"rockruff":15,"roggenrola":15,"rolycoly":15,"rookidee":15,"roselia":15,"roserade":15,"rotom":15,"rotom-fan":15,"rotom-frost":15,"rotom-heat":15,"rotom-mow":15,"rotom-wash":15,"rowlet":15,"rufflet":15,"runerigus":15,"sableye":15,"sableye-mega":15,"salamence":15,"salamence-mega":15,"salandit":15,"salazzle":15,"samurott":15,"samurott-hisui":15,"sandaconda":15,"sandaconda-gmax":15,"sandile":15,"sandshrew":15,"sandshrew-alola":15,"sandslash":15,"sandslash-alola":15,"sandy-shocks":15,"sandygast":15,"sawk":15,"sawsbuck":15,"sawsbuck-autumn":15,"sawsbuck-summer":15,"sawsbuck-winter":15,"scatterbug":15,"sceptile":15,"sceptile-mega":15,"scizor":15,"scizor-mega":15,"scolipede":15,"scolipede-mega":15,"scorbunny":15,"scovillain":15,"scovillain-mega":15,"scrafty":15,"scrafty-mega":15,"scraggy":15,"scream-tail":15,"scyther":15,"seadra":15,"seaking":15,"sealeo":15,"seedot":15,"seel":15,"seismitoad":15,"sentret":15,"serperior":15,"servine":15,"seviper":15,"sewaddle":15,"sharpedo":15,"sharpedo-mega":15,"shaymin":15,"shaymin-sky":15,"shedinja":15,"shelgon":15,"shellder":15,"shellos":15,"shellos-east":15,"shelmet":15,"shieldon":15,"shiftry":15,"shiinotic":15,"shinx":15,"shroodle":15,"shroomish":15,"shuckle":15,"shuppet":15,"sigilyph":15,"silcoon":15,"silicobra":15,"silvally":15,"silvally-bug":15,"silvally-dark":15,"silvally-dragon":15,"silvally-electric":15,"silvally-fairy":15,"silvally-fighting":12,"silvally-fire":15,"silvally-flying":15,"silvally-ghost":15,"silvally-grass":15,"silvally-ground":15,"silvally-ice":15,"silvally-poison":15,"silvally-psychic":15,"silvally-rock":15,"silvally-steel":15,"silvally-water":15,"simipour":15,"simisage":15,"simisear":15,"sinistcha":15,"sinistea":15,"sirfetchd":15,"sizzlipede":15,"skarmory":15,"skarmory-mega":15,"skeledirge":15,"skiddo":15,"skiploom":15,"skitty":15,"skorupi":15,"skrelp":15,"skuntank":15,"skwovet":15,"slaking":15,"slakoth":15,"sliggoo":15,"sliggoo-hisui":15,"slither-wing":15,"slowbro":15,"slowbro-galar":15,"slowbro-mega":15,"slowking":15,"slowking-galar":15,"slowpoke":15,"slowpoke-galar":15,"slugma":15,"slurpuff":15,"smeargle":15,"smoliv":15,"smoochum":15,"sneasel":15,"sneasel-hisui":15,"sneasler":15,"snivy":15,"snom":15,"snorlax":15,"snorlax-gmax":15,"snorunt":15,"snover":15,"snubbull":15,"sobble":15,"solgaleo":15,"solosis":15,"solrock":15,"spearow":15,"spectrier":15,"spewpa":15,"spheal":15,"spidops":15,"spinarak":15,"spinda":15,"spiritomb":15,"spoink":15,"sprigatito":15,"spritzee":15,"squawkabilly":15,"squirtle":15,"stakataka":15,"stantler":15,"staraptor":15,"staraptor-mega":15,"staravia":15,"starly":15,"starmie":15,"starmie-mega":15,"staryu":15,"steelix":15,"steelix-mega":15,"steenee":15,"stonjourner":15,"stoutland":15,"stufful":15,"stunfisk":15,"stunfisk-galar":15,"stunky":15,"sudowoodo":15,"suicune":15,"sunflora":15,"sunkern":15,"surskit":15,"swablu":15,"swadloon":15,"swalot":15,"swampert":15,"swampert-mega":15,"swanna":15,"swellow":15,"swinub":15,"swirlix":15,"swoobat":15,"sylveon":15,"tadbulb":15,"taillow":15,"talonflame":15,"tandemaus":15,"tangela":15,"tangrowth":15,"tapu-bulu":15,"tapu-fini":15,"tapu-koko":15,"tapu-lele":15,"tarountula":15,"tatsugiri":15,"tatsugiri-mega":15,"tauros":15,"tauros-paldea":15,"tauros-paldea-aqua":15,"tauros-paldea-blaze":15,"teddiursa":15,"tentacool":15,"tentacruel":15,"tepig":15,"terapagos":15,"terapagos-stellar":12,"terrakion":15,"thievul":15,"throh":15,"thundurus":12,"thundurus-incarnate":15,"thundurus-therian":15,"thwackey":15,"timburr":15,"ting-lu":15,"tinkatink":15,"tinkaton":15,"tinkatuff":15,"tirtouga":15,"toedscool":15,"toedscruel":15,"togedemaru":15,"togekiss":15,"togepi":15,"togetic":15,"torchic":15,"torkoal":15,"tornadus":12,"tornadus-incarnate":15,"tornadus-therian":15,"torracat":15,"torterra":15,"totodile":15,"toucannon":15,"toxapex":15,"toxel":15,"toxicroak":15,"toxtricity":15,"toxtricity-gmax":15,"toxtricity-low-key":15,"tranquill":15,"trapinch":15,"treecko":15,"trevenant":15,"tropius":15,"trubbish":15,"trumbeak":15,"tsareena":15,"turtonator":15,"turtwig":15,"tympole":15,"tynamo":15,"type-null":15,"typhlosion":15,"typhlosion-hisui":15,"tyranitar":15,"tyranitar-mega":15,"tyrantrum":15,"tyrogue":15,"tyrunt":15,"umbreon":15,"unfezant":15,"unown":15,"unown-b":15,"unown-c":15,"unown-d":15,"unown-e":15,"unown-exclamation":15,"unown-f":15,"unown-g":15,"unown-h":15,"unown-i":15,"unown-j":15,"unown-k":15,"unown-l":15,"unown-m":15,"unown-n":15,"unown-o":15,"unown-p":15,"unown-q":15,"unown-question":15,"unown-r":15,"unown-s":15,"unown-t":15,"unown-u":15,"unown-v":15,"unown-w":15,"unown-x":15,"unown-y":15,"unown-z":15,"ursaluna":15,"ursaluna-bloodmoon":15,"ursaring":15,"urshifu":12,"urshifu-rapid":15,"urshifu-single":15,"uxie":15,"vanillish":15,"vanillite":15,"vanilluxe":15,"vaporeon":15,"varoom":15,"veluza":15,"venipede":15,"venomoth":15,"venonat":15,"venusaur":15,"venusaur-mega":15,"vespiquen":15,"vibrava":15,"victini":15,"victreebel":15,"victreebel-mega":15,"vigoroth":15,"vikavolt":15,"vileplume":15,"virizion":15,"vivillon":15,"vivillon-archipelago":12,"vivillon-continental":12,"vivillon-elegant":12,"vivillon-fancy":12,"vivillon-garden":12,"vivillon-high-plains":12,"vivillon-jungle":12,"vivillon-marine":12,"vivillon-modern":12,"vivillon-monsoon":12,"vivillon-ocean":12,"vivillon-poke-ball":12,"vivillon-polar":12,"vivillon-river":12,"vivillon-sandstorm":12,"vivillon-savanna":12,"vivillon-sun":12,"vivillon-tundra":12,"volbeat":15,"volcanion":15,"volcarona":15,"voltorb":15,"voltorb-hisui":15,"vullaby":15,"vulpix":15,"vulpix-alola":15,"wailmer":15,"wailord":15,"walking-wake":15,"walrein":15,"wartortle":15,"watchog":15,"wattrel":15,"weavile":15,"weedle":15,"weepinbell":15,"weezing":15,"weezing-galar":15,"whimsicott":15,"whirlipede":15,"whiscash":15,"whismur":15,"wigglytuff":15,"wiglett":15,"wimpod":15,"wingull":15,"wishiwashi":15,"wishiwashi-school":12,"wo-chien":15,"wobbuffet":15,"woobat":15,"wooloo":15,"wooper":15,"wooper-paldea":15,"wormadam":15,"wormadam-plant":1,"wormadam-sandy":1,"wormadam-trash":1,"wugtrio":15,"wurmple":15,"wynaut":15,"wyrdeer":15,"xatu":15,"xerneas":15,"xerneas-active":12,"xurkitree":15,"yamask":15,"yamask-galar":15,"yamper":15,"yanma":15,"yanmega":15,"yungoos":15,"yveltal":15,"zacian":15,"zacian-crowned":15,"zamazenta":15,"zamazenta-crowned":15,"zangoose":15,"zapdos":15,"zapdos-galar":15,"zarude":15,"zebstrika":15,"zekrom":15,"zeraora":15,"zeraora-mega":15,"zigzagoon":15,"zigzagoon-galar":15,"zoroark":15,"zoroark-hisui":15,"zorua":15,"zorua-hisui":15,"zubat":15,"zweilous":15,"zygarde":15,"zygarde-10":15,"zygarde-complete":15,"zygarde-mega":15};

    // Showdown IDs whose ABA folder name doesn't match automatically.
    const ALIAS = {
        pikachuoriginal: 'pikachu-original-cap',
        pikachuhoenn: 'pikachu-hoenn-cap',
        pikachusinnoh: 'pikachu-sinnoh-cap',
        pikachuunova: 'pikachu-unova-cap',
        pikachukalos: 'pikachu-kalos-cap',
        pikachualola: 'pikachu-alola-cap',
        pikachupartner: 'pikachu-partner-cap',
        pikachustarter: 'pikachu',
        eeveestarter: 'eevee',
        taurospaldeacombat: 'tauros-paldea',
        darmanitangalarzen: 'darmanitan-zen-galar',
        floettemega: 'floette-eternal-mega',
        meowsticmmega: 'meowstic-mega',
        eternatuseternamax: 'eternatus-emax',
        urshifurapidstrike: 'urshifu-rapid',
        urshifurapidstrikegmax: 'urshifu-rapid-gmax',
        tatsugiricurlymega: 'tatsugiri-mega',
        toxtricitylowkeygmax: 'toxtricity-gmax',
        greninjabond: 'greninja',
        rockruffdusk: 'rockruff',
        sinisteaantique: 'sinistea',
        polteageistantique: 'polteageist',
        palafinhero: 'palafin',      // ABA's palafin sprite is Hero Form
        mausholdfour: 'maushold',    // ABA's maushold sprite is the family of four
    };
    // Showdown IDs that should keep Showdown's own sprite (ABA's folder is a different form).
    const SKIP = new Set(['palafin', 'maushold']);

    const toId = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
    const BY_ID = {};
    for (const f of Object.keys(FOLDERS)) BY_ID[toId(f)] = f;

    function folderFor(id) {
        if (SKIP.has(id)) return null;
        if (ALIAS[id]) return ALIAS[id];
        if (BY_ID[id]) return BY_ID[id];
        if (id.endsWith('totem')) return folderFor(id.slice(0, -5)); // totems use the normal sprite
        return null;
    }

    function pickFile(folder, isFront, shiny) {
        const have = FOLDERS[folder] || 0;
        const normal = isFront ? 1 : 4, shinyBit = isFront ? 2 : 8;
        const name = isFront ? 'rrleft' : 'back';
        if (shiny && (have & shinyBit)) return name + 'shiny';
        if (have & normal) return name;
        return null; // no ABA sprite for this view: keep Showdown's
    }

    function speciesOf(pokemon) {
        if (window.Pokemon && pokemon instanceof window.Pokemon) {
            const dyn = pokemon.volatiles && pokemon.volatiles.dynamax;
            return { name: pokemon.getSpeciesForme() + (dyn && dyn[1] ? '-Gmax' : ''), dynamax: !!(dyn && !dyn[1]) };
        }
        return { name: pokemon, dynamax: false };
    }

    function install() {
        const origGetSpriteData = Dex.getSpriteData;
        Dex.getSpriteData = function (pokemon, isFront, options = { gen: 6 }) {
            const info = speciesOf(pokemon);
            const data = origGetSpriteData.call(this, pokemon, isFront, options);
            try {
                if (Dex.afdMode || options.afd) return data;
                const species = Dex.species.get(info.name);
                const folder = folderFor(species.id);
                if (!folder) return data;
                const file = pickFile(folder, isFront, !!data.shiny);
                if (!file) return data;
                const dynamax = (info.dynamax || options.dynamax) && options.dynamax !== false && !species.name.endsWith('-Gmax');
                // With gen 5 placement Showdown draws the opponent at 1x and your
                // Pokémon at 2x, so the back sprite is halved here to keep both
                // sides at the same whole-number size (64px x SCALE on screen).
                const sceneScale = isFront ? 1 : 2;
                const size = 64 * SCALE * (dynamax ? 2 : 1) / sceneScale;
                data.url = BASE + 'v2/' + folder + '/' + file + '.png';
                data.w = size;
                data.h = size;
                // Put the sprite's bottom edge where a 96px BW sprite's would be.
                data.y = (96 - size) / 2;
                data.pixelated = true;
                data.gen = 5;
            } catch (e) {
                console.warn('[ABA sprites]', e);
            }
            return data;
        };

        if (SHOW_CREDITS && window.BattleTooltips) {
            let credits = {};
            fetch(BASE + 'sprite_credits.json')
                .then(r => r.json())
                .then(j => { for (const s of j.sprites) credits[s.pokemon] = s.battle_sprite_credits; })
                .catch(e => console.warn('[ABA sprites] credits not loaded', e));
            const origTooltip = BattleTooltips.prototype.showPokemonTooltip;
            BattleTooltips.prototype.showPokemonTooltip = function (clientPokemon, serverPokemon, isActive, illusionIndex) {
                let text = origTooltip.apply(this, arguments);
                try {
                    const pokemon = clientPokemon || serverPokemon;
                    const folder = folderFor(toId(pokemon.speciesForme));
                    if (folder && credits[folder]) {
                        text += '<p><small>Sprite: ' + BattleLog.escapeHTML(credits[folder]) + '</small></p>';
                    }
                } catch (e) {
                    console.warn('[ABA sprites]', e);
                }
                return text;
            };
        }
        console.log('[ABA sprites] installed,', Object.keys(FOLDERS).length, 'Pokémon');
    }

    // Wait for Showdown's client code to load.
    (function waitForDex(tries) {
        if (window.Dex && Dex.getSpriteData && Dex.species) return install();
        if (tries > 0) setTimeout(() => waitForDex(tries - 1), 250);
    })(120);
})();
