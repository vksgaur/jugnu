/* All the learning content. Edit freely.
   Story questions: the FIRST answer is the right one (the app shuffles them).
   "ev" is the bit of the story that proves the answer. It must match the story text exactly. */

const STORIES = [
{ id:"kite", level:1, kind:"Story", title:"The Kite in the Neem Tree", pic:"🪁", c:"#1f7a8c",
  pages:[
    "Anya had a bright kite with a long, curly tail. On a windy morning, she ran up to the roof to fly it.",
    "The kite went up, up, up. Then the wind gave a sudden tug. Snap! The string broke. The kite sailed over the lane and got stuck in the tall neem tree.",
    "Anya’s eyes filled with tears. Her neighbour, Mr Das, saw her face. He came out with a long bamboo pole and gently poked the branch. Down came the kite, with one small rip in its wing.",
    "Anya fixed the rip with tape. Then she drew a big smile on the kite. “Now it matches me,” she said."],
  predict:{after:1,q:"The kite is stuck high in a tree. What do you think will happen next?",a:["Someone will help Anya","The wind will blow it free","Anya will make a new kite"]},
  qs:[
    {t:"find",q:"What did Mr Das use to get the kite down?",a:["A bamboo pole","A ladder","A long rope"],ev:"He came out with a long bamboo pole"},
    {t:"think",q:"How did Anya feel at the end of the story?",a:["Happy","Angry","Sleepy"],ev:"“Now it matches me,” she said."},
    {t:"word",q:"“The kite sailed over the lane.” What does sailed mean here?",a:["Floated along in the air","Went on a boat","Fell straight down"],ev:"The kite sailed over the lane"}],
  order:["Anya flew her kite from the roof.","The string broke.","Mr Das poked the branch.","Anya drew a smile on the kite."],
  talk:"Tell about a time when someone helped you. How did you feel?",
  words:["sudden","tug","gently","neighbour"] },

{ id:"glasses", level:1, kind:"Story", title:"Nani’s Lost Glasses", pic:"👓", c:"#a23b5a",
  pages:[
    "“Where are my glasses?” asked Nani. “I cannot read my newspaper without them.”",
    "Rohan searched under the sofa. He found a sock. He searched in the kitchen. He found a spoon in the rice tin. He searched behind the curtain. He found the cat, and the cat was not pleased.",
    "Rohan sat down with a sigh. He looked up at Nani. Then he began to giggle. He giggled so much that he could not speak.",
    "“What is so funny?” asked Nani. Rohan pointed to the top of her head. Nani reached up and felt her hair. “Oh!” she said. “They were keeping my head warm!”"],
  predict:{after:2,q:"Rohan looks at Nani and giggles. Why do you think he is laughing?",a:["He can see the glasses","The cat did something silly","Nani told a joke"]},
  qs:[
    {t:"find",q:"What did Rohan find in the rice tin?",a:["A spoon","A sock","The glasses"],ev:"He found a spoon in the rice tin."},
    {t:"think",q:"Where were the glasses all the time?",a:["On top of Nani’s head","Behind the curtain","Under the newspaper"],ev:"Rohan pointed to the top of her head."},
    {t:"think",q:"Why did Nani need her glasses?",a:["To read her newspaper","To cook the rice","To look for the cat"],ev:"I cannot read my newspaper without them."}],
  order:["Nani asked for her glasses.","Rohan found a sock under the sofa.","Rohan began to giggle.","Nani felt the top of her head."],
  talk:"What is something you lost and then found in a funny place?",
  words:["searched","pleased","sigh","giggle"] },

{ id:"seed", level:1, kind:"True facts", title:"How a Seed Wakes Up", pic:"🌱", c:"#4b7f2a",
  pages:[
    "A seed looks small and dry. It does not move. But inside there is a tiny baby plant, and it is waiting.",
    "When the soil is warm and wet, the seed drinks water. It swells and gets fat. Soon its hard coat splits open.",
    "First, a root comes out. The root grows down into the soil and drinks more water. Next, a shoot comes out. The shoot pushes up to find the light.",
    "At last, green leaves open in the sun. Leaves use sunlight, air and water to make food. Now the plant can feed itself."],
  predict:{after:1,q:"The seed’s coat has split open. What do you think comes out first?",a:["A root","A leaf","A flower"]},
  qs:[
    {t:"find",q:"What comes out of the seed first?",a:["A root","A leaf","A shoot"],ev:"First, a root comes out."},
    {t:"think",q:"Why would a seed kept in a dry jar not grow?",a:["It has no water to drink","It has no friends","It is already a plant"],ev:"When the soil is warm and wet, the seed drinks water."},
    {t:"word",q:"“It swells and gets fat.” What does swells mean?",a:["Gets bigger","Gets colder","Breaks"],ev:"It swells and gets fat."}],
  order:["The seed drinks water.","The hard coat splits.","A root grows down.","Green leaves open."],
  talk:"What does a plant need to grow? What do you need to grow? What is the same?",
  words:["soil","swells","root","shoot"] },

{ id:"drum", level:1, kind:"Story", title:"The Quiet Drum", pic:"🥁", c:"#c4552d",
  pages:[
    "Meera got a drum for her birthday. Dum! Dum! Dum! She played it all day. The baby woke up. The dog hid under the bed.",
    "“Can you play it softly?” asked Papa. Meera tried, but drums are made to be loud. She put the drum away and felt gloomy.",
    "Then Meera had an idea. She laid a thick towel on top of the drum. She tapped it. Dup, dup, dup. It sounded like a heartbeat.",
    "The baby listened. Dup, dup, dup. His eyes closed. “Meera,” whispered Papa, “you have made a sleeping drum!”"],
  predict:{after:1,q:"Meera is sad about her loud drum. What might she do?",a:["Find a way to make it quiet","Play it outside","Give it away"]},
  qs:[
    {t:"find",q:"What did Meera put on top of the drum?",a:["A thick towel","A pillow","Her hands"],ev:"She laid a thick towel on top of the drum."},
    {t:"think",q:"Why did the dog hide under the bed?",a:["The drum was too loud","It wanted to sleep","It was playing a game"],ev:"Dum! Dum! Dum! She played it all day."},
    {t:"think",q:"Why did Papa call it a sleeping drum?",a:["It helped the baby fall asleep","The drum was broken","Meera played it at night"],ev:"His eyes closed."}],
  order:["Meera got a drum.","Papa asked her to play softly.","Meera used a towel.","The baby fell asleep."],
  talk:"Meera solved a problem by trying something new. What problem have you solved?",
  words:["gloomy","thick","heartbeat","whispered"] },

{ id:"bee", level:2, kind:"True facts", title:"The Honeybee’s Dance", pic:"🐝", c:"#b36a00",
  pages:[
    "Imagine you found a shop giving away free ice cream. You would run home and tell everyone! A honeybee does the same thing when she finds a field full of flowers. But a bee cannot talk, so she dances.",
    "Back in the dark hive, she runs in a straight line and waggles her body from side to side. Then she circles back and does it again. This is called the waggle dance.",
    "The dance is a kind of map. The direction of her run tells the other bees which way to fly. The length of her waggle tells them how far. A long waggle means the flowers are far away.",
    "The other bees crowd around and follow her steps. Then off they zoom to collect sweet nectar, which they will turn into honey."],
  predict:{after:0,q:"A bee cannot talk. What do you think her dance tells the other bees?",a:["Where the flowers are","That she is happy","That it is bedtime"]},
  qs:[
    {t:"find",q:"What does a long waggle mean?",a:["The flowers are far away","There are many flowers","The bee is tired"],ev:"A long waggle means the flowers are far away."},
    {t:"think",q:"Why does the writer call the dance “a kind of map”?",a:["It shows the way to the flowers","It is drawn on paper","It shows where the hive is hidden"],ev:"The direction of her run tells the other bees which way to fly."},
    {t:"find",q:"What do bees make from nectar?",a:["Honey","Flowers","Wax paper"],ev:"collect sweet nectar, which they will turn into honey"}],
  order:["A bee finds a field of flowers.","She goes back to the hive.","She does the waggle dance.","The other bees fly to the flowers."],
  talk:"Can you tell someone where a toy is hidden using only a dance? Try it together.",
  words:["hive","direction","collect","nectar"] },

{ id:"shop", level:2, kind:"Story", title:"The Rainy Day Shop", pic:"⛵", c:"#2f5fa8",
  pages:[
    "It had rained for three days. Kabir pressed his nose against the window. “There is nothing to do,” he grumbled. Outside, a small river was rushing down the lane.",
    "Kabir picked up an old newspaper. Fold, fold, tuck. It was a paper boat! He made a blue one, a striped one, and one with a tiny flag. Then he wrote a sign: BOATS. PAY WITH A STORY.",
    "Soon the children from the building came down the stairs. Zoya paid with a story about a dragon who was afraid of matches. Dev paid with a story about his grandfather’s goat, who ate a wedding invitation.",
    "They raced their boats down the lane and cheered. When the sun came out at last, Kabir looked up and frowned. “Oh no,” he said. “I hope it rains again tomorrow.”"],
  predict:{after:1,q:"The sign says “Pay with a story”. What do you think will happen?",a:["Children will come and tell stories","Nobody will come","Kabir will run out of paper"]},
  qs:[
    {t:"find",q:"How did the children pay for the boats?",a:["With stories","With coins","With newspapers"],ev:"PAY WITH A STORY."},
    {t:"think",q:"How did Kabir’s feelings about rain change?",a:["First he disliked it, then he wanted more","First he loved it, then he hated it","He never minded the rain"],ev:"I hope it rains again tomorrow."},
    {t:"word",q:"“There is nothing to do,” he grumbled. How did he say it?",a:["In an unhappy way","In an excited way","In a sleepy way"],ev:"“There is nothing to do,” he grumbled."},
    {t:"think",q:"What was the “small river” in the lane?",a:["Rain water running down the lane","A real river near the house","Water from a tap"],ev:"It had rained for three days."}],
  order:["Kabir was bored.","He folded paper boats.","Zoya told a story about a dragon.","The sun came out."],
  talk:"If you opened a rainy day shop, what would you sell? How would people pay?",
  words:["grumbled","rushing","striped","frowned"] },

{ id:"tortoise", level:2, kind:"Story", title:"The Tortoise Who Wanted to Be Fast", pic:"🐢", c:"#38704a",
  pages:[
    "Tuk the tortoise was tired of being slow. “I miss everything,” he told Owl. “The deer see the sunrise from the hill. By the time I arrive, it is lunch.”",
    "So Tuk tied wheels to his feet. He rolled down the hill, faster and faster. Trees flew by. Bushes flew by. SPLASH! He landed in the pond.",
    "“How was it?” asked Owl. “I went past everything,” said Tuk, spitting out a leaf, “but I saw nothing at all.”",
    "That night, Tuk set off for the hill while the others slept. He walked slowly. He saw fireflies blink, a spider mend her web, and a flower that only opens in the dark. He reached the top just as the sky turned pink. The deer came running. “You are early!” they gasped. Tuk smiled. “I started early,” he said."],
  predict:{after:2,q:"The wheels did not work. How else could Tuk see the sunrise?",a:["Leave earlier","Ask a deer to carry him","Give up"]},
  qs:[
    {t:"find",q:"What did Tuk tie to his feet?",a:["Wheels","Wings","Skis"],ev:"So Tuk tied wheels to his feet."},
    {t:"think",q:"Why did Tuk leave at night?",a:["So that he would reach the hill by sunrise","Because he was afraid of the deer","Because he could not sleep"],ev:"He reached the top just as the sky turned pink."},
    {t:"think",q:"What did Tuk learn?",a:["Being slow has good things too","Wheels are the best way to travel","Hills are dangerous"],ev:"He saw fireflies blink, a spider mend her web, and a flower that only opens in the dark."},
    {t:"word",q:"A spider can “mend her web”. What does mend mean?",a:["Fix","Break","Hide"],ev:"a spider mend her web"}],
  order:["Tuk told Owl he was too slow.","He rolled into the pond.","He set off at night.","He saw the sunrise."],
  talk:"When is it good to be slow? When is it good to be fast?",
  words:["arrive","mend","gasped","sunrise"] },

{ id:"trunk", level:2, kind:"True facts", title:"The Amazing Trunk", pic:"🐘", c:"#5b6478",
  pages:[
    "What can smell like a nose, grab like a hand and spray like a shower? An elephant’s trunk! A trunk is really a very long nose joined to the top lip.",
    "You have bones in your arms and legs, but there are no bones in a trunk. It is packed with thousands of tiny muscles. That is why it can bend in any direction.",
    "A trunk is strong enough to push down a tree. It is also gentle enough to pick up a single leaf. At the tip there is a part like a finger. Asian elephants have one, and African elephants have two.",
    "Elephants do not drink through the trunk like a straw. They suck water part of the way up, then squirt it into the mouth. On a hot day, they squirt it over their backs instead. Baby elephants have to practise, and at first they often trip over their own trunks!"],
  predict:{after:0,q:"How many bones do you think are in an elephant’s trunk?",a:["None","About ten","More than a hundred"]},
  qs:[
    {t:"find",q:"What is a trunk packed with?",a:["Muscles","Bones","Water"],ev:"It is packed with thousands of tiny muscles."},
    {t:"think",q:"You see an elephant with one “finger” on its trunk. What kind is it?",a:["An Asian elephant","An African elephant","A baby elephant"],ev:"Asian elephants have one, and African elephants have two."},
    {t:"think",q:"Why do elephants squirt water over their backs?",a:["To cool down","To drink it","To wash the ground"],ev:"On a hot day, they squirt it over their backs instead."},
    {t:"find",q:"How does water get into an elephant’s mouth?",a:["The trunk squirts it in","It drinks through the trunk like a straw","It licks the river"],ev:"then squirt it into the mouth"}],
  talk:"If you had a trunk for one day, what would you do with it?",
  words:["muscles","single","squirt","practise"] },

{ id:"lights", level:3, kind:"Story", title:"The Night the Lights Went Out", pic:"🕯️", c:"#5a3a78",
  pages:[
    "At exactly eight o’clock, every light in Sunrise Apartments went out. The fans stopped. The televisions fell silent. In flat 304, Ira’s video froze and then vanished. “This is a disaster,” she announced.",
    "Ira’s mother lit a candle and opened the front door to let in some air. Across the corridor, old Mrs Pinto was doing the same. In two years, Ira had never spoken to her. She had only heard her door click shut.",
    "“Do you play cards?” Mrs Pinto asked. Ira shook her head. “Then it is time you learned,” said Mrs Pinto, and she pulled a small table into the corridor.",
    "One by one, more doors opened. Somebody brought mangoes. Somebody brought a guitar. The twins from the third floor made shadow animals on the wall. Mrs Pinto, it turned out, had once been a ship’s cook, and she knew a story for every card in the pack.",
    "At half past nine, the lights blazed back on. Everyone blinked. For a moment, nobody moved. Then Ira stood up, walked to the switch, and turned the corridor light off again. “One more game?” she asked."],
  predict:{after:1,q:"Ira and Mrs Pinto have never spoken. What might change tonight?",a:["They will become friends","They will argue","They will both go to sleep"]},
  qs:[
    {t:"find",q:"What job did Mrs Pinto once have?",a:["A ship’s cook","A card maker","A teacher"],ev:"had once been a ship’s cook"},
    {t:"think",q:"Why did Ira turn the light off again?",a:["She did not want the evening to end","The light hurt her eyes","She wanted to save power"],ev:"“One more game?” she asked."},
    {t:"think",q:"Which word best describes the neighbours before that night?",a:["Strangers","Enemies","Cousins"],ev:"In two years, Ira had never spoken to her."},
    {t:"word",q:"“The lights blazed back on.” What does blazed tell you?",a:["They came on very brightly","They came on slowly","They caught fire"],ev:"the lights blazed back on"}],
  order:["All the lights went out.","Mrs Pinto put a table in the corridor.","Neighbours brought mangoes and a guitar.","Ira turned the light off."],
  talk:"Was the power cut really a disaster? What would your family do with no lights for one evening?",
  words:["vanished","disaster","corridor","announced"] },

{ id:"moon", level:3, kind:"True facts", title:"Why the Moon Changes Shape", pic:"🌙", c:"#34457f",
  pages:[
    "Look at the moon tonight. Is it a circle, a half, or a thin curved slice? Look again next week and it will seem different. But here is the secret: the moon never really changes shape. It is always a ball.",
    "The moon does not make its own light. It shines because sunlight bounces off it, just as a torch beam bounces off a mirror. The sun lights up one half of the moon at a time. The other half is in darkness.",
    "The moon travels around the Earth, and the journey takes about a month. As it moves, we see its bright half from different sides. Sometimes we see all of the bright half. That is a full moon. Sometimes we see only a sliver of it. That is a crescent.",
    "And sometimes the bright half is facing completely away from us. Then the moon seems to disappear. That is called a new moon. It is still up there, keeping its bright side hidden."],
  predict:{after:0,q:"If the moon is always a ball, why does it seem to change shape?",a:["We see different parts of its bright side","Clouds cover it","It gets eaten and grows back"]},
  qs:[
    {t:"find",q:"How long does the moon take to travel around the Earth?",a:["About a month","About a day","About a year"],ev:"the journey takes about a month"},
    {t:"think",q:"Where does moonlight really come from?",a:["The sun","Inside the moon","The stars"],ev:"It shines because sunlight bounces off it"},
    {t:"word",q:"“We see only a sliver of it.” What is a sliver?",a:["A very thin piece","A round ball","Something shiny"],ev:"Sometimes we see only a sliver of it."},
    {t:"think",q:"Where is the moon during a new moon?",a:["Still in the sky, but its bright side faces away","Behind the clouds","On the far side of the sun"],ev:"It is still up there, keeping its bright side hidden."}],
  talk:"Hold a ball near a lamp in a dark room and walk around it. Can you find the crescent?",
  words:["bounces","crescent","journey","disappear"] },

{ id:"pot", level:3, kind:"Story", title:"The Crooked Pot", pic:"🏺", c:"#9a4a22",
  pages:[
    "Every pot that old Hari made was perfect, except one. His granddaughter Lata had bumped the wheel, and the wet clay had slumped to one side. The pot leaned like a sleepy traveller.",
    "“Shall I throw it away?” asked Lata in a small voice. “No,” said Hari. “Put it on the cart with the others.”",
    "At the market, people bought the smooth pots and the tall pots. They laughed at the crooked one. By evening it was the only pot left. Lata stared at her feet.",
    "Then a gardener stopped. She picked up the crooked pot and turned it around in her hands. “I grow a vine that always leans to the left,” she said. “In every straight pot, it topples over. This one leans to the right!”",
    "A month later, the gardener returned. The vine stood tall and was covered in purple flowers. “Three of my friends want pots exactly like it,” she said. Hari turned to Lata and winked. “You had better come and bump my wheel,” he said."],
  predict:{after:2,q:"Nobody wants the crooked pot. What do you think will happen to it?",a:["Somebody will need it just as it is","Lata will break it","Hari will fix it"]},
  qs:[
    {t:"find",q:"Why was the pot crooked?",a:["Lata bumped the wheel","Hari dropped it","It fell off the cart"],ev:"Lata had bumped the wheel"},
    {t:"think",q:"Why did Lata stare at her feet?",a:["She felt ashamed","Her shoes were dirty","She was looking for a coin"],ev:"They laughed at the crooked one."},
    {t:"think",q:"Why was the crooked pot perfect for the vine?",a:["The two leans balanced each other","It was bigger than other pots","It was purple like the flowers"],ev:"This one leans to the right!"},
    {t:"think",q:"What is the big idea of this story?",a:["Something different can be just right","Always make straight pots","Markets close in the evening"],ev:"Three of my friends want pots exactly like it"}],
  order:["Lata bumped the wheel.","People laughed at the pot.","A gardener took the pot.","The gardener asked for three more."],
  talk:"Have you ever made a mistake that turned into something good?",
  words:["crooked","perfect","topples","exactly"] },

{ id:"lighthouse", level:3, kind:"Story", title:"Letters to the Lighthouse", pic:"📮", c:"#1d6f73",
  pages:[
    "Dear Lighthouse Keeper, My name is Noor and I am eight. I can see your light from my bedroom. Do you ever get lonely? From Noor.",
    "Dear Noor, What a surprise! Nobody has written to me for years. I have two hundred and six steps, one telescope and a rude seagull named Admiral. I am only lonely on foggy days, when I cannot see the town. Your friend, Mr Thomas.",
    "Dear Mr Thomas, Today was foggy, so I thought of you. I have an idea. When it is foggy, I will ring my bicycle bell ten times at five o’clock. Listen carefully! From Noor.",
    "Dear Noor, I opened every window. At first I heard only waves. Then, very faintly: ting, ting, ting! I counted all ten. Admiral was so astonished that he dropped his fish. I have not enjoyed a foggy day so much in my whole life. Now look out of your window at seven tonight. Your friend, Mr Thomas.",
    "At seven, Noor looked out. The great light swept across the sea as it always did. Then it stopped, and it blinked. Once, twice, three times. Noor counted under her breath. It blinked exactly ten times."],
  predict:{after:3,q:"What will Noor see when she looks out at seven?",a:["A signal from the lighthouse","A boat with Mr Thomas in it","Only fog"]},
  qs:[
    {t:"find",q:"Who, or what, is Admiral?",a:["A seagull","A sailor","A telescope"],ev:"a rude seagull named Admiral"},
    {t:"think",q:"Why did Noor choose a sound for foggy days?",a:["You can hear in fog even when you cannot see","She wanted to try her new bell","Mr Thomas had asked for music"],ev:"when I cannot see the town"},
    {t:"think",q:"What did the ten blinks mean?",a:["Mr Thomas was answering her ten rings","The light was broken","A ship was in danger"],ev:"It blinked exactly ten times."},
    {t:"word",q:"Noor’s bell sounded “very faintly”. What does faintly mean?",a:["So softly it was hard to hear","Very loudly","Out of tune"],ev:"very faintly: ting, ting, ting!"}],
  order:["Noor wrote her first letter.","Noor rang her bell ten times.","Admiral dropped his fish.","The light blinked ten times."],
  talk:"Who could you write a letter to? What would you ask them?",
  words:["lonely","faintly","astonished","surprise"] }
];

