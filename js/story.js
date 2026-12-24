/* The Ebb Road: every scene, in order.
   A scene is skipped when its `when` test fails, so the story branches by state.
   Effects (fx): "nerve+1 ister+1 mem-1 !flag". `need` is a skill check on an answer;
   if it is not met, `f` (text) and `ffx` (effects) are used instead of `t` and `fx`.
   Text tokens: {name} {they} {them} {their} {They}, and {call} for the calling. */
const CHAPTERS = [
  ['The empty chair', 'Saltry, on the first night of the Long Ebb'],
  ['The road under the sea', 'The flats, nights two to five'],
  ['Low Lantern', 'The drowned city, nights six to fourteen'],
  ['The court of wicks', 'The Regent’s house, nights fifteen to twenty-three'],
  ['What burns', 'Beneath the Lamp, nights twenty-four to thirty-three'],
  ['The tide turning', 'Nights thirty-four to thirty-nine'],
  ['The fortieth night', 'The top of the Lamp-stair']
];

const MEMORIES = [
  'The smell of your mother’s bread',
  'Your father laughing in the next room',
  'Your first winter alone on the flats',
  'The tune Pell hums when she lies',
  'The way home'
];

const SCENES = [
/* ---------------- 1 ---------------- */
{id:'chair', ch:0, place:'saltry', lore:'ebb',
 t:`The sea went out at dusk and kept going. By full dark the harbour of Saltry is a mile of shining mud, and every bell in town is ringing for the Long Ebb.

Your mother sets the table for three: herself, your father, you. She hums. She has forgotten nothing, she says, when you ask about the fourth chair.

“What fourth chair, {name}?”

It is Pell’s chair. Pell, your sister, who was here at breakfast.`,
 q:'Say her name out loud?',
 y:{t:`“Pell.” The candle on the table leans toward you as if you had breathed in. Your mother’s smile goes puzzled, then kind, the way it goes for strangers. “Is that a friend of yours, love?”`, fx:'heart+1 !saidname'},
 n:{t:`You swallow the name and watch instead. There are four hooks by the door, and one is empty. Four notches on the bread knife. The house remembers what your mother can’t.`, fx:'wit+1'}},

{id:'room', ch:0, place:'saltry',
 t:`Upstairs, Pell’s bed is a stack of folded sailcloth. Her drawings have gone from the wall and the nail holes have healed. But under the loose board, where only you would look, there is a stub of yellow wax pressed with a seal: a lamp with an open eye.

It is warm. It has no business being warm.`,
 q:'Take the wax with you?',
 y:{t:`It softens in your palm and then holds, exactly the shape of your grip. For one breath you smell deep water. It doesn’t frighten you. Water never has.`, fx:'!wax'},
 n:{t:`You leave it burning a slow brown ring into the floorboard, and memorise the seal instead: a lamp, an eye, seven rays.`, fx:'wit+1'}},

{id:'hob', ch:0, place:'saltry', who:'hob', lore:'debt',
 t:`Hob Marrish has rung Saltry’s bells for sixty years and has the hearing to show for it. He stops the rope with both hands when he sees the seal.

“Name-debt,” he says, far too loudly. “They’ve come up the road and collected. Whoever it was, nobody will know them by morning.” He squints. “So why do you?”

You don’t know. Hob looks at you for a long time, like a man counting on his fingers.`,
 q:'Ask what he isn’t telling you?',
 y:{t:`“You went through the ice when you were six,” he shouts, gently. “Under for an hour. Then you walked in at the front door asking for soup. We none of us liked to mention it.”`, fx:'!ice wit+1'},
 n:{t:`You let him keep it. He presses his spare lantern into your hands. “Forty nights,” he shouts. “Then she comes back in, all at once. Be on the right side of her.”`, fx:'heart+1 !lantern'}},

{id:'inn', ch:0, place:'inn', who:'dacey',
 t:`Nobody walks the Ebb Road without a guide, and the only guide drinking at the Dry Bed tonight has her boots on the table and a coil of knotted rope for a belt.

Dacey Quill smuggles lamp oil, eels and, on one occasion, a bishop. “Forty nights of open road,” she says. “I’ll get you to the gate of Low Lantern. I don’t go in. Price is a true answer to one question.”`,
 q:'Agree to her price?',
 y:{t:`“What would you do if you got there and she didn’t want to come home?” Dacey asks. You open your mouth and nothing comes. She nods, not unkindly, and pays for your drink. “That’ll do. We leave when the mud freezes.”`, fx:'dacey+2 heart+1'},
 n:{t:`“Then you’ll carry the heavy end of the sledge,” she says, and grins as though she’d hoped you would refuse. “I like a person who reads the bill.”`, fx:'dacey+1 nerve+1'}},

{id:'farewell', ch:0, place:'saltry',
 t:`Your mother is asleep in her chair with the lamp burning. Three places are still laid. If you go now she will wake to an empty house, and if the road takes your name as it took Pell’s, she won’t even know to be sad.`,
 q:'Wake her to say goodbye?',
 y:{t:`She holds your face in both hands. “You’re always so cold,” she says, as she has said every day since you were six. Then, half asleep: “Bring her back.” She doesn’t know what she’s said. You carry it out of the door like a coal.`, fx:'heart+1 !blessing'},
 n:{t:`You lay the fourth place at the table: plate, cup, knife. Let her wonder about it. Wondering is a kind of rope.`, fx:'wit+1 !fourth'}},

/* ---------------- 2 ---------------- */
{id:'flats', ch:1, place:'flats', who:'dacey', lore:'road',
 t:`Past the last mooring post the Ebb Road begins: black causeway stones, each one as wide as a cart, running straight down where the sea ought to be. Iron lamp-posts lean along it, unlit, bearded with weed.

As you pass the first one, it lights.

Dacey stops the sledge. “They don’t do that,” she says carefully. “Not for people.”`,
 q:'Tell her candles have always leaned toward you?',
 y:{t:`She walks beside you after that and not in front. “My last crew kept secrets from me,” she says, a mile on. “All four drowned very politely, one at a time. So, thank you.”`, fx:'dacey+2'},
 n:{t:`“Damp in the oil,” you say. She lets it stand. But she counts the lamps under her breath as they come alight, and you hear her stop counting at forty.`, fx:'wit+1'}},

{id:'mire', ch:1, place:'flats', who:'dacey', timer:14,
 t:`The mud shrugs. That is the only word for it. The sledge tilts, the rope snaps tight, and Dacey goes in to the ribs with a sound like a cork.

“Don’t,” she says, very calm, sinking. “It’ll have us both. Cut the line and take the lamp oil.”`,
 q:'Go in after her?',
 y:{need:'nerve3', t:`You go flat on your belly, arms wide, the way eel-divers do, and swim the mud as if it were water. It lets you. You drag her out by her ridiculous belt, and the two of you lie there laughing, plastered, alive.`, fx:'dacey+2 nerve+1 !savedd',
    f:`You leap badly and it swallows you to the neck. It’s Dacey who hauls you both out along the sledge runners, swearing by saints you’ve never heard of. Something stays behind in the mud. You had it a moment ago. It was warm, and it was about your mother.`, ffx:'dacey+2 mem-1'},
 n:{t:`You don’t cut the line. You brace your boots against a causeway stone and pull until your palms open. She comes out by inches. “Stubborn,” she gasps. “Good. Stubborn floats.”`, fx:'dacey+1 heart+1'}},

{id:'pool', ch:1, place:'flats', lore:'undertow',
 t:`On the third night you find a pool left behind by the sea, perfectly round, perfectly still. Your reflection looks up out of it. It is six years old. There is ice in its hair.

*There you are,* says something very large and very far away. *We were not finished.*`,
 q:'Answer it?',
 y:{t:`“What do you want?” The pool shivers. *What was taken,* says the sea. *One little name. She put it in a lamp so that I could not have it, and I have been coming back for it ever since.* Then it is only water.`, fx:'nerve+1 !seaspoke'},
 n:{t:`You put your boot through the face and walk on. For an hour afterwards you hear small wet footsteps keeping pace, and then you don’t.`, fx:'wit+1'}},

{id:'collector', ch:1, place:'flats', who:'oriel',
 t:`Someone is waiting beneath the ninetieth lamp, in a coat the grey of oyster shell, reading a ledger. They look up, annoyed, like a person interrupted by weather.

“Oriel Sark, Collector to the Regent of Low Lantern.” A slim blade rests across the page as a bookmark. “I took one name from Saltry. I have it written here, paid in full. I don’t have *you* written anywhere. That has never happened before.”`,
 q:'Demand Pell back, here and now?',
 y:{t:`The blade is at your collar before you finish the sentence, and it isn’t quite steady. “It was a lawful sale,” says Oriel. “She signed.” Something crosses their face. “People don’t usually come after them. In two hundred years. You’re the first.”`, fx:'nerve+1 oriel+2 !signed'},
 n:{t:`“Then write me in,” you say. “As a guest.” Oriel’s eyebrows climb. They uncap a pen and find that the ink slides off the page wherever your name should go. “Oh,” they say, delighted and appalled. “You’re a problem.”`, fx:'wit+1 oriel+2'}},

{id:'duel', ch:1, place:'flats', who:'oriel', timer:14,
 t:`“Dacey Quill,” Oriel adds, turning a page, “owes a crew’s worth of passage. Four names. I’m obliged to take hers.” They sound tired of it.

Dacey already has a hook in each hand. “Come and be obliged, then.”`,
 q:'Step between them?',
 y:{need:'heart3', t:`You stand with a point at your back and a point at your front and say what is true: that nobody here wants this. The road is very quiet. Oriel closes the book. “I find the light is poor,” they tell the sky, “and I can’t read the entry.”`, fx:'oriel+1 dacey+1 heart+1 !truce',
    f:`You step in, and they are both too fast to stop. The blade touches your sleeve, only that, but it is a Collector’s blade, and a small bright thing goes out of you along the steel. Oriel looks sick. “I didn’t mean— I’ll strike the debt. Take it. Go.”`, ffx:'mem-1 oriel+1 !truce'},
 n:{t:`They fight across three lamps’ length, and it’s nearly beautiful. It ends with Oriel’s blade in the mud and Dacey’s hook at their throat, held there, and held, and lowered. “Tell her you couldn’t find me,” says Dacey. Oriel bows.`, fx:'dacey+1 nerve+1'}},

/* ---------------- 3 ---------------- */
{id:'gate', ch:2, place:'gate', who:'dacey', lore:'rules',
 t:`The gate of Low Lantern is the jaw of a whale, and beyond it the city goes down in terraces, ten thousand windows shining green-gold at the bottom of an absent sea.

“Three rules,” says Dacey. “Never give your whole name. Never drink to a toast you haven’t heard. And don’t pity them. They can smell it.” She scuffs her boot. “This is where I stop.”`,
 q:'Ask her to come in with you?',
 y:{t:`She swears for some time. Then she ties one end of her rope to your belt and the other to hers, in a knot you’ve never seen. “Crew knot,” she says to the ground. “It only comes undone if you both want it to.”`, fx:'dacey+2 !dcity'},
 n:{t:`“You’ve paid your way,” you say, and mean it. She’s gone ten paces before she turns. “I’ll be at the Candlemarket. Selling things. Not worrying.”`, fx:'nerve+1 dacey+1'}},

{id:'market', ch:2, place:'market', who:'brill', lore:'kept',
 t:`In the Candlemarket the Kept trade in what they miss: a jar of birdsong, a yard of sunburn, the feeling of being just about to sneeze. They were drowned once, all of them. They haven’t aged since.

A boy tugs your sleeve. Brill has been nine for two hundred years. “I can show you the way to the Lamp,” he says. “It costs one summer. Just a small one.”`,
 q:'Give him a memory of summer?',
 y:{t:`You feel it go: heat on a harbour wall, a voice in the next room laughing. Brill closes his eyes and for a second he’s just a boy with the sun on him. “Oh,” he says. “Oh, that’s a *good* one.” He’ll never let anyone harm you now.`, fx:'mem-1 heart+1 !brill'},
 n:{t:`“I’ll tell you about one instead,” you say. “Then we’ll both have it.” He considers this as if you had invented fire. Nobody here has ever thought of *telling*. You talk until the candles burn down, and lose nothing at all.`, fx:'wit+1 !told !brill'}},

{id:'warden', ch:2, place:'stair', who:'ister', lore:'lamp',
 t:`The Lamp-stair climbs from the middle of the city like a lighthouse with nowhere to shine. The man who bars the door has an unhurried voice and hands made of glass to the wrist. Light moves in them when he does.

“Ister Vane. I keep the wick.” He’s looking at the lamps along the wall, all of which are leaning toward you. “You should not be here,” he says softly. “I mean it as a kindness.”`,
 q:'Reach out and touch his hand?',
 y:{t:`It is warm, and it rings, one low clear note you feel in your teeth. He goes utterly still. “Nobody has,” he begins, and starts again. “It has been some time since anyone wasn’t afraid of breaking them.”`, fx:'ister+2 heart+1'},
 n:{t:`“Does it hurt?” you ask instead. He thinks about it honestly. “It did at first. Now it only hurts when I hold something.” He doesn’t step aside, but he lights your way down himself.`, fx:'ister+2'}},

{id:'orchard', ch:2, place:'orchard', who:'ister', lore:'glass',
 t:`He finds you the next night in the Glass Orchard, where every tree is a Kept who chose to stop. The leaves chime. A few of them have faces, if you look too long.

“When a wickwarden is used up,” says Ister, “he comes here. I’ve picked out my spot. It has a view.” It’s a joke. You think it’s a joke.`,
 q:'Ask him to dance under the trees?',
 y:{t:`He’s dreadful at it. He counts aloud. The orchard takes up the beat, leaf against leaf, and by the third turn he has stopped counting and is looking at you as people look at a coast they had given up on.`, fx:'ister+2 !danced'},
 n:{t:`You sit with him instead, and he tells you the trees’ names, every one. The Lamp took them long ago. He has scratched them on the inside of his lantern so that somebody would know. He isn’t meant to. You say nothing, warmly.`, fx:'ister+1 wit+1 !names'}},

{id:'pell1', ch:2, place:'market', who:'pell',
 t:`You see her across the Candlemarket, laughing, a yellow ribbon in her hair. Pell. You’d know that crooked front tooth at the bottom of any sea.

She looks straight at you and her face does nothing at all. Then her hands betray her. She’s humming, and she only hums when she lies.`,
 q:'Run to her?',
 y:{t:`“You have to go home,” she hisses, pulling you behind a stall. “I paid for that. I *paid* for you to be up there, being boring and alive.” Then a lamp-guard turns, and she’s a stranger again, and gone. Paid for *you*?`, fx:'nerve+1 !pellspoke'},
 n:{t:`You hum the second line of the tune, the one she always gets wrong. She drops a whole tray of candles. When you help her gather them there’s a scrap of paper in your hand: *Not here. Not safe. Oh you IDIOT. I missed you.*`, fx:'wit+1 heart+1 !pellnote'}},

{id:'arrest', ch:2, place:'market', who:'oriel', timer:14,
 t:`Boots on the terraces. Lamp-guards, a dozen of them, faces shuttered. Oriel Sark strolls ahead, inspecting their gloves, and as they pass you they speak without moving their lips.

“You’re about to be arrested, or you’re about to be my guest at court. I’d take my arm quite quickly.”`,
 q:'Take Oriel’s arm?',
 y:{t:`“{name},” Oriel announces, “whom I’ve invited,” and sweeps you through the guards as if you were both late for the opera. Their pulse is hammering. “I’ve never lied to her before,” they murmur. “It’s like cold water. It’s marvellous.”`, fx:'oriel+2 !guest'},
 n:{need:'wit3', t:`You duck under a stall, up a drain and across a roof you had noticed that morning, and drop down on the court steps ahead of them all. Oriel arrives to find you waiting. They applaud, twice, with great feeling.`, fx:'oriel+1 wit+1',
    f:`You run, and it’s a dead end, hung with lamps. The guards don’t bruise you. They just hold the lights close until something goes soft and quiet at the back of your mind. Oriel gets there at a run. “*Enough.* This one is mine to deliver.”`, ffx:'mem-1 oriel+1'}},

/* ---------------- 4 ---------------- */
{id:'regent', ch:3, place:'court', who:'sabeline', lore:'regent',
 t:`Sabeline Orr, first of the drowned, has ruled Low Lantern for six hundred years. She isn’t cruel-looking. She’s knitting.

“You’ve come for your sister,” says the Regent. “How lovely. I’ll be plain. While the Lamp burns, the sea stays off and my people stay. It burns names. I take as few as I can, and I pay well.” The needles click. “Would you let ten thousand go out to save one?”`,
 q:'Tell her yes, you would?',
 y:{t:`The hall gasps like a wave going out. The Regent laughs, surprised, and for a moment she looks very young. “So would I,” she says. “So did I.” She doesn’t explain. She has you given a room with a lock on the *inside*.`, fx:'nerve+1 !yesregent'},
 n:{t:`“I’d look for a third way,” you say. “Oh, my dear,” says the Regent, with real sorrow. “I looked for two hundred years.” But she puts down her knitting to look at you, and Oriel says later that they’ve never seen her do that.`, fx:'wit+1 heart+1'}},

{id:'toast', ch:3, place:'court', who:'sabeline',
 t:`At supper the whole court rises, glasses lifted, and the green wine glows. The Regent’s toast is in the old tongue. It’s short. Everyone is smiling at you, and no one is drinking yet.`,
 q:'Drink?',
 y:{need:'wit5', t:`You raise the glass and answer with a toast of your own, one Saltry gives at launchings: *to those not yet home.* By every rule of the house the court must drink to yours instead. The Regent’s eyes gleam. She drinks first.`, fx:'wit+1 !toastwin',
    f:`It tastes of the harbour in August. *To what we give up* was the toast, Oriel tells you later, white with fury. You sit through the rest of supper trying to remember something you had when you came in.`, ffx:'mem-1 oriel+1'},
 n:{t:`You set the glass down untouched. The silence is terrible. Then, at the far end, Ister turns his own glass upside down on the cloth. After him Brill. After him, one by one, four people you have never met.`, fx:'nerve+1 ister+1'}},

{id:'fence', ch:3, place:'theatre', who:'oriel',
 t:`The Drowned Theatre has had no audience since its last one drowned. Oriel practises there at night, alone, on a stage furred with coral. They throw you a foil without asking.

“I was an actor,” they say, circling. “I died on that trapdoor, in the *second* act. Everyone thought it was part of the play.” Touch. “I’ve been very careful to be nobody, since.”`,
 q:'Fence with them?',
 y:{t:`You’re outclassed and stubborn. On the ninth bout you get inside their guard by simply telling them they’re wonderful, and you both end up nose to nose, breathing hard. “That,” Oriel says faintly, “was a disgraceful tactic. Do it again.”`, fx:'oriel+2 nerve+1'},
 n:{t:`You sit in the front row instead and say, “Show me the second act.” Nobody has asked in two centuries. They do all the parts. When they fall through the trapdoor at the end, you’re there underneath it, arms out.`, fx:'oriel+2 heart+1 !act'}},

{id:'ledger', ch:3, place:'counting', who:'oriel', lore:'ledger',
 when:s=>s.love.oriel>=s.love.dacey,
 t:`Oriel has stolen the key to the Counting House. They hold it out on a flat palm, not quite looking at you. Shelves climb into the dark, and on every shelf stand jars, and in each jar there’s a small light saying one word over and over.

“Pell’s contract is in the red book. So are all of mine. I’ve never reread them,” they say. “I’d like not to do it alone.”`,
 q:'Read them together?',
 y:{t:`You read for hours. Four hundred and eleven names. Oriel says every one aloud, and by the end their voice has gone and their head is on your shoulder. And there is Pell’s page: *One name, freely sold. In payment: that {name} be let go on living.*`, fx:'oriel+2 heart+1 !contract'},
 n:{t:`“You read yours,” you say. “I’ll hold the light.” It’s Oriel who finds Pell’s page, and Oriel who goes quiet and turns it round. *One name, freely sold. In payment: that {name} be let go on living.*`, fx:'oriel+1 wit+1 !contract'}},

{id:'dheist', ch:3, place:'counting', who:'dacey', lore:'ledger',
 when:s=>!s.fl.contract,
 t:`Dacey is hanging upside down outside your window. “I found the Counting House,” she says. “I also found the vent.”

Inside, shelves climb into the dark. On every shelf stand jars, and in each jar there’s a small light saying one word over and over. Four of them, on a low shelf, make Dacey stop dead. Her crew. She’d forgotten that she had forgotten what they were called.`,
 q:'Help her steal the four jars?',
 y:{t:`She fits them inside her coat against her heart. On the way out you pull down the red book, and there it is: *Pell of Saltry. One name, freely sold. In payment: that {name} be let go on living.* Dacey reads it twice and takes your hand.`, fx:'dacey+2 nerve+1 !contract !crew'},
 n:{t:`“If they’re missed, she’ll take four more,” you say. Dacey’s jaw works. She whispers something to each jar, and leaves them. Then she reads you the page she came to find: *Pell. One name, freely sold. In payment: that {name} be let go on living.*`, fx:'dacey+1 wit+1 !contract'}},

{id:'burn', ch:3, place:'stair', who:'ister',
 t:`There’s a crash on the Lamp-stair. You find Ister on his knees among splinters of light. The glass has climbed past his elbow. The wick flared, he says, and he caught it, because someone had to.

“It burns hotter every year. It wants more every year.” He tries to stand and can’t. “Please don’t tell her. She’d be kind about it.”`,
 q:'Hold the wick for him tonight?',
 y:{t:`You take the long tongs. The Great Lamp turns toward you, all of it, as a dog turns toward its owner’s step. It doesn’t burn you. Ister watches with his heart in his face. “It knows you,” he says. “{name}, why does it know you?”`, fx:'ister+2 nerve+1 !lampknows'},
 n:{t:`You sit on the stair and bind his arm with strips of your own shirt, though you both know bandages are no use to glass. He falls asleep against your knee. The wick burns low all night, and the city, for once, goes gently dim.`, fx:'ister+2 heart+1'}},

/* ---------------- 5 ---------------- */
{id:'truth', ch:4, place:'orchard', who:'pell',
 t:`Pell is waiting in the Glass Orchard, picking at her ribbon. She’s practised this, you can tell.

“You went through the ice when you were six. You didn’t come back, {name}. Not on your own.” She’s crying, crossly. “The Lamp caught you. You’ve been one of the Kept all along. You’ve just been allowed to do it at home. This year the leave ran out, so I bought you some more.”`,
 q:'Forgive her for not telling you?',
 y:{t:`You hold on to each other so hard that the trees ring. Cold hands. Leaning candles. An hour beneath the ice. It all fits, and what’s odd is how little it changes: you’re still {name}, and she still owes you a pair of boots.`, fx:'heart+1 !knows !forgave'},
 n:{t:`“You sold yourself, and you let me lay the table for you,” you say. You’re shaking. She takes it. “Be angry,” says Pell. “Be angry for *years*. That was the whole idea. That you’d have years.”`, fx:'nerve+1 !knows'}},

{id:'undertow', ch:4, place:'sluice', lore:'daughter',
 t:`Below the Lamp, below the cellars, is the Sluice: a bronze door with the whole weight of the sea on the other side. It’s knocking. It has been knocking for six hundred years.

*She was mine,* says the Undertow. *Fairly drowned. A little girl with a yellow hoop. Her mother stole her name out of me and lit it. Give me the name, and I’ll stop coming back.*`,
 q:'Put your ear against the door?',
 y:{t:`Under the roar there is a very small sound: someone counting, as children count when they’re playing at hiding. She’s been waiting to be found. The Lamp was never a wall against the sea. It’s the thing the sea is *looking for*.`, fx:'heart+1 !daughter'},
 n:{t:`You stand well back and think. Each time names are burned, the Lamp shines brighter. Each time it shines brighter, the sea comes harder. “It isn’t a wall,” you say aloud. “It’s a beacon.” The knocking stops, as though pleased.`, fx:'wit+1 !daughter'}},

{id:'council', ch:4, place:'theatre', who:'brill',
 t:`They all come to the theatre: Ister, Oriel, Dacey, Pell, and Brill, standing on a box. You tell them what the Lamp is. Nobody speaks for some time.

“Then there are three ways,” Ister says. “Break it, and we’re mortal again, with a road to run. Pay it with one name it can’t resist. Or teach it to burn something else.”

Brill puts up his hand. “If we break it, someone has to tell everybody where the road is.”`,
 q:'Ask them to prepare the city to leave?',
 y:{t:`Brill has two hundred years’ worth of hiding places and a friend in every one. By morning there are chalk arrows on ten thousand doorsteps, all pointing up. Whatever you choose, they’ll be ready.`, fx:'!road heart+1'},
 n:{t:`“Not yet. If she hears of it, she’ll burn a thousand to stop us.” They nod. It’s sensible. Brill lowers his hand slowly, and you see him look up at all the lighted windows, counting.`, fx:'wit+1'}},

{id:'love_ister', ch:4, place:'stair', who:'ister', lover:'ister',
 t:`Ister sends no message. He just leaves the door of the Lamp-stair open, which he has not done in ninety years.

“I had made peace with the orchard,” he says. He’s turned the lamps down so you can see the actual dark. “I was good at it. Then you put your hand on mine as if it were a hand.” The light in his arms is moving very fast. “I find I’m not at peace at all. I’d like to be asked to stay.”`,
 q:'Kiss him, and ask him to stay?',
 y:{t:`He’s careful for about a second. Then he isn’t, and every pane in the Lamp-stair hums that one low note. Later you lie listening to it fade. “If I break,” he says into your hair, “I’d like it to be from this.” “You won’t,” you say. You’ve never meant anything more.`, fx:'ister+3 heart+1 love:ister'},
 n:{t:`You take both his hands and tell him the truth, gently: that you love him, and not like that. He breathes out. “I’d still like to be asked to stay,” he says after a moment. So you ask him. He says yes.`, fx:'ister+1 !no_ister'}},

{id:'love_dacey', ch:4, place:'market', who:'dacey', lover:'dacey',
 t:`Dacey’s taken a room above the chandler’s. She’s laid out supper: two plates, one eel. She has washed her hair, and it’s made her furious.

“I don’t do this,” she tells the eel. “Everyone I tie on to, I lose. So I thought, I’ll guide {them} to the gate. Then I thought, I’ll stay a night. It’s been a *month*, {name}.” She holds out the end of her rope. “Crew knot. If you want it. It’s not about crew.”`,
 q:'Tie the knot, and kiss her?',
 y:{t:`You get the knot wrong and she has to show you, her hands over yours, and neither of you finishes. She kisses the way she steers, all in, laughing at the bad parts. The eel goes cold. “Stubborn,” she says against your mouth, “*floats*.”`, fx:'dacey+3 nerve+1 love:dacey'},
 n:{t:`“Crew,” you say, and tie it plainly, and hold on to her hand. She looks at the ceiling for a bit. “Crew’s good,” says Dacey, and she means it, mostly. “Crew’s rarer, honestly. Eat your eel.”`, fx:'dacey+1 !no_dacey'}},

{id:'love_oriel', ch:4, place:'theatre', who:'oriel', lover:'oriel',
 t:`There’s a single lamp lit on the stage, and Oriel beneath it, without the grey coat for once, looking unarmed.

“I’ve written you a speech,” they say. “It’s excellent. It has a sea metaphor.” They turn the page over, and over again. “I can’t do it. I keep wanting to say it as myself, and I’m so out of practice.” The paper’s shaking. “I’d like to be somebody again, {name}. I would like it to be somebody you kiss.”`,
 q:'Go up on the stage and kiss them?',
 y:{t:`The speech goes everywhere. Oriel makes a small astonished sound and then, being Oriel, dips you, on the exact trapdoor they died on. “Third act,” they whisper. “I never got to do a third act.” Nobody applauds. It’s perfect.`, fx:'oriel+3 heart+1 love:oriel'},
 n:{t:`You go up, sit down beside them, and ask to hear the speech anyway, as a friend. It is excellent. The sea metaphor makes you cry. “Well,” says Oriel, dabbing their eyes, and yours, “that’s one person I’ve been myself with. It’s a start.”`, fx:'oriel+1 !no_oriel'}},

{id:'alone', ch:4, place:'orchard', when:s=>!s.partner,
 t:`On the thirty-third night you walk the orchard by yourself. It isn’t a sad thing. The leaves chime. Somewhere below, people who would die for you are arguing about soup.

You came down here half of something: somebody’s sister’s keeper. You notice that you’ve become a whole number.`,
 q:'Say your own whole name aloud?',
 y:{t:`You say it, all of it, against every rule of the road. Nothing takes it. The orchard says it back to you in glass, a hundred times over, and it sounds like a place you could live.`, fx:'nerve+1 heart+1 !self'},
 n:{t:`You keep it to yourself, warm and private, like a stone in a pocket. It’s yours. You’ll decide who hears it, and when.`, fx:'wit+2 !self'}},

/* ---------------- 6 ---------------- */
{id:'levy', ch:5, place:'court', who:'sabeline',
 t:`The tide is turning early. You can hear it from the terraces, a long way off, like a crowd. The Regent stands to speak, and she’s stopped knitting.

“The Lamp must burn brighter than it ever has. I require a thousand names by the fortieth night.” She looks grey. “I’ll ask for volunteers. I’ll be very sorry about the rest.”`,
 q:'Tell the whole court what the Lamp really is?',
 y:{need:'heart7', t:`You tell it as a story, because no one here has heard one in years: a girl with a yellow hoop, a mother, a stolen light. When you finish, there isn’t a sound. Then a guard takes off his shuttered mask and sits down on the floor. Then another.`, fx:'heart+1 !court',
    f:`You shout it, and it comes out as an accusation. The Regent flinches; the guards don’t. In the crush a lamp swings against your temple and something you’ve had since childhood slips away. But people *heard*. You see them looking at each other.`, ffx:'mem-1'},
 n:{t:`You hold your tongue and watch her hands. She keeps touching something at her throat: a little brass bell, the kind that is sewn on a child’s hoop. You know now where the first name is kept.`, fx:'wit+1 !bell'}},

{id:'brillnight', ch:5, place:'market', who:'brill',
 when:s=>s.fl.brill,
 t:`Brill is sitting on the roof of the Candlemarket, kicking his heels. “If it breaks, I’ll get to be ten,” he says. “I’ve thought about it a lot. I think ten might be horrible.”

He leans on you, all elbows. “Would I have to go to school?”`,
 q:'Promise he can come home with you?',
 y:{t:`“There’s a fourth chair,” you say. “We’ll need a fifth.” He’s quiet for so long you think he’s asleep. “I like soup,” Brill says at last, very carefully, as if soup might be taken back.`, fx:'heart+1 !brillhome'},
 n:{t:`“I can’t promise that,” you tell him, because he has been lied to by experts. “I can promise to try.” He nods. “That’s better,” he decides. “Promises are what *she* does.”`, fx:'wit+1'}},

{id:'pellplan', ch:5, place:'counting', who:'pell',
 t:`Pell has a plan. It’s a terrible plan. She intends to climb into the Lamp herself, on the night, while you’re all busy being noble.

You know because she’s told you she’s going to bed early, and she’s humming.`,
 q:'Call her on it?',
 y:{t:`“You’re humming,” you say. She throws a jar lid at you. Then she sits on the floor among all those murmuring lights and laughs until she hiccups. “Fine. *Together*, then. Whatever it is.” “Together,” you say, and spit, and shake.`, fx:'heart+1 !together'},
 n:{t:`You say goodnight, wait until she’s asleep, and tie her bootlaces to the bed in eleven different knots. In the morning you’ll both pretend it was somebody else.`, fx:'wit+1 !together'}},

{id:'guards', ch:5, place:'stair', timer:14,
 t:`Night thirty-nine. The guards come for the first of the names, door by door, lanterns swinging. On the third terrace, a woman holds her door shut with her whole body, and they’re lifting the hammer.

You’re one flight above, with a rack of lit oil lamps and a good view.`,
 q:'Bring the whole rack down?',
 y:{need:'nerve6', t:`It goes down the terraces like a burning harp. Nobody’s hurt, everyone’s blind, and by the time the smoke clears, the street is empty and a dozen doors have been opened to take people in. Someone starts to sing.`, fx:'nerve+1 !rising',
    f:`The rack catches you as it goes. You get them away, all of them, but you’ve breathed in burning lamp oil, and it has taken its fee. You stand in the smoke knowing you came here from somewhere and unsure, for a moment, where.`, ffx:'mem-1 !rising'},
 n:{t:`You walk down instead and stand in front of the door with her. It’s only you. Then it is the neighbours, and then the street. The guards look at the hammer, and at one another, and they go home.`, fx:'heart+1 !rising'}},

{id:'eve', ch:5, place:'gate',
 who:s=>s.partner||'pell',
 t:s=>({
  ister:`Ister meets you beneath the whale’s jaw, with the stars out above the empty sea. The glass has reached his shoulder. He’s brought the lantern with all the lost names scratched inside.\n\n“Whatever happens up there,” he says, “I would like to be told about it afterwards. By you. For years.”`,
  dacey:`Dacey’s checking the sledge under the whale’s jaw, for the ninth time. She stops when you touch her back.\n\n“I’ve worked out the odds,” she says. “I’m not telling you the odds.” She puts her forehead against yours. “I’ll be on the other end of the rope. That’s all. That’s the whole speech.”`,
  oriel:`Oriel stands under the whale’s jaw, tearing pages out of the red ledger and letting the wind have them. They hand you the last one. It’s blank.\n\n“Yours,” they say. “It never would take ink. I’ve decided that’s the most romantic thing that has ever happened to me.”`
 })[s.partner]||`Pell sits beside you under the whale’s jaw, swinging her feet, sharing out the last of the toffee unfairly. Down below, the others are asleep in a heap.\n\n“I’d do it again,” she says. “Just so you know. I’d sell the lot.” The sea is a white line on the edge of the world, and it’s coming.`,
 q:'Promise you’ll both see morning?',
 y:{t:`You say it like a vow, and the nearest road-lamp, unasked, flares up gold. The next one follows, and the next, all the way up the long road to Saltry. A mile of light. The way home, lit.`, fx:'heart+1 !vow'},
 n:{t:`“I promise I’ll try to deserve it,” you say. It’s truer, and you both know it. You sit close until the cold comes down, and don’t waste any of it on talking.`, fx:'nerve+1'}},

/* ---------------- 7 ---------------- */
{id:'climb', ch:6, place:'sea', who:'oriel', timer:14,
 t:`The fortieth night, and the sea comes back standing up. It’s a wall from one end of the dark to the other, and it’s roaring one small name you can’t quite make out.

There are four hundred steps to the Lamp and guards on every landing. Oriel draws. Dacey cracks her knuckles. Pell has a chair leg.`,
 q:'Fight your way up the middle?',
 y:{need:'nerve7', t:`You go up like a tide yourself. You’ll remember it in flashes: Pell’s chair leg, Dacey swinging from a chandelier, Oriel bowing to each opponent as they fall. At the last landing they turn to hold the stair behind you. “Go *on*,” says everyone at once.`, fx:'nerve+1',
    f:`You go up slowly, and it costs you. On every landing a guard’s lamp finds you and takes a little more of the light. You arrive at the top on your hands and knees, holding tight to what you’ve got left.`, ffx:'mem-1'},
 n:{t:`“There’s a servants’ stair,” Ister says. Of course there is. You climb in the dark in single file, hands on shoulders, while the tower shakes. By the time anybody looks up you’re at the top.`, fx:'wit+1'}},

{id:'facing', ch:6, place:'lamp', who:'sabeline',
 t:`The Great Lamp fills the whole room, and at the heart of it one small flame is older than the rest. The Regent stands in front of it with her arms out, as you’d stand before a child.

“She was seven,” says Sabeline Orr. “I went in after her. I couldn’t hold on to her hand, so I held on to her *name*.” Her voice cracks for the first time in six hundred years. “Tell me what you would have done.”`,
 q:'Tell her you’d have done the same?',
 y:{t:`“The same,” you say. “Somebody did it for me.” Something goes out of her shoulders. “Then you know I can’t be the one to let go,” she whispers, and steps aside, and it’s the bravest thing you have ever seen. “You choose. I’m so tired. You choose.”`, fx:'heart+1 !mercy'},
 n:{t:`“I’d have let her be found,” you say. In the silence, below the roar, you both hear it: a child’s voice, counting. The Regent’s hands fly to her mouth. She doesn’t step aside so much as fall. The way to the Lamp is clear.`, fx:'nerve+1'}},

{id:'f_break', ch:6, place:'lamp', final:1,
 t:s=>`The first way: break it. The Kept will be mortal again, all of them, and you too. The little name inside will go home to the sea, and there will be perhaps an hour of road before the water comes.

${s.fl.road||s.fl.rising?'Below, on every terrace, people stand at their doors with their boots on, looking up at you.':'Below, the terraces are full of people who don’t know that there’s a road.'}`,
 q:'Break the Great Lamp?',
 y:{t:`You put your cold hand flat against the glass. It leans toward you, one last time, like every candle you’ve ever known. “Ready or not,” you tell the small flame. And you push.`, end:'dawn'},
 n:{t:`Your hand is an inch from the glass. You lower it. Not that way.`}},

{id:'f_name', ch:6, place:'lamp', final:1,
 t:`The second way: pay it. One name it can’t resist, the one it’s been leaning toward since you were six. Your name would let the child go and hold the Lamp steady for good, with no more collecting. Pell goes free. Everyone goes free.

And tomorrow, nobody anywhere will have heard of {name}.`,
 q:'Give the Lamp your name?',
 y:{t:`It’s easier than you thought. You say it slowly, every part of it, the way your mother said it when you were in trouble. Each piece rises like a spark. The last thing you hear is Pell, screaming a word you no longer recognise.`, end:'forgotten'},
 n:{t:`No. You’ve seen what it does to a table, that empty place. You won’t do that to them.`}},

{id:'f_keep', ch:6, place:'lamp', final:1,
 t:s=>`The third way: teach it. ${s.fl.told?'You told Brill about a summer once, and both of you kept it.':'A told story isn’t spent. The teller has it still.'} Feed the Lamp on that: ten thousand people telling, every night, with nothing ever taken. The sea gets its little girl back. The city keeps its light.

But someone has to stay and listen. Someone it trusts.`,
 q:'Stay, and become the Lamp’s keeper?',
 y:{t:`You sit down on the floor in front of the greatest fire in the world and say, “Once there was a table laid for four.” The Lamp bends to listen. Far below, a voice joins in with a story of its own, and then another, and another.`, end:'keeper'},
 n:{t:`You step back. There isn’t a fourth way. There’s only Pell’s hand, and the door, and the road, and the sound of the water.`, end:'tide'}}
];

