# the short version of every story: one scene, three moves, the real work. Facts come from stories/<id>.md only
# scene: picture, headline corner, slip corner, where the subject stands (x%, for phones), headline, text
# did: layout (notes, rows, stairs), colour, headline, three (move, detail)
# out: colour, pictures, headline, text. Left out when there is nothing real to show
ST=dict(
cosmix=(('pea-kitchen','bl','tr',48,'A stranger hands|you a powder.','That is every protein ad on your phone. So people turn the bag round and read the back first.'),
 ('notes','sky','Teach first.|Then sell.',[('Walk the shop','From first ad to last click. Crafeed found gaps in three places.'),('Say one thing','The most important claim goes first. Every other one waits.'),('Give it to a customer','A real person, telling you one useful thing about what is in the glass.')]),
 ('orange',['../story-cosmix','cosmix-mango','cosmix-cacao'],'Go on,|read the back.','Shopify revenue grew 7x within months. We have no public start and end dates, so please do not frame it.')),
derby=(('horse-chair','bl','tr',42,'The idea missed|the van.','Shoots were booked weeks ahead. Good ideas kept turning up the day after.'),
 ('rows','black','There was a queue.|Not any more.',[('Book it','Gone.'),('Shoot it','Gone.'),('Look at it','Still people. Somebody has to check the collar.')]),
 ('green',['derby-film','derby-5','derby-6','derby-7'],'Nobody waited|for the sun.','More than 2,000 pictures and 30 films. Making them cost 40% less than before.')),
myavni=(('polar-parcel','tr','br',36,'A first order|is a blind date.','The parcel is the date. Then most brands go quiet for a month and come back shouting 15% OFF.'),
 ('stairs','yellow','Explain first.|Sell second.',[('Answer one question','In the words she would use. They are rarely the words on the box.'),('Know who is reading','Bought once, buys often, wandered off. They should not get the same email.'),('Then ask','The sale was still there. It waited its turn.')]),
 ('sky',['../story-myavni'],'Worth a|second date.','Retention rose 40%. The published figure does not say how long it took, so neither do we.')),
oddgiraffe=(('giraffe-desk','bl','tr',50,'Has a pile of notebooks.|Buys another.','This one is different. This one is going to fix everything. It has a very good cover.'),
 ('notes','lilac','Leave the|jokes in.',[('Build a bank','Unboxings you can hear. Flatlays like a sweet shop. Jokes about planning.'),('Hide the product in the joke','If it works without the notebook, you have written a sketch.'),('Then do the sums','Money goes behind the ones that sell.')]),
 ('pink',['../story-oddgiraffe'],'Silly,|on purpose.','Revenue grew 120%. For every hundred rupees before, two hundred and twenty after.')),
necesera=(('sloth-button','br','tl',42,'Do not press|the button.','It says 40% OFF. Orders come in, from people who like 40% off. Next month they want 50.'),
 ('rows','black','Stay|expensive.',[('Tidy up','A clean ad account, and the good ideas nobody had used.'),('Change the voice','A magazine page. A founder. A customer with laundry in the shot.'),('Then wait','Small numbers are liars.')]),
 ('yellow',['../story-necesera'],'Twice the money.|Same pyjamas.','Revenue doubled within a few months, and each order cost less to win.')),
vanheusen=(('ants-march','tl','bl',45,'Nobody asks a|billboard about pants.','They ask the man who sold their father the same thing. So the ad had to come from him.'),
 ('stairs','orange','Say his|name properly.',[('Film a real face','A day each for Onam, Durga Puja and Diwali.'),('Breathe before the name','You do it too. Machines that skip it sound like an airport.'),('Put it on his counter','A film, a call, and a poster with his shop in its own script.')]),
 ('green',['vh-cover'],'Happy Onam|from all of us at','Now say the name of the shop at the end of your road. That, 10,000 times.')),
dressfolk=(('camel-calendar','bl','br',56,'The day|after Diwali.','The lamps are out. The sweets are down to the ones nobody likes. And there on your phone is a saree, just in time.'),
 ('notes','green','Sell one|evening.',[('Pick a night','Karwa Chauth is an evening, and somebody waiting for the moon.'),('Let the cloth talk','Swipe for the border. Then the pallu. Then all of it.'),('Nag kindly','A week before is a kindness. After she has bought, stop.')]),
 ('pink',['../story-dressfolk'],'What am I|wearing Friday?','That is what people call a festive collection. The ads brought back 3x what went in, before you pay for the cloth.')),
holydrip=(('sneaker-flip','tl','bl',60,'The logos were|doing a headstand.','Found and turned round the same evening. That is the whole story, and also the whole job.'),
 ('rows','black','A lot of doors|before the shop.',[('Machines look','They do not get bored.'),('People look','That sleeve is a bit odd.'),('Everybody looks','Each morning, one page with every reject on it.')]),None),
shein=(('centipede-pile','bl','tr',62,'A very|large bin.','At the old rate, 25,000 good pictures a month would mean throwing 400,000 away.'),
 ('stairs','yellow','Be fussy|at the door.',[('Look at what came in','Whole garment? True colour? Is there a back?'),('Make five','Every product, from five sides.'),('Look at what came out','Extra pocket? Somebody else\'s face? Out.')]),
 ('orange',['shein-in','shein-out','shein-1','shein-2','shein-3'],'In: trousers.|Out: a life.','More than 5,000 products a month, on sale in about half the time. SHEIN\'s own numbers.')),
cred=(('watch-split','bl','br',50,'Grey is a|hungry colour.','Put a black watch on grey and you have taken a lovely picture of some grey.'),
 ('notes','green','The magpie\'s|house rules.',[('More white space','Then a bit more.'),('Pastel behind black','Never grey.'),('Check the shadow','Every one, before it leaves.')]),None),
bearhouse=(('bear-bus','bl','tl',84,'Known for shirts.|Turns up with luggage.','You would like some sort of explanation, or at least the same bear.'),
 ('rows','black','Do the impossible|bit by bit.',[('A black hole','In a warehouse. So the shelves had to look like shelves.'),('Too much rain','Turned down to a drizzle, so you could see the clothes.'),('Wobbly logos','AI cannot spell. The real ones went in by hand.')]),None),
redchief=(('scene-redchief','bl','tr',62,'You cannot|sniff a phone.','In a shop they bend the boot, press the toe, and smell it when nobody is looking. On a phone you just zoom in.'),
 ('notes','yellow','Answer before|they ask.',[('Is it real?','Show the grain, with light from the side.'),('Will it hurt?','Show the inside. It is the only part your foot will ever meet.'),('What size?','Put a line by the buttons. Nobody owns a ruler.')]),None),
hometown=(('scene-hometown','bl','br',52,'It was a|lovely sofa.','Right colour, right price, stuck on the second landing with a cousin behind it. AI goes wrong the same way.'),
 ('stairs','green','Measure first.|Fall in love later.',[('Memory','Real sizes, real wood, and which green is the green.'),('Hands','Ask for a table. Get one you could actually buy.'),('A real job','Due this week, done in the room, mistakes included.')]),None),
bummer=(('scene-bummer','bl','br',48,'Nobody sends|a friend this link.','Your mother gets three pictures of a sofa. She has never once been asked for thoughts on these trunks.'),
 ('rows','black','Answer the|shy question.',[('Will it ride up?','Show it on somebody sitting down. People sit.'),('Is it soft?','Say it the way you would say it to a friend.'),('Is this a joke?','At the top, yes. In the size chart, never.')]),None),
opptra=(('scene-opptra','tl','bl',55,'Swimming lessons|for a fish.','Opptra says most of its decisions are already run by AI. We ran the workshop anyway.'),
 ('notes','orange','Arms or|head?',[('Arms','Prices, stock, sizes. Anything with a right answer.'),('Head','Is it any good? Somebody still has to say.'),('Neither','If it stopped tomorrow, who would ring? Nobody? Stop.')]),None),
lukson=(('scene-lukson','tr','bl',33,'The mole is|out of work.','For a very long time, a diamond meant somebody going down a hole. Then people learned to grow them.'),
 ('stairs','lilac','Teach in|one breath.',[('Is it real?','"A real diamond, grown in a lab." Right by the price.'),('How big is it?','Saying 6 mm is homework. Put it on an ear.'),('Back again?','Third visit. Talk about returns and resizing now.')]),None),
eustress=(('scene-eustress','bl','tr',56,'The ducks have|read the news.','Somebody has bought eleven subscriptions. Somebody else has made a slide with a rocket on it. The capybara has not moved.'),
 ('rows','black','Heavy enough|to matter.',[('A single session','Everybody in the room.'),('Your brand','What it sells, how it talks, when it is most itself.'),('A real job','Light enough to lift. On Thursday you are stronger.')]),None),
shoemart=(('scene-shoemart','tl','br',46,'Saturday,|5.40 pm.','The father wants the same black ones. The middle child has a boot on the wrong foot. The smallest has gone.'),
 ('notes','pink','Who is holding|the phone?',[('A parent','The foot is at school. Talk about room to grow.'),('An Arabic reader','The page turns round. Is the shoe still facing the button?'),('Somebody late','Term starts Tuesday. Say when it arrives.')]),None),
petsy=(('corgi-crowd','tl','bl',72,'Everything your|pet needs!','Says an ad, to somebody two hours into owning a puppy. Everything is far too much.'),
 ('stairs','pink','Be fussy|about who.',[('New parents','Frightened and full of love. Tell them what to do first.'),('Breed people','She does not have a dog. She has a beagle.'),('Regulars','The bag is about to run out. Say so, then leave.')]),
 ('green',['../story-petsy'],'No number.|Good dog, though.','Each new customer cost less to win, and more pet parents kept coming back. There is no public figure.')),
confluxe=(('scene-confluxe','tl','bl',78,'Somebody|else\'s coat.','You carry it quite differently from your own. Confluxe does that for a living, with brands.'),
 ('rows','black','A drawer|each.',[('Never bends','The name. The logo. The one colour.'),('Should bend','The season, the sizes, the reason for buying.'),('Write it down','Who said yes, and why.')]),None),
celio=(('penguin-rack','bl','tr',48,'A shirt with|two passports.','Too Paris, and you get a man surprised to be sold to anyone. Too plain, and it could be any brand on the shelf.'),
 ('notes','yellow','Argue about|light once.',[('Start with a picture','Everybody starts from the same shirt.'),('Keep the same rules','So it is the same blue on a phone and in the street.'),('Dress it up','Each dressed for where it is going.')]),
 ('green',['celio-window','celio-paris','celio-2','celio-3'],'Trousers that|dance.','That is a shop window. It works from across the road, with no sound, on somebody late for lunch.')),
pointtaken=(('scene-pointtaken','tl','br',50,'Far too many|good points.','Every one is sharp, and all you want to do is leave. Plenty of product pages are like that.'),
 ('stairs','orange','Make|one.',[('Find the doubt','It will shrink. It will still shrink.'),('Answer it by the button','At the bottom of the page, it is a letter to somebody who has moved house.'),('Show it','A hand behind the cloth beats a sentence about the cloth.')]),None))