/* word: [meaning, sentence with ___ for the word] */
const WORDS = {
  sudden:["quick and not expected","There was a ___ bang and we all jumped."], tug:["a quick, hard pull","The puppy gave the rope a ___."],
  gently:["in a soft and careful way","Hold the baby bird ___."], neighbour:["a person who lives near you","Our ___ waters our plants when we are away."],
  searched:["looked carefully for something","We ___ the whole house for the key."], pleased:["happy about something","Papa was ___ with my drawing."],
  sigh:["a long, slow breath you let out when tired or sad","She sat down with a ___ after the long walk."], giggle:["to laugh in a light, silly way","The funny hat made us ___."],
  soil:["the earth that plants grow in","The worm lives in the ___."], swells:["gets bigger and rounder","A balloon ___ when you blow into it."],
  root:["the part of a plant that grows under the ground","A carrot is a ___ that we can eat."], shoot:["a new young stem growing up from a plant","A green ___ poked up from the ground."],
  gloomy:["sad, or dark and dull","He felt ___ when the match was cancelled."], thick:["not thin","I wore a ___ sweater in the snow."],
  heartbeat:["the thump of your heart","The doctor listened to my ___."], whispered:["spoke very quietly","“The baby is asleep,” she ___."],
  hive:["a home for bees","The bees flew back to their ___."], direction:["the way something is going or facing","Which ___ is the park, left or right?"],
  collect:["to gather things together","I ___ shells at the beach."], nectar:["sweet juice inside flowers","The butterfly drank ___ from the flower."],
  grumbled:["complained in a low, unhappy voice","“My shoes are wet,” he ___."], rushing:["moving very fast","We were ___ to catch the train."],
  striped:["with lines of different colours","The tiger has a ___ coat."], frowned:["made an unhappy or puzzled face","She ___ at the difficult puzzle."],
  arrive:["to get to a place","The bus will ___ at nine o’clock."], mend:["to fix something broken or torn","Can you ___ the hole in my sock?"],
  gasped:["breathed in quickly because of a surprise","The crowd ___ when the acrobat jumped."], sunrise:["when the sun comes up in the morning","We woke early to watch the ___."],
  muscles:["parts inside your body that help you move","Your leg ___ help you kick a ball."], single:["only one","There was not a ___ biscuit left."],
  squirt:["to shoot out liquid in a thin stream","Do not ___ water at your sister!"], practise:["to do something again and again to get better","I ___ the piano every day."],
  vanished:["went away suddenly and could not be seen","The rabbit ___ from the magician’s hat."], disaster:["something that goes terribly wrong","The burnt cake was a ___."],
  corridor:["a long passage with doors along it","Please walk, do not run, in the school ___."], announced:["told everyone something important","The teacher ___ the winner."],
  bounces:["hits something and comes back","The ball ___ off the wall."], crescent:["a thin, curved moon shape","The moon was a thin ___ last night."],
  journey:["a trip from one place to another","The train ___ took six hours."], disappear:["to go out of sight","Watch the sun ___ behind the hill."],
  crooked:["bent, not straight","The picture on the wall was ___."], perfect:["with nothing wrong at all","I got every answer right. It was a ___ score!"],
  topples:["falls over","If the tower is too tall, it ___."], exactly:["just right, no more and no less","The twins look ___ the same."],
  lonely:["sad because you are alone","The new boy felt ___ on his first day."], faintly:["so softly or weakly that you hardly notice","A star shone ___ through the clouds."],
  astonished:["very, very surprised","I was ___ to see snow in the desert."], surprise:["something you did not expect","The party was a ___ for Mum."]
};