/* ---------------- endings ---------------- */
const ENDINGS = {
 dawn:{title:'Dawn on the flats', place:'dawn', sub:'You broke the Lamp',
  t:s=>`The light goes out, and for the first time in six hundred years Low Lantern sees the stars.

A small thing in a yellow hoop runs laughing down the dark to the sea, and the wall of water, which could have fallen, kneels. It gives you the hour. It gives you exactly the hour.

${s.fl.road||s.fl.rising?'They come up the road in their thousands, wading and singing and carrying each other’s grandmothers. Not one is left behind. Brill counts them twice.':'You shout until your voice is gone, and so do your friends, door after door. Most of them make the road. Not all. You learn the names of the rest, and you say them every year.'}

${s.fl.mercy?'Sabeline Orr walks the other way, down, hand held out, to where someone is waiting to be found.':'No one sees where the Regent goes. But there are two sets of footprints at the tideline, one of them very small.'}

At Saltry the sun is coming up. Your mother’s standing at the end of the harbour with a lantern, and when she sees who’s beside you, she drops it. “*Pell*,” she says. “Your dinner’s cold.”${s.fl.brillhome?' Then she sees Brill, and goes to find another chair.':''}`},
 forgotten:{title:'The unwritten name', place:'saltry', sub:'You gave your name away',
  t:s=>`The Lamp burns low and steady and wants nothing more, ever again. The sea takes back its little girl, and goes out, and comes in, and is only the sea. The road stays open. The jars are opened too, and the names fly home like starlings.

In Saltry a woman lays the table for three: herself, her husband, her daughter Pell.

You watch through the window for a while. You don’t have a word for yourself, but you find you know how to walk, how to whistle, how to be kind. It’s most of a person.

Then Pell stops with the plates in her hands. ${s.fl.together?'“Together,” she says, frowning, as if somebody had told her to remember it.':'She’s humming, and she stops at the second line.'} She goes to the cupboard and gets down a fourth plate. She can’t have told you why. She sets it at the empty place, and opens the front door wide, and leaves it open.`},
 keeper:{title:'The keeper of the Lamp', place:'lamp', sub:'You stayed to listen',
  t:s=>`They tell it everything. The birth of cousins, the price of herring, a joke about a bishop. The Lamp has never burned so softly or so bright, and not one word of it’s lost.

The little name goes down to the water on the back of the very first story. The sea stops at the gate, sets a single wave on the step like a cat with a gift, and goes home.

${s.fl.mercy?'Sabeline Orr comes each evening to tell the Lamp about her daughter. She’s learning to do it without holding on.':'Sabeline Orr leaves her knitting on the top stair and goes down after her daughter, and she’s smiling.'}

Pell goes home to Saltry with her name back, and visits by the road, which stays open now, bringing boots, bread and gossip. ${s.fl.brill?'Brill starts a newspaper. ':''}People up there call you the Lamplighter. Down here they come to the foot of the stair and just say, “Is {name} in?”

You always are.`},
 tide:{title:'The way back up', place:'sea', sub:'You took her hand and ran',
  t:s=>`You run. The sea comes in behind you, step by step, and the road-lamps go out as it passes them, one by one by one.

${s.fl.road||s.fl.rising?'Others are running too, more than you’d dared to hope, carrying candles in cupped hands. The Regent’s Lamp burns on behind them for whoever stayed.':'Behind you the great Lamp blazes, bright, brighter, on a thousand names. You don’t look back. You hear it, though.'}

You reach the harbour wall with the water at your knees and Pell’s hand in yours. Your mother has laid four places. She doesn’t know why she’s crying.

It’s a good life. It’s the one Pell paid for. But every candle still leans toward you, and in one generation more the sea will go out again, and keep going. You start drawing the map that night, for whoever’s next.`},
 guttered:{title:'Gone out', place:'market', sub:'You ran out of memories', bad:1,
  t:s=>`The last of it goes quietly. You’re standing in a bright market, and everyone is very kind.

Somebody gives you a stall to mind and a warm coat. You sell candles. You’re good at it. Now and then a girl with a yellow ribbon comes and stands across the way and looks at you with her hand over her mouth, and you wonder who she’s lost.

You came here for something. It’ll come back to you.`}
};

