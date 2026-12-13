--
-- PostgreSQL database dump
--

\restrict gos9w9eRptsCZcFHa3CjGK9Rdlyfd7JlOzZ5q4whjVgHz9MHq3ITc9fwqfBCjuI

-- Dumped from database version 16.15
-- Dumped by pg_dump version 16.15

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: genres; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.genres (id, name) FROM stdin;
36	Slice of Life
45	Suspense
24	Sci-Fi
37	Supernatural
46	Award Winning
47	Gourmet
26	Girls Love
14	Horror
28	Boys Love
49	Erotica
8	Drama
7	Mystery
4	Comedy
22	Romance
9	Ecchi
30	Sports
2	Adventure
1	Action
10	Fantasy
12	Hentai
\.


--
-- Data for Name: manga; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.manga (id, title, total_chapters, description, type, cover_image_url, status, source, created_at) FROM stdin;
1	Berserk	\N	Guts, a former mercenary now known as the Black Swordsman, is out for revenge. After a tumultuous childhood, he finally finds someone he respects and believes he can trust, only to have everything fall apart when this person takes away everything important to Guts for the purpose of fulfilling his own desires. Now marked for death, Guts becomes condemned to a fate in which he is relentlessly pursued by demonic beings.\n\nSetting out on a dreadful quest riddled with misfortune, Guts, armed with a massive sword and monstrous strength, will let nothing stop him, not even death itself, until he is finally able to take the head of the one who stripped him—and his loved one—of their humanity.\n\n[Written by MAL Rewrite]\n\nIncluded one-shot:\nVolume 14: Berserk: The Prototype	Manga	https://cdn.myanimelist.net/images/manga/1/157897.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
2	JoJo's Bizarre Adventure Part 7: Steel Ball Run	96	In the American Old West, the world's greatest race is about to begin. Thousands line up in San Diego to travel over six thousand kilometers for a chance to win the grand prize of fifty million dollars. With the era of the horse reaching its end, contestants are allowed to use any kind of vehicle they wish. Competitors will have to endure grueling conditions, traveling up to a hundred kilometers a day through uncharted wastelands. The Steel Ball Run is truly a one-of-a-kind event.\n\nThe youthful Johnny Joestar, a crippled former horse racer, has come to San Diego to watch the start of the race. There he encounters Gyro Zeppeli, a racer with two steel balls at his waist instead of a gun. Johnny witnesses Gyro using one of his steel balls to unleash a fantastical power, compelling a man to fire his gun at himself during a duel. In the midst of the action, Johnny happens to touch the steel ball and feels a power surging through his legs, allowing him to stand up for the first time in two years. Vowing to find the secret of the steel balls, Johnny decides to compete in the race, and so begins his bizarre adventure across America on the Steel Ball Run.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/179882.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
3	Vagabond	327	In 16th-century Japan, Shinmen Takezou is a wild, rough young man in both his appearance and his actions. His aggressive nature has won him the collective reproach and fear of his village, leading him and his best friend, Matahachi Honiden, to run away in search of something grander than provincial life. The pair enlist in the Toyotomi army, yearning for glory—but when the Toyotomi suffer a crushing defeat at the hands of the Tokugawa Clan at the Battle of Sekigahara, the friends barely make it out alive.\n\nAfter the two are separated, Shinmen returns home on a self-appointed mission to notify the Hon'iden family of Matahachi's survival. He instead finds himself a wanted criminal, framed for his friend's supposed murder based on his history of violence. Upon being captured, he is strung up on a tree and left to die. An itinerant monk, the distinguished Takuan Soho, takes pity on the "devil child," secretly freeing Shinmen and christening him with a new name to avoid pursuit by the authorities: Musashi Miyamoto.\n\nVagabond is the fictitious retelling of the life of one of Japan's most renowned swordsmen, the "Sword Saint" Musashi Miyamoto—his rise from a swordsman with no desire other than to become "Invincible Under the Heavens" to an enlightened warrior who slowly learns of the importance of close friends, self-reflection, and life itself.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/259070.jpg	Hiatus	TENRAI	2026-10-06 15:41:41.301194
4	One Piece	\N	Gol D. Roger, a man referred to as the King of the Pirates, is set to be executed by the World Government. But just before his demise, he confirms the existence of a great treasure, One Piece, located somewhere within the vast ocean known as the Grand Line. Announcing that One Piece can be claimed by anyone worthy enough to reach it, the King of the Pirates is executed and the Great Age of Pirates begins.\n\nTwenty-two years later, a young man by the name of Monkey D. Luffy is ready to embark on his own adventure, searching for One Piece and striving to become the new King of the Pirates. Armed with just a straw hat, a small boat, and an elastic body, he sets out on a fantastic journey to gather his own crew and a worthy ship that will take them across the Grand Line to claim the greatest status on the high seas.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/253146.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
5	Monster	162	Kenzou Tenma, a renowned Japanese neurosurgeon working in post-war Germany, faces a difficult choice: to operate on Johan Liebert, an orphan boy on the verge of death, or on the mayor of Düsseldorf. In the end, Tenma decides to gamble his reputation by saving Johan, effectively leaving the mayor for dead.\n\nAs a consequence of his actions, hospital director Heinemann strips Tenma of his position, and Heinemann's daughter Eva breaks off their engagement. Disgraced and shunned by his colleagues, Tenma loses all hope of a successful career—that is, until the mysterious killing of Heinemann gives him another chance.\n\nNine years later, Tenma is the head of the surgical department and close to becoming the director himself. Although all seems well for him at first, he soon becomes entangled in a chain of gruesome murders that have taken place throughout Germany. The culprit is a monster—the same one that Tenma saved on that fateful day nine years ago.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/258224.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
6	The Greatest Estate Developer	222	There is no bigger scum of the earth than Lloyd Frontera. He is the eldest son, yet all he does is drink and intimidate others, depleting what little is left of his family's wealth. The Fronteras' knight, Javier Asrahan, is destined to become a renowned swordmaster, and Lloyd's family will face pitiful deaths as their entire land falls to ruin under insurmountable debt.\n\nThough at some point Kim Suho was an average civil engineering student in Korea, he suddenly wakes up on a dirt road as none other than Lloyd, an ungrateful hooligan from the beginning of a book following Javier, the protagonist. While a sassy status window offers some clarity about his new identity, Suho is rather worried about his imminent downfall.\n\nTo avoid becoming a beggar—and ultimately lead a sweet and comfortable life—Suho decides to fix Lloyd's scumbag image. With his engineering expertise and magical construction skills boost, Suho introduces modern innovations and city developments to this medieval-like world, drastically improving the people's quality of life—all for a nice sum of money.\n\n[Written by MAL Rewrite]	Manhwa	https://cdn.myanimelist.net/images/manga/1/290131.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
20	Kaguya-sama: Love Is War	281	Considered a genius due to having the highest grades in the country, Miyuki Shirogane leads the prestigious Shuchiin Academy's student council as its president, working alongside the beautiful and wealthy vice president Kaguya Shinomiya. The two are often regarded as the perfect couple by students despite them not being in any sort of romantic relationship.\n\nHowever, the truth is that after spending so much time together, the two have developed feelings for one another; unfortunately, neither is willing to confess, as doing so would be a sign of weakness. With their pride as elite students on the line, Miyuki and Kaguya embark on a quest to do whatever is necessary to get a confession out of the other. Through their daily antics, the battle of love begins!\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/188896.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
7	Slam Dunk	276	Hanamichi Sakuragi, a tall, boisterous teenager with flame-red hair and physical strength beyond his years, is eager to put an end to his rejection streak of 50 and finally score a girlfriend as he begins his first year of Shohoku High. However, his reputation for delinquency and destructiveness precedes him, and most of his fellow students subsequently avoid him like the plague. As his first day of school ends, he is left with two strong thoughts: "I hate basketball" and "I need a girlfriend."\n\nHaruko Akagi, ignorant of Hanamichi's history of misbehavior, notices his immense height and unwittingly approaches him, asking whether or not he likes basketball. Overcome by the fact that a girl is speaking to him, the red-haired giant blurts out a yes despite his true feelings. At the gym, Haruko asks if he can do a slam dunk. Though a complete novice, Hanamachi palms the ball and makes the leap...but overshoots, slamming his head into the backboard. Amazed by his near-inhuman physical abilities, Haruko quickly notifies the school's basketball captain of his feat. With this, Hanamichi is unexpectedly thrust into a world of competition for a girl he barely knows, but he soon discovers that there is perhaps more to basketball than he once thought.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/258749.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
8	Vinland Saga	224	Thorfinn, son of one of the Vikings' greatest warriors, is among the finest fighters in the merry band of mercenaries run by the cunning Askeladd, an impressive feat for a person his age. However, Thorfinn is not part of the group for the plunder it entails—instead, for having caused his family great tragedy, the boy has vowed to kill Askeladd in a fair duel. Not yet skilled enough to defeat him, but unable to abandon his vengeance, Thorfinn spends his boyhood with the mercenary crew, honing his skills on the battlefield among the war-loving Danes, where killing is just another pleasure of life.\n\nOne day, when Askeladd receives word that Danish prince Canute has been taken hostage, he hatches an ambitious plot—one that will decide the next King of England and drastically alter the lives of Thorfinn, Canute, and himself. Set in 11th-century Europe, Vinland Saga tells a bloody epic in an era where violence, madness, and injustice are inescapable, providing a paradise for the battle-crazed and utter hell for the rest who live in it.\n\n[Written by MAL Rewrite]\n\nIncluded one-shots:\nVolume 23: Sayounara ga Chikai node (For Our Farewell Is Near)\nVolume 25: "Assassin's Creed Valhalla" Collab Bangai-hen (Assassin's Creed x Vinland Saga)	Manga	https://cdn.myanimelist.net/images/manga/2/188925.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
9	Fullmetal Alchemist	116	Alchemists are knowledgeable and naturally talented individuals who can manipulate and modify matter due to their art. Yet despite the wide range of possibilities, alchemy is not as all-powerful as most would believe. Human transmutation is strictly forbidden, and whoever attempts it risks severe consequences. Even so, siblings Edward and Alphonse Elric decide to ignore this great taboo and bring their mother back to life. Unfortunately, not only do they fail in resurrecting her, they also pay an extremely high price for their arrogance: Edward loses his left leg and Alphonse his entire body. Furthermore, Edward also gives up his right arm in order to seal his brother's soul into a suit of armor.\n\nYears later, the young alchemists travel across the country looking for the Philosopher's Stone, in the hopes of recovering their old bodies with its power. However, their quest for the fated stone also leads them to unravel far darker secrets than they could ever imagine.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/243675.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
10	Grand Blue Dreaming	\N	Among the seaside town of Izu's ocean waves and rays of shining sun, Iori Kitahara is just beginning his freshman year at Izu University. As he moves into his uncle's scuba diving shop, Grand Blue, he eagerly anticipates his dream college life, filled with beautiful girls and good friends.\n\nBut things don't exactly go according to plan. Upon entering the shop, he encounters a group of rowdy, naked upperclassmen, who immediately coerce him into participating in their alcoholic activities. Though unwilling at first, Iori quickly gives in and becomes the heart and soul of the party. Unfortunately, this earns him the scorn of his cousin, Chisa Kotegawa, who walks in at precisely the wrong time. Undeterred, Iori still vows to realize his ideal college life, but will things go according to plan this time, or will his situation take yet another dive?\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/166124.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
11	Kingdom	\N	During the Warring States period in China, Xin and Piao are two brother-like youngsters who dream of becoming Great Generals, despite their low status as orphaned slaves. One day, they encounter a man of nobility, who gives Piao an opportunity to undertake an important duty within the state of Qin's royal palace. Parting ways, Xin and Piao promise each other to one day become the greatest generals in the world. However, after a fierce coup d'état occurs in the palace, Xin meets with a dying Piao, whose last words spur him into action and lead him to encounter the young and soon-to-be king of Qin, Zheng Ying.\n\nAlthough initially on bad terms, Xin and Zheng become comrades and start on a path filled with trials and bloodshed. Zheng's objective is to bring all the warring states under Qin, and Xin seeks to climb to the very top of the army ranks. Against a backdrop of constant tactical battle between states and great political unrest, both outside and within the palace, the two endeavor towards their monumental ambitions that will change history forever.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/171872.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
12	Land of the Lustrous	108	Long ago, Earth was struck by six meteorites, creating six moons and leaving a lone island in their wake. Those who could not make it to the island sank to the bottom of the ocean, where, over time, they slowly turned to crystal. As countless millennia passed, 28 of these crystallized lifeforms, known as the Lustrous, rose from the depths and resided on the island. Led by the wise Kongou-sensei, they must defend themselves against the seemingly infinite number of Lunarians, inhabitants of the moons who seek to harvest their valuable bodies for crafting weapons and jewelry. \n\nHouseki no Kuni centers around Phosphophyllite, a young gem about to turn three hundred years old. Clumsy, extremely fragile, and having no visible talent, they are one of the weakest gems around, unable to help in the fight against the Lunarians in any meaningful way. But as the battle with the otherworldly invaders rages on, they soon learn that power comes at a cost that no one should have to pay.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/115443.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
73	Naruto Hiden Series	49	A series of Naruto novels. Naruto's allies and enemies take center stage in these fast-paced adventures, which each volume focusing on a particular clanmate, ally, team...or villain.\n\n1. Kakashi Hiden: Hyouten no Ikazuchi (Kakashi Secret Legend: Lightning in the Frozen Sky) [Higashiyama Akira]\n2. Shikamaru Hiden: Yami no Shijima ni Ukabu Kumo [Yano Takashi]\n3. Sakura Hiden: Shiren, Harukaze ni Nosete [Hinata Shou]\n4. Konohagakure Hiden: Shuugen Biyori [Oosaki Tomohito]\n5. Gaara Hiden: Sajin Gensou [Ukyo Kodachi]\n6. Akatsuki Hiden: Sakimidareru Aku no Hana [Shin Towada]	Light Novel	https://cdn.myanimelist.net/images/manga/1/175457.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
13	Real	\N	Tomomi Nomiya, former captain of his high school's basketball team turned delinquent, decides to drop out of school after he is crushed by the guilt of ruining a young girl's life in a traffic accident. As he dedicates his free time to helping her, he stumbles upon Kiyoharu Togawa, a former sprinter who has lost the use of his right leg and now plays wheelchair basketball as an alternate outlet.\n\nAfter challenging Kiyoharu to a one-on-one game, Tomomi is completely defeated. Inspired by this encounter, he realizes that he can't let his love for basketball die so easily and decides that he will do what he can to help others while striving to become a professional player. Meanwhile, Hisanobu Takahashi, Tomomi's replacement as the high school's team captain, gets into an accident and finds himself permanently paralyzed below the waist. Real tells the touching tale of these three young men as they struggle to overcome their disabilities and inner conflicts in order to achieve their dreams while igniting a passion that will bring them together.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/115969.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
14	Uma Musume Cinderella Gray	211	Uma Musume Cinderella Gray is a spin-off title of the Uma Musume project by Cygames. It follows Oguri Cap through her time at Kasamatsu Training Center Academy and on her journey of becoming a legendary horse girl.\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/3/240780.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
15	Goodnight Punpun	147	Punpun Onodera is a normal 11-year-old boy living in Japan. Hopelessly idealistic and romantic, Punpun begins to see his life take a subtle—though nonetheless startling—turn to the adult when he meets the new girl in his class, Aiko Tanaka. It is then that the quiet boy learns just how fickle maintaining a relationship can be, and the surmounting difficulties of transitioning from a naive boyhood to a convoluted adulthood. When his father assaults his mother one night, Punpun realizes another thing: those whom he looked up to were not as impressive as he once thought.\n\nAs his problems increase, Punpun's once shy demeanor turns into voluntary reclusiveness. Rather than curing him of his problems and conflicting emotions, this merely intensifies them, sending him down the dark path of maturity in this grim coming-of-age saga.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/266834.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
16	Umineko When They Cry Episode 8: Twilight of the Golden Witch	42	It's time once again for the annual family gathering on Rokkenjima! Ange Ushiromiya is just getting over a cold, but that won't dampen her excitement at seeing her cousins again! Granddad couldn't be more thrilled to see his beloved grandchildren and throws a special Halloween party where everyone gets lots of treats! By lunchtime on the first day, the aunts and uncles are chatting up a storm, and the cousins are eagerly planning the afternoon's fun. It's the very picture of a happy family-one that in no way resembles the bickering, bitter Ushiromiya clan! What is going on?! \n\n(Source: Yen Press)	Manga	https://cdn.myanimelist.net/images/manga/3/206205.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
17	Ashita no Joe: Fighting for Tomorrow	171	Joe Yabuki has learned how to toughen up and stop trusting others after a troubling youth spent bouncing between orphanages and fending off bullies. After finally escaping the cycle of violent temporary homes, Joe adopts a delinquent lifestyle in the streets of San'ya, a slum in Tokyo. He makes his way through the world with his fists, picking fights with anyone he pleases.\n\nDanpei Tange, a washed-up and alcoholic former boxing coach, notices Joe's animalistic combat ability and attempts to mentor the wild teenager. Despite developing an explosive relationship, the two form a close bond and rely on each other to look after the other homeless children in San'ya.\n\nUnable to abandon his destructive habits, Joe is arrested for petty crimes. In jail, he meets and fights with lifelong friends and rivals, including the boxing prodigy Tooru Rikiishi. Continuously challenging Rikiishi to fights, Joe is knocked out time after time due to his savage brawling style failing in the face of Rikiishi's controlled boxing technique. But eventually, Joe stuns his rival with a knockout blow, earning Rikiishi's respect and the promise that they will one day meet again inside the professional ring.\n\nFinding a reason to live within boxing, Joe takes life head-on with a new purpose. As he rises through Japan's amateur and professional boxing scenes, he contends with painful loss and increasing injury. Joe's passion for fighting is all-consuming, and he grapples with the idea that a life without boxing may not be one worth living.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/268827.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
18	20th Century Boys	249	As the 20th century approaches its end, people all over the world are anxious that the world is changing. And probably not for the better.\n\nKenji Endou is a normal convenience store manager who is just trying to get by. But when he learns that one of his old friends going by the name "Donkey" has suddenly committed suicide and that a new cult led by a figure known as "Friend" is becoming more notorious, Kenji starts to feel that something is not right. With a few key clues left behind by his deceased friend, Kenji realizes that this cult is much more than he ever thought it would be—not only is this mysterious organization directly targeting him and his childhood friends, but the whole world also faces a grave danger that only the friends have the key to stop.\n\nKenji's simple life of barely making ends meet is flipped upside down when he reunites with his childhood friends, and together they must figure out the truth of how their past is connected to the cult, as the turn of the century could mean the possible end of the world.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/5/260006.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
19	Yotsuba&!	\N	While most people find the world mundane, five-year-old Yotsuba Koiwai sees it as a treasure trove of amazing bustle and wonderful places to explore. When she and her adoptive father, Yousuke, move to a new city, the energetic young girl naturally sets out to investigate the neighborhood on her own.\n\nAfter a few incidents at the local park, the Koiwais become acquainted with their neighbors, the Ayase family. Their three daughters—mischievous college student Asagi, responsible high school student Fuuka, and kindhearted grade school student Ena—eventually all take a liking to Yotsuba and join in on her antics, despite their sheer ridicule.\n\nFrom learning how to use a swing to figuring out how to stop global warming with air conditioners, Yotsuba's ability to infallibly find fun in everything, both amazes and annoys the people around her. Along with Yousuke, the Ayases, and friends she makes along the way, Yotsuba embarks on daily adventures, each one a step in her quest to enjoy the simple things in life.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/5/259524.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
87	How to Handle My Sassy Big Sis	\N	She's a big sister with an attitude, and every time she opens her mouth, it's all just insults and negativity! However, her little brother has had enough, and he's got a plan to turn her into the cute, honest sister he knows she can be! To make it work, he'll first have to take her down a peg or two...\n\n(Source: Yen Press)	Manga	https://cdn.myanimelist.net/images/manga/2/318094.jpg	Releasing	TENRAI	2026-12-11 19:30:53.781589
21	Haikyu!!	407	The whistle blows. The ball is up. A dig. A set. A spike.\n\nVolleyball. A sport where two teams face off, separated by a formidable, wall-like net.\n\nThe "Little Giant," standing at only 170 centimeters, overcomes the towering net and the wall of blockers. The awe-inspired Shouyou Hinata looks on at the ace's crow-like figure. Determined to reach great heights like the Little Giant, small-statured Hinata finally manages to form a team in his last year of junior high school, and enters his first volleyball tournament. However, his team is utterly defeated in their first game against the powerhouse school Kitagawa Daiichi, led by the genius, but oppressive setter dubbed the "King of the Court," Tobio Kageyama.\n\nHinata enrolls into Karasuno High School seeking to take revenge against Kageyama in an official high school match and to follow in the Little Giant's footsteps—but his plans are ruined when he opens the gymnasium door to find Kageyama as one of his teammates.\n\nNow, Hinata must establish himself on the team and work alongside the problematic Kageyama to overcome his shortcomings and to fulfill his dream of making it to the top of the high school volleyball world.\n\n[Written by MAL Rewrite]\n\nIncluded one-shot:\nVolume 14: Nisekyuu!!	Manga	https://cdn.myanimelist.net/images/manga/2/258225.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
22	Frieren: Beyond Journey's End	\N	The Demon King has been defeated, and the victorious hero party returns home before disbanding. The four—mage Frieren, hero Himmel, priest Heiter, and warrior Eisen—reminisce about their decade-long journey as the moment to bid each other farewell arrives. But the passing of time is different for elves, thus Frieren witnesses her companions slowly pass away one by one.\n\nBefore his death, Heiter manages to foist a young human apprentice called Fern onto Frieren. Driven by the elf's passion for collecting a myriad of magic spells, the pair embarks on a seemingly aimless journey, revisiting the places that the heroes of yore had visited. Along their travels, Frieren slowly confronts her regrets of missed opportunities to form deeper bonds with her now-deceased comrades.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/232121.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
23	GTO: Great Teacher Onizuka	208	22-year-old Eikichi Onizuka: pervert, former gang member... and teacher?\n\nGreat Teacher Onizuka follows the incredible, though often ridiculous, antics of the titular teacher as he attempts to outwit and win over the cunning Class 3-4 that is determined to have him removed from the school. However, other obstacles present themselves throughout—including the frustrated, balding vice principal, Hiroshi Uchiyamada; old enemies from his biker days; and his own idiotic teaching methods. But Eikichi fights it all whilst trying to help his students, romance fellow teacher Azusa Fuyutsuki, and earn his self-proclaimed title.\n\n[Written by MAL Rewrite]\n\nAlso contains the gaiden "GTO: Great Toroko Oppai♡" (Tomoko's Big Adventures).	Manga	https://cdn.myanimelist.net/images/manga/2/172982.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
24	March Comes in Like a Lion	\N	Rei Kiriyama is an extraordinary shogi player. Among the few elites to have gone professional as a middle school student, he is considered a genius. But what lies behind his prodigious facade is a teenage boy who suffers immense pressure from both his family and from the high expectations from the shogi community. Rei moves out to live a more independent life away from his family, but his unorganized lifestyle and unsociable personality show no signs of improvement.\n\nHowever, in a twist of fate that will prove to be a turning point in his life, Rei encounters the Kawamoto sisters—the motherly Akari, the passionate Hinata, and the energetic Momo—who take great care of him. 3-gatsu no Lion tells the story of Rei as he reshapes his melancholic life and picks up the courage to begin facing the problems he evaded during his past.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/52283.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
25	A Silent Voice	64	Shouya Ishida, a mischievous elementary school student, finds himself troubled by deaf transfer student Shouko Nishimiya. Despite her genuine attempts to befriend her new classmates, Shouko only proves herself to be an annoyance for Shouya and his friends, provoking them to ridicule her at any possible chance. Soon enough, their taunts turn into constant assault—yet the teachers heartlessly remain apathetic to the situation.\n\nShouya's misdeeds are finally stopped when Shouko transfers to another school. Denying their involvement, the entire class puts the blame on Shouya. As the new victim of bullying, Shouya gradually becomes meek and reclusive, being treated with contempt and disregard for years to come.\n\nNow a high school student, Shouya meets Shouko again for the first time in five years. Still tormented by his past actions, Shouya is determined to make amends for his mistakes and confront his trauma—even if he must face arduous obstacles along the way.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/120529.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
26	On the Way to Meet Mom	53	Only some children in the orphanage are lucky enough to have a patron—and a small, curious child named Mori starts receiving gifts one day. Mori does not speak, but he listens and enjoys the company of his friend, Rowena, who tells him everything he needs to know. But once Rowena disappears in the warm embrace of her mother, Mori realizes one thing: if every child has a mother, then his own must be out there somewhere.\n\nHaving packed his little bag, put on his boots, and donned a red cape—undoubtedly a gift from his mother—Mori sets foot outside of the orphanage and begins his journey. The outside world is dangerous; ever since aliens took over Earth, humans have dwindled in numbers, and various creatures roam the vast lands and build their settlements. Ryder, a scarlet-skinned alien with horns and five eyes, encounters Mori and, realizing his origins and the dangers that await him, decides to help Mori's quest and protect him until he meets his mom.\n\n[Written by MAL Rewrite]	Manhwa	https://cdn.myanimelist.net/images/manga/1/328009.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
27	The Climber	170	Through pain and arduous effort, one can reach the top of the world. Standing where no man has ever set foot before, there is an exhilarating feeling of success. This is what Mori Buntarou trains, works, and lives for.\n\nHis climb to the top starts when he transfers to a new high school. Despite his lonesome and solitary nature, Mori's classmates persuade him to climb the school building. Without a harness or hesitation, he begins his scale to reach the top. Edging past the point of no return, he halts when he is faced with a final intimidating obstacle—a horizontal overhang. Adrenaline courses through him, and Mori jumps for the final hold at the summit.\n\nFrom there, he casts his eyes upon something that he normally would not have seen—another peak, another goal. With an awakened passion and newfound purpose in life, Mori explores the breathtaking sport of rock climbing.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/324690.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
106	Na mo Shirazu	9	Ayane Nanase (age 23) is a single mother and an omega. Although life has had its difficulties, she has been happy living quietly with her daughter, Rin. However, her tranquil days are coming to an end. Because of a mate who bit her on the neck five years ago...\n\n(Source: Fusion Product, translated)	Manga	https://cdn.myanimelist.net/images/manga/1/318290.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
28	Yona of the Dawn	292	Once upon a time, the kingdom of Kouka was ruled by a red dragon in human form. By his side, four warriors imbued with dragon blood helped him lead the kingdom to prosperity. Time passed, and this tale became a legend to tell children.\n\nAs the sole princess of Kouka, Yona lives a life of lavish ease. In love with her cousin, Su-won, and protected by her bodyguard, Son Hak, she wants for nothing and remains sheltered from the harrowing reality outside the castle walls. Contrary to this peaceful illusion, Kouka is about to undergo a political upheaval. After her beloved Su-won stages a bloody coup and murders her father, Yona is forced to flee with only Hak by her side.\n\nThough surrounded by enemies on all sides, the banished princess still yearns to save her kingdom. Her solution comes from an exiled priest, who tells her that her only hope is to find the four legendary dragon warriors. Guided by this seemingly fictitious myth, Yona sets out to find these warriors, determined to restore her kingdom.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/269202.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
29	Heaven Official's Blessing	\N	800 years ago, Xie Lian was a pure-blooded and noble Crown Prince, a well-regarded child of Heaven with unlimited potential. But who knew that, after he ascended and became a god with tens of thousands of worshippers, his fate would take such a sharp downhill turn? He was demoted again and again, and fell to rock bottom.\n\n800 years later, Xie Lian ascended again, but this time, without worshippers and without incense. One day, after returning from collecting scraps, he took a mysterious young man home. And this young man was the Ghost King that made others pale in fear whenever discussed—Hua Cheng.\n\n(Source: Bilibili Comics)	Manhua	https://cdn.myanimelist.net/images/manga/2/258222.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
30	Nana	84	Nana Komatsu is a naive, unmotivated girl who spends her high school days chasing one crush after the other. Despite continually facing failure in her quest for love, her spirits have never dampened. At the age of 20, she finds herself on a train to Tokyo with hopes of reuniting with her current boyfriend.\n\nNana Osaki, on the other hand, is feisty and prideful. After joining a local band during her high school days, she falls in love with music and one of the band members. However, when faced with the choice between her relationship and her musical career, she chooses the latter and separates from her boyfriend. On her 20th birthday, she boards the same train to Tokyo, like her namesake, where she aims to become a top vocalist.\n\nThe two girls with the same name but very different aspirations find themselves sitting together on their journey to the city, and, as fate would have it, eventually share the same apartment. A deep and unique bond is then forged, where they will support each other in this saga of love, music, friendship, and heartbreak.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/262324.jpg	Hiatus	TENRAI	2026-10-06 15:41:41.301194
31	No Home	269	The abandoned dormitory on the school's outskirts is haunted: the floors creak, creepy sounds fill the night's air, and only the bravest souls dare venture into this den of real-life ghosts. For Go Haejun, a second-year high school student who can see ghosts, it is the sole housing option after he misses the deadline to apply for a newer, safer dormitory. Things would not be so terrible if his only cohabitant were not a brazen and cheeky first-year student, Baek Eunyeong.\n\nEunyeong also happens to be the one responsible for destroying Haejun's plans by shamelessly stealing and wasting all of Haejun's savings. On top of that, he is sloppy, parties constantly, and lies as easily as he breathes. Haejun wrestles with unresolved guilt after fighting with his mother and running away, but he lacks patience for Eunyeong's childish acting out. No matter their vast differences and how much they hate each other, Haejun and Eunyeong are forced to coexist, as neither has another place to call home.\n\n[Written by MAL Rewrite]	Manhwa	https://cdn.myanimelist.net/images/manga/3/264873.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
32	Nausicaä of the Valley of the Wind	59	Humanity, once a technologically advanced and thriving civilization, has been pushed to the brink of extinction following a cataclysmic war known as the Seven Days of Fire. The remnants of the human race now live in scattered kingdoms to avoid the unrelenting spread of the Sea of Corruption, a colossal forest infested with dangerous mutant insects and fungi that produce poisonous spores.\n\nNausicaä, the sole heir to the throne of the agricultural kingdom Valley of the Wind, is thrust into war after an ally kingdom, the imperialist Torumekia, invades the Dorok Empire. Forced to fight alongside the Torumekian military and their cunning princess Kushana, Nausicaä witnesses firsthand the horrors of war and its effect on both humanity and the environment. With her uncanny charisma and gentle nature, Nausicaä may be the only hope for humanity as the ongoing war and the Sea of Corruption hasten the extinction of mankind.\n\nSet against the backdrop of a devastated world, Kaze no Tani no Nausicaä depicts the aftermath of human folly and the immortal power of nature.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/259856.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
33	Delicious in Dungeon	102	After the Golden Kingdom is sunk underground by an insane magician, its king emerges, promising all of his treasure to any who defeat the magician, before crumbling to dust. Guilds are spurred on by this promise, traversing the labyrinthine dungeon in search of the magician. Laios Touden, the leader of one such guild, encounters a dragon that wipes out his party and devours his sister, Falin. Despite having lost the entirety of their supplies and belongings, Laios along with Marcille Donato, an elven healer, and Chilchuck Tims, a halfling thief, immediately reenter the dungeon, determined to save Falin.\n\nTime being of the essence, Laios suggests the taboo of eating the monsters of the dungeon as a means of gathering supplies. Upon the preparation of their first meal in the dungeon, they are stopped by an on-looking dwarf named Senshi. An enthusiast of monster cooking, he helps them prepare their monster ingredients for safe consumption. After learning of Laios' circumstances, Senshi expresses his desire to cook a dragon and joins their guild, thus beginning their food-filled foray into the dungeon together.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/148949.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
34	Hunter x Hunter	\N	"Secret treasure hoards, undiscovered wealth... mystical places, unexplored frontiers... 'The mysterious unknown.' There's magic in such words for those captivated by its spell. They are called 'Hunters'!"\n\nGon Freecss wants to become a Hunter so he can find his father, a man who abandoned him to pursue a life of adventure. But it's not that simple: only one in one hundred thousand can pass the Hunter Exam, and that is just the first obstacle on his journey. During the Hunter Exam, Gon befriends many other potential Hunters, such as the mysterious Killua; the revenge-driven Kurapika; and Leorio, who aims to become a doctor. There's a world of adventure and peril awaiting, and those who embrace it with open arms can become the greatest Hunters of them all!\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/253119.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
107	How to Love My Younger Brother Who Is Saucy.	5	\N	Manga	https://cdn.myanimelist.net/images/manga/1/246557.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
35	Medalist	61	Becoming an ice dancer was not what Tsukasa Akeuraji had aimed for when he decided to take on the figure skating world. However, it is where he ended up, as he "started too late" to follow his true solo-skating dreams.\n\nFor years, he was content with being a shell of his former ambitions—that is, until he met a little girl in whom he saw himself. Inori Yuitsuka, a fifth-grader so desperate to skate that she practiced in secret, had visited Tsukasa's rink with her mother to ask for lessons. She was branded as useless by everyone around her, told it was "too late" for her to begin, and that catching up to other skaters was impossible.\n\nWith a newfound conviction and unwillingness to let another passionate skater go down the same road as him, Tsukasa takes on the responsibility of coaching her and promises to make Inori a medalist.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/235204.jpg	Hiatus	TENRAI	2026-10-06 15:41:41.301194
36	Veil	\N	On a cold and silent day, a man and a woman meet. He is Aleksander, a police officer, and she is Emma, a young, blind woman who has fled her home in search of independence. As it happens, Aleksander's station needs someone to take calls. They make an unlikely pair—a small, stylish woman and a tall, intimidating man—but something tentative and intimate blossoms between them, resembling neither friendship nor love, as if a thin, transparent veil is raised between them.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/239756.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
37	Space Brothers	432	"A big brother must always stay ahead of his younger brother. That is my responsibility as the older sibling"—these are the words that have always motivated Mutta Nanba to try his best when it came to his younger brother, Hibito. So naturally, in the summer of 2006 when the Nanba brothers witness something strange in the night sky, Hibito declared that he would become an astronaut and travel to the Moon, while Mutta countered with the affirmation that he would go to Mars. That was the promise they made to each other.\n\nNow in 2025, while Hibito is working with NASA and preparing to become the first Japanese to land on the moon, Mutta has been fired from his job in an automotive development company. Having difficulty finding another job, Mutta is given a lifetime opportunity when he receives a letter from JAXA—the Japan Aerospace Exploration Agency—telling him that he has been accepted to participate in the next astronaut selection. As if fate has given him a chance to fulfill the promise he made all those years ago, Mutta undertakes the difficult challenge of going to space.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/166256.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
38	Kono Oto Tomare!	\N	Following the graduation of every other member of the Koto Music Club, Takezou Kurata is left alone as the new club president. Now burdened with the arduous task of rebuilding membership, he struggles to recruit anyone due to a lack of interest. Just as Kurata has lost nearly all hope in keeping the club alive, the feared delinquent Chika Kudou appears, claiming he will join and become the club president himself.\n\nAt first, Kurata refuses to admit such a troublesome person, aware of the dark rumors that have been circulating about Kudou. However, after discovering a more vulnerable side to Kudou and his mysterious connection to the club, Kurata rethinks his decision. The soon-to-be defunct club is saved with the help of koto prodigy Satowa Houzuki, who uses her charms to recruit Kudou's lively friends Saneyasu Adachi, Michitaka Sakai, and Kouta Mizuhara.\n\nWith sufficient numbers to retain the club's status, Houzuki declares that they will aim to become the best koto players in the nation, much to Kurata's dismay. This ragtag bunch of young musicians have a road filled with challenges and adversities ahead of them, and by overcoming their fears and differences, their aspirations may very well come true.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/116653.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
39	Three Days of Happiness	18	Helpless and struggling for cash, 20-year-old Kusunoki sells the last of his possessions to buy food. Noticing his poverty, an old shop owner directs him to a store that supposedly purchases lifespan, time, and health. While not completely believing the man's words, Kusunoki nevertheless finds himself at the address out of desperation and curiosity.\n\nKusunoki is crushed when he finds out the true monetary value of his lifespan—totaling a meager three hundred thousand yen. Deciding to sell the next 30 years of his life for ten thousand yen per year, Kusunoki is left with only three months to live. After heading home with the money, he is greeted by an unexpected visitor: the same store clerk he sold his lifespan to. She introduces herself as Miyagi, the one tasked with the job of observing him until the last three days of his life.\n\nJumyou wo Kaitotte Moratta. Ichinen ni Tsuki, Ichimanen de. follows the remaining three months of Kusunoki's life as he confronts lingering regrets from the past and discovers what truly gives life value.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/5/260043.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
40	The Fragrant Flower Blooms with Dignity	\N	Despite being adjacent to one another, Chidori Public High School and the all-girls Kikyo Private Academy seem to exist in two different worlds. While the latter boasts an immaculate reputation and favors students from wealthy backgrounds, the former is a nest for dim-witted delinquents. Everyone at Kikyo harbors a deep hatred for their Chidori neighbors.\n\nSixteen-year-old Rintarou Tsumugi is a student at Chidori whose intimidating face leads people to avoid him. Rintarou pays no mind to this, as he is content with his group of friends. However, there is something he has not told them yet: sometimes, he helps out at his family's cake shop.\n\nOne day at work, Rintarou sees a customer at a table, but she runs off before he can talk to her. The next day, he receives an apology from the girl, Kaoruko Waguri, who explains that she did not run away because of his appearance and that she believes Rintarou is a kind-hearted person. Although he is not used to Kaoruko's bright personality, Rintarou looks forward to forming a friendship with her. There is just one obstacle that stands in his way: Kaoruko is a Kikyo student!\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/5/256607.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
41	Hajime no Ippo: Fighting Spirit!	\N	Makunouchi Ippo is a 16-year-old high school student who helps his mother run the family business. His hefty workload impedes his social life, making him an easy target for bullies. One day, while being beaten up by a group of high school students, Ippo is saved by a boxer named Mamoru Takamura, and is brought to the Kamogawa Boxing Gym.\n\nThis afterschool bullying session turns his life around for the better, as Ippo discovers his latent talent for boxing and decides to practice the sport professionally. However, Mamoru doubts Ippo's determination and assigns him a task deemed impossible to complete; but the resolute Ippo trains tirelessly to fulfill his mission. Along the way, he finds out what it means to attain true strength while making new friends and fighting formidable foes.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/250313.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
42	Witch Hat Atelier	\N	Coco, a humble dressmaker's daughter, has always been fascinated by magic and the witches who cast it, despite the strict precautions they take to hide their methods from the public. However, when Coco takes advantage of a golden chance to spy on the skilled witch Qifrey, she realizes that her favorite picture book was a disguised magic book all along! In her excitement, she immediately starts testing out the various spells.\n\nWhen a spell causes a disaster in her home, Qifrey rescues her just in time and decides to train her, realizing that she is the first lead he has found that could help him track down the Brimmed Caps—a dangerous group of heretics who experiment with forbidden body-altering magic and spread magical artifacts among the commoners. But before Coco and Qifrey can confront the Brimmed Caps, she is going to have to improve her magical skills and learn to get along with Qifrey's other apprentices.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/190005.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
43	Girls' Last Tour	47	Amidst a post-apocalyptic world, Chito and Yuuri seem to be the final survivors of the war that brought civilization to its demise. No longer having a place to live, the girls roam around the city on their half-track motorcycle, ever in search of resources to sustain their vagabond lifestyle. Despite the bleak future ahead of them, the duo still finds ways to entertain themselves throughout this melancholic journey. \n\nAs the happy-go-lucky Yuuri and the serious Chito hopelessly search for a sign of civilization in a barren world during the harsh winter season, their expedition may in fact become humanity's last tour.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/185918.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
44	The Summer You Were There	32	The self-conscious Shizuku Hoshikawa is on her way to dispose of her first and last novel. But before she can do so, the charismatic Kaori Asaka bumps into her and ends up taking the novel home. This turn of events greatly distresses Shizuku, as she does not want anyone to read the depressing story she wrote for her own satisfaction.\n\nInitially expecting the worst, Shizuku finds herself in tears of joy when Kaori tells her the novel deeply moved her. Kaori wishes to read more of her stories, but as Shizuku did not plan on writing anything else, she has no idea what to write. As a result, Kaori comes up with a bizarre suggestion—their love.\n\nShizuku is skeptical of Kaori's intention and somewhat uneasy about what secrets she may be hiding behind her smile. Nevertheless, the two begin their odd summer vacation in pursuit of their own love story.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/239675.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
45	BECK: Mongolian Chop Squad	103	Yukio "Koyuki" Tanaka wasted away his middle school days listening to Japanese pop music and apathetically trudging through life—until a casual run-in with the enigmatic guitarist Ryuusuke "Ray" Minami. Through this encounter, Koyuki realizes what he has been missing all this time as Ray introduces him to western rock music and jumpstarts his desire to play guitar.\n\nAlthough various struggles plague his path to rock fame, Koyuki refuses to abandon the passion that gave his life purpose, balancing it together with school, work, and friends. Beck tells the story of the love and trial that accompanies pursuing a professional career in music as Koyuki and Ray work toward realizing the guitarist's dream of the ultimate band.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/253274.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
46	Mushishi	50	Mushi: the most basic forms of life in the world. They exist without any goals or purposes aside from simply "being." They are beyond the shackles of the words good and evil. Mushi can exist in countless forms and are capable of mimicking things from the natural world such as plants, diseases, and even phenomena like rainbows.\n\nThis is, however, just a vague definition of these entities that inhabit the vibrant world, as to even call them a form of life would be an oversimplification. Detailed information on mushi is scarce because the majority of humans are unaware of their existence. So what are mushi and why do they exist? This is the question that a Mushishi, Ginko, ponders constantly. Mushishi are those who research mushi in hopes of understanding their place in the world's hierarchy of life.\n\nGinko relentlessly chases rumors of occurrences that could be tied to mushi, all for the sake of finding an answer. It could, after all, lead to the meaning of life itself.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/159514.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
47	Usogui	541	Taking risks is a part of human nature, and to gamble means to risk losing something important in the pursuit of obtaining something greater. However, the world of gambling is neither welcoming nor forgiving, and some will lie and cheat to win. Therefore, a powerful organization, "Kakerou," exists to ensure that all bets maintain a semblance of fairness.\n\nBaku Madarame, often referred to as "Usogui," is a genius gambler willing to bet more than just money. Putting his life on the line, he faces off against psychotic opponents in deadly psychological games. With his cold and calculating nature and high level of intellect, Baku challenges the liars known as gamblers while aiming to seize control over Kakerou itself.\n\n[Written by MAL Rewrite]\n\nIncluded one-shots:\nVolumes 12–15: Igyou Tobakusha Usokui\nVolume 25: Yakou-san	Manga	https://cdn.myanimelist.net/images/manga/2/283743.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
48	Umineko WHEN THEY CRY Episode 7: Requiem of the Golden Witch	48	The time for logical debate and magical feints has come to an end; the revelation of the truth about Beatrice the Golden Witch is at hand. To facilitate this, game master Bernkastel has chosen Will Wright the Mage-Hunter to step onto her board and answer a single question: Who killed Beatrice? Joining him in the game is Lion Ushiromiya, Krauss's firstborn and heir, whose role is a mystery in its own right. Will's line of questioning draws together the stray strands from all the previous games, twisting them into a thread of truth, revisiting Kinzou's first encounter with the young Beatrice and working through the legends that have since sprung up around her...\n\n(Source: Yen Press)	Manga	https://cdn.myanimelist.net/images/manga/1/273943.jpg	Finished	TENRAI	2026-10-06 15:41:41.301194
49	Made in Abyss	\N	The Abyss, a hole of unprecedented depth—one young girl and a robot brave its dangers to find the truth.\n\nThe town of Orth is a special one, as it is built around the edges of the massive Abyss, a wonder which has never been fully explored. Those who venture too far down never return, but those brave enough to traverse its territories are known as "Cave Raiders" and are heralded as legends. Within this town lives a young girl called Riko, the child of one of the most famous Cave Raiders of all time who disappeared on an expedition many years ago.\n\nOne day, Riko's life changes when she meets a strange robot called Reg, who seems to appear from within the Abyss. Believing this to be a sign from her mother stuck at the bottom of the Abyss, Riko descends into its depths with Reg, ready to confront all the dangers within it.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/161645.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
50	Our Sunny Days	\N	Sung Ho isn't exactly the kind of person you'd expect to settle down for a quiet life in the Korean countryside. A young man in his twenties who spent his entire career serving in the military, Sung Ho is also a single father to a baby girl his ex-girlfriend suddenly pawned off on him. Having grown up without a family of his own, he leaves behind his familiar military life and moves to the small village of Nuldongmae, hoping for a fresh start for himself and his daughter.\n\nJobless and alone, Sung Ho has barely started to settle in when he finds himself butting heads with Kwon Haebeom, a handsome but grumpy local who accuses him of stealing from his store. Sung Ho hopes to never run into the man again—but he's soon shocked to discover that Haebeom is more than just some random jerk. He's actually the head of the village! Can Sung Ho move past their dismal first impression and allow Haebeom into his life? \n\n(Source: Seven Seas Entertainment)	Manhwa	https://cdn.myanimelist.net/images/manga/1/309563.jpg	Releasing	TENRAI	2026-10-06 15:41:41.301194
51	Natsume's Book of Friends	\N	Takashi Natsume is a 15-year-old boy who wants nothing more but to live a normal life like everyone else. But to his dismay, like his deceased grandmother, Reiko, he possesses the ability to see "youkai," or spirits. Natsume eventually discovers that Reiko had bequeathed to him a book of contracts in which she had bound youkai—the "Book of Friends." However, without Reiko ever calling upon the spirits' names, they have been left in a confined state. Now, these spirits continuously pursue Natsume in the hopes of having their contracts dissolved for freedom.\n\nWhile there may be gentle, harmless spirits which come to Natsume for help, there are also malicious, hostile spirits that threaten him. This is where Madara steps in, a spirit disguised as a rotund cat. Commonly referred to as Nyanko-sensei by Natsume, Madara is a self-proclaimed bodyguard who has his own motives for accompanying Natsume.\n\nNatsume Yuujinchou is a supernatural slice-of-life series about a boy who struggles to live a normal life while balancing the spirit and human worlds and acquiring important life lessons along the way.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/260099.jpg	Releasing	TENRAI	2026-10-10 11:40:55.216092
53	Lord of Mysteries	366	Through the storm of steam and machinery, who can achieve the extraordinary? In the mist of history and darkness, who whispers to me? When I woke up from the haze of mystery, I found myself in a world of guns, cannons, giant ships, airships, difference engines; potions, divination, curses, hanged men, and sealed artifacts. But the light still shines between it all, and the mystery is never more than two steps away. This is the legend of the Fool.\n\n(Source: Yen Press)	Novel	https://cdn.myanimelist.net/images/manga/2/287344.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
54	Omniscient Reader's Viewpoint	105	In the web novel Three Ways to Survive the Apocalypse, people are forced to fight monsters and each other for coins, food, and—ultimately—survival. While mysterious "Constellations" watch the unwilling participants for their own entertainment, one man emerges as the protagonist: Yoo Joonghyuk, who repeatedly lives and dies in an endless struggle to close the book on this indiscriminate torture.\n\nKim Dokja has lived a challenging and action-packed life through Joonghyuk for over a decade. While other readers abandoned the story early on, Dokja has remained its sole reader until the very last chapter. At that time, he receives a puzzling message from the author, and the novel's inhumane world suddenly becomes reality.\n\nAs the only person aware of what lies ahead, Dokja realizes that he must utilize his omniscience to navigate the deadly scenarios and stay alive. Dokja was never meant to play a main part, but in defiance of those who wish to spell his fate, he might just have to take the lead in writing his own conclusion.\n\n[Written by MAL Rewrite]	Novel	https://cdn.myanimelist.net/images/manga/1/265768.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
55	Heaven Official's Blessing: Tian Guan Ci Fu	\N	Born the crown prince of a prosperous kingdom, Xie Lian was renowned for his beauty, strength, and purity. His years of dedication and noble deeds allowed him to ascend to godhood. But those who rise, can also fall...and fall he does, cast from the Heavens again and again and banished to the mortal realm.\n\nEight hundred years after his mortal life, Xie Lian has ascended to godhood for the third time. Now only a lowly scrap collector, he is dispatched to wander the earthly realm to take on tasks appointed by the heavens to pay back debts and maintain his divinity. Aided by old friends and foes alike, and graced with the company of a mysterious young man with whom he feels an instant connection, Xie Lian must confront the horrors of his past in order to dispel the curse of his present.\n\n(Source: Seven Seas Entertainment)	Novel	https://cdn.myanimelist.net/images/manga/3/258775.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
56	Monogatari Series: Second Season	199	This is a story. A story about choices and consequences, confessions resulting in love and rejection, and decisions leading to sacrifice and tragedy.\n\nKoyomi Araragi's decision to save a blonde vampire and meddle with the supernatural resulted in his death as a human and rebirth as a monster. But this was only one of the countless tragedies and choices that Koyomi would be faced with, and he is confronted with the fact that his seemingly unshakeable and hard-earned relationships do not last. As strange oddities continue to manifest in the world around him, he is faced with impossible choices—to sever his ties with those he loves, or eternally remain a part of the world of monsters and apparitions and watch the world crumble as a result. To accept or reject a confession, and sacrifice his all for the sake of others. However, both of these paths could lead to tragedy and farewells.\n\nThis is a story. A story about Koyomi Araragi coming to realize the consequences of his choices.\n\n[Written by MAL Rewrite]\n\nThis entry includes the second season of the Monogatari Series.	Light Novel	https://cdn.myanimelist.net/images/manga/2/181553.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
57	Monogatari Series: First Season	107	This is a story, a "ghostory" of sorts, about scars that bond, monsters that haunt, and fakes that deceive.\n\nThe story of Koyomi Araragi begins through a fateful encounter with the all-powerful, blonde-haired, "hot-blooded, iron-blooded, and cold-blooded" vampire, later introduced as Shinobu Oshino. Their tragic rendezvous results in the end of Araragi's life as a human and his subsequent rebirth as a vampire—a monster. However, this encounter is only the start of his meddlings with the supernatural. Koyomi's noble personality ultimately sees him getting further involved in the lives of others with supernatural afflictions. This is his desperate attempt at returning to a normal human life, in a paranormal world filled with nothing but tragedy, suffering, and inhumanity.\n\n[Written by MAL Rewrite]\n\nThis entry includes the first season of the Monogatari Series.	Light Novel	https://cdn.myanimelist.net/images/manga/2/279887.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
103	Nanako-san-teki na Nichijou Revival	63	Nanako is an athletic and free-spirited girl that excels in every sport she does. Many of the sports groups at her school request her assistance at important matches. Where she excels the most is when she finds herself in a bind that will strip her of her clothes, while Keisuke Kawara ogles. You would think Kawara is the luckiest boy alive until you see the end result of Nanako's "accidents."\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/1/182345.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
58	Three Days of Happiness	15	The grandiose delusions of 20-year-old university student Kusunoki are shattered when he learns that his future will be miserable. Having to sell his personal items to make ends meet, Kusonoki is offered the chance to sell his lifespan to earn some money. But it is revealed he could part ways with his remaining 30 years of life at a paltry rate—which means that he will never find happiness in this life. Rather than endure misery, Kusonoki decides to sell his life expectancy, leaving him with three months to live.\n\nFeeling liberated from social norms, he sets a series of goals for himself, one of which is to clarify his feelings for his childhood friend Himeno. Meanwhile, Miyagi, the clerk who bought his lifespan, is sent to monitor his activities in the case that Kusunoki may exhibit anti-social behavior. Although annoyed by Miyagi's constant presence, Kusunoki will do everything he can to find a purpose to his existence in the remaining time that he has left.\n\n[Written by MAL Rewrite]	Novel	https://cdn.myanimelist.net/images/manga/3/248674.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
59	Re:ZERO -Starting Life in Another World-	\N	Exiting the convenience store, Subaru Natsuki emerges to a busy town inhabited by humans and demi-humans. Using dragons and carriages as transportation, the town is clearly not the modern-day Japan that he is familiar with. However, as someone who spends his days engrossed in comics and games, Subaru assumes that he is a protagonist in this new fantasy world, harnessing supreme magical powers.\n\nMuch to his dismay, that is not the case and things quickly go awry as he bumps into a group of thugs. Fortunately, a silver-haired beauty named Satella comes to his rescue, while looking for her stolen insignia. In return for her kindness, Subaru offers to help with the search, which eventually leads them to a loot shop. Assuming that the insignia was traded for money, Subaru enters the shop hoping to negotiate with the owner regarding the stolen item. However, much to his surprise, what awaits them is not the insignia but a brutal assassin that leads the two to their demise.\n\nBut instead of waking up in the afterlife, Subaru is shocked to find himself standing alone in the midst of daytime, as if he never left the town in the first place. Thus, his life in another world mysteriously begins a second time.\n\n[Written by MAL Rewrite]	Light Novel	https://cdn.myanimelist.net/images/manga/1/129447.jpg	Releasing	TENRAI	2026-10-12 11:49:19.347128
60	Monogatari Series: Final Season	231	This is a story. The end to the saga of Koyomi Araragi.\n\nThis half-human, half-vampire has stood on the line between reality and the supernatural for far too long. The end to his indecision has finally come. Piece by piece, his humanity was falling away, starting with his reflection. He was becoming one of them—a vampire.\n\nNow, Araragi must choose which world to live in and which to give up. To remain human, he must abandon the friends he made through encounters with the supernatural. On the other hand, he would have to sacrifice his humanity to stay with those he holds dear. \n\nKoyomi Araragi must decide, and his decision will haunt him until the very end. Either way, tragedy seems inevitable, a culmination of every choice made since the very beginning.\n \n[Written by MAL Rewrite]\n\nThis entry includes the final season of the Monogatari Series.	Light Novel	https://cdn.myanimelist.net/images/manga/1/181554.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
61	The Apothecary Diaries	\N	In the East is a land ruled by an emperor, whose consorts and serving women live in a sprawling complex known as the hougong, the rear palace. Maomao, an unassuming girl raised in an unassuming town by her apothecary father, never imagined the rear palace would have anything to do with her—until she was kidnapped and sold into service there.\n\nThough she looks ordinary, Maomao has a quick wit, a sharp mind, and an extensive knowledge of medicine. That's her secret, until she encounters a resident of the palace at least as perceptive as she is: the head eunuch, Jinshi. He sees through Maomao's façade and makes her a lady-in-waiting to none other than the Emperor's favorite consort... so she can taste the lady's food for poison!\n\nAt her lady's side, Maomao starts to learn about everything that goes on in the rear palace—not all of it seemly. Can she ever lead a quiet life, or will her powers of deduction and insatiable curiosity bring her ever more adventures, and ever more dangers?\n\n(Source: J-Novel Club)	Light Novel	https://cdn.myanimelist.net/images/manga/2/176943.jpg	Releasing	TENRAI	2026-10-12 11:49:19.347128
62	Grandmaster of Demonic Cultivation: Mo Dao Zu Shi	27	Plaguing every corner, rumors of the deceased Wei Wuxian never end. Able to control the dead, Wei Wuxian left an epochal dent in the cultivation world, still both feared and revered 13 years later. But when he awakens in the body of a bullied young man who sacrificed his soul to take revenge on his cruel family, Wei Wuxian is faced with trouble once more.\n\nHowever, Wei Wuxian was a mischievous yet brilliant cultivator, and he is not one to be constrained. Using his dark skills, Wei Wuxian interrupts a ritual to capture a powerful cursed arm handled by Lan Sect—a prominent cultivation sect of Gusu, the home of his former acquaintance, the esteemed and poised Lan Wangji.\n\nDespite wishing to hide his past life, Wei Wuxian inevitably gets entangled in the sinister web of the ruling cultivation sects' deepest secrets. With Lan Wangji, he attempts to solve the mystery of the demonic arm, but it is soon apparent that they are only scratching the surface—and the truth may just hold the key to his once disgraceful downfall.\n\n[Written by MAL Rewrite]	Novel	https://cdn.myanimelist.net/images/manga/3/258745.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
63	86: Eighty-Six	\N	Nine years ago, the Empire of Giad declared war on all neighboring countries using an army of autonomous drones known as the Legion. Threatened by the soulless killing machines, the Republic of San Magnolia, home to the silver-haired Alba race, evacuated its citizens inside 85 districts and developed supposedly unmanned drones known as Juggernauts to counter the Legion. Even after years of war, the Republic boasts that they have suffered zero casualties. However, the battlefield bathed in crimson recites a different melody.\n\nThe hand dealt to the Colorata people—a minority forced into living in the "nonexistent" 86th district—is one of utter contempt and scorn. Looked upon as human filth, they are ordered to pilot the Juggernauts as Processors under the command of Republican Handlers.\n\nVladilena Milizé, a republican soldier with a strong sense of justice, detests the way her countrymen treat the 86. When she is assigned to the Spearhead Squadron as their handler, she meets a group of oddballs and eventually grows attached to them—particularly their captain, Shinei Nouzen, a boy with a pure sense of purpose and resolve. However, the path they walk is one riddled with death, and growing close to an 86 may have just set Vladilena down a path of despair.\n\n[Written by MAL Rewrite]	Light Novel	https://cdn.myanimelist.net/images/manga/3/194315.jpg	Releasing	TENRAI	2026-10-12 11:49:19.347128
104	Namae mo Shiranai Machiawase	7	1. Namae mo Shiranai Machiawase\n2. Machiawase no Sono Ato de\n3. Mars no Shinzou no Hitosukui\n4. Ijiwaru na Ko hodo Ijimetai\n5. Mawarimichi shite Ano Ko no Tobira\n6. Tokete Mazatte Natsu no Niwa\n7. Machiawase no Sono Saki de	Manga	https://cdn.myanimelist.net/images/manga/2/205364.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
105	Nana Yuri	7	\N	Manga	https://cdn.myanimelist.net/images/manga/3/169651.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
64	Ascendance of a Bookworm: I'll Do Anything to Become a Librarian!	772	Urano Motosu's lifelong dream to become a librarian comes true. Luck is not on her side, however, as a plethora of books falls on her during an earthquake. On the verge of death, she begs God to be reborn surrounded by nothing but books.\n\nHer wish is fulfilled, albeit not how she expected: Urano is reincarnated as Myne—a sickly five-year-old child with an ardent desire to read—in another world where the upper class controls knowledge, and only the privileged have access to written works. As a commoner, Myne is distraught that she will never be able to find what she is yearning for.\n\nTo obtain books, Myne decides she should make them herself. Currently, she is but a kid thrust into an unknown place—but nothing will not stop Myne from achieving her goal.\n\n[Written by MAL Rewrite]	Light Novel	https://cdn.myanimelist.net/images/manga/1/149552.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
65	Spice & Wolf	\N	A young traveling merchant, Kraft Lawrence, has become accustomed to days of roaming and trading with few companions. Or so it was until one peculiar day when the trader finds a young, naked, wolf-like girl asleep in his wagon.\n\nThe beautiful girl, calling herself Holo, claims to be a local wolf deity worshipped by locals as the God of Good Harvest. Year after year, she ensured they would reap a good harvest, but she has since grown tired of fulfilling the wishes of the ungrateful locals.\n\nHolo ends up striking a deal with Lawrence: if he helps her escape the villagers, she will gladly help him in his merchant endeavors. Together, they roam from town to town in search of business, and Lawrence realizes both the ups and downs of traveling with a haughty and shrewd wolf goddess.\n\n[Written by MAL Rewrite]	Light Novel	https://cdn.myanimelist.net/images/manga/2/153860.jpg	Releasing	TENRAI	2026-10-12 11:49:19.347128
66	Mushoku Tensei: Jobless Reincarnation	330	Killed while saving a stranger from a traffic collision, a 34-year-old NEET is reincarnated into a world of magic as Rudeus Greyrat, a newborn baby. With knowledge, experience, and regrets from his previous life retained, Rudeus vows to lead a fulfilling life and not repeat his past mistakes.\n\nNow gifted with a tremendous amount of magical power as well as the mind of a grown adult, Rudeus is seen as a genius in the making by his new parents. Soon, he finds himself studying under powerful warriors, such as his swordsman father and a mage named Roxy Migurdia—all in order to hone his apparent talents. But despite his innocent exterior, Rudeus is still a perverted otaku, who uses his wealth of knowledge to make moves on women whom he could never make in his previous life.\n\n[Written by MAL Rewrite]	Light Novel	https://cdn.myanimelist.net/images/manga/3/120337.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
67	The House in Fata Morgana	21	You awaken in a decrepit old mansion.\n\nA woman with eyes of jade stands before You, informing You that You are the Master of the house, and she Your Maid. However, You have no memories, no concept of self—or, indeed, any certainty that You are even alive. The Maid invites You to join her on a journey through the mansion's lifeless halls, to behold the numerous tragedies that have befallen its residents. She suggests that among them, perhaps You will find some trace of Yourself.\n\n(Source: MangaGamer, edited)	Light Novel	https://cdn.myanimelist.net/images/manga/2/193634.jpg	Finished	TENRAI	2026-10-12 11:49:19.347128
68	Naruto	700	Whenever Naruto Uzumaki proclaims that he will someday become the Hokage—a title bestowed upon the best ninja in the Village Hidden in the Leaves—no one takes him seriously. Since birth, Naruto has been shunned and ridiculed by his fellow villagers. But their contempt isn't because Naruto is loud-mouthed, mischievous, or because of his ineptitude in the ninja arts, but because there is a demon inside him. Prior to Naruto's birth, the powerful and deadly Nine-Tailed Fox attacked the village. In order to stop the rampage, the Fourth Hokage sacrificed his life to seal the demon inside the body of the newborn Naruto.\n\nAnd so when he is assigned to Team 7—along with his new teammates Sasuke Uchiha and Sakura Haruno, under the mentorship of veteran ninja Kakashi Hatake—Naruto is forced to work together with other people for the first time in his life. Through undergoing vigorous training and taking on challenging missions, Naruto must learn what it means to work in a team and carve his own route toward becoming a full-fledged ninja recognized by his village.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/249658.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
69	Boruto: Naruto Next Generations	81	Naruto Uzumaki has finally achieved his dream of becoming Hokage, the leader of the Hidden Leaf Village that he spent his teenage years fighting to protect. Naruto and his peers now live in a world of peace, working hard to uphold an international truce built on good will and diplomacy.\n\nHowever, this stasis comes at a personal cost for the aging hero. Naruto and the shinobi he grew up alongside find that working to upkeep the neutral world takes them away from their families, and even the legendary warriors of Naruto's generation must contend with being mediocre parents to their bitter children, including his own son Boruto.\n\nBoruto Uzumaki faces a world completely unlike that of his father, finding unique trouble in the distance between the two. Contending with a society that heaps an unbearable load of pressure on his shoulders over his status as the Hokage's son, Boruto carves his own path through the world, fighting to make a name for himself as evil forces threaten to shatter the peace his father helped create.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/181968.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
70	Naruto: The Seventh Hokage and the Scarlet Spring	10	The sun has set on Naruto Uzumaki's youth and is rising on the children of the next generation. One of these kids is Sarada Uchiha, daughter of Naruto's best friends Sasuke Uchiha and Sakura Haruno. Sharing a strong likeness with her father, Sarada has always wondered why she doesn't have any of her mother's features. When she discovers a photograph featuring Sasuke's old comrade Karin, Sarada is shocked to discover that she bears more of a resemblance to this strange woman than she does to her mother.\n\nWhen Sasuke returns to the village with news of a massive impending threat, Naruto obeys his duty as the Seventh Hokage and accompanies his old friend on an investigative mission. Unbeknownst to them both, Sarada and her friend Chouchou Akimichi pursue them, intent on solving the mystery of Sarada's parentage.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/161762.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
71	Naruto: Itachi's Story	12	The story will focus on the brothers who have eyes that see through to the truth and who live on the threshold of hope and despair. Itachi's past and Sasuke's future will be made clear.	Light Novel	https://cdn.myanimelist.net/images/manga/2/190847.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
72	Naruto: Sasuke's Story - The Uchiha and the Heavenly Stardust	10	Sasuke Uchiha heads for an astronomical observatory, far from the Land of Fire. There, he syncs up with Sakura, and together they dive into an undercover investigation in search of traces of the Sage of Six Paths! They discover a plan that goes beyond life and death, and a battle that will test this husband-and-wife team till death do they part.\n\n(Source: VIZ Media)	Manga	https://cdn.myanimelist.net/images/manga/1/276114.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
74	Naruto: Konoha's Story - The Steam Ninja Scrolls: The Manga	15	Lively teenager Mirai Sarutobi is determined to become a respected ninja, aspiring to match the legacies of her late father, Asuma, and grandfather, Third Hokage Hiruzen. As a regular bodyguard for Seventh Hokage Naruto Uzumaki, the active village leader, she feels she is steadily progressing toward her goal. When entrusted with escorting Sixth Hokage Kakashi Hatake during a border inspection, an eager Mirai senses a chance to establish her reputation by defending Kakashi against countless enemies. But what she anticipates to be a perilous, career-defining two-day mission turns out to be a leisurely 20-day vacation.\n\nReeling from her disappointment, Mirai struggles to enjoy touring hot springs alongside the absent-minded Kakashi and his overzealous friend Guy Might. As Mirai finally relaxes, however, she is suddenly offered a tantalizing opportunity—one that may just be too good to be true.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/282751.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
75	Naruto: Innocent Heart, Demonic Blood	19	Naruto, a born troublemaker, has the worst grades of anyone at Ninja Academy. But he has big dreams and swears that someday he'll be a respected warrior and the leader of his village! After barely graduating from the academy, Naruto officially becomes a full-fledged ninja and starts accepting assignments. He's thrilled about embarking on his first big job, a bodyguard mission, but his enthusiasm soon turns to panic when his group is ambushed by the powerful, vicious Demon Brothers. Can Naruto triumph over these fearsome foes?	Light Novel	https://cdn.myanimelist.net/images/manga/3/261705.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
76	Naruto: Chibi Sasuke's Sharingan Legend	26	A spin-off manga series about the character Uchiha Sasuke from the series Naruto. The series shows a more humorous side to the normally cool and aloof Sasuke.\n\n(Source: Saiyan Island)	Manga	https://cdn.myanimelist.net/images/manga/3/181265.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
77	Boruto: Naruto the Movie	7	Boruto is the son of the 7th Hokage Naruto who completely rejects his father. Behind this, he has feelings of wanting to surpass Naruto, who is respected as a hero. He ends up meeting his father's friend Sasuke, and requests to become... his apprentice!? The curtain on the story of the new generation written by Masashi Kishimoto rises!\n\n(Source: ANN)	Light Novel	https://cdn.myanimelist.net/images/manga/1/164766.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
78	Naruto Ninden Series	14	1. Naruto: Dokonjou Ninden (Tale of the Utterly Gutsy Shinobi)\n2. Naruto: Dojunjou Ninden (The Tale of the Utterly Purehearted Shinobi)	Light Novel	https://cdn.myanimelist.net/images/manga/2/70963.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
79	The Last: Naruto the Movie	5	The moon is beginning to fall, and at the rate it's going, it is doomed to fall on the Earth. The countdown for the survival of the planet begins. Among the havoc, Hinata's younger sister Hanabi is captured by the mysterious enemy, Toneri Ootsutsuki. Naruto must overcome great danger on a mission to save Hanabi and the world along with Hinata, Sai, Shikamaru, and Sakura in their final story.\n\n(Source: ANN)	Light Novel	https://cdn.myanimelist.net/images/manga/1/144797.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
80	Renge to Naruto!	\N	It's been a few months since the neighborhood Chinese restaurant closed down, and when I stopped by for the first time in a while, I found that it had been transformed into a flashy, mysterious restaurant with its old signboard still intact. When I went inside, there was a gal there... This is a story about a Chinatown restaurant where gals are hospitable.\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/1/299691.jpg	Releasing	TENRAI	2026-12-11 19:27:14.5076
81	Naruto Jinraiden: Okami no Naku Hi	6	The novel follows Uchiha Sasuke as he journeys to the Howling Wolf Village, where Itachi's eye medicine was produced.	Light Novel	https://cdn.myanimelist.net/images/manga/2/152723.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
82	Naruto Shinden Series	28	A series of Naruto novels linking the Naruto and Boruto series.\n\n1. Konoha Shinden: Yukemuri Ninpouchou [Hinata Shou]\n2. Naruto Shinden: Oyako no Hi (Naruto's Story: Family Day) [Miyamoto Mirei]\n3. Sasuke Shinden: Shitei no Hoshi (Sasuke's Story: Star Pupil) [Esaka Jun]\n4. Shikamaru Shinden: Maichiru Hana wo Ureu Kumo (Shikamaru's Story: Mourning Clouds) [Yano Takashi]	Light Novel	https://cdn.myanimelist.net/images/manga/1/204432.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
83	Naruto - Mission: Protect the Waterfall Village!	16	It was supposed to be just an ordinary, C-rank assigment—but nothing about ninjutsu is as simple as it seems...\n\nSquad Seven's latest job is a real snore—escorting a young, cowardly leader named Shibuki back to the remote Hidden Waterfall Village. They arrive without a problem, but get stuck cleaning the village pond! While Naruto and his pals pick up the trash, Kakashi is called back to his home village on urgent business.\n\nThen, without warning, a brilliant rogue ninja shows up in tow with his evil henchmen. Suien desperately desires the Hidden Waterfall's most precious possession, a secret potion called the Hero's Water. And as Squad Seven quickly discovers, the guy will do absolutely anything to get it! With their fearless sensei gone, Naruto, Sasuke, and Sakura find themselves in the most deadly situation of their young lives.\n\n(Source: VIZ Media)	Light Novel	https://cdn.myanimelist.net/images/manga/2/261417.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
84	Naruto Retsuden Series	24	In the Naruto Retsuden series:\n\n1. Kakashi Retsuden: Rokudaime Hokage to Ochikobore no Shounen (Kakashi's Story: The Sixth Hokage and the Failed Prince)\n2. Sasuke Retsuden: Uchiha no Matsuei to Tenkyuu no Hoshikuzu (Sasuke's Story: The Uchiha and the Heavenly Stardust)\n3. Naruto Retsuden: Uzumaki Naruto to Rasen no Tenmei (Naruto's Story: Uzumaki Naruto and the Spiral Destiny)	Light Novel	https://cdn.myanimelist.net/images/manga/2/253962.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
85	Naruto: Blood Prison	9	After being captured for attempting to assassinate the leader of Kumogakure, the Raikage, and killing Jounin from Kirigakure and Iwagakure, Naruto is imprisoned in Houzukijou, a criminal containment facility also known as the Blood Prison. \n\nThe master of the castle, Mui, uses the ultimate imprisonment jutsu to steal power from the prisoners. In this place, something is aiming for Naruto's life. The battle to prove his innocence and uncover the truth has begun for Naruto and his friends.\n\n(Source: AnimeAvenue)	Light Novel	https://cdn.myanimelist.net/images/manga/2/228889.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
86	Naruto: Dai Katsugeki! Yuki Hime Ninpouchou Datteba yo!!	\N	Kakashi orders Naruto, Sasuke, and Sakura to watch a movie before their next mission. Naruto is a big fan of the lead actress. After the movie, they see the heroine in person and being chased. They help her and Naruto asks for an autograph but she wouldn't give him one. When the three returns, Kakashi tells them about their mission: to escort the actress to the Snow Country to film a new movie. \n\n(Source: ANN)	Light Novel	https://cdn.myanimelist.net/images/manga/3/228873.jpg	Finished	TENRAI	2026-12-11 19:27:14.5076
166	Bleach: Spirits Are Forever with You	28	Follows the events during the seventeen month timeskip after the Aizen battle, involving the eighth generation Kenpachi and a revived Szayel Aporro Granz.	Light Novel	https://cdn.myanimelist.net/images/manga/1/347748.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
88	Innocent Bird	13	The angel Karasu comes to Earth on a mission to convince a demon, Shirasagi, to return to Hell. But Shirasagi is nothing like his wicked peers. He lives in an abandoned bar and is a practicing priest so that he can realize his one wish: to seek redemption from God and turn into a human.\n\nKarasu lets Shirasagi off the hook, as he is no ordinary angel either. Although he is one of the Powers—warrior angels tasked with maintaining the natural order—he consistently doubts the existence of God and his own purpose in life. As two misfits, these supernatural beings grow close and strike up an unlikely relationship. To escape their binding chains, Karasu and Shirasagi are prepared to do whatever it takes to protect the other; however, that same love may just become their doom.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/286041.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
89	Nanoka no Kare	86	When Nanoka was in middle school, she got her first confession. Feeling that the boy really liked her, she started dating him. Only to find out later that he only used her to show off in front of his friends. Betrayed, Nanoka is now in high school and hesitates getting into another relationship.\n\nThough a chance encounter with a stranger's breakup in a fast food restaurant soon changes her mind. Both her and the stranger were betrayed in their first relationships...and this brings up a different feeling in her heart. After seeing the stranger again in the streets, she makes her first confession with him. Only to find out that they are from two different worlds.\n\n(Source: Chibi Manga)	Manga	https://cdn.myanimelist.net/images/manga/2/162757.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
90	Nanako-san-teki na Nichijou Dash!!	49	Nanako is an athletic and free-spirited girl that excels in every sport she does. Many of the sports groups at her school request her assistance at important matches. Where she excels the most is when she finds herself in a bind that will strip her of her clothes, while Keisuke Kawara ogles. You would think Kawara is the luckiest boy alive until you see the end result of Nanako's "accidents."\n\n(Source: MU)\n\nAlso includes Daibouken series.	Manga	https://cdn.myanimelist.net/images/manga/2/172693.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
91	Nakahara-kun no Kahogo na Imouto	\N	Nakahara Yuusuke is a mediocre high school student, has a secret that he can't tell anyone—his sister Maria who is very overprotective. He took the chance of his admission to live separately from her, but after a year had passed Maria entered the same high school as him...	Manga	https://cdn.myanimelist.net/images/manga/2/158846.jpg	Releasing	TENRAI	2026-12-11 19:30:53.781589
92	A Girl Who Is Unaware of Something	13	The daily lives of a short coffee shop manager and the café's waitress.	Manga	https://cdn.myanimelist.net/images/manga/1/268771.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
93	Nanako-san-teki na Nichijou	38	Nanako is an athletic and carefree girl. But she is too carefree she often ends up in embarrassing situations which most of it is witnessed by her classmate Kawara who, like any normal guy would, enjoys it very much.\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/1/117775.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
94	The Seven Deadly Sins: Original Sins Short Story Collection	6	1-3. Edinburgh no Kyuuketsuki (The Vampire of Edinburgh)\n4. Kiken na Otsukai♥ (A Dangerous Mission♥)\n5. Character Ninki Touhyou Kekka Happyou Manga (Character Popularity Poll Official Results Manga)\n6. Nanatsu no Taizai ("The Seven Deadly Sins" - Pilot Story)	Manga	https://cdn.myanimelist.net/images/manga/3/279475.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
95	Nan no Torie mo Nai Heibon na Ore ga Bijin Futago Shimai wo Inochigake de Tasuketa Kekka, Jitsu wa Yandere Datta Futari wo Gachi Horesaseteshimatta Ken	\N	Ryouya Yagami, an ordinary high school boy with no particular redeeming qualities, saved the lives of the school's idol twin sisters from a violent thug. That was the beginning of their sweet yet abnormal "repayment." Reona and Riona close the distance, affirming his every move and spoiling him to the absolute limit. However, their love is a yandere obsession that goes way beyond just being super heavy...!? Dragging in his family, his environment, and everything else around him, the twin sisters completely seal off Ryouya's escape routes. They are undeniably cute, but there is nowhere to run. What will become of Ryouya's fate now that he is locked onto by a 100% pure desire for monopoly!? Packed with lovey-dovey moments! An unpredictable romantic comedy where the protagonist gets completely tossed around, officially begins!\n\n(Source: Hifumi Shobo, translated)	Manga	https://cdn.myanimelist.net/images/manga/3/349423.jpg	Releasing	TENRAI	2026-12-11 19:30:53.781589
96	Nanako-san-teki na Nichijou RE	26	\N	Manga	https://cdn.myanimelist.net/images/manga/3/70261.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
97	The Seven Stories	8	1. Nanatsu no Taizai (The Seven Deadly Sins)\n2-3. Mayoe Kohitsuji-tachi!\n4. Cowgirl Tai Sora Tobu Enban\n5. Blizzard Axel\n6-7. Memory of Moon\n8. Mujihi na Country Girl	Manga	https://cdn.myanimelist.net/images/manga/3/141177.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
98	Let It Cry	6	Maya, an abused worked at a freak show, meets and falls in love with a wealthy local man named Nagisa Seiji.	Manga	https://cdn.myanimelist.net/images/manga/1/280711.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
99	Namaiki na Ryouken no Shitsukekata	\N	The drug dealer Shinjuku police station's detective Ao was tracking for half a year was caught by a man that appeared suddenly. The problem is that Ao inhaled some of the evidence by accident. A young man by the name of Noe helps Ao who has lost consciousness after the fact. He's reprimanded by his boss and receives sarcastic remarks from his co-workers. At that time Ao receives a photograph, a photograph that shows a dead Naji, who was Ao's S. It's hunt or be hunted, eat or be eaten, the heated race of the yakuza men.\n\n(Source: Bakeneko Scanlations)	Manga	https://cdn.myanimelist.net/images/manga/1/99781.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
100	Na*Na*Ki!!	\N	The youngest of seven sisters, Nanaki's goal is to "grow another 20cm and become an adult." Now she's a senior in high school and still baffles her friends with her childish ways. But simple sincerity is Nanaki's greatest power, and friendship is the most important thing in the world to her. Problems like volunteering to be class president won't stand in her way...\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/1/7702.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
101	Little Cry Baby	6	College student Kishino-kun is a slightly blundering, but cute and adorable guy that everyone loves. Classmate Fujimoto-kun is resident ladies man, but you can always count on him to bail you out of a sticky situation. What happens when these two fall in love? \n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/2/5526.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
102	Naqua-den	25	Japan is being invaded by parasitic gods. The only one left to stop them is Nakua, the spider god. She enlists the help of Kanda Tarou, an otherwise normal boy who has the Nakua's spider familiar, Taroumaru, resting inside him. Together they free Japan's gods from the control of the parasites.\n\n(Source: Dan of Population GO)	Manga	https://cdn.myanimelist.net/images/manga/1/163096.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
108	Nama Loli♡	8	1. CosPako! Shiro-chan no Baai\n2. CosPako! Kuro-chan no Baai\n3. Oneechan\n4. Namakemono\n5. Furachimono\n6. Mijukumono\n7. Okinodoku desu ga, Bouken no Sho wa Kieteshimaimashita (Unfortunately, Records of My Adventure Were Erased)\n8. Suteki na Kuu-chan♡ (The Lovely Kuu-chan)	Manga	https://cdn.myanimelist.net/images/manga/2/181871.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
109	Naimaze na Netsujou	6	Iori, a highschool student, fantasizes about being held by handsome men. His stepbrother, Ayato, has a face that's just his type. Though he spends his days masturbating with his stepbrother in mind, he tries to stay away from Ayato, as he becomes overcome with lust whenever he smells Ayato's scent, or sees his cold gaze. Just when Iori is trying to prevent himself from getting carried away, thinking "I have to stop this," he discovers Ayato, who has brought a guy into his room...\n\n(Source: Overlap, translated)	Manga	https://cdn.myanimelist.net/images/manga/2/318723.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
110	Natsu-iro Danshi	6	A new school year is often synonymous with new class and getting to know your peers. It is an opportunity to meet new people & making new friends. And sometimes it doesn't take much to bring two people together, who at first seems to have nothing in common, just like Tomoyuki and Aoi. Nothing seems to predestinate them to be more than just classmates, and yet the simple fact of sharing the same surname seems to make Aoi consider Tomoyuki his future best friend. Even though Tomoyuki is reluctant at first, he is gradually tamed by this exuberant boy. Until the day he realizes a new overwhelming feeling, but it's already too late to go back... (Source: Team Fairy Rose) \n\nAlso includes "Oh My Lovelife" and "Shiawase na Bokura."	Manga	https://cdn.myanimelist.net/images/manga/3/90013.jpg	Finished	TENRAI	2026-12-11 19:30:53.781589
111	One-Punch Man	\N	After rigorously training for three years, the ordinary Saitama has gained immense strength which allows him to take out anyone and anything with just one punch. He decides to put his new skill to good use by becoming a hero. However, he quickly becomes bored with easily defeating monsters, and wants someone to give him a challenge to bring back the spark of being a hero.\n\nUpon bearing witness to Saitama's amazing power, Genos, a cyborg, is determined to become Saitama's apprentice. During this time, Saitama realizes he is neither getting the recognition that he deserves nor known by the people due to him not being a part of the Hero Association. Wanting to boost his reputation, Saitama decides to have Genos register with him, in exchange for taking him in as a pupil. Together, the two begin working their way up toward becoming true heroes, hoping to find strong enemies and earn respect in the process.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/80661.jpg	Releasing	TENRAI	2026-12-11 19:31:09.531914
112	One Piece: Ace's Story	6	The infamous Portgas D. Ace's departure from Dawn Island marks the beginning of his pirate adventure, and he immediately finds himself deserted on an uninhabited, desolate island. There, he meets a mysterious man, who quickly becomes drawn to Ace's personality and befriends him. Aiming to get themselves off the island, the duo decides to work together to build a boat.\n\nHowever, due to a lack of food on the isle, the pair only have so much time to finish making their craft, causing tension to arise between the two. Nonetheless, the appearance of a special fruit may give them the hope needed to escape the island—because if they succeed, they vow to sail the Grand Line together.\n\n[Written by MAL Rewrite]\n\nIncluded one-shots:\nVolume 1: Roronoa Zoro, Umi ni Chiru (Zolo Overboard)\nVolume 2: Nami vs. Kalifa	Manga	https://cdn.myanimelist.net/images/manga/2/266074.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
113	One Piece: Shokugeki no Sanji	6	On the morning before he meets the crew of the Straw Hat Pirates, young sous-chef Sanji enjoys a peaceful day at work onboard the floating restaurant Baratie. His momentary stasis is broken by the arrival of a food critic with gourmet tastes—a woman who is completely unimpressed with the food she's served by Baratie's staff.\n\nWith Baratie's head chef Zeff away on business, Sanji must deliver a meal capable of silencing the complaining critic before she can depart with a bad taste in her mouth.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/265963.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
114	Wanted! Eiichiro Oda Before One Piece	5	A collection of short stories drawn by Oda Eiichiro before One Piece became a major hit.\n\n1. Wanted!\n2. Kami kara Mirai no Present (God's Gift for the Future)\n3. Ikki Yakou\n4. Monsters\n5. Romance Dawn	Manga	https://cdn.myanimelist.net/images/manga/1/170782.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
115	A Delinquent's Life Hacks	109	Quickly intimidated by his frightening gaze, many people wish they could avoid any contact with Kyou Sakurai. However, one only needs to spend a little bit of time with him to realize that beneath his scary appearance lies a warm personality. He gives short pieces of advice to everyone he meets, making their day brighter. With more people being drawn to Sakurai's considerateness, his entourage starts to grow as he continues to build strong bonds with everyone around him.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/226429.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
116	Tobaku Datenroku Kaiji: One Poker-hen	155	In the aftermath of the disclosure game that won two Mahjong anomalies, the villainy "17 steps" game, Kazuya sets forth a gamble of 2,000,000,000 Yen! How will Kaiji survive?!	Manga	https://cdn.myanimelist.net/images/manga/3/311934.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
117	One Piece Novel: Ace's Story	11	Washed up on the shores of a deserted island at the edge of the East Blue Sea, two men from different backgrounds unite in their shared thirst for adventure. One of them, Portgaz D. Ace, will follow in his infamous father’s footsteps as the fearless captain of a pirate crew. The other, Masked Deuce, becomes the reluctant first member of Ace’s Spade Pirates. Survival is not enough for these seafaring buccaneers, as together they seek treasure, excitement, and a route to the New World.\n\n(Source: Viz Media)	Light Novel	https://cdn.myanimelist.net/images/manga/2/232216.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
118	One Piece Party	34	Spin-off of One Piece, which takes place post-timeskip, showing the cast in SD/chibi form and features their hilarious antics around various islands while out in the sea.	Manga	https://cdn.myanimelist.net/images/manga/2/165199.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
119	One Piece: Mugiwara Daigekijou	13	A series of 3-page long One Piece omake manga strips drawn by Eiichiro Oda. Their stories tend to parody other genres such as science fiction or fairy tales. Most of them were initially published as bonus content in One Piece Complete Collection between the 2nd Log (2005) and the 20th Log (2012). The anime adapted the five initial chapters in the recap episodes 279–283.\n\nThe Straw Hat Theater concept was created when Oda was given three blank sheets of paper by his editor and told to draw anything.\n\n(Source: One Piece Wiki)	Manga	https://cdn.myanimelist.net/images/manga/2/273090.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
167	Bleach: We Do Knot Always Love You	3	The novel focuses on the reconstruction of Soul Society after Yhwach's defeat, and on the official couples' love lives and marriage: specifically, on Rukia and Renji's childhood friend romance.\n\n(Source: TV Tropes)	Light Novel	https://cdn.myanimelist.net/images/manga/2/189156.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
120	One Pound Gospel	37	Kosaku Hatanaka is a natural at boxing, but he can't control his voracious appetite. As a result, he has been forced to change his weight, going from flyweight, all the way up to feather weight, something his trainer tells him he doesn't have the frame for. On top of this he accepts challenges from higher weight classes, giving his coach (and himself) constant trouble.\n\nInto this picture steps Sister Angela, a novice nun who takes Kosaku on as a personal project, determined to set him on the right path and break his habit of gluttony. Unfortunately, closeness can sometimes breed feelings of affection, which Kosaku begins to develop. Even worse, Sister Angela realizes she's beginning to have the same problems as well.	Manga	https://cdn.myanimelist.net/images/manga/2/19250.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
121	One Piece: Loguetown-hen	8	One Piece: Loguetown Arc is a novelization of Eiichiro Oda's intended story elements for the Loguetown Arc, later used in the anime as a filler.\n\n(Source: One Piece Wikia)	Light Novel	https://cdn.myanimelist.net/images/manga/3/270719.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
122	One Piece Novel: Law's Story	5	Future Warlord of the Sea and fierce ally of Luffy's Straw Hat Crew, young Trafalgar Law says farewell to his savior Corazon and starts his career as a surgeon and buccaneer! Along the way he meets an eccentric inventor named Wolf, Bepo the talking polar bear, and the mischievous orphans Shachi and Penguin... Follow along as the Heart Pirates begin their adventures together in this exciting novelization of Law's youth!\n\n(Source: VIZ Media)	Light Novel	https://cdn.myanimelist.net/images/manga/1/251912.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
123	Gekijouban One Piece: Stampede	8	The world's greatest exposition of the pirates, by the pirates, for the pirates—the Pirates Festival. Luffy and the rest of the Straw Hat Crew receive an invitation from its host Buena Festa who is known as the Master of Festivities. They arrive to find a venue packed with glamorous pavilions and many pirates including the ones from the Worst Generation. The place is electric.\n\n(Source: ANN)	Light Novel	https://cdn.myanimelist.net/images/manga/1/230439.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
124	One Piece Novel: Heroines	10	Go behind the runway as style icon Nami stars in a life-changing fashion show, observe wise Robin as she helps to decipher an ancient tablet with Koala and Sabo, watch as solemn Princess Vivi receives a love letter from an unexpected admirer, and check out Ghost Princess Perona's battle over the last bottle of wine with Zolo and Mihawk!\n\n(Source: VIZ Media)	Light Novel	https://cdn.myanimelist.net/images/manga/1/251914.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
125	One Piece Gakuen	\N	Koby is a teenager who has recently transferred to the New World Academy. Fed up with his former upperclassman Alvida's dealings, Koby is willing to make one hundred friends at his new school. It is not long until he meets a boy made of rubber named Monkey D. Luffy, with whom he becomes inseparable in a matter of minutes.\n\nUnder the guidance of their apathetic teacher, Koby and Luffy are bound to have eventful lives and interact with their eccentric classmates. During their everyday adventures at the academy, they face the seven most powerful students in the school, the Shichibukai, and defy the rules imposed by the student council headed by the teachers' lackey, Lucci Rob.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/233977.jpg	Releasing	TENRAI	2026-12-11 19:31:09.531914
126	One Piece Novel: Mugiwara Stories	9	A collection of short stories from the perspective of "normal people" who have encountered the Straw Hat Pirates.	Light Novel	https://cdn.myanimelist.net/images/manga/2/232215.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
127	One Piece: Taose! Kaizoku Ganzack	\N	While Luffy and his crew of Zoro and Nami are starving on their small boat, they are attacked by a large monster. Nami is taken away, while Luffy and Zoro wash up on shore. There they meet a young girl, Medaka, and learn of the sad history of the island. The evil Pirate Ganzack has taken away all the men in the village and enslaved them, including Medaka's father. Now Luffy, Zoro, and Medaka must infiltrate Ganzack's base in order to rescue the villagers and Nami.\n\n(Source: ANN)	Light Novel	https://cdn.myanimelist.net/images/manga/2/178412.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
128	One Pair Lady	75	Adel never intended to make her living at the card tables of casinos, but as an orphan with few other talents, her gift for gambling was too valuable to pass up. But one day, when she stumbles upon a young boy in danger, she sees an opportunity to finally pay forward the help she received as a child. She promises Ed that she will look after him—until she is suddenly sent 10 years into the future! Now, unable to return, she must follow any clues she can find to lead her back to the boy she swore to protect. But when her path leads her to a decadent casino cruise run by a wealthy and mysterious young nobleman, Adel begins to uncover more questions than answers...\n\n(Source: Tappytoon)	Manhwa	https://cdn.myanimelist.net/images/manga/1/263196.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
129	One Piece 1000-wa Kinen! Tokubetsu Bangai-hen	19	Collection of 19 short stories, with the theme of pirates, by various Weekly Shounen Jump mangaka that had ongoing serializations in the 2021 #5-6 issue.	Manga	https://cdn.myanimelist.net/images/manga/3/266234.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
130	Koisuru One Piece	199	The premise of this gag manga spinoff is about three high school students: a young male student, his girlfriend and a third wheel who is a One Piece fanatic. Their names are similar to the Straw Hat Pirates and the group form a fan club dedicated to One Piece. Each chapter is a parody of the series.\n\n(Source: One Piece Wiki)\n\nIncluded one-shot:\nVolume 2: Heyasagashi	Manga	https://cdn.myanimelist.net/images/manga/1/222841.jpg	Finished	TENRAI	2026-12-11 19:31:09.531914
131	Soft Shell	6	A poignant and intelligent collection of short stories linked to the progression of the seasons.\n\n1. Soft Shell\n2. Falling In Love With the Sky\n3. One Piece (The Dress)\n4. The Name Of Water\n5. Tough\n6. Wind Grass Child	Manga	https://cdn.myanimelist.net/images/manga/1/266556.jpg	Finished	TENRAI	2026-12-11 19:31:10.302833
132	One Piece: Koby-ni no Kobiyama - Uri Futatsunagi no Daihihou	49	The manga revolves around a normal student that looks like the popular One Piece character Koby.\n\nIncluded one-shot:\nVolume 3: Chiyoko-chan wa Dojicchau	Manga	https://cdn.myanimelist.net/images/manga/1/222839.jpg	Finished	TENRAI	2026-12-11 19:31:10.302833
133	Ohana Moyou no One-Piece	4	Tomboyish Ayuka is in love with her childhood friend Sakamoto. At the start of her third year of middle school she meets a new friend Sally-chan. Sally-chan also seems to have feelings for Sakamoto. Will Ayuka have the courage to confess her feelings or will Sally-chan beat her to it? \n\n(Source: Alice Dreams)	Manga	https://cdn.myanimelist.net/images/manga/5/344003.jpg	Finished	TENRAI	2026-12-11 19:31:10.302833
134	I Want to Be Naughty	7	1-3. Warui Koto Shitai\n4. Sonogo no Warui Koto\n5. Kamatte Hoshi no (I Want Your Attention)\n6. Sono Te ni wa Kanawanai (I'm No Match Against Those Hands)\n7. Boku wa Hikari wo Aisu (I Love His Light)	Manga	https://cdn.myanimelist.net/images/manga/3/186969.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
168	Bleach: The Death Save the Strawberry	7	A novel set during the seventeen month timeskip after the battle with Aizen.	Light Novel	https://cdn.myanimelist.net/images/manga/1/77703.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
135	Dull Businessman and Naughty High School Girl	43	Yamada Hiroyuki is 26 years old, has a stable job, is an otaku, but is overwhelmed by the ideas and thoughts of his family, i.e. marriage and criticism over his childish hobbies. He decides to leave the house and go to live in an apartment, alone and happy, but the perfect image he had in mind when he moved in was destroyed when he learned that his neighbor is a yankee schoolgirl. However he soon discovers her real personality is quite awkward and very tender. Will the story of these two advance for the better?\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/2/215418.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
136	I'm Giving the Disgraced Noble Lady I Rescued a Crash Course in Naughtiness: I'll Spoil Her with Delicacies and Style to Make Her the Happiest Woman in the World!	58	Deep in the forest lives Allen, a misanthropic wizard. He is called "Demon Lord" and feared by those around him.\n\nOne day, while living out his life as a hermit, he finds a young girl named Charlotte who collapsed in the forest. Although innocent, she was accused of committing evil deeds, had her engagement annulled, and was forced to flee her country.\n\nUpon hearing that, Allen recalled the bitter experience of being betrayed by a party he once believed to be his companions. Hearing the story of the 17-year-old's exploitation, Allen decides, "I'll let her live in my mansion, and I'll teach her all sorts of bad things..."\n\n(Source: Shufu to Seikatsu-sha, translated)	Manga	https://cdn.myanimelist.net/images/manga/2/236421.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
137	Naughty Succubus "Saki-chan"	\N	The delinquent succubus, Saki-chan, appeared in front of Ryou Shakuba (age 18), who had just fulfilled his wish of living in the metropolis by himself...! The cohabitation with a pure succubus (totally non-H), starts!\n\n(Source: Seikaisha, translated)	Manga	https://cdn.myanimelist.net/images/manga/3/222522.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
138	Sorry For Doing Naughty Deeds	3	1) Mikado x Towa's Story\n\n2) Shinonome x Yukimura's Story\n\n3) Aikawa Family Extra	Manga	https://cdn.myanimelist.net/images/manga/3/30736.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
139	Goinda's Naughty Secret	\N	Bonsuke Hirano, an exceptionally ordinary high school boy, returns to his homeroom after school to pick something up, only to find the school's number-one serene beauty, Kokuru Gouinda, fidgeting around in his desk...\n\n"Huh? Does she...like me? Wait, maybe not?" \n\nA young man's naivety meets the full force of a gal's allure in this tantalizing tale of teen love!\n\n(Source: Square Enix)	Manga	https://cdn.myanimelist.net/images/manga/1/292631.jpg	Releasing	TENRAI	2026-12-11 19:31:30.757766
140	Unexpectedly Naughty Fukami	\N	Kaji is perfect. He's dependable, friendly, smart, and always helping others out with a smile on his face. But this perfect boy image is just that—a facade! In reality, Kaji is quick to judge others, especially if they're potential dates, and he's seeking someone worthy of his perfection. But when he's forced to spend the night with the sloppy and quiet IT guy, Fukami, he quickly learns there's more to someone than first impressions! Beneath the baggy clothes and glasses is a man who is surprisingly beautiful and totally Kaji's type. But when it comes to mixing business with pleasure, can Kaji really afford to put his perceived personality at risk? If Fukami keeps making those faces, then... yes!\n\n(Source: Seven Seas Entertainment)	Manga	https://cdn.myanimelist.net/images/manga/3/294330.jpg	Releasing	TENRAI	2026-12-11 19:31:30.757766
141	Naughty Girlfriend	12	1. Sennyuu Sousakan Saejima Atsuko (Undercover Investigator Saejima Atsuko)\n2. Kairaku Restaurant ni Youkoso!! (Welcome to Pleasure Cafe!!)\n3. Henkare (Pervert Boyfriend)\n4. Henkano♡ (Pervert Girlfriend)\n5. Henkoi (Perverted Love)\n6. Kitakaze no Koiwazurai (Kitakaze's Lovesickness)\n7. Toshiue no Otouto (Older Little Brother)\n8. Deli Mama (Delivery Mama & Love)\n9. Hikkoshi (Moving In)\n10. Natsu no Tokubetsu Hoshuu (Special Training During Summer/Summer's Special Remedial Lessons)\n11. Cheer Girl\n12. Boku no Maid (My Maid)	Manga	https://cdn.myanimelist.net/images/manga/1/70555.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
142	My Naughty Deity	59	The reserved ethics teacher, Jeon Haesul, leading a life without many aspirations, unexpectedly finds herself residing next to a deity of desire and pleasure named 'Dionysus' or simply Dio, who exudes a captivating fragrance with a seductive appearance. The essential ingredient for Dio's creation of wine is the unfulfilled deep desires that individuals carry throughout their lives, and Haesul happens to possess them! All she craves is the routine tranquility of everyday life, having lived without any other dreams or desires. Dio, in his relentless efforts to awaken Haesul's profound desires, employs his divine abilities, turning her life into a constant source of annoyance.\n\n(Source: Naver Corporation, translated)	Manhwa	https://cdn.myanimelist.net/images/manga/3/292785.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
143	I'm Giving the Disgraced Noble Lady I Rescued a Crash Course in Naughtiness: I'll Spoil Her with Delicacies and Style to Make Her the Happiest Woman in the World!	\N	Betrayed by her betrothed and bullied by her family, a young noblewoman named Charlotte Evans flees her home and stumbles into the hands of Allen Crawford, a misanthropic wizard known as the Dark Lord who lives in a solitary mansion deep in the forest. When he hears the sad story of Charlotte's pitiful life, he discovers a new calling—giving her a crash course in all things naughty, from late-night feasts of cake and ramen to sleeping in till the afternoon, from dressing up in cute outfits to fun-filled days at the beach! Allen is determined to pamper Charlotte with every irresistible pleasure imaginable. Will he succeed in healing her emotional trauma and building up her confidence? And is there anything special between this odd couple? Here begins the tale of a wicked sorcerer who leads an innocent girl astray...down the path of pure self-indulgence!\n\n(Source: J-Novel Club)	Light Novel	https://cdn.myanimelist.net/images/manga/2/267761.jpg	Releasing	TENRAI	2026-12-11 19:31:30.757766
144	Naughty But Nice	6	• Yasashii Keredo Ijiwaru de (Ch. 1-3)\nKakeru's homeroom teacher, Wakasa, is very popular with the female students and is known for being,"super nice." However, one day, Kakeru sees his teacher, who is supposedly "so nice he could never hurt a fly," in the middle of a fight! On top of that, he then finds himself carrying the knocked-unconscious Wakasa home! Is this guy really a nice, kind homeroom teacher, or is he, in reality, someone quite naughty in more ways than one?\n\n• Bouquet for You\n(Chapters 1 & 2)\nWhen young florist Kazuki helps a customer who has allergies, he doesn't expect to see the man again. But pretty soon businessman Etou is becoming a regular part of Kazuki's life.\n\n• Unexpected Disaster\nWhen the cat he's not supposed to have gets into his next door neighbor's house and makes a mess of some valuable paintings, a young scuba instructor finds himself blackmailed into nude modeling by the perverted artist.\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/1/17471.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
169	Bleach: Letters From the Other Side	5	\N	Light Novel	https://cdn.myanimelist.net/images/manga/1/156655.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
145	Mimori's Naughty Mouth	30	Young Mimori finds out how sensitive an erogenous zone his mouth is during a routine dental visit during his 1st year of middle school. After the embarrassment of it and the follow-up clinic visit, he was determined to take care of his teeth, so he'd never have to go to the dentist again. Now in his mid-30's, a newly-ruptured wisdom tooth has caused cavities, so he is forced to go to the dentist. What he finds is a dentist, who seems to enjoy his little embarrassing sensitivity problem, by making it much, much worse.\n\n(Source: garnetCROW)	Manga	https://cdn.myanimelist.net/images/manga/1/254755.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
146	The Lazy Son and His Naughty Secretary	6	Instead of going to work, Ryuunosuke, the son of a CEO, enjoys an extravagant lifestyle living off his father's money. One day, a man named Chihiro, who claims to be Ryuunosuke's new private secretary, interrupts Ryuunosuke's fun and tries to drag him to work. Apparently, he has been commissioned by the CEO and ordered to do whatever it takes to reform the spoiled, lazy Ryuunosuke, including keeping him under 24-hour surveillance. Enraged, Ryuunosuke begins to heap all sorts of verbal abuse on Chihiro, but to his shock, Chihiro starts to blush... What measures will Chihiro take against the resentful Ryuunosuke...? In contrast to his aloof appearance, this super masochistic secretary strikes this misbehaving boy from all angles!\n\n(Source: Renta!)	Manga	https://cdn.myanimelist.net/images/manga/2/265829.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
147	Naughty Positions	\N	Ever fantasize about doing "it" in public? How about with that jerk of a boss you've got? Or maybe you've imagined your partner turning into a ravenous werewolf, ready to tear you up in bed. This collection of scandalous short stories is here to finally bring your fantasies to life. But be warned, these NSFW stories are not for the prude at heart. But if you're ready, then come and see what sorts of naughty positions you'll find yourself in...\n\n(Source: Lezhin Entertainment)	Manhwa	https://cdn.myanimelist.net/images/manga/2/297725.jpg	Releasing	TENRAI	2026-12-11 19:31:30.757766
148	Naughty Kitten Twins	9	\N	Manga	https://cdn.myanimelist.net/images/manga/3/24168.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
149	Who's the Real Demon? The Naughty Exorcist and His Captive Demon	7	A female demon, Tama, is held captive by Mutsu, a handsome, ruthless exorcist with a horrible personality. She is forced to help Mutsu with day to day chores as well as finding clients for exorcisms. One day, she tries to escape while Mutsu is asleep, only for him to wake up and force himself onto her. As his hands wander under her clothes, Tama, unfamiliar with her own body, is unable to contain the pleasure she feels. She melts into a puddle after her first "mating" experience...especially after seeing certain expressions on the face of such a brutal man!\n\n(Source: Renta!)	Manga	https://cdn.myanimelist.net/images/manga/2/288948.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
150	Naughty Boobs	7	What’s a gorgeous bartender to do when a group of cute and clueless virgins sticks around ‘til after last call? And how can a frustrated professor break through the block that keeps her from enjoying her work…and her own perfect body? In the end, all it takes a little luck and a lot of hot curiosity to have the best night of your life!\n\nNaughty Boobs bounds and bounces with delirious, delicious passion! When a total novice is tempted by the bountiful beauty of his ideal partner, is control even an option? And what happens when a tight dress, deep desire and a restaurant rush combine to create an incredible, frenzied feast?\n\n(Source: Project-H)	Manga	https://cdn.myanimelist.net/images/manga/3/122799.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
151	A Dominating Prince and His Naughty Habits	8	The setting is a certain city in a certain Gulf state, the suburbs a ways away from the skyscrapers in the desert. Kadri is busy running grandma Jedda's restaurant when Fati, a famous tyrant of a prince, appears, demanding the closure of the restaurant for a development project underway. His curiosity is piqued when he sees Kadri stubbornly refusing to move out and suddenly suggests settling matters through a particular process. Rather than upset Grandma Jedda, Kadri decides to take on the challenge. He goes to the prince's palace with no bedroom experience to speak of and discovers pleasure for the first time in his life.\n\nHe tells himself that it's just a way to protect the restaurant, but can't stop reacting to the liberated prince with the naughty habits...!! A love story about a straight cook and an arrogant prince.\n\n(Source: Renta!)\n\nIncluded one-shot: Hametsu no Drift Night (Adrift in the Night)	Manga	https://cdn.myanimelist.net/images/manga/1/279566.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
152	There's No Such Thing as a Naughty Munchkin	\N	Korean childcare worker Boyoung awakens in a mysterious land and a bygone era, trapped in the body of governess Edith Bruissel. Thrust into a world of secrets, magic, and noble intrigue, she is determined to find a mage who can send her home. But her plans are quickly complicated by a secretive duke with a troubled past, a marriage contract, and children who need her more than ever. Can Boyoung find her way back to the world she came from, or is she trapped in Edith’s life for good? \n\n(Source: Tapas Media)	Manhwa	https://cdn.myanimelist.net/images/manga/2/323605.jpg	Releasing	TENRAI	2026-12-11 19:31:30.757766
153	Naughty Wives	18	Nao moves into an apartment building to live on his own because of his father's change of job. His mother has asked her friend Aoi, who lives in the same complex to look in on him from time to time. Aoi ends up doing much more than that as any time he spends with her, whether it's unpacking, shopping, reading, or anything else usually turns into hot sex. Normally, Nao would be thrilled about a new life full of sex with a beautiful and lusty older woman, but Aoi is a married woman.\n\n(Source: ANN)	Manga	https://cdn.myanimelist.net/images/manga/2/192982.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
154	Did You Do Naughty Things with My Voice?	7	"Will you touch yourself slowly just like that?" From his headphones he heard sweet whispers that seemed to arouse his instincts. He moved his fingers just as he was told and, touching his hard you-know-what, he came from just that voice alone...! This is the story of a cheerful salesman at a world-class company and a gloomy company designer; an office romance in which the designer is made to come over and over again from a man's sexy and slightly sadistic voice! \n\nNaoki Tachibana is a company designer who suffers from insomnia. On the recommendation of a junior colleague, he begins listening to soothing ASMR. One day, he discovers a naughty broadcast by a streamer he likes...!! Naoki gets addicted to pleasuring himself to the sexy commands being whispered into his ears as his heart races. Meanwhile, the man behind the voice was his coworker Satomi Suwa, an elite worker on the fast track to success! When Naoki responds to the sound of Satomi's voice in a conference room, Satomi throws Naoki into disarray in both body and mind...\n\n(Source: CLLENN)	Manga	https://cdn.myanimelist.net/images/manga/3/295928.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
155	Haru wa Akebono Tsuki mo Nau Sora mo Nao	15	\N	Manga	https://cdn.myanimelist.net/images/manga/1/182787.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
156	Give and Take: Naughty Omega in the Making	6	An omegaverse romance between a playboy alpha and a virgin omega!\n\nKazuki is the second son of the Sasakura family, a famous family of alphas. He's enjoyed a free life full of sex without ever looking for a mate, but suddenly, he's forced into an arranged engagement! And his partner is none other than Kaoru Kunioka, a quiet hottie from his university who's the heir to another alpha family! People say that Kaoru is the perfect alpha, but he's actually an omega who's just never had a heat induced before. There's no way Kazuki's attracted to Kaoru's rugged, manly body, but it seems that Kaoru is "flawed" and he wants Kazuki to use his alpha pheromones to see if there's something wrong with him. Kazuki promises to help him if Kaoru will call off the engagement once they're done, but will he be able to make Kaoru into a naughty omega?\n\n(Source: BisouBisou Comics)	Manga	https://cdn.myanimelist.net/images/manga/2/292936.jpg	Finished	TENRAI	2026-12-11 19:31:30.757766
157	Have a Good Sleep with Miss Nemuri!	\N	\N	Manga	https://cdn.myanimelist.net/images/manga/2/185705.jpg	Releasing	TENRAI	2026-12-11 19:32:30.231709
158	Bakugatari Snooze	\N	\N	Manga	https://cdn.myanimelist.net/images/manga/3/341838.jpg	Releasing	TENRAI	2026-12-11 19:32:30.231709
159	Kidou Senshi Gundam ZZ	12	As the continuation of Zeta Gundam, this series once again follows the story of the Anti Earth Union Group (AEUG) battleship Argama after Zeta's final episode. To fight off the Axis Zeon, now called the Neo Zeon, Captain Bright Noa recruits a group of teenage junk collectors led by the loudmouthed but powerful Newtype Judau Ashta to pilot the Argama's mobile suits. Now sporting a line up of the behemoth MSZ-010 Double Zeta Gundam and the returning MSZ-006 Zeta Gundam, RX-178 Gundam Mk-II and Gundam-like MSN-00100 Hyaku Shiki, the group is nicknamed the Gundam Team. As such, this became the first of a number of Gundam series where a team of Gundam mobile suits fight alongside each other regularly. The climax takes place at Side 3 in the Battle of Axis.\n\n(Source: Gundam Wikia)	Manga	https://cdn.myanimelist.net/images/manga/3/72047.jpg	Finished	TENRAI	2026-12-11 19:32:30.231709
160	Mobile Suit Gundam ZZ Side Story: Mirage of Zeon	9	The year is U.C. 0088. A lone Neo Zeon ship approaches the Side 1 colony Brigadoon. Commander Vearn Fixeth of the stationed troops is on guard, but the captain of the Indra, Phaeton Rah Algis, shows no intention of fighting. Phaeton enters into negotiations with Brigadoon's government to purchase the colony with a large sum of money, however during the process, the Federation Forces begin an armed occupation of the colony under the pretext they're hiding remnant Titans. Phaeton manages to negotiate with them and gets them to leave the colony, much to the delight of the citizens, thus successfully making them Neo Zeon supporters. The purpose, however, of the Federation's attack is to rescue the lover of a senior Federation official which Phaeton was holding hostage. However, Phaeton has other ambitions… ambitions to "catch the sun"…\n\n(Source: zeonic-republic.net)	Manga	https://cdn.myanimelist.net/images/manga/1/291821.jpg	Finished	TENRAI	2026-12-11 19:32:30.231709
161	Mobile Suit Gundam ZZ	\N	As the continuation of Zeta Gundam, this series once again follows the story of the Anti Earth Union Group (AEUG) battleship Argama after Zeta's final episode. To fight off the Axis Zeon, now called the Neo Zeon, Captain Bright Noa recruits a group of teenage junk collectors led by the loudmouthed but powerful Newtype Judau Ashta to pilot the Argama's mobile suits. Now sporting a line up of the behemoth MSZ-010 Double Zeta Gundam and the returning MSZ-006 Zeta Gundam, RX-178 Gundam Mk-II and Gundam-like MSN-00100 Hyaku Shiki, the group is nicknamed the Gundam Team. As such, this became the first of a number of Gundam series where a team of Gundam mobile suits fight alongside each other regularly. The climax takes place at Side 3 in the Battle of Axis.\n\n(Source: Gundam Wikia)	Light Novel	https://cdn.myanimelist.net/images/manga/1/148101.jpg	Finished	TENRAI	2026-12-11 19:32:30.231709
162	Shadow Star☆	68	"From a dying planet shall come the children of light..."\n\nWhile on vacation on a small island, young Shiina Tamai dives under the water near an old shrine and discovers an unearthly starfish-like creature. She nearly drowns but is rescued by the silent, wide-eyed little animal, who Shiina befriends and names Hoshimaru. To Shiina's surprise and delight, the creature changes shape, lets Shiina stand on him, and the two fly off into the clouds. But what looks to be a young girl's ultimate fantasy soon takes a darker turn as Shiina and Hoshimaru become entangled in a struggle between rival extraterrestrial factions who battle in the skies upon huge alien beasts called Shadow Dragons, with the fate of Earth hanging in the balance.\n\n(Source: Dark Horse)	Manga	https://cdn.myanimelist.net/images/manga/3/141003.jpg	Finished	TENRAI	2026-12-11 19:33:28.932558
163	Bleach	705	For as long as he can remember, high school student Ichigo Kurosaki has been able to see the spirits of the dead, but that has not stopped him from leading an ordinary life. One day, Ichigo returns home to find an intruder in his room who introduces herself as Rukia Kuchiki, a Soul Reaper tasked with helping souls pass over. Suddenly, the two are jolted from their conversation when a Hollow—an evil spirit known for consuming souls—attacks. As Ichigo makes a brash attempt to stop the Hollow, Rukia steps in and shields him from a counterattack. Injured and unable to keep fighting, Rukia suggests a risky plan—transfer half of her Soul Reaper powers to Ichigo. He accepts and, to Rukia's surprise, ends up absorbing her powers entirely, allowing him to easily dispatch the Hollow.\n\nNow a Soul Reaper himself, Ichigo must take up Rukia's duties of exterminating Hollows and protecting spirits, both living and dead. Along with his friends Orihime Inoue and Yasutora Sado—who later discover spiritual abilities of their own—Ichigo soon learns that the consequences of becoming a Soul Reaper and dealing with the world of spirits are far greater than he ever imagined.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/180031.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
164	Bleach: Can't Fear Your Own World	32	The Quincies's Thousand Year Blood War is over, but the embers of turmoil still smolder in the Soul Society. Tokinada Tsunayashiro, elevated to head of his clan after a slew of assassinations take out every other claimant to the title, has a grand plan to create a new Soul King. His dark ambitions soon sow the seeds of a new total war across the realms, but all is not lost. There is one unlikely Soul Reaper who holds the key to defusing the conflict—Shuhei Hisagi, assistant captain of the Ninth Company and reporter for the Seireitei Bulletin!\n\n(Source: VIZ Media)	Light Novel	https://cdn.myanimelist.net/images/manga/1/291343.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
165	Bleach Unmasked Short Stories	2	Short stories featured in the Bleach: Official Character Book 3 UNMASKED include "not be, but be," a short manga depicting Ulquiorra Cifer's past "Nestle to Night"; a short story written by Matsubara Makoto depicting the fates of Tier Harribel, Emilou Apacci, Franceska Mila Rose, and Cyan Sung-Sun after the battle with Aizen; and a short story about a conversation between Rangiku Matsumoto and Izuru Kira about Gin Ichimaru.	Manga	https://cdn.myanimelist.net/images/manga/3/275375.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
170	Bleach: The Honey Dish Rhapsody	3	Rukia makes sweets for her brother but upon learning he likes spicy food from Renji, she gives the sweets to other people and enlists Ichigo's help to cook him some spicy curry, the likes of which Rukia ate back in Ichigo's house. However, Unohana intervenes and prevents Rukia from giving the curry to Byakuya, instead asking her to make something that will be gentle on Byakuya's stomach. Rukia finally makes some rice porridge for Byakuya, who is pleased with Rukia's efforts.\n\n(Source: Bleach Wikia)	Light Novel	https://cdn.myanimelist.net/images/manga/1/250602.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
171	Bleach 4-koma: Komaburi	18	\N	Manga	https://cdn.myanimelist.net/images/manga/2/85903.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
172	Bleach: Beginning of the Revive of Tomorrow	1	A short story released in the Bleach: 13 BLADEs. special commemorative databook to celebrate the 13th anniversary of Bleach. The story takes place during the second invasion of Seireitei by the Wandenreich.\n\n(Source: Bleach Wiki)	Light Novel	https://cdn.myanimelist.net/images/manga/1/229356.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
173	Color Bleach+: Bleach Official Bootleg	37	\N	Manga	https://cdn.myanimelist.net/images/manga/3/192813.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
174	Gekijouban Bleach: Memories of Nobody	\N	In Karakura Town, there has been a sudden outbreak of unidentifiable spirits called "blanks" (vacant souls) while in the skies of Soul Society, the real world has been reflected. A mysterious female shinigami called Senna has appeared before Ichigo along with a man named Ganryu, leading a group called the "Dark Ones."\n\n(Source: ANN)	Light Novel	https://cdn.myanimelist.net/images/manga/2/229357.jpg	Finished	TENRAI	2026-12-11 19:33:31.142611
175	Bloom into You	50	Yuu Koito has always enjoyed romance manga and love songs. She clings to them with the hope that she will one day experience a love story of her own—one that will sweep her off her feet and make her heart flutter. However, reality is often disappointing. When a classmate from junior high confesses his feelings to her, Yuu finds that she feels nothing. Unable to give him an answer, she becomes convinced that she is unable to fall in love.\n\nOne day, on her way to the student council room, Yuu encounters the council's president, Touko Nanami, turning down a confession from a boy. Inspired by Touko's confidence, Yuu turns to her for help. But when Touko becomes the next person to confess to Yuu, she is confused, yet her heart is set aflutter.\n\nYagate Kimi ni Naru is a manga about grappling with love and growing up. Will Yuu's long-awaited romance finally begin?\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/232311.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
176	My Dearest Self With Malice Aforethought	98	Eiji Urashima is just an ordinary university student like everyone else. His college career consists of boozing with his friends and trying to get a girlfriend. On October 23rd, he returns home after a pleasant night of drinking and goes to bed. To his surprise, when Eiji wakes up, a gorgeous girl from his university, Kyouka Yukimura, is lying beside him—claiming to be his girlfriend.\n\nHaving no recollection of the event, Eiji goes along with the flow until he is faced with more nonsensical events that took place in the last few days. Walking alongside his friend, Kashiwagi, he cannot help but ask the most intuitive question on his mind: is today not the 24th? "Eiji, what are you saying? Today's the 27th."\n\nThree days have passed, yet Eiji cannot recall a thing. The situation takes a dire turn when a magazine writer exposes Eiji's deepest secret in front of Kyouka: he is the son of a serial killer. As his life is thrown into a spiral of disarray, he embarks on a journey to resolve the mess of the last three days and get Kyouka to accept his past.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/211898.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
177	Zom 100: Bucket List of the Dead	\N	In a trash-filled apartment, 24-year-old Akira Tendou watches a zombie movie with lifeless, envious eyes. After spending three hard years at an exploitative corporation in Japan, his spirit is broken. He can't even muster the courage to confess his feelings to his beautiful co-worker Ohtori. Then one morning, he stumbles upon his landlord eating lunch—which happens to be another tenant! The whole city's swarming with zombies, and even though he's running for his life, Akira has never felt more alive!\n\n(Source: VIZ Media)	Manga	https://cdn.myanimelist.net/images/manga/3/223116.jpg	Releasing	TENRAI	2026-12-11 19:53:43.809923
178	The Elder Sister-Like One	\N	Yuu Hasunuma has never had a stable home after the death of his parents. Since most of his relatives have been vocally opposed to taking him in, Yuu is used to moving from one family to another until he starts living with his mother's cousin. While he does not treat Yuu as a hassle, his uncle has one inarguable condition: Yuu must stay away from the storehouse.\n\nHowever, Yuu cannot avoid going inside the storehouse any longer when his uncle ends up in the hospital. What he finds there both frightens him and fills him with awe. A voluptuous woman with horns and hooves towers over him, promising to fulfill Yuu's wish in exchange for what he holds dearest. Never having known true filial affection, Yuu wishes for a family—but what he gets far exceeds his expectations. His deal with a demon might just land him in serious trouble!\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/188812.jpg	Releasing	TENRAI	2026-12-11 19:53:43.809923
179	Kanojo ni Naru Hi	20	Childhood best friends Nao Mamiya and Kyousuke Miyoshi have always competed against each other, whether in academics and sports or trivial day-to-day things. Despite Nao winning every time, Kyousuke refuses to give up, hoping to defeat him in the future.\n\nOne day, however, at the age of 17, Nao is struck by a sudden illness and is hospitalized for several weeks, only to return as an "emerged" female. Much to the dismay of Kyousuke who is afraid of women, Nao easily accepts the situation and is ready to continue living life as a girl.\n\nIn a world where a gender shifting mechanism maintains a fixed male-to-female ratio, Kanojo ni Naru Hi is the tale of Nao as a boy who has switched genders, adapting to the change in his circumstances.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/127733.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
180	JoJo's Bizarre Adventure Part 5: Golden Wind	155	Naples, 2001. Giorno Giovanna is a small-time crook with one big dream—to become a "Gang-Star." No ordinary thief, Giorno has a connection to the remarkable Joestar bloodline, and possesses a Stand named Gold Experience. His dream starts to become reality when he meets Bruno Bucciarati, a mobster from the gang Passione and a fellow Stand user himself. Realizing that they share similar ideals, and both disagree with the gang's harmful affairs, Giorno reveals his goal to Bruno: with Bruno's help, he will reform Passione by overthrowing the boss.\n\nAs Giorno becomes a member of Passione, and is inducted into Bruno's squad, he discovers that it is no simple gang; its numbers are teeming with Stand users. Now confronted by other squads of differing loyalties and unpredictable caliber, their goal to change the gang from the inside out will be a tough one. Taking on these adversaries, Giorno attempts to rise through the ranks and inch closer to the boss, a man who is shrouded in mystery. \n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/1/269912.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
181	Ascendance of a Bookworm: I'll Do Anything to Become a Librarian! Part 1 - If There Aren't Any Books, I'll Just Have to Make Some!	47	"God, even if I'm reincarnated, please let me keep reading lots of books..."\n\nThis was the dying wish of Urano Motosu, a university student who loved to read books, no matter the genre or type. She treasured books to such an extent that she aimed to graduate with a librarian's certificate—which she was on the verge of acquiring if it were not for an earthquake that caused her bookshelf to collapse and crush her to death. Though she may not have been granted the job of her dreams, she was at least granted another chance at life.\n\nAwakening as a frail five-year-old girl named Myne, she finds herself in a foreign medieval city populated by people with strange-colored hair. This new world fascinates Myne, but her lack of strength and the low status of her family and shelter disappoints her. To make things worse, she realizes that public literacy is low and books are rare and expensive in this city. Although Myne's past life has ended, her love for books has not—and thus begins the story of this bookworm's quest to make her own books.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/2/171435.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
182	From Old Country Bumpkin to Master Swordsman: My Hotshot Disciples Are All Grown Up Now, and They Won't Leave Me Alone	\N	Beryl Gardinant, a self-proclaimed "humble old man," is a sword instructor at his dojo in a rural, backwater village. In his younger years, he dreamed of glory as a master swordsman, but those days are long behind him. Out of the blue, he receives a visit from a famous former pupil who brings him world-shattering news—he's been appointed as a special instructor for the knights of the Liberion Order! With his life now turned upside down, Beryl travels to the capital and reunites with some of his former students: elite knights, an ace wizard, and even an adventurer who's attained the highest guild rank possible. But why do they all want his tutelage?! As far as he's concerned, they clearly don't need him anymore. Can Beryl live up to his new position? And will he ever get a moment's peace away from his adoring students?!\n\n(Source: J-Novel Club)	Manga	https://cdn.myanimelist.net/images/manga/2/257876.jpg	Releasing	TENRAI	2026-12-11 19:53:43.809923
183	Boku to Gal ga Fuufu ni Naru made	23	Sora Kanakura was a boy born into a poor household. He studied hard and managed to pass the exam to an excellent high school but, it soon turned out that his parents were in debt! When it was time to pay the debt off, a mysterious gal appeared and offered to pay off their debt. A big burden was almost off Kanakura's head, but the gal made a condition in return which stated that...\n\n(Source: Kadokawa, translated)	Manga	https://cdn.myanimelist.net/images/manga/1/288159.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
184	A Man Who Defies the World of BL	\N	In the world of Boy's Love (BL) manga, the number of charming men rapidly swells. When the protagonist realizes that he is living in such a world, he swears to avoid becoming the main character at all costs. As he goes on with his life, he encounters bizarre yet seemingly everyday situations where men instantly fall in love with one another. Despite trying his hardest to not get involved in these dreamy scenarios, he cannot help but become privy to the stories of romance around him.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/227950.jpg	Releasing	TENRAI	2026-12-11 19:53:43.809923
185	Curry naru Shokutaku	534	Addicted to Curry begins with a young schoolgirl named Sonezaki Yui. One day she encounters what looks like a half dead man in the middle of the road. Not knowing what to do she throws some food at him (so he can at least survive) and runs away. She then returns to her home, which is also her father's Ganesha Curry restaurant. The man who Yui encountered was Koenji Makito, who knew Yui's father Souichiro and was actually looking for him. Following Yui's scent Koenji finds her and the restaurant. Yui initially thinks Koenji is going to kill her for throwing food at him, but after they talk she finds out that he knew her father. Koenji then finds out that the restaurant is going out of business and that Yui's father go on journey to improve his curry cooking techniques. To repay Yui's father for helping him out Koenji decides to team up with Yui to save the curry restaurant.\n\n(Source: Wikipedia)	Manga	https://cdn.myanimelist.net/images/manga/4/3374.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
186	Bloom into You: Regarding Saeki Sayaka	9	Throughout elementary school, Sayaka Saeki has prided herself on being the ideal child. By achieving good grades, participating in various extracurricular activities, and demonstrating model etiquette, she thought her life was going exactly as planned. However, after receiving a romantic confession from a girl in her swim class, Sayaka realizes how emotions can defy her logical, straightforward thinking.\n\nWanting to cooperate rather than compete with peers at the start of middle school, Sayaka's shift in perspective leads her to befriend her senior Chie Yuzuki. As the two form a gentle bond, Yuzuki confesses her feelings to Sayaka, who reciprocates her affection in hopes of learning the significance of love. Despite sacrificing her devotion to academics, their relationship ends, leaving Sayaka scarred with resentment.\n\nSwearing to never let her feelings take control of her life again, Sayaka vows to revive her independence in high school. But when class representative Touko Nanami captures her eye, Sayaka must settle her struggle between accepting her genuine self or pursuing her logical way of life.\n\n[Written by MAL Rewrite]	Light Novel	https://cdn.myanimelist.net/images/manga/3/222780.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
187	If My Wife Became an Elementary School Student.	112	The trials and tribulations of a single father, who one day meets the reincarnation of his deceased wife.\n\n(Source: MU)	Manga	https://cdn.myanimelist.net/images/manga/1/221433.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
188	Kanojo ni Naru Hi: Another	20	Middle school student Rinichi Sagara has always been troubled by his short stature and feminine features. Criticisms of his appearance easily provoke him into fights, and as a result, he has earned himself a reputation as a surly and scary individual. Most of his classmates are unwilling to approach him, except for the tirelessly kind Aya Kurokawa and Yuu Narumi, who is Sagara's rival for Kurokawa's affections. One day, while the two boys are once again arguing over the girl they like, Sagara suddenly collapses.\n\nWhen Sagara regains consciousness, he discovers that he has transformed into a girl. In this world, to maintain an equal ratio of males to females, some boys randomly change sex through a phenomenon known as "emergence." Refusing to accept his new status, Sagara becomes even more determined to behave as masculine as possible. Despite his efforts, both Kurokawa and Narumi soon learn of his secret—and this knowledge dramatically upsets the previous dynamic of their love triangle.\n\n[Written by MAL Rewrite]\n\n\nIncluded one-shot:\nVolume 2: S no Kaikoroku (Memoirs of a Sadist)	Manga	https://cdn.myanimelist.net/images/manga/1/184545.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
189	I'm Capped at Level 1?! Thus Begins My Journey to Become the World's Strongest Badass!	33	I'm Tetsuya Takahashi. I was transported to a different world while trying to save a girl from some thugs. In this world, I'm "defective," and they tossed me out—all because my level caps at 1! Luckily, I've got an ability called Corpse Absorb, which lets me grab stat boosts and abilities off of any dead body I can get my hands on. With the help of an energetic cat-sith and a stuffed bear, my journey to make it to the top awaits! I'll prove to everyone that I'm not defective—I'm a badass!\n\n(Source: J-Novel Club)	Manga	https://cdn.myanimelist.net/images/manga/1/238460.jpg	Finished	TENRAI	2026-12-11 19:53:43.809923
190	The Strongest Wizard Becomes a Countryside Guard After Taking an Arrow to the Knee	\N	Alfred Rindt is the strongest wizard. After taking a cursed arrow to the knee, he just wants some peace and quiet to heal. But, being a famous hero has its downsides. Everyone in the royal capital is demanding his assistance! Alfred decides he needs to get away from the hustle and bustle of the big city, so he takes a job as a village guard in the countryside. Will Alfred finally get the rest he so desires, or will the countryside prove to be just as lively as the city he left behind?\n\n(Source: Comikey Media)	Manga	https://cdn.myanimelist.net/images/manga/1/220052.jpg	Releasing	TENRAI	2026-12-11 19:53:43.809923
191	The Invisible Man and His Soon-to-Be Wife	\N	Yakou, a gentle human woman, works at a detective agency. Tounome is a smart and gentle invisible man. The invisible man's ability is perfect for detective work. However, the blind Yakou can still figure out where Tounome is, even if he disappears. Before they know it, the two become attracted to each other...?\n\n(Source: Seven Seas Entertainment)	Manga	https://cdn.myanimelist.net/images/manga/2/257314.jpg	Releasing	TENRAI	2026-12-11 19:53:43.809923
192	Dorohedoro	190	Hole—a dark, decrepit, and disorderly district where the strong prey on the weak and death is an ordinary occurrence—is all but befitting of the name given to it. A realm separated from law and ethics, it is a testing ground to the magic users who dominate it. As a race occupying the highest rungs of their society, the magic users think of the denizens of Hole as no more than insects. Murdered, mutilated, and made experiments without a second thought, the powerless Hole dwellers litter the halls of Hole's hospital on a daily basis.\n\nPossessing free access to and from the cesspool, and with little challenge to their authority, the magic users appear indomitable to most—aside for a few. Caiman, more reptile than man, is one such individual. He hunts them on a heedless quest for answers with only a trusted pair of bayonets and his immunity to magic. Cursed by his appearance and tormented by nightmares, magic users are his only clue to restoring his life to normal. With his biggest obstacle being his stomach, his female companion Nikaidou, who runs the restaurant Hungry Bug, is his greatest ally.\n\nSet in a gritty world of hellish design, Dorohedoro manages a healthy blend of comedy and lightheartedness with death and carnage. Taking plenty of twists and turns while following the lives of Hole's residents, it weaves a unique world of unearthly origin and dreary appearance not for the squeamish or easily disturbed.\n\n[Written by MAL Rewrite]	Manga	https://cdn.myanimelist.net/images/manga/3/258246.jpg	Finished	TENRAI	2026-12-11 20:09:05.061981
193	Berserk of Gluttony	\N	Fate Graphite has never tasted true power. Born into a world with two kinds of people—those with superior skills and those without—he's been shunned his entire life. Fate's skill is Gluttony, a curse that leaves him constantly hungry...until he awakens its terrible potential. When he kills someone, he can devour their skills and feed his insatiable appetite. How many lives will it take for Fate's Gluttony to finally be satisfied?\n\n(Source: Seven Seas Entertainment)	Manga	https://cdn.myanimelist.net/images/manga/3/212091.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
194	Berserk of Gluttony	\N	Fate Graphite is one of the forsaken. Cursed with the skill "Gluttony," he is ever starving, never sated...until the day he kills a dying thief and devours the man's strength—and his soul. The true hunger of Fate's Gluttony has awakened, and if he can learn to control his power, he will at last be the master of his own destiny.\n\n(Source: Seven Seas Entertainment)	Light Novel	https://cdn.myanimelist.net/images/manga/1/211022.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
195	Berserk: The Flame Dragon Knight	6	The Flame Dragon Knight traces the rise of the warrior Grunbeld from humble beginnings to the all-powerful Apostle who will one day face Guts in mortal combat!\n\n(Source: Dark Horse)	Light Novel	https://cdn.myanimelist.net/images/manga/3/266240.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
196	The Berserker's Second Playthrough	\N	The protagonist, having possessed a berserker character within the game, has finally slain the Great Demon and cleared the ending after many events. He believed that was the end. However, before his eyes was not an exit to the real world but a [New Game+] button to start another run.\n\n(Source: Naver, translated)	Manhwa	https://cdn.myanimelist.net/images/manga/3/339531.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
197	Isekai Guild no Berserk	\N	\N	Light Novel	https://cdn.myanimelist.net/images/manga/1/199709.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
198	I'll Even Take Care of Dad! A Hot Male Nursery Teacher Goes Berserk	\N	Meet our hot-blooded nursery teacher, Taiyou. He can't resist helping others out. One day, he runs into a hunky young father, called Shiina. After discovering Shiina's other side, Taiyou can't stand idly by! Taiyou continues to put the pressure on Shiina! Whether they're outside, inside, or in the bare flesh, he can't hold himself back! During the day, Taiyou looks after Shiina's daughter. And when the sun goes down, it's time to take care of the daddy!\n\n(Source: Renta!)	Manga	https://cdn.myanimelist.net/images/manga/1/150636.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
199	Tantei Akechi wa Kyouransu	19	The manga's story is an homage to Edogawa Rampo's fictional character Akechi Kogorou. The mystery centers around Mayumi Hanazaki, a middle-school girl who used to live with her aunt and uncle until a mysterious person mercilessly killed both. Now, thanks to an unusual incident, Mayumi relies upon the spirit of the legendary detective Kogorou Akechi to solve case.\n\n(Source: ANN)	Manga	https://cdn.myanimelist.net/images/manga/2/206563.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
200	Berserker of magic school field	\N	\N	Light Novel	https://cdn.myanimelist.net/images/manga/2/190013.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
201	Bousou Honnou Melancholia	\N	Cornered by delinquents, Katanabe Shino was just waiting for her end... until Tachibana, her bad-tempered classmate, saves her. She then decides to give him a not so chaste "thank you gift."\n\n(Source: AQUA Scans)	Manga	https://cdn.myanimelist.net/images/manga/1/212353.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
202	Ripple: Berserker	50	Due to the virtual reality creation item "Real Play" (Ripple), rank 1 pro gamer Hyun-soo leaves the gaming scene. Unlike his peers, he despises Ripple and is bullied for it, spending his days barely getting by working part time jobs. Thanks to his friend who pities him, he reluctantly begins to play Ripple. With his frame by frame reaction times and the strength of a berserker, he becomes the focus of attention.\n\n(Source: Kakao Entertainment Corp., translated)	Manhwa	https://cdn.myanimelist.net/images/manga/2/284918.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
203	The Berserker NPC Unknowingly Destroys the World	\N	Albert, the youngest son of a family of noble warriors called the Falconers, has a secret—he's been reincarnated into the world of a video game! Unfortunately, his memories of the game are hazy, and he's merely a nameless background character who shouldn't have any effect on the world at all. As Al begins to question his own existence, he enrolls in the Radford Royal Academy of Magic, where he's about to find out he has more influence on his new world than he ever could have imagined!\n\n(Source: Seven Seas Entertainment)	Manga	https://cdn.myanimelist.net/images/manga/2/347788.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
204	Black Summoner	200	While being transmigrated to another world, Kelvin gave up his memories for powerful new abilities. Setting out on the ultimate adventure as the world's strongest Summoner—his first Follower the very goddess who brought him over!—he soon discovers his true calling as a battle junkie. Faced with one formidable foe after another, Kelvin can hardly contain his exhilaration! The curtain rises on this epic saga as the black-clad warrior and his allies carve their way into the annals of history!!\n\n(Source: Yen Press)	Manga	https://cdn.myanimelist.net/images/manga/2/210357.jpg	Finished	TENRAI	2026-12-13 13:35:09.499587
205	Solo Priest in the VRMMO	\N	Ryuu Shinjou is a student who is invited (forced) by his best friend to enter the world of virtual and online role-playing games (VRMMORPG).\n\nDuring the game and when choosing his class, Ryuu decides to become a "priest," through which he can regain his health through magic and thus play alone. However, his playing style is far from what you would call a "normal priest." It is time to learn the story from Ryuu, the priest who instills terror into anyone who dares to stand in his way.\n\n(Source: Shousetsuka ni Narou, translated)	Manga	https://cdn.myanimelist.net/images/manga/3/246073.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
206	Black Summoner	\N	Waking up in a strange new place with no memory of his past life, Kelvin learns that he's bartered away those very memories in exchange for powerful new abilities during his recent transmigration. Heading out into a whole new world as a Summoner—with his first Follower being the very goddess who brought him over!—Kelvin begins his new life as an adventurer, and it isn't long before he discovers his hidden disposition as a battle junkie. From the Black Knight of the Ancient Castle of Evil Spirits to the demon within the Hidden Cave of the Sage, he revels in the fight against one formidable foe after another. Join this OP adventurer in an exhilarating and epic saga as he and his allies carve their way into the annals of history!\n\n(Source: J-Novel Club)	Light Novel	https://cdn.myanimelist.net/images/manga/2/178493.jpg	Releasing	TENRAI	2026-12-13 13:35:09.499587
207	Goodbye Sengen Series	\N	As long I met the minimum attendance for credit in my classes, I was fine. Well, I'll just study hard, go to a regular college, and become a salaryman or something, I guess...\n\nThat was the future I envisioned as I lazed around at home. But in the spring of my last year of high school, I met you. The you, who was wild, naive, and direct with your dreams more than anyone else. I was infected by your attitude.\n\nWe, complete opposites, meet, and are instantly drawn to each other. The two of us are torn between the delicate balance of love and the actualization of our dreams, but... Face your true self, declare goodbye to yesterday's pretense, and bloom wildly in the blue spring!\n\n(Source: Kadokawa, translated)	Light Novel	https://cdn.myanimelist.net/images/manga/1/299368.jpg	Releasing	TENRAI	2026-12-13 13:36:49.228892
\.


--
-- Data for Name: manga_genres; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.manga_genres (manga_id, genre_id) FROM stdin;
1	1
1	2
1	46
1	8
1	10
1	14
2	1
2	2
2	7
2	37
3	1
3	2
3	46
4	1
4	2
4	10
5	46
5	8
5	7
6	2
6	4
6	10
7	46
7	30
8	1
8	2
8	46
8	8
9	1
9	2
9	46
9	8
9	10
10	4
11	1
11	46
12	1
12	8
12	10
13	46
13	8
13	30
14	8
14	36
14	30
15	8
15	36
16	8
16	14
16	7
16	37
17	8
17	36
17	30
18	46
18	8
18	7
18	24
19	46
19	4
19	36
20	46
20	4
20	22
21	46
21	30
22	2
22	46
22	8
22	10
23	1
23	46
23	4
23	8
23	9
24	46
24	8
25	46
25	8
26	2
26	10
27	46
27	8
27	30
28	2
28	10
28	22
29	1
29	2
29	28
29	8
29	10
30	46
30	8
30	22
31	36
32	1
32	2
32	46
32	10
33	2
33	46
33	4
33	10
33	47
34	1
34	2
34	10
35	46
35	8
35	30
36	22
36	36
37	46
37	8
37	24
38	8
39	8
39	22
39	37
40	8
40	22
41	46
41	30
42	10
43	2
43	46
43	36
44	26
45	46
45	8
45	22
46	46
46	10
46	7
46	37
47	1
48	8
48	14
48	7
48	37
49	2
49	8
49	10
49	24
50	28
50	36
50	49
51	8
51	37
53	1
53	10
53	7
53	45
54	1
54	2
54	10
55	1
55	2
55	28
55	10
56	4
56	8
56	7
56	37
57	1
57	4
57	7
57	22
57	37
58	8
59	8
59	10
59	45
60	4
60	7
60	37
61	8
61	7
62	1
62	2
62	28
62	10
62	7
63	1
63	8
63	24
64	10
65	2
65	8
65	10
65	22
65	37
66	10
67	8
67	14
67	7
67	37
68	1
68	2
68	10
69	1
69	2
69	10
70	1
70	2
70	10
71	1
71	2
71	10
72	1
72	2
72	10
73	1
73	2
73	10
74	1
74	2
74	10
75	1
75	2
75	10
76	1
76	4
77	1
77	2
77	10
78	1
78	2
78	10
79	1
79	2
79	10
79	22
80	47
80	36
81	1
81	2
81	10
82	1
82	2
82	10
83	1
83	2
83	10
84	1
84	2
84	10
85	1
85	2
85	10
86	1
86	2
86	10
88	1
88	28
88	8
88	10
88	37
89	8
89	22
90	4
90	9
91	4
92	22
93	4
93	9
94	1
94	2
94	10
95	22
96	4
96	9
97	1
97	4
97	10
97	22
97	30
98	28
98	49
99	28
99	8
99	49
100	4
100	36
101	28
101	49
102	1
102	10
102	37
103	4
103	9
104	28
104	22
104	49
105	26
106	8
106	49
107	28
107	49
108	12
109	28
109	49
110	28
110	36
110	49
111	1
111	4
112	1
112	2
112	10
113	4
113	47
114	1
114	4
115	4
116	8
117	1
117	2
117	4
117	10
118	1
118	2
118	4
118	10
119	4
119	10
120	4
120	22
120	30
121	1
121	2
121	10
122	1
122	2
122	10
123	1
123	2
123	4
123	8
123	10
124	2
124	10
124	36
125	4
126	1
126	2
126	10
127	1
127	2
127	10
128	10
129	4
129	10
130	4
130	22
131	22
132	4
133	22
133	36
134	28
134	49
135	4
135	22
136	4
136	10
136	22
137	4
137	36
137	37
138	28
138	4
139	4
140	28
140	49
141	12
142	22
142	37
143	4
143	10
143	22
144	28
144	49
145	28
145	49
146	28
146	49
147	49
148	12
149	37
149	49
150	12
151	28
151	49
152	10
152	22
153	12
154	28
154	49
155	36
156	28
156	49
157	4
157	26
157	36
158	36
158	37
159	8
159	24
160	1
160	24
161	24
162	8
162	14
162	24
162	37
163	1
163	2
163	46
163	37
164	1
164	37
166	1
166	37
167	37
168	1
168	2
168	37
169	1
169	2
169	37
170	4
170	37
171	4
172	1
172	37
173	4
174	1
174	2
174	4
174	37
175	8
175	26
176	8
176	7
176	45
177	4
177	45
178	14
178	22
178	37
178	9
179	22
180	1
180	2
181	10
182	1
182	2
182	10
183	4
183	22
183	9
184	28
184	4
185	4
185	47
185	22
186	8
186	26
187	4
187	22
188	22
189	1
189	2
189	10
190	2
190	10
191	10
191	22
192	1
192	4
192	10
192	14
193	1
193	10
194	1
194	10
195	1
195	10
196	1
196	10
197	1
197	10
198	28
198	22
198	49
199	8
199	7
200	1
200	10
201	4
201	22
201	9
202	1
202	10
203	1
203	10
204	1
204	10
205	1
205	2
205	10
206	1
206	10
\.


--
-- Data for Name: manga_reference; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.manga_reference (id, anilist_id, mal_id) FROM stdin;
1	\N	2
2	\N	1706
3	\N	656
4	\N	13
5	\N	1
6	\N	147272
7	\N	51
8	\N	642
9	\N	25
10	\N	70345
11	\N	16765
12	\N	44489
13	\N	657
14	\N	133431
15	\N	4632
16	\N	34053
17	\N	1303
18	\N	3
19	\N	104
20	\N	90125
21	\N	35243
22	\N	126287
23	\N	336
24	\N	1224
25	\N	56805
26	\N	178182
27	\N	7375
28	\N	21525
29	\N	140765
30	\N	28
31	\N	147769
32	\N	651
33	\N	85781
34	\N	26
35	\N	129621
36	\N	132678
37	\N	14483
38	\N	45143
39	\N	100448
40	\N	144267
41	\N	7
42	\N	100035
43	\N	72467
44	\N	128365
45	\N	145
46	\N	418
47	\N	9982
48	\N	23900
49	\N	91941
50	\N	173266
51	\N	1859
53	\N	162032
54	\N	143441
55	\N	130826
56	\N	23751
57	\N	14893
58	\N	126479
59	\N	74697
60	\N	44227
61	\N	86769
62	\N	121405
63	\N	104039
64	\N	86119
65	\N	9115
66	\N	70261
67	\N	102875
68	\N	11
69	\N	95210
70	\N	87866
71	\N	90531
72	\N	151675
73	\N	86129
74	\N	153000
75	\N	6028
76	\N	77273
77	\N	92131
78	\N	40225
79	\N	83257
80	\N	164473
81	\N	87714
82	\N	98462
83	\N	57095
84	\N	119908
85	\N	96769
86	\N	96762
87	\N	172129
88	\N	774
89	\N	63725
90	\N	67959
91	\N	90318
92	\N	147417
93	\N	3809
94	\N	87195
95	\N	196036
96	\N	19683
97	\N	81575
98	\N	103831
99	\N	57463
100	\N	6013
101	\N	4533
102	\N	39329
103	\N	99194
104	\N	109969
105	\N	76437
106	\N	168681
107	\N	136510
108	\N	100343
109	\N	168689
110	\N	50973
111	\N	44347
112	\N	128594
113	\N	114760
114	\N	793
115	\N	124154
116	\N	61579
117	\N	127114
118	\N	86972
119	\N	14414
120	\N	844
121	\N	94534
122	\N	141501
123	\N	120656
124	\N	141511
125	\N	122305
126	\N	110830
127	\N	94533
128	\N	147925
129	\N	150042
130	\N	120401
131	\N	5165
132	\N	115627
133	\N	20768
134	\N	2214
135	\N	111404
136	\N	130629
137	\N	121789
138	\N	19713
139	\N	155920
140	\N	164048
141	\N	39889
142	\N	164620
143	\N	151180
144	\N	7350
145	\N	138522
146	\N	140731
147	\N	164929
148	\N	16387
149	\N	145765
150	\N	71143
151	\N	152869
152	\N	181288
153	\N	102713
154	\N	166566
155	\N	100975
156	\N	164919
157	\N	102606
158	\N	191392
159	\N	16168
160	\N	86844
161	\N	85393
162	\N	1153
163	\N	12
164	\N	106602
165	\N	26133
166	\N	43605
167	\N	103000
168	\N	43607
169	\N	22744
170	\N	22745
171	\N	30541
172	\N	124937
173	\N	105125
174	\N	116905
175	\N	88660
176	\N	115746
177	\N	122392
178	\N	97760
179	\N	54817
180	\N	3008
181	\N	96194
182	\N	145480
183	\N	154486
184	\N	125071
185	\N	843
186	\N	115506
187	\N	121553
188	\N	61465
189	\N	131891
190	\N	119304
191	\N	143023
192	\N	1133
193	\N	113958
194	\N	115165
195	\N	106677
196	\N	189931
197	\N	101249
198	\N	86735
199	\N	105783
200	\N	103579
201	\N	45709
202	\N	159765
203	\N	194971
204	\N	112121
205	\N	136771
206	\N	99059
207	\N	145416
\.


--
-- Name: manga_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.manga_id_seq', 207, true);


--
-- PostgreSQL database dump complete
--

\unrestrict gos9w9eRptsCZcFHa3CjGK9Rdlyfd7JlOzZ5q4whjVgHz9MHq3ITc9fwqfBCjuI