/* [word, clue] grouped by spelling pattern */
const SPELL = [
  {p:"Silent e",w:[["shine","What the sun does"],["brave","Not afraid"],["smile","What a happy face does"],["whale","The biggest sea animal"],["stone","A small rock"],["cube","A shape like a dice"]]},
  {p:"ai and ay",w:[["train","It runs on tracks"],["snail","It carries its house on its back"],["paint","You use it with a brush"],["play","To have fun"],["Monday","The day after Sunday"],["rainbow","Colours in the sky after rain"]]},
  {p:"ee and ea",w:[["sleep","What you do at night"],["queen","She wears a crown"],["cheese","Food made from milk"],["dream","A story in your head while you sleep"],["beach","Sand beside the sea"],["teacher","A person who helps you learn at school"]]},
  {p:"igh",w:[["light","The opposite of dark"],["night","When the stars come out"],["bright","Full of light"],["flight","A trip in an aeroplane"],["right","The opposite of left"],["fright","A sudden scare"]]},
  {p:"oa and ow",w:[["boat","It floats on water"],["toast","Bread made hot and crisp"],["throat","The inside of your neck"],["snow","Cold, white flakes"],["yellow","The colour of a banana"],["window","You look out through it"]]},
  {p:"ou and ow",w:[["cloud","It is white and floats in the sky"],["mouth","You eat with it"],["round","Shaped like a ball"],["house","A place to live"],["flower","It grows on a plant and smells nice"],["crown","A king wears it on his head"]]},
  {p:"ch, tch and sh",w:[["catch","What you do with a ball"],["kitchen","The room where food is cooked"],["lunch","The meal in the middle of the day"],["brush","You use it on your teeth or hair"],["finish","To come to the end"],["watch","A small clock on your wrist"]]},
  {p:"Silent letters",w:[["knee","The bend in the middle of your leg"],["knife","You cut with it"],["write","What you do with a pencil"],["lamb","A baby sheep"],["climb","To go up a tree"],["island","Land with water all around it"]]},
  {p:"Double letters",w:[["rabbit","It has long ears and hops"],["summer","The hottest season"],["happy","Full of joy"],["butter","You spread it on bread"],["pillow","You rest your head on it"],["balloon","You blow it up for a party"]]},
  {p:"Tricky words",w:[["because","A word that tells why"],["friend","Someone you like to be with"],["people","More than one person"],["school","The place where you learn"],["beautiful","Very, very pretty"],["enough","As much as you need"]]}
];