const EPILOGUES = {
 ister:{
  dawn:`Ister wakes on the harbour wall with two ordinary hands, scarred to the shoulder, and can’t stop looking at them. He burns the porridge. He drops cups, on purpose at first, to hear them break and not be him. When he holds your face, it doesn’t hurt.`,
  forgotten:`A man with a lantern stops you on the road. Among the hundred names scratched inside is one the Lamp couldn’t reach, because it was cut in glass by a hand that was glass. He reads it out. “I believe,” says Ister, unsteadily, “that this is you.”`,
  keeper:`The glass stops at his shoulder and then, story by story, begins to go back. You keep the wick by turns. On quiet nights the two of you turn the light down low and dance, badly, and he counts out loud because he knows you like it.`,
  tide:`He holds the Lamp for exactly as long as it takes you to reach the harbour wall. You see it from there: one steady light under the water, that hasn’t moved from the window. You’ll be old when the road opens. You think he’ll have left the door ajar.`},
 dacey:{
  dawn:`Dacey buys a boat, on the grounds that there’s sea now. She names it *Stubborn*. The two of you run honest cargo for nearly a month before it gets dull. The crew knot on your wrist has worn as soft as cloth, and neither of you has ever tried to undo it.`,
  forgotten:`There’s a rope tied to your belt, and on the other end is a woman, furious and weeping, who doesn’t know your name either. “I don’t tie this for just anyone,” says Dacey. “So sit down. We’ll start again. I’m told I’m charming.” She is.`,
  keeper:`She takes the upstairs room on the Lamp-stair and complains about the steps. She runs the road trade now, both directions, all of it nearly legal. Every time she comes home she tells the Lamp a story in which you’re braver than you were, and dares you to correct it.`,
  tide:`She’s pulling the sledge with two dozen strangers on it, and she doesn’t stop until the last is ashore. Then she sits down in the surf and won’t speak. You sit with her until it’s light, and the next night, and the next. In spring she starts to laugh again. You planned to be there, and you are.`},
 oriel:{
  dawn:`Oriel ages a day and is thrilled by it. They find one grey hair and throw a party. They’ve founded a theatre in the old net-loft in Saltry, where the plays always have a third act, and every single night, just before the curtain, they look to see that you’re in the front row.`,
  forgotten:`They come up the road with a single blank page, the only one that they kept. “It never would take ink,” Oriel says. “I’ve looked and looked at it, and I’m in love with whoever this is.” They hold it up beside your face. “Oh,” they say. “There you are.”`,
  keeper:`Oriel carries names home now. All four hundred and eleven, one by one, by hand, with an apology. It takes three years. Between journeys they perform the Lamp’s best stories on the theatre stage, and take a bow, and come up all four hundred steps to be nobody’s but yours.`,
  tide:`Oriel, mortal by a mile of dry road and a decision, stands dripping in your mother’s kitchen and introduces themself by their real name, which not even you had heard. They aren’t used to colds. They’re insufferable about it. You make soup. You’re happier than you’ve any right to be.`},
 none:{
  dawn:`You keep your own house on the harbour, with a door that’s always open and friends who never knock. You were given your life twice, once by a lamp and once by a sister. You intend to be extravagant with it.`,
  forgotten:`So you go in. You haven’t a name yet, but there’s bread, and a chair, and a girl with a crooked tooth who keeps looking at you as if she’s about to remember a joke. You’ve got time. You’ll choose a good one.`,
  keeper:`You thought you might be lonely. Ten thousand people know how you take your tea. And at the end of each night, when the last story’s told, you tell the Lamp one of your own. It’s about someone who came down a long road half of something, and stayed on, whole.`,
  tide:`You never do learn to sleep past four in the morning, when the tide turns. So you walk the harbour with a lantern, and if anyone’s out there, late or lost or just wondering, you walk them home.`}
};

