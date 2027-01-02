// Nat 5 History — question bank, worksheets, key facts, mock papers and links.
// Written from the SQA / Qualifications Scotland National 5 History course specification (C837 75, v5.0, valid from 2024–25) (sqa.org.uk/sqa/47447.html). Built by build/build.py — edit build/history.py, not this file.
// Question format: {topic, type:'mcq'|'fillin', q, opts (mcq), ans (index for mcq, text for fillin), explain}
const META={
 "subject": "History",
 "title": "Free Nat 5 History Revision — Scotland",
 "slug": "nat5-history",
 "store": "n5hist_v1",
 "legacyStore": null
};
const TOPICS=[
 {
  "id": "skills",
  "name": "Exam Skills",
  "icon": "📝",
  "sub": "Describe · Explain · How fully · Compare · Evaluate usefulness · To what extent"
 },
 {
  "id": "migration",
  "name": "Scottish: Migration and Empire, 1830–1939",
  "icon": "🚢",
  "sub": "Immigration to Scotland · Experience of immigrants · Emigration · Scots abroad"
 },
 {
  "id": "greatwar",
  "name": "Scottish: The Era of the Great War, 1900–1928",
  "icon": "🪖",
  "sub": "Western Front · Society & culture · Industry & economy · Politics"
 },
 {
  "id": "enslaved",
  "name": "British: The Trade in Enslaved African People, 1770–1807",
  "icon": "⛓️",
  "sub": "Triangular trade · Britain & the Caribbean · Captives' experience · Abolition"
 },
 {
  "id": "changing",
  "name": "British: Changing Britain, 1760–1914",
  "icon": "🏭",
  "sub": "Health & housing · Factories & mines · Canals & railways · Democratic reform"
 },
 {
  "id": "modern",
  "name": "British: The Making of Modern Britain, 1880–1951",
  "icon": "🏥",
  "sub": "Poverty · Liberal reforms · Impact of WW2 · Labour & the Welfare State"
 },
 {
  "id": "nazi",
  "name": "European & World: Hitler and Nazi Germany, 1919–1939",
  "icon": "🇩🇪",
  "sub": "Weimar Germany · Nazi rise to power · Nazi control · Social & economic policies"
 },
 {
  "id": "civilrights",
  "name": "European & World: Free at Last? Civil Rights in the USA, 1918–1968",
  "icon": "✊",
  "sub": "Immigration · Jim Crow · Civil rights campaigns · Ghettos & Black radicalism"
 },
 {
  "id": "redflag",
  "name": "European & World: Red Flag — Lenin and the Russian Revolution, 1894–1921",
  "icon": "🚩",
  "sub": "Tsarist Russia · 1905 Revolution · February 1917 · October 1917 & Civil War"
 }
];
const QUESTIONS=[
{"topic": "skills", "type": "mcq", "q": "How many marks is a 'Describe…' question worth in the N5 History exam?", "opts": ["6", "5", "9", "4"], "ans": 3, "explain": "Describe questions are 4 marks: make four accurate, relevant points of knowledge. Each detailed point can gain a mark."},
{"topic": "skills", "type": "mcq", "q": "How many marks is an 'Explain the reasons why…' question worth?", "opts": ["9", "6", "4", "5"], "ans": 1, "explain": "Explain questions are 6 marks: give six reasons, each linked to the event with 'because' or 'this meant that'."},
{"topic": "skills", "type": "mcq", "q": "How many marks is a 'To what extent…' question worth?", "opts": ["8", "6", "10", "9"], "ans": 3, "explain": "The 'To what extent' question is 9 marks: an introduction, a balanced assessment of different factors (knowledge), and a reasoned conclusion with a supported judgement."},
{"topic": "skills", "type": "mcq", "q": "How many marks is an 'Evaluate the usefulness of Source A…' question worth?", "opts": ["5", "9", "6", "4"], "ans": 0, "explain": "Evaluate usefulness = 5 marks: comment on the source's origin and purpose (who, when, type, why), its content, and what has been missed out."},
{"topic": "skills", "type": "mcq", "q": "How many marks is a 'Compare the views of Sources B and C…' question worth?", "opts": ["6", "5", "2", "4"], "ans": 3, "explain": "Compare = 4 marks: make direct comparisons ('Source B says… and Source C agrees/disagrees…'). An overall comparison can also gain marks."},
{"topic": "skills", "type": "mcq", "q": "In a 'How fully does Source X explain…' question (6 marks), what must you do?", "opts": ["Use only the points that are made in the source", "Use only recalled knowledge and ignore the source", "Evaluate who wrote the source and why they did", "Use points from the source and your own recalled knowledge"], "ans": 3, "explain": "Pick out the relevant points in the source, then add relevant points from your own knowledge that the source leaves out. A judgement ('the source partly explains…') is also needed."},
{"topic": "skills", "type": "mcq", "q": "In an 'Evaluate the usefulness' answer, which of these would gain a mark for ORIGIN?", "opts": ["It was written in English and is easy to read", "It was written by an eyewitness at the time", "It is a useful source for finding things out", "It says that the soldiers were cold and tired"], "ans": 1, "explain": "Origin comments need to explain WHY the author or date makes the source more or less useful — e.g. an eyewitness at the time saw events first hand."},
{"topic": "skills", "type": "mcq", "q": "From the 2027 exam, which comment on the AUTHOR of a source can gain a mark in 'Evaluate the usefulness'?", "opts": ["It is by an SS officer, who would know the Nazis' plans", "It is by a trustworthy author, who would not tell any lies", "It is by a historian, who would have done research", "It is by an author who was there, so they would know"], "ans": 0, "explain": "From 2027, comments on the author must be specific to THIS source and its subject. Generic comments ('the author is trustworthy') won't gain marks. The example is from the 2026 SQA course report."},
{"topic": "skills", "type": "mcq", "q": "How many marks is the N5 History question paper out of, and how long is it?", "opts": ["100 marks, 2 hours 30 minutes", "60 marks, 1 hour 30 minutes", "80 marks, 2 hours 20 minutes", "80 marks, 1 hour 45 minutes"], "ans": 2, "explain": "The question paper is 80 marks in 2 hours 20 minutes, with three sections: Scottish (25 marks), British (26) and European & World (29). You answer ONE part in each section."},
{"topic": "skills", "type": "mcq", "q": "How much is the N5 History assignment worth?", "opts": ["20 marks (20% of the course)", "30 marks (30% of the course)", "40 marks (40% of the course)", "10 marks (10% of the course)"], "ans": 0, "explain": "The assignment is worth 20 of the 100 marks. You research a question of your choice, then write it up in 1 hour using a resource sheet."},
{"topic": "skills", "type": "mcq", "q": "What happens if you don't hand in a Resource Sheet for the assignment write-up?", "opts": ["Nothing, as it is optional", "You lose 4 marks out of 20", "You get no marks at all for it", "You lose 10 marks out of 20"], "ans": 1, "explain": "The course specification says a candidate who does not submit a Resource Sheet has a penalty of 4 marks out of 20."},
{"topic": "migration", "type": "mcq", "q": "What was the main 'push' factor for the large Irish migration to Scotland in the 1840s?", "opts": ["Religious persecution by Scotland", "The potato famine", "The First World War", "The Highland Clearances"], "ans": 1, "explain": "Potato blight destroyed the crop that most poor Irish families lived on (the Great Famine, from 1845). Glasgow and the west of Scotland were close and cheap to reach."},
{"topic": "migration", "type": "mcq", "q": "Where did most Irish immigrants to Scotland settle?", "opts": ["Glasgow and the west of Scotland", "Inverness and the Highlands", "Aberdeen and the north-east of Scotland", "The Borders and the south-east of Scotland"], "ans": 0, "explain": "They settled near work — Glasgow, Lanarkshire's coal and iron areas, and Dundee's jute mills — and near the short sea crossing."},
{"topic": "migration", "type": "mcq", "q": "Why did many Lithuanians come to Scotland from the 1880s?", "opts": ["To escape Russian rule and find work in coal mines", "To escape a potato famine and work on sheep farms", "To escape German rule and find work in jute mills", "To join relatives who owned the Clyde shipyards"], "ans": 0, "explain": "Lithuania was ruled by the Russian Empire. Many fled Russification, poverty and long military service. Many found work in Lanarkshire coal mines, e.g. around Coatbridge and Bellshill."},
{"topic": "migration", "type": "mcq", "q": "Many Jewish immigrants settled in which area of Glasgow?", "opts": ["Govan", "Partick", "The Gorbals", "Bearsden"], "ans": 2, "explain": "Jews fleeing persecution (pogroms) in the Russian Empire settled in the Gorbals, working in trades such as tailoring and small businesses."},
{"topic": "migration", "type": "mcq", "q": "Italian immigrants to Scotland became especially well known for running…", "opts": ["Coal mines and iron works", "Shipyards and engineering works", "Cafés, ice-cream parlours and chip shops", "Jute mills and rope factories"], "ans": 2, "explain": "Many Italians set up family businesses such as cafés and chip shops across Scotland."},
{"topic": "migration", "type": "mcq", "q": "Why did some Scots resent Irish Catholic immigrants?", "opts": ["Anger that the Irish would speak only Gaelic", "Fear of eviction, as the Irish owned the land", "Fear of lower wages, and religious hostility", "Anger that the Irish refused to do any work"], "ans": 2, "explain": "Some Scots blamed the Irish for lowering wages and breaking strikes, and sectarian (anti-Catholic) attitudes caused tension. Protestant Irish immigrants brought the Orange Order."},
{"topic": "migration", "type": "mcq", "q": "Which of these was a 'pull' factor that attracted Scots to emigrate?", "opts": ["Evictions during the Highland Clearances", "Poverty and poor housing in Scottish cities", "Cheap land and higher wages in Canada", "Unemployment in Scottish industries"], "ans": 2, "explain": "Pull factors attract people TO a new country (cheap or free land, jobs, better wages, family already there). Push factors drive people AWAY (Clearances, poverty, unemployment)."},
{"topic": "migration", "type": "mcq", "q": "What were the Highland Clearances?", "opts": ["Landowners evicting tenants to make way for sheep", "Councils knocking down slum housing in Glasgow", "Railway companies cutting down forests for track", "The government sending Irish immigrants back home"], "ans": 0, "explain": "Many Highlanders were evicted by landlords who wanted the land for sheep (and later deer). Some were forced or assisted to emigrate."},
{"topic": "migration", "type": "mcq", "q": "Andrew Carnegie, born in Dunfermline, became famous in the USA for…", "opts": ["Inventing the telephone and selling the idea", "Becoming a general in the American Civil War", "Making steel and giving money to libraries", "Founding national parks such as Yosemite"], "ans": 2, "explain": "Carnegie built a huge steel business in Pittsburgh and gave away most of his wealth, funding thousands of libraries, including many in Scotland."},
{"topic": "migration", "type": "mcq", "q": "John Muir, born in Dunbar, is remembered in the USA for…", "opts": ["Leading the government of Australia", "Building a railway across Canada", "Running the Hudson's Bay Company's forts", "Campaigning to protect wilderness and create national parks"], "ans": 3, "explain": "Muir is called the 'father of the national parks' for his campaigns to protect places like Yosemite."},
{"topic": "migration", "type": "mcq", "q": "Andrew Fisher, born in Ayrshire, became…", "opts": ["Governor-General of India", "Prime Minister of Canada", "Prime Minister of Australia", "Prime Minister of New Zealand"], "ans": 2, "explain": "Andrew Fisher, a former Ayrshire coal miner, emigrated to Queensland and was Prime Minister of Australia three times."},
{"topic": "migration", "type": "mcq", "q": "How did the Empire help Dundee's economy?", "opts": ["It mined coal for India", "Tobacco from Virginia supplied its factories", "Raw jute from India supplied its jute mills", "It built ships for the Royal Navy only"], "ans": 2, "explain": "Dundee's jute industry depended on raw jute from India and sold sacking and cloth around the Empire."},
{"topic": "greatwar", "type": "mcq", "q": "When was conscription introduced in Britain during the First World War?", "opts": ["1918", "1916", "1914", "1915"], "ans": 1, "explain": "The Military Service Act of January 1916 introduced conscription for single men aged 18–41, later extended to married men."},
{"topic": "greatwar", "type": "mcq", "q": "What was DORA?", "opts": ["A law giving the government wide powers", "A group of volunteer nurses in France", "A code name for a German spy network", "A tank used on the Western Front in 1916"], "ans": 0, "explain": "Passed in August 1914, DORA allowed censorship, took over land, factories and transport, and cut pub opening hours."},
{"topic": "greatwar", "type": "mcq", "q": "Why were 'Pals battalions' such as McCrae's Battalion (16th Royal Scots) formed?", "opts": ["So friends and workmates could serve together", "So engineers could build tanks behind the lines", "So conscientious objectors could avoid fighting", "So prisoners of war could be guarded at home"], "ans": 0, "explain": "Pals battalions encouraged volunteering. McCrae's Battalion included Heart of Midlothian footballers. Losses hit whole communities at once."},
{"topic": "greatwar", "type": "mcq", "q": "What were conscientious objectors?", "opts": ["Women who took over men's jobs in munitions", "Soldiers who deserted because of shell shock", "Men who stayed at home because of their vital jobs", "Men who refused to fight because of their beliefs"], "ans": 3, "explain": "After 1916, objectors had to go before tribunals. Some did non-combat work; 'absolutists' who refused all war work could be imprisoned."},
{"topic": "greatwar", "type": "mcq", "q": "Which new weapon was first used by the British at the Battle of the Somme in 1916?", "opts": ["The machine gun", "Poison gas", "The aircraft", "The tank"], "ans": 3, "explain": "Tanks were first used in September 1916. Early tanks were slow and broke down often, but could cross barbed wire and trenches."},
{"topic": "greatwar", "type": "mcq", "q": "Which side first used poison gas on a large scale on the Western Front, in 1915?", "opts": ["Britain", "France", "Germany", "The USA"], "ans": 2, "explain": "Germany released chlorine gas at Ypres in April 1915. Later, phosgene and mustard gas were used. Gas masks were developed in response."},
{"topic": "greatwar", "type": "mcq", "q": "Which of these was a condition caused by standing in cold, wet trenches?", "opts": ["Scurvy", "Trench foot", "Shell shock", "Malaria"], "ans": 1, "explain": "Trench foot could lead to gangrene and amputation. Soldiers also suffered lice, rats and shell shock."},
{"topic": "greatwar", "type": "mcq", "q": "Why did the Glasgow rent strikes of 1915 happen?", "opts": ["Women demanded the right to vote", "Food rationing made meat too expensive", "Munitions workers wanted shorter hours", "Landlords raised rents while men were away fighting"], "ans": 3, "explain": "Led by women such as Mary Barbour, tenants refused to pay increased rents. The government passed the Rent Restriction Act in 1915, freezing rents."},
{"topic": "greatwar", "type": "mcq", "q": "Which law first gave some women the vote in 1918?", "opts": ["The Equal Franchise Act", "The Sex Disqualification (Removal) Act", "The Military Service Act", "The Representation of the People Act"], "ans": 3, "explain": "The 1918 Act gave the vote to women over 30 who met a property qualification, and to all men over 21. Women got the vote on equal terms with men in 1928."},
{"topic": "greatwar", "type": "mcq", "q": "Why did heavy industries such as shipbuilding decline in Scotland after the war?", "opts": ["A ban on shipbuilding by the government", "Fewer orders and more foreign competition", "A shortage of coal after the mines ran out", "Too many workers and not enough machines"], "ans": 1, "explain": "Wartime demand ended, other countries had built up their own industries, and old equipment made Scottish industry less competitive."},
{"topic": "greatwar", "type": "mcq", "q": "What was promised by the slogan 'homes fit for heroes'?", "opts": ["Free medals for every returning soldier", "Better housing for returning soldiers", "Pensions for the widows of soldiers", "Better hospitals for wounded soldiers"], "ans": 1, "explain": "Lloyd George promised better housing. A 1919 Housing Act for Scotland gave councils subsidies to build council houses, though far fewer were built than needed."},
{"topic": "greatwar", "type": "mcq", "q": "When was food rationing introduced in Britain?", "opts": ["1914", "1939", "1918", "1916"], "ans": 2, "explain": "Rationing of sugar, then meat, butter and other foods began in 1918 because of German U-boat attacks on shipping."},
{"topic": "enslaved", "type": "mcq", "q": "In the triangular trade, what was carried from Britain to West Africa?", "opts": ["Sugar, rum and molasses", "Cotton, tobacco and coffee", "Guns, cloth and alcohol", "Enslaved African people"], "ans": 2, "explain": "Leg 1: goods from Britain to West Africa, traded for captives. Leg 2 (Middle Passage): enslaved Africans to the Caribbean. Leg 3: sugar, rum, tobacco and cotton back to Britain."},
{"topic": "enslaved", "type": "mcq", "q": "What was the 'Middle Passage'?", "opts": ["The voyage taking enslaved Africans to the Caribbean", "The voyage taking British goods to West Africa", "The voyage taking sugar and rum back to Britain", "The canal route taking cotton from Liverpool to Manchester"], "ans": 0, "explain": "The Middle Passage lasted weeks. Captives were packed tightly below deck in chains; disease and death were common."},
{"topic": "enslaved", "type": "mcq", "q": "Which British port was most involved in the trade in enslaved Africans by the late 1700s?", "opts": ["Dundee", "Southampton", "Liverpool", "Aberdeen"], "ans": 2, "explain": "Liverpool, Bristol and London were the main ports. Liverpool's banks, shipbuilders and merchants grew rich from the trade."},
{"topic": "enslaved", "type": "mcq", "q": "Which crop was the most important on British Caribbean plantations?", "opts": ["Coffee", "Sugar", "Wheat", "Tea"], "ans": 1, "explain": "Sugar cane was grown, cut and boiled by enslaved people under brutal conditions. Sugar and rum made planters and merchants very wealthy."},
{"topic": "enslaved", "type": "mcq", "q": "What were slave 'factories' on the African coast?", "opts": ["Mills in Britain where cotton was spun", "Mills where sugar cane was crushed and boiled", "Coastal forts where captives were held before being shipped", "Yards where slave ships were repaired"], "ans": 2, "explain": "European traders kept captives in coastal forts ('factories') until ships arrived."},
{"topic": "enslaved", "type": "mcq", "q": "What happened on the slave ship Zong in 1781?", "opts": ["Captives took control and sailed back to Africa", "Parliament banned it from carrying captives", "Captives were thrown overboard for insurance", "Wilberforce sailed on it to collect evidence"], "ans": 2, "explain": "The Zong case shocked many people and was used by abolitionists as evidence of the trade's cruelty."},
{"topic": "enslaved", "type": "mcq", "q": "Which MP led the campaign against the trade in enslaved Africans in Parliament?", "opts": ["Olaudah Equiano", "Thomas Clarkson", "Robert Peel", "William Wilberforce"], "ans": 3, "explain": "Wilberforce spoke against the trade in Parliament from 1789 and introduced abolition bills many times. Clarkson collected evidence outside Parliament."},
{"topic": "enslaved", "type": "mcq", "q": "What did Thomas Clarkson do for the abolition campaign?", "opts": ["Wrote his life story as a freed man", "Voted for abolition as Prime Minister", "Owned and ran plantations in Jamaica", "Collected evidence such as shackles"], "ans": 3, "explain": "Clarkson travelled to ports gathering evidence and objects like chains and thumbscrews to show the public."},
{"topic": "enslaved", "type": "mcq", "q": "Why was Olaudah Equiano important to the abolition campaign?", "opts": ["He was a sea captain who gave up the trade", "His published life story described the trade first hand", "He drew the diagram of the slave ship Brookes", "He was a planter who later changed his mind"], "ans": 1, "explain": "Equiano's Interesting Narrative (1789) was a best-seller. He also spoke at meetings around Britain, including Scotland."},
{"topic": "enslaved", "type": "mcq", "q": "Which of these was an argument AGAINST abolition?", "opts": ["The trade brought jobs and wealth to Britain", "Paid workers were more efficient than enslaved ones", "The Middle Passage was cruel and killed many", "The trade went against Christian teaching"], "ans": 0, "explain": "Supporters of the trade, including the West India lobby, merchants and some MPs, argued it was vital to Britain's economy."},
{"topic": "enslaved", "type": "mcq", "q": "How did the French Revolution affect the abolition campaign in the 1790s?", "opts": ["It slowed it down, as reform seemed dangerous", "It sped it up, as Britain copied French reforms", "It had no effect, as few in Britain heard about it", "It ended it, as Britain banned the trade at once"], "ans": 0, "explain": "After 1789 and the war with France from 1793, many in Parliament feared any radical change. The revolt in Saint-Domingue (Haiti) from 1791 also increased fears."},
{"topic": "enslaved", "type": "mcq", "q": "In which year did Parliament abolish the British trade in enslaved Africans?", "opts": ["1787", "1807", "1833", "1792"], "ans": 1, "explain": "The Slave Trade Act was passed in 1807. Slavery itself continued in the British Empire until the 1830s."},
{"topic": "changing", "type": "mcq", "q": "Which disease, spread by dirty water, caused major epidemics in British cities in the 1830s–1850s?", "opts": ["Measles", "Smallpox", "Cholera", "Tuberculosis"], "ans": 2, "explain": "Cholera spread through water contaminated by sewage. In 1854 John Snow linked an outbreak in London to a single water pump."},
{"topic": "changing", "type": "mcq", "q": "How did Glasgow improve its water supply in 1859?", "opts": ["Piping clean water from Loch Katrine", "Piping clean water from Loch Lomond", "Boiling water taken from the River Clyde", "Building new wells in every city street"], "ans": 0, "explain": "Clean piped water from Loch Katrine greatly reduced cholera in Glasgow."},
{"topic": "changing", "type": "mcq", "q": "James Young Simpson of Edinburgh is known for introducing…", "opts": ["Carbolic acid as an antiseptic", "Chloroform as an anaesthetic", "Vaccination against smallpox", "X-rays to find broken bones"], "ans": 1, "explain": "Simpson used chloroform as an anaesthetic in 1847, making surgery less painful. Joseph Lister (in Glasgow) introduced antiseptics in the 1860s."},
{"topic": "changing", "type": "mcq", "q": "What did the Factory Act of 1833 do?", "opts": ["Gave the vote to working-class men in towns", "Banned women and girls from working underground", "Banned children under 9 from mills and sent in inspectors", "Gave factory workers an eight-hour day"], "ans": 2, "explain": "The 1833 Act limited children's hours and appointed factory inspectors to enforce the law."},
{"topic": "changing", "type": "mcq", "q": "What did the Mines Act of 1842 do?", "opts": ["Gave every miner an eight-hour day and a pension", "Put every coal mine in Britain under state control", "Banned women and young boys from working underground", "Made every mine owner use the Davy safety lamp"], "ans": 2, "explain": "A report with shocking pictures of women and children working underground led to the 1842 Mines Act."},
{"topic": "changing", "type": "mcq", "q": "Which was a major result of railways being built?", "opts": ["Greater use of canals and stagecoaches", "Faster, cheaper travel and transport", "Fewer day trips to the seaside", "Less fresh food in towns and cities"], "ans": 1, "explain": "Railways moved goods and people quickly, brought fresh food and newspapers, created day trips, and led to the decline of canals and stagecoaches."},
{"topic": "changing", "type": "mcq", "q": "Why did canals decline in the second half of the 1800s?", "opts": ["Parliament banned them from carrying goods", "Coal could no longer be moved safely by water", "Railways were faster and reached more places", "They froze solid for most of every winter"], "ans": 2, "explain": "Railways could carry goods much faster and over hills. Many canal companies were bought by railway companies."},
{"topic": "changing", "type": "mcq", "q": "What happened at Peterloo in Manchester in 1819?", "opts": ["The first passenger railway opened", "Chartists presented a huge petition", "The Great Reform Act was passed", "Cavalry charged a peaceful crowd, killing several people"], "ans": 3, "explain": "A huge crowd met to hear Henry Hunt speak about reform. Soldiers charged, and several people were killed and hundreds injured."},
{"topic": "changing", "type": "mcq", "q": "Which of these was one of the six points of the People's Charter?", "opts": ["An end to the monarchy", "A secret ballot", "Free school meals", "Votes for women"], "ans": 1, "explain": "The six points: vote for all men over 21, secret ballot, no property qualification for MPs, payment of MPs, equal constituencies, annual parliaments."},
{"topic": "changing", "type": "mcq", "q": "Which group gained the vote through the 1867 Reform Act?", "opts": ["All women over the age of 30", "Farm workers in the countryside", "All men over the age of 21", "Many working-class men in towns"], "ans": 3, "explain": "The 1832 Act mainly gave the vote to middle-class men. 1867 added many urban working-class men. 1884 extended this to men in the countryside."},
{"topic": "changing", "type": "mcq", "q": "Which Act introduced voting by secret ballot in 1872?", "opts": ["The Reform Act", "The Ballot Act", "The Factory Act", "The Public Health Act"], "ans": 1, "explain": "Before 1872 voting was public, so voters could be bribed or bullied. The Ballot Act made it secret."},
{"topic": "modern", "type": "mcq", "q": "Which two men carried out surveys of poverty around 1900?", "opts": ["David Lloyd George and Winston Churchill", "Aneurin Bevan and Edwin Chadwick", "William Beveridge and Clement Attlee", "Charles Booth and Seebohm Rowntree"], "ans": 3, "explain": "Booth (London) and Rowntree (York) found that almost a third of people lived in poverty, often through no fault of their own — challenging the idea of 'self-help'."},
{"topic": "modern", "type": "mcq", "q": "Before the Liberal reforms, what was the 'self-help' attitude to poverty?", "opts": ["Poor people were to blame for their own poverty", "The government should look after poor people", "Employers caused poverty by paying low wages", "Charities should be banned from helping poor people"], "ans": 0, "explain": "Many Victorians believed poverty was caused by laziness or drink. The surveys of Booth and Rowntree helped change this."},
{"topic": "modern", "type": "mcq", "q": "When were old age pensions introduced by the Liberal government?", "opts": ["1908", "1906", "1911", "1948"], "ans": 0, "explain": "The Old Age Pensions Act 1908 gave a small weekly pension (up to 5 shillings) to people over 70 on low incomes, paid from January 1909."},
{"topic": "modern", "type": "mcq", "q": "Why was the 1908 Children's Act called the 'Children's Charter'?", "opts": ["It made school free for the first time", "It gave children many legal protections", "It gave children the right to vote at 16", "It gave every child a weekly allowance"], "ans": 1, "explain": "It made cruelty to children a crime, set up juvenile courts and stopped children being sent to adult prisons."},
{"topic": "modern", "type": "mcq", "q": "What did the National Insurance Act of 1911 provide?", "opts": ["Free healthcare for every family", "Free meals for every school pupil", "Pensions for everyone over the age of 60", "Sickness benefit for many workers on lower incomes"], "ans": 3, "explain": "Part 1 (health) covered workers on lower incomes, paid for by worker, employer and state. Part 2 (unemployment) covered certain trades such as shipbuilding and construction. Families weren't covered."},
{"topic": "modern", "type": "mcq", "q": "What were labour exchanges (1909)?", "opts": ["Places where unemployed people could find jobs", "Offices where trade unions met with employers", "Places where poor people had to live and work", "Banks where workers could save part of their pay"], "ans": 0, "explain": "Labour exchanges helped unemployed people find work."},
{"topic": "modern", "type": "mcq", "q": "How did evacuation in 1939 change attitudes to poverty?", "opts": ["It showed better-off families how poor some children were", "It had no effect, as few children left the cities", "It convinced most people that poverty was caused by laziness", "It ended poverty, as city children stayed in the country"], "ans": 0, "explain": "City children arriving in the countryside showed signs of poverty, poor health and poor clothing, which shocked many hosts."},
{"topic": "modern", "type": "mcq", "q": "Which of these was one of Beveridge's 'Five Giants'?", "opts": ["Crime", "Squalor", "Violence", "Greed"], "ans": 1, "explain": "The Beveridge Report (1942) named Want, Disease, Ignorance, Squalor and Idleness."},
{"topic": "modern", "type": "mcq", "q": "Which Labour minister set up the National Health Service in 1948?", "opts": ["Clement Attlee", "Lloyd George", "Aneurin Bevan", "William Beveridge"], "ans": 2, "explain": "Bevan was Minister of Health. The NHS began in July 1948, free at the point of use. Attlee was Prime Minister."},
{"topic": "modern", "type": "mcq", "q": "Which 'giant' were new council houses, prefabs and new towns meant to tackle?", "opts": ["Disease", "Idleness", "Squalor", "Ignorance"], "ans": 2, "explain": "Squalor = poor housing. Labour built council houses and prefabs, and new towns such as East Kilbride."},
{"topic": "modern", "type": "mcq", "q": "What was nationalisation?", "opts": ["The government taking over major industries such as coal", "The government selling industries to companies", "The government giving every worker a pension", "The government building new towns for workers"], "ans": 0, "explain": "Labour nationalised industries including coal, railways and the Bank of England, partly to protect jobs (tackling idleness)."},
{"topic": "nazi", "type": "mcq", "q": "Which clause of the Treaty of Versailles made Germany accept blame for the war?", "opts": ["The war guilt clause", "The reparations clause", "The Enabling Act", "Article 48"], "ans": 0, "explain": "Germans hated the 'war guilt' clause (Article 231). They called the treaty a 'diktat' — a dictated peace."},
{"topic": "nazi", "type": "mcq", "q": "Under the Treaty of Versailles, how large could the German army be?", "opts": ["100 000 men", "No army at all", "500 000 men", "1 million men"], "ans": 0, "explain": "The army was limited to 100 000, conscription was banned, Germany could have no air force, and the Rhineland was demilitarised."},
{"topic": "nazi", "type": "mcq", "q": "Who led the Spartacist Revolt in January 1919?", "opts": ["Adolf Hitler and Ernst Röhm", "Paul von Hindenburg and Erich Ludendorff", "Friedrich Ebert and Gustav Noske", "Rosa Luxemburg and Karl Liebknecht"], "ans": 3, "explain": "The left-wing Spartacists tried to start a communist revolution in Berlin. The government used the Freikorps to crush them."},
{"topic": "nazi", "type": "mcq", "q": "What caused hyperinflation in Germany in 1923?", "opts": ["The Wall Street Crash ended US loans", "The Nazis took control of the banks", "Germany gained too much land in the west", "The government printed money after the Ruhr was occupied"], "ans": 3, "explain": "When Germany fell behind on reparations, France and Belgium occupied the Ruhr. Workers went on strike, and the government printed money to pay them, making it worthless."},
{"topic": "nazi", "type": "mcq", "q": "What happened in the Beer Hall Putsch of November 1923?", "opts": ["The Reichstag building was burned down", "Hitler was made Chancellor of Germany", "Hitler tried to seize power and failed", "The Nazis won the most seats in an election"], "ans": 2, "explain": "The putsch failed. Hitler was put on trial, given a short prison sentence, and wrote Mein Kampf in prison. Afterwards he aimed to win power through elections."},
{"topic": "nazi", "type": "mcq", "q": "How did the Great Depression help the Nazis?", "opts": ["It ended the Treaty of Versailles and reparations", "Rising wages made people trust the Nazis' plans", "It made the Communist Party lose all its voters", "Unemployment made people turn to extreme parties"], "ans": 3, "explain": "After 1929 unemployment soared to around 6 million. Hitler promised work and bread, and Nazi votes rose sharply."},
{"topic": "nazi", "type": "mcq", "q": "When was Hitler appointed Chancellor?", "opts": ["November 1923", "September 1939", "August 1934", "January 1933"], "ans": 3, "explain": "President Hindenburg appointed Hitler Chancellor on 30 January 1933."},
{"topic": "nazi", "type": "mcq", "q": "How did the Nazis use the Reichstag fire of February 1933?", "opts": ["As a reason to arrest communists and opponents", "As a reason to go to war against Poland", "As a reason to cancel the March 1933 election", "As a reason to remove Röhm and the other SA leaders"], "ans": 0, "explain": "A Dutch communist was arrested. Hitler persuaded Hindenburg to sign an emergency decree suspending civil rights, and thousands of communists were arrested."},
{"topic": "nazi", "type": "mcq", "q": "What did the Enabling Act of 1933 do?", "opts": ["Let Hitler make laws without the Reichstag", "Made Hindenburg the Führer of Germany", "Stopped Germany paying any more reparations", "Made every German boy join the Hitler Youth"], "ans": 0, "explain": "The Enabling Act gave Hitler the power to pass laws for four years without the Reichstag's approval — the basis of his dictatorship."},
{"topic": "nazi", "type": "mcq", "q": "What was the Night of the Long Knives (June 1934)?", "opts": ["Communists tried to seize power in Berlin", "Nazis attacked Jewish shops and synagogues", "A fire destroyed the Reichstag building", "Hitler had Röhm and other SA leaders killed"], "ans": 3, "explain": "Hitler removed the SA leadership, which worried the army and big business. After President Hindenburg died in August 1934, the army swore an oath of loyalty to Hitler."},
{"topic": "nazi", "type": "mcq", "q": "What were the Nuremberg Laws of 1935?", "opts": ["Laws that took away Jewish people's citizenship", "Laws that set up work schemes to build autobahns", "Laws that gave married couples loans for children", "Laws that made every boy join the Hitler Youth"], "ans": 0, "explain": "The Nuremberg Laws were a major step in the persecution of Jews. Kristallnacht followed in November 1938."},
{"topic": "nazi", "type": "mcq", "q": "Which church group led by Pastor Martin Niemöller opposed Nazi control of the churches?", "opts": ["The Reich Church", "The Edelweiss Pirates", "The German Faith Movement", "The Confessional Church"], "ans": 3, "explain": "Niemöller was sent to a concentration camp. Other opposition came from socialists, communists and some young people."},
{"topic": "nazi", "type": "mcq", "q": "Nazi policy said women's lives should focus on 'Kinder, Küche, Kirche'. What does this mean?", "opts": ["Work, family, nation", "Children, kitchen, church", "Children, school, state", "Kindness, cooking, cleaning"], "ans": 1, "explain": "Women were encouraged to stay at home and have children. Loans were given to married couples, and medals were awarded to mothers of large families."},
{"topic": "civilrights", "type": "mcq", "q": "Through which famous immigration station did millions of immigrants enter the USA?", "opts": ["Alcatraz", "Ellis Island", "Pearl Harbor", "Plymouth Rock"], "ans": 1, "explain": "Ellis Island in New York harbour processed millions of immigrants, including many 'new immigrants' from southern and eastern Europe."},
{"topic": "civilrights", "type": "mcq", "q": "What did the Immigration Act of 1924 do?", "opts": ["Gave the vote to every new immigrant", "Opened the door to more immigrants", "Set strict quotas that cut immigration from southern Europe", "Banned the Ku Klux Klan in every state"], "ans": 2, "explain": "Quotas closed the 'Open Door'. Fear of communism (the Red Scare) and dislike of 'new immigrants' were reasons for the change."},
{"topic": "civilrights", "type": "mcq", "q": "What were 'Jim Crow' laws?", "opts": ["Laws that segregated Black and white Americans", "Laws that gave Black Americans equal rights", "Laws that stopped immigration from Europe", "Laws that made lynching a crime in every state"], "ans": 0, "explain": "Jim Crow laws separated schools, transport, restaurants and more. An 1896 Supreme Court case (Plessy v Ferguson) said 'separate but equal' was allowed."},
{"topic": "civilrights", "type": "mcq", "q": "Which organisation used violence and terror against Black Americans and grew hugely in the 1920s?", "opts": ["The NAACP", "The Black Panthers", "The Nation of Islam", "The Ku Klux Klan"], "ans": 3, "explain": "The KKK used lynching, beatings and burnings to terrorise Black Americans and others."},
{"topic": "civilrights", "type": "mcq", "q": "Why did many Black Americans move to northern cities (the Great Migration)?", "opts": ["To live in cities that had no racism", "To claim cheap farmland from the government", "To join the army and fight in Europe", "To escape Jim Crow laws and find work"], "ans": 3, "explain": "Many moved north for work and to escape Southern racism, but often faced discrimination and poor housing in northern ghettos."},
{"topic": "civilrights", "type": "mcq", "q": "What did the Supreme Court decide in Brown v Board of Education of Topeka (1954)?", "opts": ["Black Americans had no right to vote", "Segregated buses had to be kept in the South", "Separate but equal schools were fair", "Segregated schools were unconstitutional"], "ans": 3, "explain": "The ruling overturned 'separate but equal' in schools, but many Southern states resisted."},
{"topic": "civilrights", "type": "mcq", "q": "What started the Montgomery Bus Boycott in December 1955?", "opts": ["Martin Luther King was assassinated", "Rosa Parks was arrested for refusing to give up her seat", "Freedom Riders were attacked on a bus", "A Black student was kept out of school"], "ans": 1, "explain": "Black residents boycotted the buses for over a year. Martin Luther King became a national leader, and the Supreme Court ruled bus segregation unconstitutional."},
{"topic": "civilrights", "type": "mcq", "q": "What happened at Little Rock, Arkansas, in 1957?", "opts": ["Rosa Parks was arrested for refusing to move seat", "Students held a sit-in at a whites-only counter", "The Black Panthers were founded by two students", "Troops protected nine Black students at a school"], "ans": 3, "explain": "Governor Faubus used the National Guard to block the students. President Eisenhower sent federal troops to enforce the law."},
{"topic": "civilrights", "type": "mcq", "q": "What were sit-ins, such as at Greensboro in 1960?", "opts": ["Strikes by workers in northern factories", "Protests at whites-only lunch counters", "Armed patrols by the Black Panthers", "Bus journeys through the southern states"], "ans": 1, "explain": "Sit-ins spread across the South and led to many lunch counters being desegregated."},
{"topic": "civilrights", "type": "mcq", "q": "Why were the Freedom Rides of 1961 important?", "opts": ["They were led by Malcolm X across the South", "Attacks on riders gained national attention", "They were the first boycott of segregated buses", "They ended the Jim Crow laws within a week"], "ans": 1, "explain": "Mixed groups rode buses into the South to test desegregation rulings. Violent attacks were seen nationwide."},
{"topic": "civilrights", "type": "mcq", "q": "Why did the 1963 Birmingham campaign shock many Americans?", "opts": ["TV showed police officers joining the protesters' march", "TV showed police using dogs and hoses on protesters", "TV showed protesters burning down the city centre", "TV showed Martin Luther King being shot at a rally"], "ans": 1, "explain": "Police chief 'Bull' Connor's tactics were broadcast nationally, building support for a Civil Rights Act."},
{"topic": "civilrights", "type": "mcq", "q": "Which law followed the 1965 Selma marches?", "opts": ["The Civil Rights Act of 1964", "The Nuremberg Laws", "The Voting Rights Act", "The Immigration Act"], "ans": 2, "explain": "The violence of 'Bloody Sunday' at Selma helped pass the Voting Rights Act, which banned literacy tests and other barriers to Black voting."},
{"topic": "civilrights", "type": "mcq", "q": "Which leader belonged to the Nation of Islam and argued for Black separatism before leaving it in 1964?", "opts": ["Malcolm X", "Martin Luther King", "Stokely Carmichael", "Rosa Parks"], "ans": 0, "explain": "Malcolm X criticised non-violence and integration. He was assassinated in February 1965."},
{"topic": "civilrights", "type": "mcq", "q": "Which group, founded in 1966, ran armed patrols and community programmes such as free breakfasts?", "opts": ["The NAACP", "The SCLC", "The Nation of Islam", "The Black Panthers"], "ans": 3, "explain": "Founded by Huey Newton and Bobby Seale in Oakland, California."},
{"topic": "redflag", "type": "mcq", "q": "What type of government did Tsar Nicholas II run?", "opts": ["A constitutional monarchy with a strong parliament", "An autocracy — the Tsar had complete power", "A democracy", "A communist state"], "ans": 1, "explain": "The Tsar ruled with the support of the army, the Okhrana (secret police), the Orthodox Church and the nobility."},
{"topic": "redflag", "type": "mcq", "q": "What was Russification?", "opts": ["Making minorities use Russian language and culture", "Bringing in machines from Britain and Germany", "Building railways to link Russia's main cities", "Giving land owned by nobles to Russian peasants"], "ans": 0, "explain": "Poles, Finns, Ukrainians and others resented Russification, which created opposition to the Tsar."},
{"topic": "redflag", "type": "mcq", "q": "What happened on 'Bloody Sunday' in January 1905?", "opts": ["The Bolsheviks seized power in Petrograd", "Rasputin was murdered by nobles", "Troops fired on a peaceful march to the Winter Palace", "The Tsar gave up his throne"], "ans": 2, "explain": "Marchers led by Father Gapon wanted to petition the Tsar. Hundreds were killed, damaging the Tsar's image as the 'Little Father'."},
{"topic": "redflag", "type": "mcq", "q": "Which defeat in war helped cause the 1905 Revolution?", "opts": ["Defeat by Germany", "Defeat by Britain", "Defeat by Austria", "Defeat by Japan"], "ans": 3, "explain": "Defeat in the Russo-Japanese War (1904–05) humiliated the government and added to unrest."},
{"topic": "redflag", "type": "mcq", "q": "What did the October Manifesto of 1905 promise?", "opts": ["An elected parliament and civil rights", "An end to the rule of the Romanov family", "Peace, bread and land for the people", "Free land for every peasant family"], "ans": 0, "explain": "It split the opposition. In practice the Tsar kept most of his power and dissolved Dumas he didn't like."},
{"topic": "redflag", "type": "mcq", "q": "What did Stolypin's land reforms aim to do?", "opts": ["Stop peasants from owning their own land", "Join small farms into large collectives", "Create richer peasants loyal to the Tsar", "Give all peasant land back to the nobles"], "ans": 2, "explain": "Stolypin's 'wager on the strong' helped some peasants, while he also crushed opposition harshly. He was assassinated in 1911."},
{"topic": "redflag", "type": "mcq", "q": "Why did the Tsar's decision to take personal command of the army in 1915 weaken him?", "opts": ["He refused to leave the Winter Palace", "He made peace with Germany too early", "He was blamed for the army's defeats at the front", "He won battles but lost his generals"], "ans": 2, "explain": "Defeats were now his fault, and the unpopular Tsarina (German-born) and Rasputin's influence damaged the government further."},
{"topic": "redflag", "type": "mcq", "q": "What sparked the February Revolution of 1917?", "opts": ["General Kornilov's march on Petrograd", "Strikes and bread protests in Petrograd", "The return of Lenin from Switzerland", "The storming of the Winter Palace"], "ans": 1, "explain": "Food and fuel shortages led to strikes and demonstrations. When soldiers mutinied and joined them, the Tsar abdicated."},
{"topic": "redflag", "type": "mcq", "q": "Why did the Provisional Government become unpopular?", "opts": ["It brought the Tsar back as head of state", "It gave the nobles' land to the peasants too soon", "It made peace with Germany and lost land", "It stayed in the war and delayed land reform"], "ans": 3, "explain": "Kerensky's summer offensive failed, land was not redistributed, and shortages continued. It shared power with the Petrograd Soviet."},
{"topic": "redflag", "type": "mcq", "q": "What were Lenin's April Theses slogans?", "opts": ["'Peace, Bread, Land' and 'All power to the Soviets'", "'Kinder, Küche, Kirche' and 'One people, one leader'", "'Homes fit for heroes' and 'Votes for every worker'", "'Liberty, Equality, Fraternity' and 'Long live the Tsar'"], "ans": 0, "explain": "Lenin promised to end the war, feed the people and give land to the peasants, which won growing support."},
{"topic": "redflag", "type": "mcq", "q": "Who organised the Bolshevik seizure of power in October 1917?", "opts": ["Leon Trotsky", "Alexander Kerensky", "General Kornilov", "Grigori Rasputin"], "ans": 0, "explain": "Trotsky planned the takeover of key points in Petrograd, ending with the capture of the Winter Palace."},
{"topic": "redflag", "type": "mcq", "q": "Which was a reason the Reds won the Civil War (1918–21)?", "opts": ["They were led by the Tsar until the war was over", "They were the only side with help from abroad", "They had no army, so they avoided major battles", "They held the main industrial areas and railways"], "ans": 3, "explain": "The Reds held Moscow and Petrograd, factories and railways, and had Trotsky's disciplined Red Army. The Whites were divided and spread out."},
{"topic": "skills", "type": "fillin", "q": "In a 'To what extent' answer, you must finish with a reasoned _____.", "ans": "conclusion", "explain": "Your conclusion must make a judgement on the factor in the question compared with the others, with a reason."},
{"topic": "migration", "type": "fillin", "q": "The Protestant organisation brought to Scotland by some Irish immigrants was the _____ Order.", "ans": "Orange", "explain": "Orange lodges celebrated Protestant identity; tensions with Irish Catholics contributed to sectarianism."},
{"topic": "greatwar", "type": "fillin", "q": "Dr Elsie _____ set up the Scottish Women's Hospitals, which served overseas during the war.", "ans": "Inglis", "explain": "The War Office rejected her offer, so the hospitals served with France, Serbia and Russia."},
{"topic": "enslaved", "type": "fillin", "q": "The famous medallion asking 'Am I not a man and a _____?' was used by abolitionists.", "ans": "brother", "explain": "Josiah Wedgwood produced the medallion. Other methods included petitions, a sugar boycott, public meetings and the Brookes ship diagram."},
{"topic": "changing", "type": "fillin", "q": "The 1832 Reform Act is often called the _____ Reform Act.", "ans": "Great", "explain": "It removed many 'rotten boroughs' and gave the vote to more middle-class men, but most working men still couldn't vote."},
{"topic": "modern", "type": "fillin", "q": "The Beveridge Report named five 'giants': Want, Disease, Ignorance, Squalor and _____.", "ans": "Idleness", "explain": "Idleness = unemployment. Labour's reforms after 1945 aimed to tackle all five."},
{"topic": "nazi", "type": "fillin", "q": "The Nazi secret police was called the _____.", "ans": "Gestapo", "explain": "The Gestapo, SS and concentration camps were used to intimidate and control the population."},
{"topic": "civilrights", "type": "fillin", "q": "The Supreme Court principle that allowed segregation was 'separate but _____'.", "ans": "equal", "explain": "It was overturned for schools by Brown v Board of Education (1954)."},
{"topic": "redflag", "type": "fillin", "q": "The Bolshevik secret police set up in December 1917 was called the _____.", "ans": "Cheka", "explain": "The Cheka carried out the Red Terror against opponents during the Civil War."}
];
const SHEETS=[
 {
  "title": "Exam skills worksheet",
  "icon": "📝",
  "keyAreas": "<strong>📋 Question types:</strong> Describe · Explain · How fully · Compare · Evaluate usefulness · To what extent",
  "sections": [
   {
    "head": "Section A — Know the marks",
    "qs": [
     {
      "kind": "blanks",
      "label": "Q1 · Fill in the Blanks",
      "text": "How many marks is each question type worth?",
      "reveal": "<strong>✓</strong> Describe <strong>4</strong> · Explain <strong>6</strong> · To what extent <strong>9</strong>",
      "body": "Describe <input class=\"eq-in\" id=\"hq1a\" placeholder=\"?\"/> · Explain <input class=\"eq-in\" id=\"hq1b\" placeholder=\"?\"/> · To what extent <input class=\"eq-in\" id=\"hq1c\" placeholder=\"?\"/>",
      "ids": [
       "hq1a",
       "hq1b",
       "hq1c"
      ],
      "answers": [
       "4",
       "6",
       "9"
      ]
     },
     {
      "kind": "mcq",
      "label": "Q2 · Multiple Choice",
      "text": "Which is the best start to a COMPARE answer?",
      "reveal": "<strong>✓ A.</strong> It compares the two sources directly on the same point.",
      "opts": [
       [
        "Source B says the war was a disaster and Source C agrees, saying it caused huge losses.",
        true
       ],
       [
        "Source B is a diary written in 1916.",
        false
       ],
       [
        "Source C says lots of men died.",
        false
       ],
       [
        "Both sources are useful.",
        false
       ]
      ]
     }
    ]
   },
   {
    "head": "Section B — Write it",
    "qs": [
     {
      "kind": "written",
      "label": "Q3 · Explain (6 marks)",
      "text": "Choose an event from your option. Write three linked reasons why it happened, using 'because' or 'this meant that'.",
      "reveal": "<strong>✓ Check your answer:</strong><br/>• Each reason is accurate and relevant.<br/>• Each one is linked to the question, not just described.<br/>• For the full 6 marks you need six developed reasons.",
      "placeholder": "Reason 1… because…",
      "tall": true
     }
    ]
   }
  ]
 },
 {
  "title": "Scottish: Era of the Great War worksheet",
  "icon": "🪖",
  "keyAreas": "<strong>📋 Key issues:</strong> Western Front · Society &amp; culture · Industry &amp; economy · Politics",
  "sections": [
   {
    "head": "Section A — Knowledge",
    "qs": [
     {
      "kind": "mcq",
      "label": "Q1 · Multiple Choice",
      "text": "Which of these did DORA allow the government to do?",
      "reveal": "<strong>✓ A.</strong> DORA allowed censorship, control of land and factories, and shorter pub hours.",
      "opts": [
       [
        "Censor newspapers",
        true
       ],
       [
        "Give women the vote",
        false
       ],
       [
        "Introduce conscription",
        false
       ],
       [
        "Build council houses",
        false
       ]
      ]
     },
     {
      "kind": "written",
      "label": "Q2 · Describe (4 marks)",
      "text": "Describe the part women played in the war effort in Scotland.",
      "reveal": "<strong>✓ Possible points:</strong><br/>• Munitions work, e.g. at Gretna's HM Factory<br/>• Tram and bus conductors, office and factory jobs<br/>• Nursing, e.g. Elsie Inglis's Scottish Women's Hospitals<br/>• Women's Land Army / farm work<br/>• Leading the 1915 Glasgow rent strikes",
      "placeholder": "Four detailed points…",
      "tall": true
     }
    ]
   },
   {
    "head": "Section B — Extended",
    "qs": [
     {
      "kind": "written",
      "label": "Q3 · Explain (6 marks)",
      "text": "Explain the reasons why women gained the vote in 1918.",
      "reveal": "<strong>✓ Possible reasons:</strong><br/>• Women's war work changed attitudes to them<br/>• Pre-war campaigns by suffragists (NUWSS) and suffragettes (WSPU)<br/>• The suffragettes stopped militant action during the war, earning respect<br/>• A new electoral law was needed anyway so soldiers could vote<br/>• Other countries had given women the vote<br/>• Politicians feared suffragette violence might return after the war",
      "placeholder": "Six linked reasons…",
      "tall": true
     }
    ]
   }
  ]
 },
 {
  "title": "European & World: Hitler and Nazi Germany worksheet",
  "icon": "🇩🇪",
  "keyAreas": "<strong>📋 Key issues:</strong> Weimar Germany · Nazi rise to power · Nazi control · Social &amp; economic policies",
  "sections": [
   {
    "head": "Section A — Knowledge",
    "qs": [
     {
      "kind": "blanks",
      "label": "Q1 · Fill in the Blanks",
      "text": "Complete the timeline:",
      "reveal": "<strong>✓</strong> Hitler became Chancellor in <strong>1933</strong>. The Night of the Long Knives was in <strong>1934</strong>. The Nuremberg Laws were passed in <strong>1935</strong>.",
      "body": "Hitler became Chancellor in <input class=\"eq-in\" id=\"hq7a\" placeholder=\"????\"/>. The Night of the Long Knives was in <input class=\"eq-in\" id=\"hq7b\" placeholder=\"????\"/>. The Nuremberg Laws were passed in <input class=\"eq-in\" id=\"hq7c\" placeholder=\"????\"/>.",
      "ids": [
       "hq7a",
       "hq7b",
       "hq7c"
      ],
      "answers": [
       "1933",
       "1934",
       "1935"
      ]
     }
    ]
   },
   {
    "head": "Section B — Extended",
    "qs": [
     {
      "kind": "written",
      "label": "Q2 · To what extent (9 marks)",
      "text": "To what extent was the Great Depression the main reason the Nazis came to power in 1933?",
      "reveal": "<strong>✓ Plan:</strong><br/>• <strong>Intro:</strong> several factors helped the Nazis.<br/>• <strong>Depression:</strong> ~6 million unemployed; people turned to extremes; Nazi votes rose.<br/>• <strong>Other factors:</strong> weakness of Weimar (coalitions, Article 48); resentment of Versailles; Nazi propaganda and Hitler's appeal; fear of communism; backroom deals (von Papen, Hindenburg).<br/>• <strong>Conclusion:</strong> a clear judgement, e.g. 'The Depression was the most important factor because…', supported with a reason.",
      "placeholder": "Introduction… factor in the question… other factors… conclusion",
      "tall": true
     }
    ]
   }
  ]
 }
];
const FACTS=[
 {
  "h": "📝 Question types",
  "cards": [
   [
    "Describe (4 marks)",
    "Four accurate, detailed points of knowledge"
   ],
   [
    "Explain (6 marks)",
    "Six reasons, each linked to the event"
   ],
   [
    "How fully (6 marks)",
    "Points from the source + recalled knowledge it leaves out + a judgement"
   ],
   [
    "Compare (4 marks)",
    "Direct comparisons between two sources (overall and detailed)"
   ],
   [
    "Evaluate usefulness (5 marks)",
    "Origin/purpose · content · what's missing<br/>From 2027: author comments must be specific to the source"
   ],
   [
    "To what extent (9 marks)",
    "Introduction · factor in question · other factors · conclusion with reason"
   ]
  ]
 },
 {
  "h": "🏴 Scottish dates",
  "cards": [
   [
    "1845",
    "Start of the potato famine in Ireland — mass Irish migration to Scotland"
   ],
   [
    "1915",
    "Glasgow rent strikes → Rent Restriction Act"
   ],
   [
    "1916",
    "Conscription (Military Service Act)"
   ],
   [
    "1918",
    "Representation of the People Act: women over 30 (with property) and all men over 21 get the vote"
   ],
   [
    "1928",
    "Women get the vote on equal terms with men (21)"
   ]
  ]
 },
 {
  "h": "🇬🇧 British dates",
  "cards": [
   [
    "1807",
    "Parliament abolishes the British trade in enslaved Africans"
   ],
   [
    "1819 · 1832 · 1867 · 1884",
    "Peterloo · Great Reform Act · 2nd Reform Act · 3rd Reform Act"
   ],
   [
    "1833 · 1842",
    "Factory Act · Mines Act"
   ],
   [
    "1908 · 1911",
    "Old Age Pensions & Children's Act · National Insurance Act"
   ],
   [
    "1942 · 1948",
    "Beveridge Report · NHS begins"
   ]
  ]
 },
 {
  "h": "🌍 European & World dates",
  "cards": [
   [
    "1919 · 1923",
    "Treaty of Versailles & Spartacist Revolt · Hyperinflation & Beer Hall Putsch"
   ],
   [
    "1933 · 1934 · 1935",
    "Hitler Chancellor, Reichstag fire, Enabling Act · Night of the Long Knives · Nuremberg Laws"
   ],
   [
    "1905 · 1917 · 1918–21",
    "Bloody Sunday & 1905 Revolution · February & October Revolutions · Russian Civil War"
   ],
   [
    "1954 · 1955 · 1957",
    "Brown v Board · Montgomery Bus Boycott · Little Rock"
   ],
   [
    "1963 · 1964 · 1965",
    "Birmingham & March on Washington · Civil Rights Act · Selma & Voting Rights Act"
   ]
  ]
 }
];
const MOCK_INTRO="Two practice sets of 25 knowledge questions, 1 mark each, a fresh set every attempt. Use Topics to practise only the options your class studies.<br/><strong>The real exam:</strong> one question paper, 80 marks in 2 hours 20 minutes. Answer one part from each section: Scottish (25 marks), British (26 marks), European &amp; World (29 marks). There is also an assignment worth 20 marks, written up in 1 hour with a resource sheet.";
const MOCK_PAPERS=[
 {
  "key": "paper1",
  "title": "Practice set 1 — Mixed questions",
  "short": "Set 1",
  "desc": "25 questions · 30 minutes · all options",
  "n": 25,
  "mins": 30
 },
 {
  "key": "paper2",
  "title": "Practice set 2 — Mixed questions",
  "short": "Set 2",
  "desc": "25 questions · 40 minutes · all options",
  "n": 25,
  "mins": 40
 }
];
const MOCK_GRADES=[
 {
  "min": 70,
  "grade": "A",
  "msg": "Outstanding! An A-grade performance."
 },
 {
  "min": 60,
  "grade": "B",
  "msg": "Well done! Review the questions you dropped to push for an A."
 },
 {
  "min": 50,
  "grade": "C",
  "msg": "Good effort! Target your weakest topics to move up."
 },
 {
  "min": 40,
  "grade": "D",
  "msg": "Keep revising — use Smart Mix to work on the topics you found hardest."
 },
 {
  "min": 0,
  "grade": "No Award",
  "msg": "Don't give up! Review your answers, then try again."
 }
];
const EXAM_TIPS=[
 [
  "📝",
  "<strong>Know the question types</strong> — Describe (4), Explain (6), How fully (6), Compare (4), Evaluate usefulness (5) and To what extent (9)."
 ],
 [
  "🔍",
  "<strong>Explain = give reasons</strong> — link each point to the question with 'this meant that…' or 'because…'. Describing alone won't get the marks."
 ],
 [
  "⚖️",
  "<strong>9-mark 'To what extent'</strong> — write an introduction, cover the factor in the question AND other factors, then a conclusion that makes a judgement with a reason."
 ],
 [
  "📜",
  "<strong>Evaluate usefulness</strong> — comment on who wrote it, when, what type of source, why it was written, what it says, and what it misses out. <strong>New for 2027:</strong> comments on the author must be specific to that source; generic comments get no marks."
 ],
 [
  "🔁",
  "<strong>Compare</strong> — make direct comparisons: 'Source B says… and Source C agrees, saying…'. Don't describe each source separately."
 ],
 [
  "➕",
  "<strong>How fully</strong> — use the relevant points in the source, then add recalled knowledge that it misses out, and make a judgement."
 ],
 [
  "⏱",
  "<strong>Manage your time</strong> — 2 hours 20 minutes for 80 marks is about 1¾ minutes a mark. Don't spend too long on your favourite section."
 ]
];
const LINKS=[
 [
  "https://www.sqa.org.uk/sqa/47447.html",
  "SQA — Nat 5 History",
  "Official past papers, marking instructions and course specification"
 ],
 [
  "https://www.bbc.co.uk/bitesize/subjects/z2phvcw",
  "BBC Bitesize — Nat 5 History",
  "Notes and tests for each option"
 ],
 [
  "https://scholar.hw.ac.uk",
  "SCHOLAR (Heriot-Watt)",
  "Online course material used by many Scottish schools"
 ],
 [
  "https://www.understandingstandards.org.uk/Subjects/History",
  "Understanding Standards",
  "SQA exemplar answers and marking guidance"
 ]
];
const ABOUT="Covers the exam skills and the eight most popular SQA Nat 5 History options (named in the 2026 SQA course report): Migration and Empire; The Era of the Great War; The Trade in Enslaved African People; Changing Britain; The Making of Modern Britain; Hitler and Nazi Germany; Free at Last? Civil Rights in the USA; Red Flag.<br/><br/> ✅ Written from the SQA (Qualifications Scotland) course specification <strong>C837 75</strong>, version 5.0 (valid from session 2024–25), and the specimen question paper.<br/><br/> 117 practice questions · 3 interactive worksheets (8 questions) · Practice tests · Flashcards · Timed challenge · Key facts reference.<br/><br/> Progress saves automatically in your browser — nothing is sent anywhere. Not affiliated with the SQA.";