/* Sentences to build. Each has only one sensible order. */
const BUILD = ["The cat is sleeping under the table.","My sister can ride a bicycle.","We ate mangoes after lunch.","Where did you put my shoes?","The moon shines at night.","Birds build nests in trees.",
  "She opened the door and looked outside.","I wear a raincoat when it rains.","The baby laughed at the puppy.","Can we go to the park today?","An owl hunts for food at night.","He was late because he missed the bus.",
  "Please close the window before you leave.","The farmer gave water to his cows.","I always brush my teeth before bed.","What do you want for breakfast?","The little boat sank in the pond.","My grandmother tells us funny stories."];

/* Pick the best answer. First is right. [question, answers, why] */
const FIX = [
  ["Which one is written correctly?",["We went to Delhi on Friday.","we went to delhi on friday.","We went to delhi on Friday"],"Sentences, places and days start with a capital letter. A sentence ends with a full stop."],
  ["Which one needs a question mark?",["Where is my bag","I found my bag","My bag is red"],"“Where” is asking something, so it ends with a question mark."],
  ["I was hungry, ___ I ate a banana.",["so","but","or"],"“So” tells what happened next because of it."],
  ["I wanted to play outside, ___ it was raining.",["but","so","because"],"“But” joins two ideas that pull in different directions."],
  ["She took an umbrella ___ it was raining.",["because","but","or"],"“Because” tells the reason."],
  ["Yesterday we ___ to the zoo.",["went","go","goes"],"It happened yesterday, so we use “went”."],
  ["Last night I ___ a shooting star.",["saw","see","seed"],"It already happened, so we use “saw”."],
  ["One child, two ___.",["children","childs","childrens"],"“Child” is a special word. More than one is “children”."],
  ["One leaf, many ___.",["leaves","leafs","leafes"],"The f changes to v: leaf, leaves."],
  ["One box, three ___.",["boxes","boxs","boxies"],"After x, we add -es."],
  ["One baby, two ___.",["babies","babys","babyes"],"The y changes to i, then add -es."],
  ["Which word is a naming word (noun)?",["elephant","jump","quickly"],"A noun names a person, place, animal or thing."],
  ["Which word is a doing word (verb)?",["climb","ladder","tall"],"A verb is something you can do."],
  ["Which word describes (adjective)?",["fluffy","kitten","sleep"],"An adjective tells what something is like."],
  ["The dogs ___ barking.",["are","is","am"],"More than one dog, so we use “are”."],
  ["My brother ___ a red bicycle.",["has","have","having"],"One person has. I have, you have, they have."],
  ["The opposite of “ancient” is ___.",["new","old","dusty"],"Ancient means very old, so the opposite is new."],
  ["A word that means almost the same as “huge” is ___.",["enormous","tiny","heavy"],"Huge and enormous both mean very, very big."],
  ["This is ___ house. We live here.",["our","hour","are"],"“Our” means it belongs to us. An “hour” is sixty minutes."],
  ["Look! ___ coming to the party.",["They’re","Their","There"],"“They’re” is short for “they are”."],
  ["The dog wagged ___ tail.",["its","it’s","is"],"“Its” means belonging to it. “It’s” is short for “it is”."],
  ["Which one shows someone talking?",["“Come here,” said Mum.","Come here said, “Mum.”","Come “here said” Mum."],"Speech marks go around the words that are spoken."],
  ["Mice are small. Rats are ___.",["bigger","biggest","more big"],"We compare two things, so we add -er."],
  ["“Unhappy” means ___.",["not happy","very happy","happy again"],"“Un” at the start of a word means “not”."]
];