/* ---------------- codex ---------------- */
const PEOPLE = {
 pell:['Pell','Your sister, 19','Crooked front tooth, yellow ribbon, no patience. She hums when she’s lying. Sold her own name to the Lamp, and won’t say what for.'],
 hob:['Hob Marrish','Bell-ringer of Saltry','Sixty years on the ropes and deaf as a post. He remembers every oddity the town has agreed not to mention.'],
 dacey:['Dacey Quill','Smuggler and road guide','Mortal. She lost four crew on the last Ebb and has worked alone since. Laughs at bad odds, distrusts good ones. Shows love by checking your knots.'],
 oriel:['Oriel Sark','The Regent’s Collector','One of the Kept; they were an actor in life. They’ve carried names down the road for two hundred years by being nobody in particular. Vain about gloves. Lonely about everything else.'],
 ister:['Ister Vane','Wickwarden of the Great Lamp','One of the Kept. Tending the flame is turning him to glass, hands first. Patient, dry and gentle. He keeps a secret list of everyone the Lamp has burned.'],
 brill:['Brill','Nine, for two hundred years','He knows every roof and drain in the city. He’ll trade you anything for summer.'],
 sabeline:['Sabeline Orr','Regent of Low Lantern','The first of the drowned. She built a city around one small flame and loves everybody in it. That’s what makes her dangerous.']
};
const PLACES = {
 saltry:['Saltry','A town on stilts at the edge of the tidal flats. It lives on eels, bells and not asking.'],
 inn:['The Dry Bed','Saltry’s only inn, named for the sea floor. The guides drink here when the tide goes out.'],
 flats:['The flats','Forty miles of mud that used to be sea. It remembers being sea and would like to be again.'],
 gate:['The Whale Gate','The jaw of something that died guarding the city, or attacking it. Accounts differ.'],
 market:['The Candlemarket','Where the Kept trade in what they miss: birdsong, sunburn, a sneeze about to happen.'],
 stair:['The Lamp-stair','Four hundred steps, one flame. The wickwarden lives halfway up.'],
 orchard:['The Glass Orchard','Every tree was once a person. They aren’t in pain. They like music.'],
 court:['The Regent’s hall','Hung with ten thousand lamps, one for each of the Kept. She knows whose is whose.'],
 theatre:['The Drowned Theatre','It went under in the middle of a performance. The scenery is still up.'],
 counting:['The Counting House','Shelf upon shelf of sold names, each in its jar, each saying itself.'],
 sluice:['The Sluice','A bronze door with the sea behind it. Something knocks.'],
 lamp:['The Great Lamp','Six hundred years of names on one wick.'],
 sea:['The returning tide','It isn’t angry. It’s looking for someone.']
};
const LORE = {
 ebb:['The Long Ebb','Once in a generation the sea goes out for forty nights. Then it comes back all at once.'],
 debt:['Name-debt','The folk below buy names. A sold name vanishes from every memory, every wall, every table laid for dinner.'],
 road:['The Ebb Road','Black causeway stones from Saltry to the drowned city. The lamps along it haven’t been lit in living memory.'],
 undertow:['The Undertow','What the sea calls itself, when it calls itself anything. It’s owed.'],
 rules:['The three rules','Never give your whole name. Never drink to a toast you haven’t heard. Don’t pity them.'],
 kept:['The Kept','The drowned whom the Lamp caught. They don’t age, and their hands are cold. Candles lean toward them.'],
 lamp:['The wick','The Great Lamp burns names. While it burns, the Kept stay as they are, and the sea stays out. So everyone believes.'],
 glass:['Turning to glass','Hold the wick too long and it takes your hands, then your arms, then the rest.'],
 regent:['The Regent’s bargain','She takes as few names as she can and she always pays. Nobody can remember anyone complaining. Nobody would.'],
 ledger:['The red ledger','Every sale in Low Lantern, signed. Your own name slides off its pages like water.'],
 daughter:['The first name','A girl of seven with a yellow hoop. Her mother stole her name from the sea and lit a lamp with it.']
};
const CALLINGS = {
 diver:['Eel-diver','nerve','You hunt by touch in black water. Nothing down there has ever scared you.'],
 mapper:['Mapmaker','wit','The flats shift each tide. You redraw them, and you notice what’s moved.'],
 ringer:['Bell-ringer','heart','You bring boats home in fog. People tend to trust your voice.']
};
const KEEPSAKES = {
 knife:['Father’s eel knife','nerve','Short, ugly, honest.'],
 lens:['A cracked spyglass','wit','It shows things slightly truer than they are.'],
 whistle:['Pell’s tin whistle','heart','It plays one tune, with one wrong note.']
};
if (typeof module !== 'undefined') module.exports = {SCENES,ENDINGS,EPILOGUES,PEOPLE,PLACES,LORE,CHAPTERS,MEMORIES,CALLINGS,KEEPSAKES};