def scene(sid):
    n,h,s,x,t,say=ST[sid][0]
    return f'''<section class="sheet scn h-{h} s-{s}{" both" if n=="watch-split" else ""}" style="--g:var(--black);--x:{x}%" id="scene"><div class="stage">{pic(n,t.replace("|"," "))}
  <h2>{F(t,'',True,k='drop')}</h2>
  <p class="tell">{E(say)}</p>
</div></section>
'''
def did(sid):
    how,g,t,L=ST[sid][1]
    return f'''<section class="sheet did {how}{" blue" if g=="cobalt" else ""}" style="--g:var(--{g})" id="did"><div class="stage">
  <h2>{F(t,k='swing')}</h2>
  <ol>{''.join(f'<li style="--n:{i}"><b>{E(a)}</b><p>{E(b)}</p></li>' for i,(a,b) in enumerate(L))}</ol>
</div></section>
'''
def outw(sid):
    o=ST[sid][2]
    if not o: return ''
    g,P,t,say=o;H=[]
    for n in P:
        if n in('derby-film','celio-window'):
            W,Hh=Image.open(f'site/img/stories/{n}.webp').size;H.append(f'<video playsinline preload="none" poster="img/stories/{n}.webp" width="{W}" height="{Hh}" aria-label="A film for {ALL[sid][0]["brand"]}"><source src="img/stories/{n}.mp4" type="video/mp4"></video><button type="button" class="btn roll">Play the film</button>')
        elif n=='vh-cover': H.append(f'<a href="https://youtu.be/-4x20TuTdmA" class="yt">{pic(n,"The Van Heusen Onam film")}<span class="btn">Play the film</span></a>')
        else: H.append(pic(n,f'{ALL[sid][0]["brand"]}, a finished picture'))
    return f'''<section class="sheet out o-{sid} c{len(P)}" style="--g:var(--{g})" id="work"><div class="stage">
  <div class="ow"><h2>{F(t,'',True,k='drop')}</h2><p class="tell">{E(say)}</p></div>
  <div class="prints">{''.join(f'<i style="--n:{i}">{x}</i>' for i,x in enumerate(H))}</div>
</div></section>
'''
def used(sid): return {ST[sid][0][0]}|set(ST[sid][2][1] if ST[sid][2] else [])|({'celio-1'} if sid=='celio' else set())