/* [question, guesses (first is right), why, try it at home] */
const WONDER = [
  ["Why do we see lightning before we hear thunder?",["Light travels faster than sound","Thunder starts later","Our eyes are bigger than our ears"],"They happen at the same moment. Light reaches you almost at once. Sound is much slower, and takes about three seconds to travel one kilometre.","Next storm, stay indoors and count the seconds between flash and rumble. Every three seconds is about one kilometre."],
  ["Why does a heavy ship float?",["It pushes away a lot of water","Metal is lighter than water","The engine holds it up"],"A ship is wide and full of air. It pushes away a lot of water, and the water pushes back up on it.","Roll some clay into a ball and drop it in water. Now shape the same clay into a bowl. Which one floats?"],
  ["Why do we have day and night?",["The Earth spins","The sun goes around us","The moon covers the sun"],"The Earth turns around once every day. When your side faces the sun, it is day. When it turns away, it is night.","Shine a torch on a ball with a sticker on it. Turn the ball slowly. When is it night for the sticker?"],
  ["Why do your fingers go wrinkly in the bath?",["Your nerves tell your skin to do it","They fill up with water","They get cold"],"Your body does it on purpose! Nerves make the blood vessels in your fingertips shrink. Scientists think the wrinkles may help you grip wet things.","Pick up wet marbles with dry fingers. Try again when your fingers are wrinkly. Is it easier?"],
  ["Is a spider an insect?",["No, it has eight legs","Yes, it is small","Yes, it eats flies"],"Insects have six legs. Spiders have eight, so they belong to another family, with scorpions.","Go on a tiny-creature hunt. Look, do not touch. Count the legs. Which ones are insects?"],
  ["What makes a rainbow?",["Sunlight and raindrops","Paint in the clouds","Wind and dust"],"Sunlight is made of many colours mixed together. Raindrops bend the light and spread the colours apart.","On a sunny day, stand with your back to the sun and spray water from a hose or bottle. Look for the colours."],
  ["Why does ice float in water?",["Ice is lighter than the same amount of water","Ice is colder","Ice has no weight"],"Water spreads out when it freezes. So a cup-sized piece of ice weighs less than a cup of water, and it floats.","Fill a plastic cup with water to a line you draw. Freeze it. Where is the top now?"],
  ["How do plants drink?",["Through their roots","Through their flowers","Through their thorns"],"Roots take in water. It climbs up through thin tubes in the stem to the leaves.","Put a white flower in a glass of water with food colouring. Check it tomorrow."],
  ["Where does a puddle go when it dries?",["Into the air","It sinks to the centre of the Earth","It turns into sand"],"Some of it soaks into the ground, and much of it turns into a gas we cannot see, called water vapour. Later it can become a cloud.","Draw around a puddle with chalk. Come back every hour and draw again."],
  ["What is your biggest organ?",["Your skin","Your heart","Your brain"],"Skin covers all of you. It keeps water in, keeps germs out, and feels the world.","Close your eyes and ask someone to touch your arm with one or two pencil tips. Can you tell how many?"],
  ["Why do we need to sleep?",["Our brain and body do important work","So the sun can rest","Because beds are soft"],"While you sleep, your brain sorts out what you learned, and your body grows and repairs itself.","Learn a short poem just before bed. Say it again in the morning. How much stayed?"],
  ["Which animal has three hearts?",["An octopus","A giraffe","A blue whale"],"An octopus has three hearts and blue blood. Two hearts pump blood to the gills, and one pumps it around the body.","Find your pulse on your wrist. Count the beats for 30 seconds. Jump 20 times and count again."],
  ["What is at the centre of our solar system?",["The sun","The Earth","The moon"],"Eight planets travel around the sun. Earth is the third one out.","Make a line of fruit for the planets. Who is closest to the sun? Which fruit is Earth?"],
  ["Why do shadows get long in the evening?",["The sun is low in the sky","The ground is colder","Shadows are tired"],"When the sun is low, its light comes from the side and your body blocks more of it along the ground.","Trace your shadow with chalk in the morning, at noon and in the evening. When is it shortest?"]
];

