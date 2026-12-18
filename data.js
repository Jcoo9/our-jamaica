// Our Jamaica prototype — demonstration data. Every business, offer, event, sponsor and number here is fictional.
window.OJ = {
regions:[
 {id:'mobay',name:'Montego Bay',line:'Airport city, resorts and the hip strip',img:'coast-tall.jpg',pos:'50% 60%'},
 {id:'negril',name:'Negril & the West',line:'Seven-mile sand and cliff sunsets',img:'sunset.jpg',pos:'50% 50%'},
 {id:'south',name:'South Coast',line:'Treasure Beach and the slow road',img:'coast-wide.jpg',pos:'50% 60%'},
 {id:'ochi',name:'Ocho Rios & St Ann',line:'Waterfalls, gardens and the port',img:'river.jpg',pos:'50% 70%'},
 {id:'falmouth',name:'Falmouth & Trelawny',line:'Georgian town and Cockpit Country',img:'jungle-river.jpg',pos:'50% 50%'},
 {id:'portland',name:'Portland',line:'Rainforest rivers and quiet coves',img:'cover.jpg',pos:'50% 80%'},
 {id:'kingston',name:'Kingston & Blue Mountains',line:'Music, art and coffee hills',img:'river.jpg',pos:'50% 20%'}
],
cats:[
 {id:'resort',name:'Resorts & hotels',group:'Stay'},
 {id:'boutique',name:'Boutique & guesthouses',group:'Stay'},
 {id:'villa',name:'Villas',group:'Stay'},
 {id:'eat',name:'Restaurants & bars',group:'Eat & drink'},
 {id:'tour',name:'Tours & attractions',group:'Things to do'},
 {id:'culture',name:'Culture & music',group:'Things to do'},
 {id:'wellness',name:'Wellness & spas',group:'Things to do'},
 {id:'beach',name:'Beaches & beach clubs',group:'Things to do'},
 {id:'nightlife',name:'Nightlife',group:'Things to do'},
 {id:'shop',name:'Shops & artisans',group:'Things to do'},
 {id:'wedding',name:'Weddings & venues',group:'Weddings'},
 {id:'transport',name:'Transport',group:'Getting around'}
],
interests:['Beaches','Food & drink','Adventure','Weddings & honeymoons','Music & culture','Wellness','Family','Luxury'],
listings:[
 {id:'coral-finch',name:'Coral Finch Guesthouse',cat:'boutique',region:'south',area:'Treasure Beach',line:'Six sea-view rooms on one long veranda, with a host-led breakfast.',int:['Beaches','Food & drink'],img:'veranda.jpg',full:1,lead:'stay',story:1,
  about:['Coral Finch is the kind of place you hear about from a friend. Six rooms open onto one long veranda facing the sea, and the hosts cook breakfast with whatever the morning brings.','It anchors the South Coast story in the annual edition: an independent stay that sends guests on to the kitchens, guides and fishermen nearby.'],
  info:[['Best for','Couples, slow travelers, writers'],['Rooms','Six, all with sea views'],['Getting there','A few hours by road from either main airport'],['Good to know','Breakfast included; hosts arrange local guides']],
  exp:['Sunrise coast walk with Blue Canoe','Long lunch at Pepperleaf Yard Kitchen','Fishing-boat trip at noon'],offer:'Stay three nights and Sunday breakfast comes as a picnic basket for the beach.'},
 {id:'tidewater',name:'Tidewater Grand Resort',cat:'resort',region:'mobay',area:'Near Montego Bay',line:'A full-service beachfront resort with spa, three restaurants and a wedding lawn.',int:['Luxury','Weddings & honeymoons','Family','Beaches'],img:'greens.jpg',full:1,lead:'wedding',featured:1,wed:1,
  about:['Tidewater Grand sits on a private stretch of north-coast sand, fifteen minutes from the airport. Families take the pools; couples take the cliff-side suites.','Its sea-facing lawn hosts ceremonies for up to 150 guests, with an on-site wedding team and a spa for the morning before.'],
  info:[['Best for','Families, weddings, groups'],['Rooms','Suites and garden rooms'],['Weddings','Lawn and terrace for up to 150 guests'],['Getting there','About 15 minutes from the airport']],
  exp:['Sunset ceremony on the lawn','Spa morning for the wedding party','Glass-bottom boat over the marine park'],offer:'Honeymoon couples who enquire through Our Jamaica get a sunset dinner on the terrace.'},
 {id:'pepperleaf',name:'Pepperleaf Yard Kitchen',cat:'eat',region:'south',area:'Treasure Beach',line:'Catch of the day and long lunches in a shaded yard.',int:['Food & drink'],img:'food.jpg',full:1,lead:'table',story:1,
  about:['The board at Pepperleaf changes with whatever came off the boats and in from the yard that morning. Lunch runs long, and nobody minds.','Groups of up to twenty can book the whole yard for a celebration dinner.'],
  info:[['Best for','Long lunches, groups, celebrations'],['Serving','Lunch and early dinner'],['Good to know','Book ahead for groups over eight'],['Getting there','Walkable from most Treasure Beach stays']],
  exp:['Catch of the day, cooked to order','Private yard dinner for groups','Cooking afternoon with the kitchen'],offer:'Show your Our Jamaica guide and the first round of fresh juice is on the house.'},
 {id:'blue-canoe',name:'Blue Canoe Coast Walks',cat:'tour',region:'south',area:'Treasure Beach',line:'Morning shoreline and headland walks with local guides.',int:['Adventure','Beaches'],img:'coast-sm.jpg',story:1,lead:'tour'},
 {id:'lantern-cove',name:'Lantern Cove Lodge',cat:'boutique',region:'negril',area:'West End, Negril',line:'Cliffside cottages with ladders down to the water.',int:['Beaches','Luxury','Weddings & honeymoons'],img:'veranda4.jpg',featured:1,lead:'stay',mag:1,full:1,
  about:['Twelve cottages step down the West End cliffs, each with its own ladder into the sea. Breakfast arrives on your deck; sunset arrives on its own.','Lantern Cove appears in the annual edition, advertises on Our Jamaica and anchors the long weekend in Negril itinerary.'],
  info:[['Best for','Couples, honeymoons, small weddings'],['Rooms','Twelve cliffside cottages'],['Good to know','Adults only; cliff ceremonies for up to 30'],['Getting there','About 75 minutes from Montego Bay']],
  exp:['Sunset swim from your own ladder','Cliff ceremony for up to 30 guests','Snorkelling straight off the rocks'],offer:'Book four nights through the Our Jamaica offer and the fifth is on the house.'},
 {id:'seagrape-villa',name:'Seagrape House',cat:'villa',region:'ochi',area:'Near Ocho Rios',line:'A five-bedroom villa with cook, pool and garden.',int:['Family','Luxury'],img:'veranda2.jpg',lead:'group'},
 {id:'hilltop-villa',name:'Mistwood Villa',cat:'villa',region:'kingston',area:'Blue Mountains',line:'A coffee-farm villa for twelve, cool at night.',int:['Wellness','Family'],lead:'group',art:'villa'},
 {id:'salt-kite',name:'Salt Kite House',cat:'boutique',region:'mobay',area:'Montego Bay',line:'A small hotel ten minutes from the airport.',int:['Beaches'],img:'veranda3.jpg',lead:'stay'},
 {id:'harbour-view',name:'Harbourlight Hotel',cat:'resort',region:'kingston',area:'New Kingston',line:'A city hotel for business, music and gallery weekends.',int:['Music & culture'],lead:'corporate',art:'resort'},
 {id:'driftline',name:'Driftline Grill',cat:'eat',region:'negril',area:'Negril',line:'Sunset dinners on the sand.',int:['Food & drink','Beaches'],img:'sunset.jpg',lead:'table'},
 {id:'pimento',name:'Pimento Lantern Kitchen',cat:'eat',region:'ochi',area:'Ocho Rios',line:'Jerk, roast breadfruit and a garden bar.',int:['Food & drink'],lead:'table',art:'eat',port:'ochi'},
 {id:'breadfruit',name:'Breadfruit Window',cat:'eat',region:'kingston',area:'Kingston',line:'A lunch counter with a loyal following.',int:['Food & drink','Music & culture'],lead:'table',art:'eat'},
 {id:'rum-room',name:'The Cane Room',cat:'eat',region:'mobay',area:'Montego Bay',line:'A rum bar and kitchen on the waterfront.',int:['Food & drink','Music & culture'],lead:'table',art:'bar',port:'mobay'},
 {id:'riverlight',name:'Riverlight Rafting',cat:'tour',region:'portland',area:'Portland',line:'Slow river trips through the rainforest.',int:['Adventure','Family'],img:'jungle-river.jpg',lead:'tour'},
 {id:'glowwater',name:'Glowwater Night Paddles',cat:'tour',region:'falmouth',area:'Near Falmouth',line:'Evening paddles on glowing water.',int:['Adventure','Family'],lead:'tour',art:'tour',port:'falmouth'},
 {id:'falls-trail',name:'Falls Trail Guides',cat:'tour',region:'ochi',area:'Ocho Rios',line:'Guided waterfall climbs and river pools.',int:['Adventure','Family'],img:'river.jpg',lead:'tour',port:'ochi'},
 {id:'cockpit',name:'Cockpit Country Trails',cat:'tour',region:'falmouth',area:'Trelawny',line:'Hikes and birdwatching in the limestone hills.',int:['Adventure'],lead:'tour',art:'tour',port:'falmouth'},
 {id:'riddim-house',name:'Riddim House Sessions',cat:'culture',region:'kingston',area:'Kingston',line:'Small-room live music, Thursday to Saturday.',int:['Music & culture'],lead:'event',art:'culture'},
 {id:'yard-studio',name:'Yard Studio Art Walks',cat:'culture',region:'kingston',area:'Downtown Kingston',line:'Street art and studio visits with the artists.',int:['Music & culture'],lead:'tour',art:'culture'},
 {id:'royal-palms',name:'Royal Palms Collection',cat:'resort',region:'ochi',area:'Ocho Rios',line:'An all-suite luxury resort with butler service and a private cove.',int:['Luxury','Weddings & honeymoons','Wellness'],lead:'stay',img:'coast-tall.jpg',p:780,am:['Beachfront','Pool','Spa','Adults only','Butler service','Wedding venue','Airport transfer'],featured:1},
 {id:'heritage-falmouth',name:'Falmouth Heritage Walks',cat:'culture',region:'falmouth',area:'Falmouth',line:'Georgian streets and market stories, two hours.',int:['Music & culture','Family'],lead:'tour',art:'culture',port:'falmouth'},
 {id:'mineral-spa',name:'Mineral Spring Spa',cat:'wellness',region:'ochi',area:'St Ann',line:'River-stone treatments and garden yoga.',int:['Wellness','Luxury'],lead:'stay',art:'wellness',port:'ochi'},
 {id:'cliff-yoga',name:'Clifftop Yoga Negril',cat:'wellness',region:'negril',area:'Negril',line:'Sunrise and sunset classes above the sea.',int:['Wellness'],lead:'tour',art:'wellness'},
 {id:'craft-yard',name:'Craft Yard Market',cat:'shop',region:'mobay',area:'Montego Bay',line:'Carvers, weavers and painters under one roof.',int:['Music & culture','Family'],lead:'tour',art:'shop',port:'mobay'},
 {id:'bamboo-press',name:'Bamboo Press',cat:'shop',region:'ochi',area:'Ocho Rios',line:'Hand-printed textiles and island-made gifts.',int:['Music & culture'],lead:'tour',art:'shop',port:'ochi'},
 {id:'hill-coffee',name:'High Mist Coffee Shop',cat:'shop',region:'kingston',area:'Blue Mountains',line:'Small-batch coffee from the farm.',int:['Food & drink'],lead:'tour',art:'shop'},
 {id:'sandpiper',name:'Sandpiper Bay Resort',cat:'resort',region:'negril',area:'Seven Mile Beach, Negril',line:'A family beach resort with kids club, three pools and a calm swimming bay.',int:['Family','Beaches'],lead:'stay',art:'resort',p:340,am:['Beachfront','Pool','Family-friendly','Kids club','Airport transfer','Wi-Fi'],full:1,
  about:['Sandpiper Bay sits on the quiet end of Seven Mile Beach, where the water stays shallow and calm. Families come for the kids club and the three pools; parents come for the sunset.','Connecting family rooms, a beach grill and an activities desk that books glass-bottom boats and river trips with member operators.'],
  info:[['Best for','Families, multi-generation trips'],['Rooms','Family rooms and connecting suites'],['For kids','Kids club, shallow bay, splash pool'],['Getting there','About 75 minutes from Montego Bay']],
  exp:['Glass-bottom boat with Reef Window Tours','Kids cooking class at the beach grill','Sunset at the cliffs, ten minutes away'],offer:'Kids under 12 eat free when you book five nights through the Our Jamaica offer.'},
 {id:'palm-grove',name:'Palm Grove Family Villa',cat:'villa',region:'negril',area:'Negril hills',line:'A four-bedroom villa with pool, cook and room for grandparents.',int:['Family','Luxury'],lead:'group',img:'veranda5.jpg',p:580,am:['Pool','Family-friendly','Kitchen','Cook available','Wi-Fi']},
 {id:'reef-window',name:'Reef Window Tours',cat:'tour',region:'negril',area:'Negril',line:'Glass-bottom boats and snorkelling for all ages.',int:['Family','Beaches','Adventure'],lead:'tour',art:'tour',p:45},
 {id:'sunset-shack',name:'Sunset Jerk Shack',cat:'eat',region:'negril',area:'West End, Negril',line:'Jerk chicken, festival and a front-row sunset. Kids welcome.',int:['Food & drink','Family'],lead:'table',art:'eat',p:22},
 {id:'seagull-beach',name:'Seagull Bay Beach Club',cat:'beach',region:'negril',area:'Seven Mile Beach, Negril',line:'Loungers, shade and a beach bar on the calm end of the sand.',int:['Beaches','Family'],lead:'tour',art:'beach',p:20},
 {id:'frenchmans-cove-club',name:'Calabash Cove Beach',cat:'beach',region:'south',area:'Treasure Beach',line:'A small cove with fishermen, shade trees and fried fish.',int:['Beaches','Food & drink'],lead:'tour',art:'beach',p:0},
 {id:'bluewater-beach',name:'Bluewater Beach Park',cat:'beach',region:'ochi',area:'Near Ocho Rios',line:'Lifeguarded family beach with changing rooms and snacks.',int:['Beaches','Family'],lead:'tour',art:'beach',p:12,port:'ochi'},
 {id:'moonshot',name:'Moonshot Rooftop',cat:'nightlife',region:'negril',area:'Negril',line:'A rooftop bar with selectors on weekends.',int:['Music & culture'],lead:'event',art:'bar',p:15},
 {id:'kingston-nights',name:'Upstairs at Orange Street',cat:'nightlife',region:'kingston',area:'Downtown Kingston',line:'Late-night sound system sessions in a converted record shop.',int:['Music & culture'],lead:'event',art:'culture',p:10},
 {id:'blue-hole',name:'Blue Hole River Trail',cat:'tour',region:'negril',area:'Inland from Negril',line:'A guided walk to waterfalls and blue swimming holes.',int:['Adventure','Family'],lead:'tour',img:'jungle-river.jpg',p:65},
 {id:'art-yard',name:'West End Art Yard',cat:'culture',region:'negril',area:'West End, Negril',line:'Painters, carvers and drummers in a cliffside yard. Evening sessions.',int:['Music & culture','Family'],lead:'tour',art:'culture',p:20},
 {id:'island-wheels',name:'Island Wheels Car Hire',cat:'transport',region:'mobay',area:'Montego Bay airport',line:'Rental cars and SUVs, with airport collection.',int:['Family','Adventure'],lead:'transport',art:'transport',p:55,am:['Airport transfer']},
 {id:'island-drivers',name:'Island Road Drivers',cat:'transport',region:'mobay',area:'Islandwide',line:'Airport transfers and day drivers.',int:['Family'],lead:'group',art:'transport',port:'mobay'},
 {id:'coast-shuttle',name:'South Coast Shuttle',cat:'transport',region:'south',area:'South Coast',line:'Shared and private transfers to Treasure Beach.',int:[],lead:'group',art:'transport'},
 {id:'garden-vows',name:'Garden Vows Estate',cat:'wedding',region:'ochi',area:'St Ann',line:'A hill garden estate for ceremonies and receptions.',int:['Weddings & honeymoons','Luxury'],img:'coast-tall.jpg',lead:'wedding',wed:1},
 {id:'cliff-chapel',name:'Cliff Chapel Negril',cat:'wedding',region:'negril',area:'Negril',line:'Small sunset ceremonies on the cliffs.',int:['Weddings & honeymoons'],lead:'wedding',art:'wedding',wed:1},
 {id:'golden-hour',name:'Golden Hour Island Photography',cat:'wedding',sub:'Photographer',region:'negril',area:'Islandwide',line:'Wedding and honeymoon photographers who know the light.',int:['Weddings & honeymoons'],lead:'wedding',art:'photo',wed:1},
 {id:'bougainvillea',name:'Bloom & Bougainvillea',cat:'wedding',sub:'Florist',region:'ochi',area:'St Ann',line:'Island-grown flowers for ceremonies and tables.',int:['Weddings & honeymoons'],lead:'wedding',art:'flower',wed:1},
 {id:'yard-table',name:'Yard to Table Catering',cat:'eat',sub:'Caterer',region:'mobay',area:'North coast',line:'Jamaican feasts for weddings, retreats and groups.',int:['Food & drink','Weddings & honeymoons'],lead:'group',art:'eat',wed:1},
 {id:'island-planners',name:'Island Day Planners',cat:'wedding',sub:'Planner',region:'mobay',area:'Islandwide',line:'Wedding planners for destination couples.',int:['Weddings & honeymoons'],lead:'wedding',art:'wedding',wed:1}
],
offers:[
 {id:'o1',t:'Third night, picnic breakfast',m:'coral-finch',int:'Beaches',d:'At Coral Finch Guesthouse, South Coast'},
 {id:'o2',t:'Honeymoon sunset dinner',m:'tidewater',int:'Weddings & honeymoons',d:'When you enquire through Our Jamaica'},
 {id:'o3',t:'Free fresh-juice round',m:'pepperleaf',int:'Food & drink',d:'Show the guide at Pepperleaf Yard Kitchen'},
 {id:'o4',t:'Group raft, one guest free',m:'riverlight',int:'Adventure',d:'Riverlight Rafting, groups of six or more'},
 {id:'o5',t:'Garden yoga with any treatment',m:'mineral-spa',int:'Wellness',d:'Mineral Spring Spa, St Ann'},
 {id:'o6',t:'Late-session entry for two',m:'riddim-house',int:'Music & culture',d:'Riddim House Sessions, Kingston'}
],
itins:[
 {id:'five',t:'Five days in Jamaica, every detail planned',d:'Negril and the west, for two',img:'coast-tall.jpg',stay:'lantern-cove',q:{arr:'2027-03-08',dep:'2027-03-12',ad:2,ch:0,rooms:1,region:'negril',tb:'6'},days:[['Arrive',['island-drivers','sunset-shack']],['Beach and sea',['island-wheels','seagull-beach','reef-window','driftline']],['Into the hills',['blue-hole','art-yard','moonshot']],['Slow morning',['cliff-yoga','seagull-beach','driftline']],['Home',['sunset-shack','island-drivers']]]},
 {id:'luxury5',t:'Five days of luxury in Jamaica',d:'Butlers, coves and private chefs',img:'coast-tall.jpg',stay:'royal-palms',days:[['Arrive in style',['island-drivers','mineral-spa']],['The north coast',['falls-trail','pimento']],['Private cove day',['royal-palms']],['To the hills',['hill-coffee','hilltop-villa']],['Slow last day',['mineral-spa','rum-room']]]},
 {id:'romantic',t:'A romantic Jamaica escape',d:'Cliffs, sunsets and a long table for two',img:'sunset.jpg',sp:'Harbour & Hill Bank',stay:'lantern-cove',days:[['Arrive',['island-drivers','driftline']],['The cliffs',['cliff-yoga','moonshot']],['On the water',['reef-window','sunset-shack']],['Slow',['seagull-beach','driftline']]]},
 {id:'family',t:'The ultimate Jamaican family vacation',d:'Five nights in Negril, for all ages',img:'greens.jpg',stay:'sandpiper',days:[['Arrive',['island-wheels','sunset-shack']],['Beach day',['seagull-beach','reef-window']],['River adventure',['riverlight']],['Cooking and culture',['craft-yard','pimento']],['Last swim',['seagull-beach','sunset-shack']],['Home',['island-wheels']]]},
 {id:'food-music',t:'Jamaica through food and music',d:'Kingston kitchens to Negril rooftops',img:'food.jpg',stay:'harbour-view',days:[['Kingston',['breadfruit','riddim-house']],['Downtown',['yard-studio','kingston-nights']],['The hills',['hill-coffee']],['South coast',['pepperleaf','frenchmans-cove-club']]]},
 {id:'south-weekend',t:"A weekend on Jamaica's South Coast",d:'Three days, Treasure Beach',img:'coast-wide.jpg',stay:'coral-finch',days:[['Friday: stay',['coast-shuttle','coral-finch']],['Saturday: eat',['pepperleaf','frenchmans-cove-club']],['Sunday: explore',['blue-canoe']]],go:'story'},
 {id:'cruise',t:'Your day in Jamaica',d:'For cruise visitors, ashore for the day',img:'river.jpg',go:'day',days:[['Ashore',['falls-trail','pimento','bamboo-press']]]},
 {id:'honeymoon',t:'A north-coast honeymoon',d:'Five slow days',img:'greens.jpg',stay:'tidewater',days:[['Arrive',['tidewater']],['Spa and gardens',['mineral-spa','garden-vows']],['Rivers',['falls-trail','pimento']]]}
],
ports:[
 {id:'mobay',name:'Montego Bay',plans:[['Four hours: craft and rum',['craft-yard','rum-room']],['Six hours: beach and lunch',['tidewater','rum-room']]]},
 {id:'ochi',name:'Ocho Rios',plans:[['Four hours: falls and jerk',['falls-trail','pimento']],['Five hours: gardens and spa',['mineral-spa','bamboo-press']]]},
 {id:'falmouth',name:'Falmouth',plans:[['Three hours: the old town',['heritage-falmouth']],['Five hours: hills and water',['cockpit','glowwater']]]}
],
events:[
 {t:'Table & Territory',k:'Proposed',d:'A proposed international celebration of Jamaican food, hospitality and culture, bringing chefs, hoteliers and members to a major source market. Not scheduled.',flag:1},
 {t:'South Coast Long Table',k:'Illustrative',d:'A one-night supper on the sand with Treasure Beach cooks and fishermen.'},
 {t:'Riddim House Live Weekends',k:'Illustrative',d:'Small-room sessions with resident selectors and guests in Kingston.'},
 {t:'Blue Mountain Coffee Morning',k:'Illustrative',d:'A farm walk and tasting in the hills above Kingston.'},
 {t:'Destination Wedding Open Day',k:'Illustrative',d:'Venues, planners and photographers in one afternoon on the north coast.'},
 {t:'Members Hospitality Evening',k:'Illustrative',d:'A gathering for JHTA members to meet the Our Jamaica team and each other.'}
]
,ads:{
 hotel:{adv:'Lantern Cove Lodge',kind:'Boutique hotel · JHTA member',head:'Wake up above the water.',sub:'Cliffside cottages, West End, Negril',cta:'Check availability',img:'veranda4.jpg',go:'member-lantern-cove',bg:'#0b2a20',ac:'#c9a24a'},
 rest:{adv:'Pepperleaf Yard Kitchen',kind:'Restaurant · JHTA member',head:'Lunch runs long here.',sub:'Catch of the day in Treasure Beach',cta:'See the menu',img:'food.jpg',go:'member-pepperleaf',bg:'#7a3a20',ac:'#f1dfb3'},
 exp:{adv:'Riverlight Rafting',kind:'Experience · JHTA member',head:'Take the slow way down the river.',sub:'Rainforest rafting in Portland',cta:'Book a trip',img:'jungle-river.jpg',go:'member-riverlight',bg:'#173f31',ac:'#d6e7a6'},
 resort:{adv:'Royal Palms Collection',kind:'Luxury resort · JHTA member',head:'Your own cove. Your own butler.',sub:'All-suite luxury in Ocho Rios',cta:'Explore suites',img:'coast-tall.jpg',go:'member-royal-palms',bg:'#2a2418',ac:'#d8b25a'},
 air:{adv:'Bluewing Air',kind:'Airline',head:'Jamaica is closer than you think.',sub:'Daily flights to Montego Bay and Kingston',cta:'Find flights',img:'coast-wide.jpg',bg:'#0f3a4a',ac:'#7fd0d6',ext:1},
 bev:{adv:'Copper Cane Rum',kind:'Beverage',head:'Made for long evenings.',sub:'Aged in the hills. Please enjoy responsibly.',cta:'Find it near you',img:'sunset.jpg',bg:'#4a2216',ac:'#e3a35a',ext:1},
 fin:{adv:'Harbour & Hill Bank',kind:'Financial services',head:'Travel further on every card.',sub:'The Voyager travel card, for trips to Jamaica',cta:'Learn more',img:'greens.jpg',bg:'#1c2f4a',ac:'#c9a24a',ext:1}
}
};
(()=>{const D=window.OJ;
 const C={negril:[18.30,-78.32],mobay:[18.45,-77.88],south:[17.90,-77.74],ochi:[18.39,-77.13],falmouth:[18.46,-77.63],portland:[18.15,-76.48],kingston:[18.03,-76.74]};
 const P={resort:[420,180],boutique:[170,70],villa:[520,260],eat:[28,14],tour:[60,30],culture:[25,15],wellness:[110,40],shop:[0,0],wedding:[0,0],transport:[70,25],beach:[15,10],nightlife:[15,8]};
 const AM={resort:['Beachfront','Pool','Wi-Fi','Airport transfer'],boutique:['Wi-Fi','Breakfast included'],villa:['Pool','Kitchen','Wi-Fi']};
 D.listings.forEach((l,i)=>{const c=C[l.region]||C.mobay;const a=(i*137.5)*Math.PI/180;l.ll=l.ll||[c[0]+Math.sin(a)*0.035,c[1]+Math.cos(a)*0.06];
  if(l.p===undefined){const [b,v]=P[l.cat]||[0,0];l.p=b?Math.round((b+((i*37)%7-3)/3*v)/5)*5:0}
  l.am=l.am||(AM[l.cat]?[...AM[l.cat]]:[]);if(l.int.includes('Family')&&!l.am.includes('Family-friendly'))l.am.push('Family-friendly');if(l.wed&&!l.am.includes('Wedding venue')&&['resort','boutique','villa','wedding'].includes(l.cat))l.am.push('Wedding venue');
  if(l.id==='lantern-cove')l.p=290;if(l.id==='tidewater')l.p=460;if(l.id==='coral-finch')l.p=165;if(l.id==='tidewater')l.am=['Beachfront','Pool','Spa','Family-friendly','Wedding venue','Airport transfer','Wi-Fi'];if(l.id==='lantern-cove')l.am=['Adults only','Wedding venue','Breakfast included','Wi-Fi'];if(l.id==='coral-finch')l.am=['Breakfast included','Wi-Fi'];
 });})();