/* [prompt, starters] */
const PROMPTS = [
  ["You wake up and you are as small as an ant. What happens?",["When I opened my eyes,","The first thing I saw was","Suddenly,"]],
  ["Tell about the best day you had this month.",["The best day was","First,","I felt"]],
  ["A door has appeared in your bedroom wall. What is behind it?",["I turned the handle and","Inside there was","I decided to"]],
  ["Write a letter to someone you love.",["Dear","I wanted to tell you","Love from"]],
  ["Teach someone how to make your favourite snack.",["First,","Next,","Finally,"]],
  ["Your toy can talk for one hour. What does it say?",["“At last!” said","I asked,","When the hour was over,"]],
  ["Describe a place, but do not say its name. Let someone guess.",["In this place you can hear","It smells like","You will see"]],
  ["Invent a new animal. What does it eat? Where does it live?",["My animal is called","It has","It loves to"]],
  ["What would you change if you ran your school for a day?",["If I ran the school,","The best part would be","Everyone would"]],
  ["Write about something you can do now that you could not do last year.",["Last year, I could not","I practised by","Now I"]],
  ["The rain that fell today was not water. What was it?",["I put out my hand and","Everybody ran to","By evening,"]],
  ["Write about a person you admire. Why are they special?",["Someone I admire is","They always","I want to"]]
];

/* S start (facing right), # hedge, * flower to visit, G home. */
const CODE = [
  ["S..G"], ["S..",  "..G"], ["S.#", "#..", "#.G"], ["S#G", "...", "..."], ["S.*", "##.", "G.."],
  ["S..#", "##.*", "G..."], ["S.#.", "#..*", "##.#", "G..."], ["S#...", ".#.#.", "...#G"], ["S..#*", "#.#..", "#....", "G.#.."], ["S.#*.", "#..#.", "*....", "..#.G"]
];
const OFFSCREEN = ["Go and find five things that are smaller than your thumb.","Read one page of a real book to someone.","Build the tallest tower you can. Measure it with your hands.","Draw a map of your room.","Help someone in the kitchen. What shapes can you find?","Jump, hop and skip ten times each.","Ask a grown-up what they liked when they were seven."];

if (typeof module !== "undefined") module.exports = { STORIES, WORDS, SPELL, BUILD, FIX, WONDER, PROMPTS, CODE };
