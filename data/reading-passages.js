/* Reading Comprehension — 20 original passages × 5 questions (question ids 201–300)
   Question order in every passage: main idea → specific information → inference →
   vocabulary in context → author's purpose / conclusion.
   FIRST option = correct (the registry shuffles display order). ev = evidence from the passage. */

/* 1 — Biology */
AMIR_DATA.addPassage({title:"The Toughest Animal on Earth",topic:"Biology",level:"B1",
text:`Tardigrades, also known as water bears, are tiny animals that are usually less than one millimeter long. They live almost everywhere on Earth, from the tops of mountains to the bottom of the ocean, but they are most commonly found in the thin layer of water that covers moss and lichen.

What makes tardigrades remarkable is their ability to survive conditions that would kill almost any other animal. When their environment dries out, they pull in their legs, lose nearly all the water in their bodies and enter a state called cryptobiosis. In this state, their metabolism slows down to less than 0.01 percent of its normal rate. They can remain like this for years, and when water returns, they become active again within hours.

In laboratory experiments, dried tardigrades have survived temperatures close to absolute zero, heat above 150°C, and levels of radiation hundreds of times higher than a human could tolerate. In 2007, scientists even sent a group of them into space, where they were exposed to the vacuum and radiation outside a satellite. Many of them survived and later produced healthy young.

Researchers are now studying the special proteins that protect tardigrade cells. They hope that this knowledge could one day help to preserve vaccines and other medicines without refrigeration, which would be especially valuable in poor countries where electricity is unreliable.`,
ar:`بطيئات المشية، المعروفة أيضًا باسم «دببة الماء»، حيوانات دقيقة لا يتجاوز طولها عادةً مليمترًا واحدًا. تعيش في كل مكان تقريبًا على الأرض، من قمم الجبال إلى قاع المحيط، لكنها توجد غالبًا في الطبقة الرقيقة من الماء التي تغطّي الطحالب والأشنات.

ما يجعل بطيئات المشية لافتة هو قدرتها على النجاة في ظروف تقتل أي حيوان آخر تقريبًا. فعندما تجفّ بيئتها، تسحب أرجلها إلى الداخل، وتفقد كل الماء تقريبًا من أجسامها، وتدخل حالة تُسمّى «الحياة الخفيّة». في هذه الحالة يتباطأ أيضها إلى أقل من 0.01 بالمئة من معدّله الطبيعي. ويمكنها البقاء هكذا سنوات، وعندما يعود الماء تنشط مجددًا خلال ساعات.

في التجارب المخبرية، نجت بطيئات المشية المجفّفة من درجات حرارة قريبة من الصفر المطلق، ومن حرارة تزيد على 150 درجة مئوية، ومن مستويات إشعاع أعلى بمئات المرات مما يستطيع الإنسان تحمّله. وفي عام 2007 أرسل العلماء مجموعة منها إلى الفضاء، حيث تعرّضت للفراغ والإشعاع خارج قمر صناعي. نجا كثير منها وأنتج لاحقًا صغارًا أصحّاء.

يدرس الباحثون الآن البروتينات الخاصة التي تحمي خلايا بطيئات المشية. ويأملون أن تساعد هذه المعرفة يومًا ما في حفظ اللقاحات والأدوية الأخرى دون تبريد، وهو أمر سيكون قيّمًا بشكل خاص في الدول الفقيرة حيث الكهرباء غير موثوقة.`,
gl:[["remarkable","لافت، استثنائي"],["metabolism","الأيض"],["absolute zero","الصفر المطلق"],["tolerate","يتحمّل"],["vacuum","فراغ"],["preserve","يحفظ"],["unreliable","غير موثوق"]],
qs:[
{t:"Main idea",q:"What is the passage mainly about?",o:["A tiny animal's ability to survive extreme conditions","The dangers of sending animals into space","How moss and lichen survive in dry places","Why vaccines must be kept cold"],
ex:"الفقرة الثانية تحدّد الفكرة المركزية: قدرة بطيئات المشية على النجاة في ظروف قاسية، وبقية النص يقدّم أمثلة وتطبيقات لذلك.",ev:"What makes tardigrades remarkable is their ability to survive conditions that would kill almost any other animal."},
{t:"Specific information",q:"According to the passage, what happens when a tardigrade's environment dries out?",o:["It loses most of its body water and its metabolism almost stops.","It moves to the bottom of the ocean.","It immediately produces a large number of young.","It begins to grow much larger."],
ex:"النص يذكر صراحةً أنها تفقد الماء تقريبًا كله ويتباطأ أيضها إلى أقل من 0.01%.",ev:"they pull in their legs, lose nearly all the water in their bodies ... their metabolism slows down to less than 0.01 percent"},
{t:"Inference",q:"What can be inferred about vaccines from the last paragraph?",o:["Many of them currently need to be kept cold.","They are made from tardigrade proteins.","They are not needed in poor countries.","They work better after being sent into space."],
ex:"إذا كان الأمل هو حفظ اللقاحات «دون تبريد»، فهذا يعني ضمنيًا أنها تحتاج حاليًا إلى التبريد.",ev:"help to preserve vaccines and other medicines without refrigeration"},
{t:"Vocabulary in context",q:"In paragraph 3, the word \"tolerate\" is closest in meaning to:",o:["endure","measure","produce","avoid"],
ex:"tolerate تعني «يتحمّل»، والمرادف endure. السياق: إشعاع أعلى مما يتحمّله الإنسان.",ev:"levels of radiation hundreds of times higher than a human could tolerate",v:["endure"]},
{t:"Author's purpose",q:"Why does the author mention the 2007 space experiment?",o:["To give an example of how extreme the conditions tardigrades can survive are","To show that space research is too expensive","To explain how tardigrades first arrived on Earth","To prove that tardigrades cannot live without water"],
ex:"التجربة الفضائية مثال إضافي على الظروف القاسية التي تتحمّلها هذه الحيوانات، ضمن فقرة تسرد أمثلة على قدرتها.",ev:"In 2007, scientists even sent a group of them into space ... Many of them survived"}
]});

/* 2 — Medicine */
AMIR_DATA.addPassage({title:"The Accidental Miracle: Penicillin",topic:"Medicine",level:"B2",
text:`In September 1928, the Scottish scientist Alexander Fleming returned from a holiday to find that one of his bacterial cultures had been contaminated by mold. Around the mold, the bacteria had been destroyed. Instead of throwing the dish away, Fleming investigated further and discovered that the mold produced a substance capable of killing many harmful bacteria. He called it penicillin.

Fleming published his findings in 1929, but the discovery attracted surprisingly little attention. Penicillin was extremely difficult to purify, and Fleming himself doubted that it could be produced in quantities large enough to treat patients. For almost a decade, the substance remained a laboratory curiosity.

The situation changed at the end of the 1930s, when Howard Florey and Ernst Chain, two researchers at Oxford University, developed a method of purifying penicillin and tested it on infected mice. The results were dramatic. In 1941, they treated their first human patient, a police officer with a severe infection. He began to recover, but the supply of the drug ran out and he later died. It was clear that the problem was no longer whether penicillin worked, but how to make enough of it.

During the Second World War, American companies developed ways to produce the drug on a massive scale, and it saved the lives of countless wounded soldiers. In 1945, Fleming, Florey and Chain shared the Nobel Prize. In his Nobel lecture, Fleming warned that misusing penicillin could allow bacteria to become resistant to it — a warning that has proved remarkably accurate.`,
ar:`في أيلول 1928 عاد العالِم الاسكتلندي ألكسندر فليمنغ من إجازة ليجد أن إحدى مزارعه البكتيرية قد تلوّثت بالعفن. وحول العفن كانت البكتيريا قد أُبيدت. وبدلًا من رمي الطبق، تابع فليمنغ البحث واكتشف أن العفن يُنتج مادة قادرة على قتل كثير من البكتيريا الضارّة، فسمّاها البنسلين.

نشر فليمنغ نتائجه عام 1929، لكن الاكتشاف لم يلقَ اهتمامًا يُذكر على نحو مفاجئ. فقد كانت تنقية البنسلين صعبة للغاية، وكان فليمنغ نفسه يشكّ في إمكانية إنتاجه بكميات كافية لعلاج المرضى. وظلّت المادة قرابة عقد من الزمن مجرّد طرفة مخبرية.

تغيّر الوضع في نهاية الثلاثينيات، عندما طوّر هوارد فلوري وإرنست تشين، الباحثان في جامعة أكسفورد، طريقة لتنقية البنسلين واختبراه على فئران مصابة بالعدوى. كانت النتائج مذهلة. وفي عام 1941 عالجا أول مريض بشري، وهو شرطي مصاب بعدوى شديدة. بدأ يتعافى، لكن مخزون الدواء نفد وتوفّي لاحقًا. وبات واضحًا أن المشكلة لم تعد في ما إذا كان البنسلين فعّالًا، بل في كيفية إنتاج كميات كافية منه.

خلال الحرب العالمية الثانية طوّرت شركات أمريكية طرقًا لإنتاج الدواء على نطاق هائل، فأنقذ حياة عدد لا يُحصى من الجنود الجرحى. وفي عام 1945 تقاسم فليمنغ وفلوري وتشين جائزة نوبل. وفي محاضرته بمناسبة الجائزة حذّر فليمنغ من أن إساءة استخدام البنسلين قد تسمح للبكتيريا بأن تصبح مقاومة له — وهو تحذير ثبتت دقّته بشكل لافت.`,
gl:[["culture","مزرعة بكتيرية"],["contaminated","ملوّث"],["mold","عفن"],["purify","ينقّي"],["curiosity","طرفة، شيء غريب يثير الفضول"],["countless","لا يُحصى"],["resistant","مقاوم"]],
qs:[
{t:"Main idea",q:"What is the main topic of the passage?",o:["How penicillin went from an accidental discovery to a life-saving medicine","Why Alexander Fleming was the greatest scientist of his time","The role of American companies in the Second World War","How bacteria become resistant to antibiotics"],
ex:"النص يتتبّع مراحل البنسلين: الاكتشاف الصدفوي، فترة الإهمال، التنقية، ثم الإنتاج الواسع.",ev:"In September 1928 ... During the Second World War, American companies developed ways to produce the drug on a massive scale"},
{t:"Specific information",q:"Why did penicillin remain \"a laboratory curiosity\" for almost ten years?",o:["It was very hard to purify and produce in large amounts.","Fleming refused to publish his results.","It did not kill harmful bacteria.","It was too dangerous to test on animals."],
ex:"الفقرة الثانية تذكر صعوبة التنقية وشكّ فليمنغ في إمكانية إنتاجه بكميات كافية.",ev:"Penicillin was extremely difficult to purify, and Fleming himself doubted that it could be produced in quantities large enough"},
{t:"Inference",q:"What can be inferred about the police officer treated in 1941?",o:["He might have survived if more penicillin had been available.","He was allergic to penicillin.","He was the first person to discover penicillin's effect.","His death proved that penicillin did not work."],
ex:"بدأ يتعافى ثم مات عندما نفد الدواء؛ فالاستنتاج أن كمية أكبر كانت ستنقذه. والنص يؤكّد أن المشكلة كانت الكمية لا الفعالية.",ev:"He began to recover, but the supply of the drug ran out and he later died."},
{t:"Vocabulary in context",q:"In paragraph 3, the word \"dramatic\" is closest in meaning to:",o:["striking","theatrical","disappointing","gradual"],
ex:"dramatic هنا تعني «لافت/مذهل»، أي نتائج قوية واضحة (striking)، لا علاقة لها بالمسرح.",ev:"The results were dramatic."},
{t:"Author's conclusion",q:"What does the author suggest in the last sentence?",o:["Fleming correctly predicted a problem that exists today.","Fleming's Nobel Prize was undeserved.","Penicillin is no longer used in medicine.","Bacteria cannot become resistant to penicillin."],
ex:"عبارة «تحذير ثبتت دقّته بشكل لافت» تعني أن مقاومة البكتيريا مشكلة حقيقية اليوم كما تنبّأ فليمنغ.",ev:"a warning that has proved remarkably accurate"}
]});

/* 3 — Psychology */
AMIR_DATA.addPassage({title:"Why We Put Things Off",topic:"Psychology",level:"B1",
text:`Almost everyone has delayed an important task at some point, choosing to clean the kitchen or check a phone instead of starting an assignment. This habit, known as procrastination, is often seen as a sign of laziness or poor time management. However, many psychologists now believe that the real cause is emotional.

According to this view, people procrastinate because a task makes them feel bad. The task may seem boring, difficult or frightening, or it may make them worry that they will fail. Putting it off brings immediate relief from these unpleasant feelings. Unfortunately, the relief does not last. As the deadline gets closer, stress increases, and the person often feels guilty as well. In this way, procrastination becomes a cycle that is hard to break.

If procrastination is mainly about emotions, then simply making a better schedule may not solve it. Instead, experts suggest strategies that make starting less painful. One is to divide a large task into very small steps, such as writing just one paragraph. Another is to promise yourself to work for only five minutes; once people begin, they often continue.

Surprisingly, being kind to yourself may also help. In one study, university students who forgave themselves for procrastinating before a first exam procrastinated less before the next one. Criticizing yourself harshly, it seems, only adds to the negative feelings that caused the problem in the first place.`,
ar:`أجّل كل شخص تقريبًا مهمة مهمة في وقت ما، فاختار تنظيف المطبخ أو تفقّد هاتفه بدلًا من البدء بواجب. تُعرف هذه العادة بالتسويف، وغالبًا ما تُعدّ علامة على الكسل أو سوء إدارة الوقت. غير أن كثيرًا من علماء النفس يعتقدون الآن أن السبب الحقيقي عاطفي.

وفقًا لهذا الرأي، يسوّف الناس لأن المهمة تشعرهم بالسوء. فقد تبدو المهمة مملّة أو صعبة أو مخيفة، أو قد تجعلهم يقلقون من الفشل. ويجلب تأجيلها راحة فورية من هذه المشاعر غير السارّة. لكن للأسف لا تدوم الراحة. فمع اقتراب الموعد النهائي يزداد التوتر، وكثيرًا ما يشعر الشخص بالذنب أيضًا. وبهذا يصبح التسويف حلقة يصعب كسرها.

إذا كان التسويف يتعلّق أساسًا بالمشاعر، فقد لا يحلّه مجرّد وضع جدول أفضل. وبدلًا من ذلك يقترح الخبراء استراتيجيات تجعل البدء أقل إيلامًا. إحداها تقسيم المهمة الكبيرة إلى خطوات صغيرة جدًا، مثل كتابة فقرة واحدة فقط. وأخرى أن تعد نفسك بالعمل خمس دقائق فقط؛ فبمجرّد أن يبدأ الناس كثيرًا ما يستمرّون.

والمفاجئ أن اللطف مع النفس قد يساعد أيضًا. ففي إحدى الدراسات، سوّف طلاب الجامعة الذين سامحوا أنفسهم على التسويف قبل امتحان أول بدرجة أقل قبل الامتحان التالي. ويبدو أن انتقاد النفس بقسوة لا يؤدّي إلا إلى زيادة المشاعر السلبية التي سبّبت المشكلة أصلًا.`,
gl:[["procrastination","التسويف، المماطلة"],["relief","ارتياح"],["deadline","موعد نهائي"],["guilty","مذنب، يشعر بالذنب"],["cycle","حلقة، دورة"],["harshly","بقسوة"]],
qs:[
{t:"Main idea",q:"What is the main idea of the passage?",o:["Procrastination is mainly an emotional problem, not just a matter of laziness.","Procrastination is caused by poor time management.","Students procrastinate more than any other group.","Making a detailed schedule is the best way to stop procrastinating."],
ex:"الفقرة الأولى تطرح الفكرة: السبب الحقيقي عاطفي، وبقية النص يشرحها ويقترح حلولًا مبنية عليها.",ev:"many psychologists now believe that the real cause is emotional"},
{t:"Specific information",q:"According to the passage, what happens as a deadline approaches?",o:["Stress rises, and people often feel guilty.","People feel immediate relief.","The task becomes less frightening.","People usually start working more efficiently."],
ex:"النص يقول صراحةً إن التوتر يزداد مع اقتراب الموعد ويشعر الشخص بالذنب أيضًا.",ev:"As the deadline gets closer, stress increases, and the person often feels guilty as well."},
{t:"Inference",q:"Why does the \"five-minute\" strategy probably work?",o:["Getting started is often the hardest part of a task.","Five minutes is enough time to finish most tasks.","People enjoy working under time pressure.","It helps people make a better schedule."],
ex:"عبارة «بمجرّد أن يبدأ الناس كثيرًا ما يستمرّون» توحي بأن الصعوبة الأساسية هي البدء.",ev:"once people begin, they often continue"},
{t:"Vocabulary in context",q:"In paragraph 2, the phrase \"putting it off\" is closest in meaning to:",o:["postponing it","finishing it","refusing it","explaining it"],
ex:"put off = يؤجّل = postpone.",ev:"Putting it off brings immediate relief from these unpleasant feelings.",v:["postpone"]},
{t:"Author's purpose",q:"Why does the author describe the study of university students?",o:["To support the idea that self-kindness can reduce procrastination","To prove that exams cause procrastination","To show that students are lazier than other people","To argue that procrastination cannot be changed"],
ex:"الدراسة تأتي مباشرة بعد جملة «اللطف مع النفس قد يساعد» كدليل عليها.",ev:"Surprisingly, being kind to yourself may also help. In one study, university students who forgave themselves ..."}
]});

/* 4 — History */
AMIR_DATA.addPassage({title:"The Slow Death of a Great Library",topic:"History",level:"B2",
text:`The Library of Alexandria, founded in Egypt in the early third century BC, is often remembered as the greatest library of the ancient world. Its rulers, the Ptolemies, aimed to collect a copy of every important book ever written. According to ancient sources, ships that entered the harbor of Alexandria were searched for books; the originals were copied, and the library sometimes kept the originals while returning the copies to their owners.

The library was more than a collection of scrolls. It was part of a larger research institution that attracted scholars from across the Mediterranean. One of them, Eratosthenes, used simple geometry and observations of shadows to estimate the circumference of the Earth with impressive accuracy.

Popular stories claim that the library was destroyed in a single great fire, and different versions blame different villains. In 48 BC, during Julius Caesar's war in Alexandria, a fire did damage part of the city and possibly some of the library's books. However, most historians now believe that the library declined slowly over several centuries rather than disappearing overnight.

The reasons for this decline were largely political and financial. Later rulers provided less money, and in 145 BC a king expelled many intellectuals from the city. Without funding and without scholars, the institution gradually lost its importance. By the time the last buildings connected to it were destroyed, the library had probably already ceased to function as a center of learning. Its fate is a reminder that knowledge can be lost through neglect as well as through violence.`,
ar:`تُذكر مكتبة الإسكندرية، التي تأسّست في مصر في أوائل القرن الثالث قبل الميلاد، غالبًا بوصفها أعظم مكتبة في العالم القديم. وقد سعى حكّامها البطالمة إلى جمع نسخة من كل كتاب مهم كُتب على الإطلاق. ووفقًا لمصادر قديمة، كانت السفن التي تدخل ميناء الإسكندرية تُفتّش بحثًا عن الكتب؛ فتُنسخ الأصول، وأحيانًا كانت المكتبة تحتفظ بالأصول وتعيد النسخ إلى أصحابها.

لم تكن المكتبة مجرّد مجموعة من اللفائف، بل كانت جزءًا من مؤسسة بحثية أكبر اجتذبت العلماء من أنحاء البحر المتوسط. وقد استخدم أحدهم، إراتوستينس، الهندسة البسيطة وملاحظة الظلال لتقدير محيط الأرض بدقة لافتة.

تزعم القصص الشائعة أن المكتبة دُمّرت في حريق واحد كبير، وتلوم الروايات المختلفة أشرارًا مختلفين. ففي عام 48 قبل الميلاد، خلال حرب يوليوس قيصر في الإسكندرية، ألحق حريق الضرر فعلًا بجزء من المدينة وربما ببعض كتب المكتبة. غير أن معظم المؤرّخين يعتقدون الآن أن المكتبة تراجعت ببطء على مدى عدة قرون بدلًا من أن تختفي بين ليلة وضحاها.

كانت أسباب هذا التراجع سياسية ومالية في معظمها. فقد قدّم الحكّام اللاحقون أموالًا أقل، وفي عام 145 قبل الميلاد طرد أحد الملوك كثيرًا من المثقّفين من المدينة. ومن دون تمويل ومن دون علماء، فقدت المؤسسة أهميتها تدريجيًا. وبحلول الوقت الذي دُمّرت فيه آخر المباني المرتبطة بها، كانت المكتبة على الأرجح قد توقّفت بالفعل عن العمل كمركز للعلم. ومصيرها تذكير بأن المعرفة يمكن أن تضيع بالإهمال كما تضيع بالعنف.`,
gl:[["scroll","لفيفة، مخطوطة ملفوفة"],["circumference","محيط (الدائرة)"],["villain","شرير"],["overnight","بين ليلة وضحاها"],["expel","يطرد"],["neglect","إهمال"]],
qs:[
{t:"Main idea",q:"What is the main point of the passage?",o:["The Library of Alexandria probably declined gradually rather than being destroyed in one event.","Julius Caesar deliberately burned the Library of Alexandria.","Eratosthenes was the most important scholar of the ancient world.","Ancient libraries were less important than modern ones."],
ex:"النص يعرض المكتبة ثم يصحّح الأسطورة الشائعة: التراجع كان تدريجيًا لأسباب سياسية ومالية.",ev:"most historians now believe that the library declined slowly over several centuries rather than disappearing overnight"},
{t:"Specific information",q:"According to the passage, what happened to books found on ships entering Alexandria?",o:["They were copied, and sometimes the library kept the originals.","They were burned to prevent the spread of foreign ideas.","They were sold to scholars from other countries.","They were returned unopened to their owners."],
ex:"النص يذكر أن الأصول كانت تُنسخ وأن المكتبة أحيانًا احتفظت بالأصل وأعادت النسخة.",ev:"the originals were copied, and the library sometimes kept the originals while returning the copies to their owners"},
{t:"Inference",q:"What can be inferred about the fire of 48 BC?",o:["It was not the main reason for the library's disappearance.","It destroyed the whole library in one day.","It was started by the library's own scholars.","It happened after the library had already closed."],
ex:"الكاتب يعترف بوقوع الحريق لكنه يقول إن المؤرّخين يرون التراجع بطيئًا عبر قرون، فالحريق ليس السبب الرئيسي.",ev:"a fire did damage part of the city and possibly some of the library's books. However, most historians now believe that the library declined slowly"},
{t:"Vocabulary in context",q:"In the last paragraph, the word \"ceased\" is closest in meaning to:",o:["stopped","started","continued","pretended"],
ex:"cease = يتوقّف = stop.",ev:"the library had probably already ceased to function as a center of learning",v:["cease"]},
{t:"Author's conclusion",q:"What lesson does the author draw from the library's history?",o:["Knowledge can disappear because of a lack of care and support.","Libraries should never be built near harbors.","Violence is the only real threat to knowledge.","Ancient stories about history are always false."],
ex:"الجملة الأخيرة تصوغ العبرة: المعرفة قد تضيع بالإهمال كما بالعنف.",ev:"knowledge can be lost through neglect as well as through violence"}
]});

/* 5 — Technology */
AMIR_DATA.addPassage({title:"How Your Phone Knows Where You Are",topic:"Technology",level:"B2",
text:`When you open a map on your phone, a small blue dot shows your position within a few meters. This is made possible by the Global Positioning System (GPS), a network of about thirty satellites orbiting roughly 20,000 kilometers above the Earth.

Each GPS satellite carries extremely precise atomic clocks and continuously broadcasts a signal that includes the exact time the signal was sent and the satellite's position. Your phone does not send anything back; it simply listens. By comparing the time a signal was sent with the time it arrived, the phone can calculate how far away the satellite is, because radio signals travel at the speed of light.

Knowing the distance to one satellite places you somewhere on a huge imaginary sphere around it. With signals from several satellites, the phone can find the single point where these spheres meet. In practice, at least four satellites are needed: three to determine position and a fourth to correct errors in the phone's own clock, which is far less accurate than the atomic clocks in space.

Timing is so critical that GPS must even take Einstein's theories of relativity into account. Because the satellites move fast and experience weaker gravity than objects on the ground, their clocks run slightly faster — by about 38 microseconds per day. This sounds insignificant, but if engineers did not correct for it, positioning errors would grow by roughly ten kilometers every day, making the system useless within hours.`,
ar:`عندما تفتح خريطة على هاتفك، تُظهر نقطة زرقاء صغيرة موقعك بدقة بضعة أمتار. ويتحقّق ذلك بفضل نظام تحديد المواقع العالمي (GPS)، وهو شبكة من نحو ثلاثين قمرًا صناعيًا تدور على ارتفاع 20 ألف كيلومتر تقريبًا فوق الأرض.

يحمل كل قمر من أقمار النظام ساعات ذرّية بالغة الدقة، ويبثّ باستمرار إشارة تتضمّن الوقت الدقيق لإرسالها وموقع القمر. ولا يرسل هاتفك أي شيء؛ إنه يستمع فقط. وبمقارنة وقت إرسال الإشارة بوقت وصولها، يستطيع الهاتف حساب بُعد القمر، لأن الإشارات اللاسلكية تنتقل بسرعة الضوء.

معرفة المسافة إلى قمر واحد تضعك في مكان ما على كرة تخيّلية ضخمة حوله. ومع إشارات من عدّة أقمار، يستطيع الهاتف إيجاد النقطة الوحيدة التي تلتقي فيها هذه الكرات. وعمليًا يلزم أربعة أقمار على الأقل: ثلاثة لتحديد الموقع ورابع لتصحيح أخطاء ساعة الهاتف نفسه، وهي أقل دقة بكثير من الساعات الذرّية في الفضاء.

التوقيت بالغ الأهمية لدرجة أن نظام GPS يجب أن يأخذ في الحسبان حتى نظريّتي النسبية لأينشتاين. فلأن الأقمار تتحرّك بسرعة وتتعرّض لجاذبية أضعف من الأجسام على الأرض، تسير ساعاتها أسرع قليلًا — بنحو 38 ميكروثانية في اليوم. يبدو هذا ضئيلًا، لكن لو لم يصحّحه المهندسون لتزايدت أخطاء تحديد الموقع بنحو عشرة كيلومترات يوميًا، مما يجعل النظام عديم الفائدة خلال ساعات.`,
gl:[["orbit","يدور في مدار"],["atomic clock","ساعة ذرّية"],["broadcast","يبثّ"],["sphere","كرة"],["relativity","النسبية"],["insignificant","ضئيل، تافه"]],
qs:[
{t:"Main idea",q:"What does the passage mainly explain?",o:["How GPS uses satellite signals and precise timing to find a location","Why atomic clocks are better than phone clocks","How Einstein developed the theory of relativity","Why phones need internet access to use maps"],
ex:"النص كله يشرح آلية عمل GPS: الإشارات، حساب المسافة، عدد الأقمار، وأهمية التوقيت.",ev:"This is made possible by the Global Positioning System (GPS) ... By comparing the time a signal was sent with the time it arrived"},
{t:"Specific information",q:"Why is a fourth satellite needed, according to the passage?",o:["To correct errors in the phone's clock","To send the phone's position back to the satellites","To measure the speed of light","To provide a map of the area"],
ex:"النص يقول إن القمر الرابع يُستخدم لتصحيح أخطاء ساعة الهاتف الأقل دقة.",ev:"three to determine position and a fourth to correct errors in the phone's own clock"},
{t:"Inference",q:"What can be inferred from the statement that the phone \"does not send anything back\"?",o:["Satellites do not need to know where individual phones are.","GPS only works when the phone is connected to the internet.","Satellites track every phone on Earth.","Phones receive signals more slowly than other devices."],
ex:"إذا كان الهاتف يستمع فقط ولا يرسل، فالقمر لا يعرف موقع الهاتف؛ الحساب يتمّ داخل الهاتف.",ev:"Your phone does not send anything back; it simply listens."},
{t:"Vocabulary in context",q:"In the last paragraph, the word \"critical\" is closest in meaning to:",o:["crucial","negative","dangerous","complicated"],
ex:"critical هنا تعني «بالغ الأهمية» = crucial، لا «انتقادي».",ev:"Timing is so critical that GPS must even take Einstein's theories of relativity into account.",v:["crucial"]},
{t:"Author's purpose",q:"Why does the author mention the figure of ten kilometers per day?",o:["To show that a very small timing difference can have a large effect","To prove that GPS is not reliable","To compare GPS with older navigation methods","To explain how far satellites travel each day"],
ex:"الكاتب يربط بين رقم ضئيل (38 ميكروثانية) ونتيجة كبيرة (10 كم يوميًا) ليبيّن أهمية التصحيح.",ev:"This sounds insignificant, but if engineers did not correct for it, positioning errors would grow by roughly ten kilometers every day"}
]});

/* 6 — Environment */
AMIR_DATA.addPassage({title:"Why Cities Are Hotter",topic:"Environment",level:"B1",
text:`On a summer evening, a person who drives from the countryside into a large city may notice that the temperature rises as the buildings get closer together. This effect is called the urban heat island. On average, cities are a few degrees warmer than the surrounding rural areas, and at night the difference can be even greater.

There are several reasons for this. First, cities are full of dark surfaces, such as asphalt roads and roofs, which absorb sunlight during the day and slowly release the heat at night. Second, cities have fewer trees and plants. In the countryside, plants cool the air by releasing water through their leaves, in the same way that sweat cools the human body. Third, cars, factories and air conditioners all produce waste heat, which adds to the problem.

Urban heat islands are not just uncomfortable. During heat waves, they can be dangerous, especially for elderly people and those with heart or breathing problems. They also increase the demand for air conditioning, which uses more electricity and, in turn, produces more heat and pollution.

Fortunately, cities can take steps to reduce the effect. Planting trees along streets provides shade and cools the air. Some cities are painting roofs white or light gray so that they reflect sunlight instead of absorbing it. Others are building "green roofs" covered with plants. These solutions are relatively simple, and studies suggest that they can lower local temperatures noticeably.`,
ar:`في مساء صيفي، قد يلاحظ من يقود سيارته من الريف إلى مدينة كبيرة أن درجة الحرارة ترتفع كلما تقاربت المباني. تُسمّى هذه الظاهرة «الجزيرة الحرارية الحضرية». ففي المتوسط تكون المدن أدفأ ببضع درجات من المناطق الريفية المحيطة بها، وفي الليل قد يكون الفرق أكبر.

ولذلك أسباب عدّة. أولًا، المدن مليئة بالأسطح الداكنة مثل الطرق الإسفلتية والأسطح، التي تمتصّ ضوء الشمس نهارًا وتطلق الحرارة ببطء ليلًا. ثانيًا، في المدن أشجار ونباتات أقل. ففي الريف تبرّد النباتات الهواء بإطلاق الماء عبر أوراقها، بالطريقة نفسها التي يبرّد بها العرق جسم الإنسان. ثالثًا، تنتج السيارات والمصانع ومكيّفات الهواء كلها حرارة مهدورة تزيد المشكلة.

الجزر الحرارية الحضرية ليست مزعجة فحسب. ففي أثناء موجات الحرّ قد تكون خطيرة، خاصة على كبار السن ومن يعانون من مشكلات في القلب أو التنفّس. كما أنها تزيد الطلب على التكييف، الذي يستهلك مزيدًا من الكهرباء، وينتج بدوره مزيدًا من الحرارة والتلوّث.

لحسن الحظ، تستطيع المدن اتّخاذ خطوات للحدّ من هذه الظاهرة. فزراعة الأشجار على جوانب الشوارع توفّر الظلّ وتبرّد الهواء. وتطلي بعض المدن الأسطح بالأبيض أو الرمادي الفاتح كي تعكس ضوء الشمس بدلًا من امتصاصه. ويبني بعضها الآخر «أسطحًا خضراء» مغطّاة بالنباتات. هذه الحلول بسيطة نسبيًا، وتشير الدراسات إلى أنها قادرة على خفض درجات الحرارة المحلية بشكل ملحوظ.`,
gl:[["rural","ريفي"],["absorb","يمتصّ"],["release","يُطلق"],["waste heat","حرارة مهدورة"],["shade","ظلّ"],["reflect","يعكس"]],
qs:[
{t:"Main idea",q:"What is the passage mainly about?",o:["Why cities are warmer than the countryside and how this can be reduced","How air conditioners work","Why elderly people prefer to live in the countryside","The history of building roofs in cities"],
ex:"النص يعرّف الظاهرة، يشرح أسبابها، يذكر أضرارها، ثم يقترح حلولًا.",ev:"This effect is called the urban heat island ... Fortunately, cities can take steps to reduce the effect."},
{t:"Specific information",q:"According to the passage, how do plants cool the air?",o:["By releasing water through their leaves","By absorbing heat at night","By blocking wind from the city","By producing waste heat"],
ex:"النص يقول إن النباتات تبرّد الهواء بإطلاق الماء عبر أوراقها كما يفعل العرق.",ev:"plants cool the air by releasing water through their leaves, in the same way that sweat cools the human body"},
{t:"Inference",q:"What can be inferred about the use of air conditioning in cities?",o:["It can make the heat island problem worse.","It completely solves the heat island problem.","It is mainly used by elderly people.","It reduces the demand for electricity."],
ex:"المكيّفات تنتج حرارة مهدورة وتزيد استهلاك الكهرباء الذي ينتج حرارة وتلوّثًا، فهي تفاقم المشكلة.",ev:"increase the demand for air conditioning, which uses more electricity and, in turn, produces more heat and pollution"},
{t:"Vocabulary in context",q:"In paragraph 4, the word \"noticeably\" is closest in meaning to:",o:["significantly","slightly","secretly","temporarily"],
ex:"noticeably = بشكل ملحوظ = significantly.",ev:"they can lower local temperatures noticeably",v:["significantly"]},
{t:"Author's attitude",q:"What is the author's attitude toward the solutions described in the last paragraph?",o:["Positive — they are simple and seem to work.","Negative — they are too expensive.","Doubtful — there is no evidence for them.","Neutral — the author does not evaluate them."],
ex:"الكاتب يبدأ بـ Fortunately ويصف الحلول بأنها بسيطة وفعّالة وفق الدراسات.",ev:"These solutions are relatively simple, and studies suggest that they can lower local temperatures noticeably."}
]});

/* 7 — Astronomy */
AMIR_DATA.addPassage({title:"Worlds Beyond Our Sun",topic:"Astronomy",level:"B2",
text:`For centuries, people wondered whether other stars had planets of their own. The question remained unanswered until 1995, when two Swiss astronomers announced the discovery of a planet orbiting a sun-like star. The planet, about half the mass of Jupiter, was so close to its star that it completed an orbit in just four days. The discovery surprised scientists, who had assumed that giant planets could only form far from their stars. In 2019, the two astronomers were awarded the Nobel Prize in Physics.

Since then, the number of known planets outside our solar system, called exoplanets, has grown to more than five thousand. Most of them have never been seen directly, because they are extremely faint compared with the stars they orbit. Instead, astronomers detect them indirectly. One common method is to watch a star for small, regular drops in brightness. Such a drop may indicate that a planet is passing in front of the star and blocking a tiny portion of its light. NASA's Kepler space telescope, launched in 2009, used this technique to identify thousands of possible planets.

Scientists are particularly interested in planets in the "habitable zone," the region around a star where temperatures might allow liquid water to exist on a planet's surface. Being in this zone does not guarantee that a planet has life, or even water. However, it narrows the search. The next challenge is to study the atmospheres of these distant worlds for chemical signs that living organisms might produce.`,
ar:`تساءل الناس قرونًا عمّا إذا كانت للنجوم الأخرى كواكب خاصة بها. وظلّ السؤال بلا جواب حتى عام 1995، حين أعلن فلكيّان سويسريان اكتشاف كوكب يدور حول نجم شبيه بالشمس. كانت كتلة الكوكب نحو نصف كتلة المشتري، وكان قريبًا جدًا من نجمه لدرجة أنه يُتمّ دورته في أربعة أيام فقط. فاجأ الاكتشاف العلماء الذين افترضوا أن الكواكب العملاقة لا تتكوّن إلا بعيدًا عن نجومها. وفي عام 2019 مُنح الفلكيّان جائزة نوبل في الفيزياء.

ومنذ ذلك الحين ارتفع عدد الكواكب المعروفة خارج مجموعتنا الشمسية، التي تُسمّى الكواكب الخارجية، إلى أكثر من خمسة آلاف. لم يُرَ معظمها مباشرةً قطّ، لأنها خافتة للغاية مقارنة بالنجوم التي تدور حولها. وبدلًا من ذلك يرصدها الفلكيون بشكل غير مباشر. ومن الطرق الشائعة مراقبة نجم بحثًا عن انخفاضات صغيرة ومنتظمة في سطوعه. فقد يشير هذا الانخفاض إلى أن كوكبًا يمرّ أمام النجم ويحجب جزءًا ضئيلًا من ضوئه. وقد استخدم تلسكوب كبلر الفضائي التابع لناسا، الذي أُطلق عام 2009، هذه التقنية لتحديد آلاف الكواكب المحتملة.

يهتمّ العلماء خصوصًا بالكواكب الواقعة في «المنطقة الصالحة للحياة»، وهي المنطقة المحيطة بالنجم التي قد تسمح درجات حرارتها بوجود ماء سائل على سطح الكوكب. والوجود في هذه المنطقة لا يضمن أن للكوكب حياة، ولا حتى ماء. لكنه يضيّق نطاق البحث. والتحدّي التالي هو دراسة أغلفة هذه العوالم البعيدة الجوية بحثًا عن علامات كيميائية قد تنتجها الكائنات الحية.`,
gl:[["orbit","يدور حول؛ مدار"],["mass","كتلة"],["faint","خافت"],["indirectly","بشكل غير مباشر"],["habitable","صالح للسكن/للحياة"],["guarantee","يضمن"]],
qs:[
{t:"Main idea",q:"Which title best describes the passage?",o:["The Discovery and Study of Planets Around Other Stars","How Jupiter Was Formed","The Life of Two Swiss Astronomers","Why Life Cannot Exist on Other Planets"],
ex:"النص يتناول اكتشاف الكواكب الخارجية وطرق رصدها والبحث عن الحياة عليها.",ev:"the number of known planets outside our solar system, called exoplanets, has grown to more than five thousand"},
{t:"Specific information",q:"Why are most exoplanets not seen directly?",o:["They are very faint compared with their stars.","They are hidden behind Jupiter.","They are too close to Earth.","They move too quickly to be photographed."],
ex:"النص يذكر صراحةً أنها خافتة جدًا مقارنة بنجومها.",ev:"they are extremely faint compared with the stars they orbit"},
{t:"Inference",q:"What can be inferred about scientists' ideas before 1995?",o:["Some of their assumptions about planet formation were wrong.","They were certain that no other stars had planets.","They had already seen many exoplanets.","They believed all planets orbit in four days."],
ex:"الاكتشاف «فاجأ» العلماء الذين افترضوا أن الكواكب العملاقة تتكوّن بعيدًا عن نجومها، أي أن افتراضهم كان خاطئًا.",ev:"The discovery surprised scientists, who had assumed that giant planets could only form far from their stars."},
{t:"Vocabulary in context",q:"In paragraph 2, the word \"indicate\" is closest in meaning to:",o:["suggest","hide","prevent","measure"],
ex:"indicate = يشير إلى = suggest.",ev:"Such a drop may indicate that a planet is passing in front of the star",v:["indicate"]},
{t:"Author's purpose",q:"Why does the author say that being in the habitable zone \"does not guarantee\" life?",o:["To warn the reader not to draw conclusions too quickly","To prove that life exists only on Earth","To criticize NASA's Kepler telescope","To explain how water is formed"],
ex:"الكاتب يضيف تحفّظًا: المنطقة تضيّق البحث فقط، ولا تعني وجود حياة — تحذير من التسرّع.",ev:"Being in this zone does not guarantee that a planet has life, or even water. However, it narrows the search."}
]});

/* 8 — Sociology */
AMIR_DATA.addPassage({title:"The Strength of Weak Ties",topic:"Sociology",level:"B2",
text:`When people look for a new job, they usually assume that their closest friends and family members will be the most helpful. In the early 1970s, however, the American sociologist Mark Granovetter found something unexpected. After interviewing people who had recently changed jobs, he discovered that many of them had heard about their new position not from close friends but from acquaintances — people they saw only occasionally, such as former colleagues or friends of friends.

Granovetter called these relationships "weak ties," and he offered an explanation for their surprising usefulness. Close friends tend to move in the same social circles. They often know the same people, read the same news and hear about the same opportunities. As a result, the information they share is frequently information we already have. Acquaintances, on the other hand, connect us to different groups, so they are more likely to provide genuinely new information.

The idea, which Granovetter described in a famous 1973 article, has influenced research far beyond the job market. It helps to explain how ideas and innovations spread through a society, and why people with diverse networks often have more opportunities. Decades later, a large study of millions of users of a professional networking website supported his theory, finding that moderately weak connections were especially valuable for job mobility.

None of this means that close relationships are unimportant. Strong ties provide emotional support, trust and practical help in difficult times. Granovetter's point was simply that both kinds of relationships serve different purposes, and that neglecting weak ties may mean missing valuable opportunities.`,
ar:`عندما يبحث الناس عن عمل جديد، يفترضون عادةً أن أقرب أصدقائهم وأفراد عائلاتهم سيكونون الأكثر عونًا. لكن في أوائل السبعينيات، وجد عالم الاجتماع الأمريكي مارك غرانوفيتر أمرًا غير متوقّع. فبعد أن قابل أشخاصًا غيّروا وظائفهم مؤخرًا، اكتشف أن كثيرًا منهم سمعوا بوظائفهم الجديدة لا من الأصدقاء المقرّبين بل من المعارف — أشخاص يرونهم من حين لآخر فقط، كزملاء سابقين أو أصدقاء الأصدقاء.

سمّى غرانوفيتر هذه العلاقات «الروابط الضعيفة»، وقدّم تفسيرًا لفائدتها المفاجئة. فالأصدقاء المقرّبون يميلون إلى التحرّك في الدوائر الاجتماعية نفسها. فهم غالبًا يعرفون الأشخاص أنفسهم، ويقرؤون الأخبار نفسها، ويسمعون عن الفرص نفسها. ونتيجة لذلك، كثيرًا ما تكون المعلومات التي يشاركونها معلومات نعرفها أصلًا. أما المعارف فيربطوننا بمجموعات مختلفة، لذا يُرجَّح أكثر أن يقدّموا معلومات جديدة حقًا.

أثّرت الفكرة، التي وصفها غرانوفيتر في مقال شهير عام 1973، في أبحاث تتجاوز سوق العمل بكثير. فهي تساعد على تفسير كيفية انتشار الأفكار والابتكارات في المجتمع، ولماذا يحظى أصحاب الشبكات المتنوّعة بفرص أكثر في الغالب. وبعد عقود دعمت دراسة كبيرة شملت ملايين المستخدمين لموقع تواصل مهني نظريته، إذ وجدت أن الصلات الضعيفة باعتدال كانت قيّمة بشكل خاص للتنقّل الوظيفي.

لا يعني أيّ من هذا أن العلاقات الوثيقة غير مهمة. فالروابط القوية توفّر الدعم العاطفي والثقة والمساعدة العملية في الأوقات الصعبة. وكانت فكرة غرانوفيتر ببساطة أن لكل نوع من العلاقات غاية مختلفة، وأن إهمال الروابط الضعيفة قد يعني تفويت فرص قيّمة.`,
gl:[["acquaintance","معرفة، شخص تعرفه معرفة سطحية"],["social circle","دائرة اجتماعية"],["genuinely","حقًا"],["diverse","متنوّع"],["mobility","تنقّل، حراك"],["neglect","يُهمل"]],
qs:[
{t:"Main idea",q:"What is the main idea of the passage?",o:["Acquaintances can be surprisingly valuable sources of new information and opportunities.","Close friends are the best source of job information.","People should avoid close relationships at work.","Professional networking websites are replacing friendships."],
ex:"النص يدور حول نظرية «قوّة الروابط الضعيفة» وأن المعارف مصدر قيّم لمعلومات وفرص جديدة.",ev:"Acquaintances, on the other hand, connect us to different groups, so they are more likely to provide genuinely new information."},
{t:"Specific information",q:"According to Granovetter, why is information from close friends often less useful?",o:["Close friends usually know the same things we do.","Close friends do not want us to change jobs.","Close friends rarely use the internet.","Close friends live too far away."],
ex:"لأنهم في الدوائر الاجتماعية نفسها، فمعلوماتهم غالبًا معلومات نعرفها أصلًا.",ev:"the information they share is frequently information we already have"},
{t:"Inference",q:"Based on the passage, which person would probably have the MOST access to new opportunities?",o:["Someone with acquaintances in many different groups","Someone with three very close friends and no other contacts","Someone who avoids meeting new people","Someone whose friends all work in the same office"],
ex:"النص يربط الشبكات المتنوّعة بفرص أكثر، فالشخص ذو المعارف في مجموعات متعدّدة هو الأوفر حظًا.",ev:"why people with diverse networks often have more opportunities"},
{t:"Vocabulary in context",q:"In paragraph 1, the word \"occasionally\" is closest in meaning to:",o:["now and then","every day","never","on purpose"],
ex:"occasionally = أحيانًا = now and then.",ev:"people they saw only occasionally",v:["occasionally"]},
{t:"Author's purpose",q:"What is the purpose of the last paragraph?",o:["To make clear that strong ties still have important value","To argue that Granovetter's theory is wrong","To describe a new study about job mobility","To suggest that people should end close friendships"],
ex:"الفقرة الأخيرة تمنع سوء الفهم: الروابط القوية مهمة أيضًا، ولكلٍّ وظيفته.",ev:"None of this means that close relationships are unimportant. Strong ties provide emotional support, trust and practical help"}
]});

/* 9 — Economics */
AMIR_DATA.addPassage({title:"Beyond the Tragedy of the Commons",topic:"Economics",level:"C1",
text:`In 1968, the ecologist Garrett Hardin published an influential essay describing what he called "the tragedy of the commons." He asked readers to imagine a pasture open to all herders. Each herder gains the full benefit of adding one more animal to the field, while the cost — slightly less grass for everyone — is shared by the whole group. Acting rationally, every herder therefore keeps adding animals until the pasture is destroyed. Hardin concluded that shared resources were doomed to overuse unless they were either controlled by the state or divided into private property.

Hardin's argument was persuasive, and it shaped environmental policy for decades. Yet the political economist Elinor Ostrom challenged its central assumption. Studying fisheries, forests and irrigation systems around the world, she found numerous communities that had managed common resources successfully for generations — sometimes for centuries — without either government control or privatization.

What these communities had in common, Ostrom argued, was a set of practical arrangements. The boundaries of the resource and the group of users were clearly defined. Users themselves participated in making the rules, monitored one another's behavior, and applied gradually increasing penalties to those who broke the rules. They also had accessible ways of resolving conflicts.

Ostrom did not claim that cooperation always succeeds; many commons have indeed collapsed. Her point was that the outcome is not predetermined. In 2009 she became the first woman to receive the Nobel Prize in Economic Sciences, an honor that recognized a profound shift in how economists think about shared resources.`,
ar:`في عام 1968 نشر عالم البيئة غاريت هاردن مقالًا مؤثّرًا وصف فيه ما سمّاه «مأساة المشاع». طلب من القرّاء أن يتخيّلوا مرعى مفتوحًا لجميع الرعاة. يجني كل راعٍ الفائدة الكاملة من إضافة حيوان آخر إلى المرعى، بينما تتوزّع التكلفة — عشب أقل قليلًا للجميع — على المجموعة كلها. ولذلك يواصل كل راعٍ، بتصرّفه العقلاني، إضافة الحيوانات حتى يُدمَّر المرعى. وخلص هاردن إلى أن الموارد المشتركة محكوم عليها بالاستنزاف ما لم تخضع لسيطرة الدولة أو تُقسَّم إلى ملكيات خاصة.

كانت حجّة هاردن مقنعة، وشكّلت السياسات البيئية لعقود. لكن عالمة الاقتصاد السياسي إلينور أوستروم تحدّت افتراضها المحوري. فمن خلال دراسة مصائد الأسماك والغابات وأنظمة الري حول العالم، وجدت مجتمعات عديدة أدارت موارد مشتركة بنجاح لأجيال — وأحيانًا لقرون — دون سيطرة حكومية ولا خصخصة.

وما جمع هذه المجتمعات، كما رأت أوستروم، مجموعة من الترتيبات العملية. فحدود المورد ومجموعة المستخدمين كانت محدّدة بوضوح. وشارك المستخدمون أنفسهم في وضع القواعد، وراقبوا سلوك بعضهم بعضًا، وفرضوا عقوبات متدرّجة على من يخالف القواعد. وكانت لديهم أيضًا طرق متاحة لحلّ النزاعات.

لم تزعم أوستروم أن التعاون ينجح دائمًا؛ فكثير من المشاعات انهار فعلًا. بل كانت فكرتها أن النتيجة ليست محتومة مسبقًا. وفي عام 2009 أصبحت أول امرأة تنال جائزة نوبل في العلوم الاقتصادية، وهو تكريم اعترف بتحوّل عميق في نظرة الاقتصاديين إلى الموارد المشتركة.`,
gl:[["pasture","مرعى"],["herder","راعٍ"],["doomed","محكوم عليه بالفشل"],["privatization","خصخصة"],["monitor","يراقب"],["penalty","عقوبة"],["predetermined","محدّد مسبقًا"]],
qs:[
{t:"Main idea",q:"What is the passage mainly about?",o:["A challenge to the idea that shared resources are always overused","The life of a famous ecologist","How to raise animals on a shared pasture","Why governments should control all natural resources"],
ex:"النص يعرض نظرية هاردن ثم يقدّم تحدّي أوستروم لها بأدلّة على إدارة ناجحة للموارد المشتركة.",ev:"Yet the political economist Elinor Ostrom challenged its central assumption."},
{t:"Specific information",q:"According to Hardin, how could the overuse of shared resources be prevented?",o:["Through state control or private ownership","Through cooperation among users","By reducing the number of herders","By increasing penalties gradually"],
ex:"هاردن رأى أن الحلّ إمّا سيطرة الدولة أو التقسيم إلى ملكيات خاصة.",ev:"unless they were either controlled by the state or divided into private property"},
{t:"Inference",q:"Which of the following would Ostrom most likely support?",o:["Allowing local fishermen to help write and enforce the rules for their fishing area","Selling every forest to a private company","Banning all use of shared irrigation systems","Letting each user take as much as he wants"],
ex:"أوستروم وجدت أن نجاح المشاع يرتبط بمشاركة المستخدمين في وضع القواعد ومراقبتها.",ev:"Users themselves participated in making the rules, monitored one another's behavior"},
{t:"Vocabulary in context",q:"In the last paragraph, the word \"profound\" is closest in meaning to:",o:["deep","shallow","sudden","temporary"],
ex:"profound = عميق = deep.",ev:"an honor that recognized a profound shift in how economists think",v:["profound"]},
{t:"Author's conclusion",q:"Which statement best reflects the author's conclusion?",o:["Whether a shared resource survives depends on how it is managed.","Shared resources always collapse in the end.","Cooperation always succeeds if people are rational.","Hardin and Ostrom reached the same conclusion."],
ex:"«النتيجة ليست محتومة» تعني أن مصير المورد يتوقّف على طريقة إدارته، لا أنه ينهار دائمًا ولا أنه ينجح دائمًا.",ev:"Ostrom did not claim that cooperation always succeeds ... Her point was that the outcome is not predetermined."}
]});

/* 10 — Education */
AMIR_DATA.addPassage({title:"Testing Yourself to Remember",topic:"Education",level:"B1",
text:`Most students prepare for exams by reading their notes and textbooks again and again. This method feels effective, because the material becomes more familiar each time. However, research suggests that rereading is one of the least efficient ways to learn. A far better method is to test yourself.

In a well-known experiment, psychologists asked two groups of university students to study a short scientific text. The first group read the text several times. The second group read it once and then tried to write down everything they could remember, without looking at the text. When the students were tested five minutes later, the rereading group did slightly better. But when they were tested a week later, the results were reversed: the students who had practiced recalling the information remembered much more.

Scientists call this the "testing effect." Each time you pull information out of your memory, the memory becomes stronger and easier to find in the future. Rereading, by contrast, can create an illusion of learning. Because the words look familiar, students believe they know the material, even when they could not explain it without the book.

Fortunately, using the testing effect does not require special tools. Students can use flashcards, answer practice questions, or close the book and explain a topic aloud. Making mistakes during this kind of practice is not a problem; in fact, it shows exactly what needs more attention. The key is to make your brain work to remember, rather than simply looking at the answers.`,
ar:`يستعدّ معظم الطلاب للامتحانات بقراءة ملاحظاتهم وكتبهم مرارًا وتكرارًا. ويبدو هذا الأسلوب فعّالًا لأن المادة تصبح مألوفة أكثر في كل مرة. لكن الأبحاث تشير إلى أن إعادة القراءة من أقل طرق التعلّم كفاءة. والطريقة الأفضل بكثير هي أن تختبر نفسك.

في تجربة معروفة طلب علماء نفس من مجموعتين من طلاب الجامعة دراسة نص علمي قصير. قرأت المجموعة الأولى النص عدّة مرات. وقرأته المجموعة الثانية مرة واحدة ثم حاولت كتابة كل ما تتذكّره دون النظر إلى النص. وعندما اختُبر الطلاب بعد خمس دقائق، كان أداء مجموعة إعادة القراءة أفضل قليلًا. لكن عندما اختُبروا بعد أسبوع انعكست النتائج: فالطلاب الذين تدرّبوا على استرجاع المعلومات تذكّروا أكثر بكثير.

يسمّي العلماء هذا «أثر الاختبار». ففي كل مرة تستخرج فيها معلومة من ذاكرتك، تصبح الذكرى أقوى وأسهل إيجادًا في المستقبل. أمّا إعادة القراءة فقد تخلق وهمًا بالتعلّم. فلأن الكلمات تبدو مألوفة، يعتقد الطلاب أنهم يعرفون المادة حتى عندما لا يستطيعون شرحها دون الكتاب.

لحسن الحظ، لا يتطلّب استخدام أثر الاختبار أدوات خاصة. فيمكن للطلاب استخدام البطاقات التعليمية، أو الإجابة عن أسئلة تدريبية، أو إغلاق الكتاب وشرح الموضوع بصوت عالٍ. ولا مشكلة في ارتكاب الأخطاء خلال هذا النوع من التدريب؛ بل إنه يُظهر بالضبط ما يحتاج إلى مزيد من الاهتمام. والمفتاح هو أن تجعل دماغك يعمل ليتذكّر، بدلًا من مجرّد النظر إلى الإجابات.`,
gl:[["familiar","مألوف"],["efficient","فعّال، كفء"],["recall","يسترجع، يتذكّر"],["reversed","معكوس"],["illusion","وهم"],["flashcard","بطاقة تعليمية"]],
qs:[
{t:"Main idea",q:"What is the main message of the passage?",o:["Testing yourself is a more effective way to learn than rereading.","Students should read their textbooks many times.","Exams are not a good way to measure learning.","Flashcards are the only useful study tool."],
ex:"الفقرة الأولى تطرح الرسالة: اختبار النفس أفضل من إعادة القراءة، وبقية النص تدعمها.",ev:"A far better method is to test yourself."},
{t:"Specific information",q:"In the experiment, what happened when students were tested a week later?",o:["The students who had practiced recalling remembered much more.","The rereading group remembered much more.","Both groups remembered the same amount.","Neither group remembered anything."],
ex:"النص يقول إن النتائج انعكست بعد أسبوع لصالح مجموعة الاسترجاع.",ev:"But when they were tested a week later, the results were reversed: the students who had practiced recalling the information remembered much more."},
{t:"Inference",q:"Why do many students continue to reread, according to the passage?",o:["Rereading makes them feel that they have learned the material.","Rereading is the method that teachers require.","Testing yourself requires expensive tools.","Rereading gives the best results after a week."],
ex:"إعادة القراءة تخلق «وهمًا بالتعلّم» لأن المادة تبدو مألوفة، لذلك يشعر الطلاب بفعاليتها.",ev:"This method feels effective, because the material becomes more familiar each time."},
{t:"Vocabulary in context",q:"In paragraph 3, the word \"illusion\" is closest in meaning to:",o:["false impression","clear proof","strong memory","difficult task"],
ex:"illusion = وهم = انطباع خاطئ (false impression).",ev:"Rereading, by contrast, can create an illusion of learning.",v:["illusion"]},
{t:"Author's purpose",q:"Why does the author say that making mistakes \"is not a problem\"?",o:["To encourage students not to fear errors during self-testing","To suggest that accuracy does not matter in exams","To criticize students who make mistakes","To explain why rereading is better"],
ex:"الكاتب يطمئن الطلاب: الأخطاء أثناء التدريب مفيدة لأنها تكشف ما يحتاج إلى اهتمام.",ev:"Making mistakes during this kind of practice is not a problem; in fact, it shows exactly what needs more attention."}
]});

/* 11 — Biology */
AMIR_DATA.addPassage({title:"The Invisible Organ",topic:"Biology",level:"C1",
text:`The human gut is home to trillions of microorganisms, collectively known as the gut microbiome. For many years, these bacteria were regarded mainly as harmless passengers. It is now clear, however, that they perform functions so essential that some scientists describe the microbiome as an additional organ.

Gut bacteria break down dietary fiber that human enzymes cannot digest, producing compounds that nourish the cells lining the intestine. They manufacture certain vitamins, including vitamin K, and they help to train the immune system to distinguish between harmless substances and genuine threats. A popular claim that bacterial cells outnumber human cells by ten to one has been revised; current estimates suggest the ratio is closer to one to one. Nevertheless, the microbiome contains far more genes than the human genome.

Because the microbiome can be disrupted by antibiotics, diet and other factors, researchers have searched for links between its composition and disease. Differences in gut bacteria have been reported in people with obesity, diabetes and even depression. Such findings have generated enormous public excitement, and a growing industry now sells products that promise to "rebalance" the gut.

Caution is warranted. Most of these studies reveal correlations, not causes: an unusual microbiome might contribute to an illness, but it might equally be a consequence of the illness or of the medications used to treat it. There is one notable exception. For patients with a severe intestinal infection caused by the bacterium Clostridioides difficile, transplanting gut bacteria from a healthy donor has proved remarkably effective — strong evidence that, at least in some cases, changing the microbiome can change health.`,
ar:`الأمعاء البشرية موطن لتريليونات الكائنات الدقيقة، التي تُعرف مجتمعةً بميكروبيوم الأمعاء. وقد عُدّت هذه البكتيريا سنوات طويلة مجرّد ركّاب غير مؤذين في الأساس. لكن بات واضحًا الآن أنها تؤدّي وظائف بالغة الأهمية لدرجة أن بعض العلماء يصفون الميكروبيوم بأنه عضو إضافي.

تفكّك بكتيريا الأمعاء الألياف الغذائية التي لا تستطيع الإنزيمات البشرية هضمها، فتنتج مركّبات تغذّي الخلايا المبطّنة للأمعاء. كما تصنع فيتامينات معيّنة منها فيتامين K، وتساعد على تدريب جهاز المناعة على التمييز بين المواد غير المؤذية والتهديدات الحقيقية. وقد عُدّل الادّعاء الشائع بأن الخلايا البكتيرية تفوق الخلايا البشرية عددًا بنسبة عشرة إلى واحد؛ إذ تشير التقديرات الحالية إلى أن النسبة أقرب إلى واحد إلى واحد. ومع ذلك يحتوي الميكروبيوم على جينات أكثر بكثير من الجينوم البشري.

ولأن الميكروبيوم قد يضطرب بسبب المضادات الحيوية والنظام الغذائي وعوامل أخرى، بحث الباحثون عن صلات بين تركيبه والأمراض. وقد أُبلغ عن اختلافات في بكتيريا الأمعاء لدى المصابين بالسمنة والسكّري وحتى الاكتئاب. أثارت هذه النتائج حماسًا جماهيريًا هائلًا، وباتت صناعة متنامية تبيع منتجات تعد «بإعادة توازن» الأمعاء.

لكن الحذر واجب. فمعظم هذه الدراسات تكشف ارتباطات لا أسبابًا: فقد يُسهم ميكروبيوم غير اعتيادي في مرض ما، لكنه قد يكون بالقدر نفسه نتيجة للمرض أو للأدوية المستخدمة في علاجه. وثمّة استثناء بارز واحد. فبالنسبة لمرضى العدوى المعوية الشديدة التي تسبّبها بكتيريا المطثية العسيرة، أثبتت زراعة بكتيريا الأمعاء من متبرّع سليم فعالية لافتة — وهو دليل قوي على أن تغيير الميكروبيوم قد يغيّر الصحة، في بعض الحالات على الأقل.`,
gl:[["microorganism","كائن دقيق"],["dietary fiber","ألياف غذائية"],["nourish","يغذّي"],["revised","معدَّل"],["composition","تركيب، مكوّنات"],["warranted","مبرَّر، واجب"],["donor","متبرّع"]],
qs:[
{t:"Main idea",q:"Which statement best expresses the main idea of the passage?",o:["Gut bacteria play important roles in health, but many claims about them need careful evaluation.","Gut bacteria are harmless passengers with no real function.","Products that rebalance the gut can cure obesity and depression.","Bacterial cells outnumber human cells by ten to one."],
ex:"النص يجمع بين أهمية الميكروبيوم (الفقرتان 1–2) والتحذير من المبالغة في تفسير الأبحاث (الفقرة 4).",ev:"they perform functions so essential ... Caution is warranted. Most of these studies reveal correlations, not causes"},
{t:"Specific information",q:"According to the passage, which of the following is a function of gut bacteria?",o:["Producing vitamin K","Producing human enzymes","Causing Clostridioides difficile infections in healthy people","Replacing the human genome"],
ex:"النص يذكر صراحةً أن البكتيريا تصنع فيتامينات منها فيتامين K.",ev:"They manufacture certain vitamins, including vitamin K"},
{t:"Inference",q:"Why does the author mention medications in paragraph 4?",o:["Because they might be the real cause of differences in the microbiome","Because they always improve the microbiome","Because they are sold by the same industry","Because they cause obesity and diabetes"],
ex:"الكاتب يبيّن أن الاختلاف في الميكروبيوم قد يكون نتيجة للأدوية لا سببًا للمرض — مثال على أن الارتباط ليس سببية.",ev:"it might equally be a consequence of the illness or of the medications used to treat it"},
{t:"Vocabulary in context",q:"In paragraph 4, the word \"warranted\" is closest in meaning to:",o:["justified","forbidden","unnecessary","guaranteed"],
ex:"warranted = مبرَّر = justified. «الحذر مبرَّر».",ev:"Caution is warranted.",v:["justify"]},
{t:"Author's purpose",q:"What is the function of the example of Clostridioides difficile?",o:["It provides strong evidence of a causal effect in at least one case.","It proves that all gut products are effective.","It shows that donors are usually unhealthy.","It contradicts the claim that the microbiome matters."],
ex:"بعد التحذير من أن معظم الأدلة ارتباطية، يقدّم الكاتب «استثناءً بارزًا» يُظهر أثرًا سببيًا حقيقيًا.",ev:"There is one notable exception ... strong evidence that, at least in some cases, changing the microbiome can change health"}
]});

/* 12 — Medicine */
AMIR_DATA.addPassage({title:"What Happens When We Sleep",topic:"Medicine",level:"B1",
text:`Many people think of sleep as a waste of time — hours when nothing useful happens. Scientists now know that the opposite is true. While we sleep, the body and brain carry out important work that cannot be done properly while we are awake.

One of the most important tasks is the processing of memories. During sleep, the brain replays and organizes information from the day, moving important memories into long-term storage. Students who sleep well after studying usually remember the material better than those who stay up all night.

Sleep also seems to help the brain clean itself. Studies in mice have shown that during sleep, the spaces between brain cells become wider, allowing fluid to wash away waste products more efficiently. Some researchers believe that poor sleep over many years may allow harmful substances to build up in the brain.

In addition, sleep supports the immune system. In one study, researchers gave healthy adults nose drops containing a cold virus. Those who usually slept less than six hours a night were about four times more likely to develop a cold than those who slept more than seven hours.

Health experts recommend that adults sleep at least seven hours a night, yet many people regularly get less. Simple habits can help: going to bed at the same time each night, avoiding caffeine in the evening, and keeping phones and other screens out of the bedroom. Sleep, it turns out, is not a luxury but a basic need.`,
ar:`يعتبر كثير من الناس النوم مضيعة للوقت — ساعات لا يحدث فيها شيء مفيد. لكن العلماء يعرفون الآن أن العكس هو الصحيح. فبينما ننام، يقوم الجسم والدماغ بعمل مهم لا يمكن إنجازه بشكل صحيح ونحن مستيقظون.

ومن أهم هذه المهام معالجة الذكريات. فأثناء النوم يعيد الدماغ تشغيل معلومات اليوم وتنظيمها، وينقل الذكريات المهمة إلى التخزين طويل المدى. والطلاب الذين ينامون جيدًا بعد الدراسة يتذكّرون المادة عادةً أفضل من الذين يسهرون طوال الليل.

ويبدو أن النوم يساعد الدماغ أيضًا على تنظيف نفسه. فقد أظهرت دراسات على الفئران أن المسافات بين خلايا الدماغ تتّسع أثناء النوم، مما يسمح للسوائل بغسل الفضلات بكفاءة أكبر. ويعتقد بعض الباحثين أن قلّة النوم على مدى سنوات طويلة قد تسمح بتراكم مواد ضارّة في الدماغ.

وفضلًا عن ذلك يدعم النوم جهاز المناعة. ففي إحدى الدراسات أعطى الباحثون بالغين أصحّاء قطرات أنف تحتوي على فيروس الزكام. وكان من ينامون عادةً أقل من ست ساعات ليلًا أكثر عرضة للإصابة بالزكام بنحو أربع مرات ممن ينامون أكثر من سبع ساعات.

يوصي خبراء الصحة بأن ينام البالغون سبع ساعات على الأقل ليلًا، ومع ذلك ينام كثيرون أقل من ذلك بانتظام. ويمكن لعادات بسيطة أن تساعد: الذهاب إلى الفراش في الوقت نفسه كل ليلة، وتجنّب الكافيين مساءً، وإبقاء الهواتف والشاشات الأخرى خارج غرفة النوم. فالنوم، كما يتّضح، ليس رفاهية بل حاجة أساسية.`,
gl:[["process","يعالج"],["long-term storage","تخزين طويل المدى"],["waste products","فضلات"],["build up","يتراكم"],["immune system","جهاز المناعة"],["luxury","رفاهية، كماليات"]],
qs:[
{t:"Main idea",q:"What is the main point of the passage?",o:["Sleep performs several important functions for the body and brain.","Sleep is a waste of time for most adults.","Mice need more sleep than humans.","Caffeine is the main cause of poor sleep."],
ex:"النص يصحّح فكرة أن النوم مضيعة للوقت ويعدّد وظائفه: الذاكرة، تنظيف الدماغ، المناعة.",ev:"While we sleep, the body and brain carry out important work that cannot be done properly while we are awake."},
{t:"Specific information",q:"In the cold virus study, which group was most likely to develop a cold?",o:["People who usually slept less than six hours","People who slept more than seven hours","People who used phones in bed","People who drank coffee in the evening"],
ex:"من ينامون أقل من ست ساعات كانوا أكثر عرضة بنحو أربع مرات.",ev:"Those who usually slept less than six hours a night were about four times more likely to develop a cold"},
{t:"Inference",q:"What advice would the author probably give a student before an exam?",o:["Get a good night's sleep after studying.","Stay up all night to review the material.","Sleep only during the day.","Drink coffee before going to bed."],
ex:"الكاتب يذكر أن الطلاب الذين ينامون جيدًا بعد الدراسة يتذكّرون أفضل ممن يسهرون.",ev:"Students who sleep well after studying usually remember the material better than those who stay up all night."},
{t:"Vocabulary in context",q:"In paragraph 1, the phrase \"carry out\" is closest in meaning to:",o:["perform","prevent","postpone","remove"],
ex:"carry out = يُنجز/يؤدّي = perform.",ev:"the body and brain carry out important work",v:["carry out"]},
{t:"Author's conclusion",q:"What does the author mean by saying that sleep \"is not a luxury but a basic need\"?",o:["Sleep is essential for health, not something optional.","Sleep is too expensive for most people.","Only rich people can sleep seven hours.","People should sleep as little as possible."],
ex:"luxury = شيء كمالي يمكن الاستغناء عنه؛ الكاتب يؤكّد أن النوم ضرورة صحية.",ev:"Sleep, it turns out, is not a luxury but a basic need."}
]});

/* 13 — Psychology */
AMIR_DATA.addPassage({title:"Seeing What We Expect to See",topic:"Psychology",level:"C1",
text:`In 1960, the psychologist Peter Wason gave participants a simple puzzle. He told them that the sequence 2-4-6 followed a rule he had in mind, and asked them to discover the rule by proposing other sequences of three numbers. After each proposal, he would say whether it fitted the rule. Most participants quickly formed a hypothesis — "numbers increasing by two" — and then tested it with examples such as 8-10-12 or 20-22-24. Each time they were told "yes," and they announced their answer with confidence. It was wrong. The actual rule was simply "any three increasing numbers."

The participants' error was not a lack of intelligence. Rather, they had searched only for evidence that would confirm their hypothesis, never proposing a sequence such as 1-2-3 that might have shown it to be false. This tendency, now known as confirmation bias, is one of the most thoroughly documented patterns in human reasoning.

Confirmation bias affects far more than puzzles. People tend to seek out news sources that agree with their opinions, remember facts that support their views and interpret ambiguous information in their own favor. Online platforms may intensify the effect, since algorithms often recommend content similar to what a user has already liked.

Psychologists caution that simply knowing about the bias does little to eliminate it. More effective is a deliberate strategy known as "considering the opposite": before reaching a conclusion, one asks what evidence would prove it wrong and then actively looks for that evidence. Scientists formalize this approach through experiments designed to falsify, not merely support, their theories.`,
ar:`في عام 1960 قدّم عالم النفس بيتر واسون للمشاركين لغزًا بسيطًا. أخبرهم أن المتتالية 2-4-6 تتبع قاعدة في ذهنه، وطلب منهم اكتشافها باقتراح متتاليات أخرى من ثلاثة أرقام. وبعد كل اقتراح كان يقول ما إذا كان يطابق القاعدة. كوّن معظم المشاركين بسرعة فرضية — «أرقام تزيد بمقدار اثنين» — ثم اختبروها بأمثلة مثل 8-10-12 أو 20-22-24. وفي كل مرة قيل لهم «نعم»، فأعلنوا إجابتهم بثقة. وكانت خاطئة. فالقاعدة الحقيقية كانت ببساطة «أي ثلاثة أرقام متزايدة».

لم يكن خطأ المشاركين نقصًا في الذكاء. بل إنهم بحثوا فقط عن أدلة تؤكّد فرضيتهم، ولم يقترحوا قط متتالية مثل 1-2-3 كان من شأنها أن تُظهر خطأها. وهذه النزعة، المعروفة اليوم بالانحياز التأكيدي، من أكثر الأنماط توثيقًا في التفكير البشري.

يؤثّر الانحياز التأكيدي في ما هو أبعد بكثير من الألغاز. فالناس يميلون إلى البحث عن مصادر أخبار توافق آراءهم، وتذكّر الحقائق التي تدعم وجهات نظرهم، وتفسير المعلومات الملتبسة لصالحهم. وقد تزيد المنصّات الإلكترونية من حدّة هذا الأثر، لأن الخوارزميات كثيرًا ما توصي بمحتوى يشبه ما أعجب المستخدمَ من قبل.

ويحذّر علماء النفس من أن مجرّد معرفة هذا الانحياز لا يفعل الكثير للقضاء عليه. والأكثر فعالية استراتيجية مقصودة تُعرف بـ«التفكير في العكس»: فقبل الوصول إلى استنتاج، يسأل المرء عن الأدلة التي قد تثبت خطأه ثم يبحث عنها بنشاط. ويضفي العلماء طابعًا منهجيًا على هذا النهج من خلال تجارب مصمّمة لدحض نظرياتهم لا لمجرّد دعمها.`,
gl:[["sequence","متتالية"],["hypothesis","فرضية"],["confirm","يؤكّد"],["documented","موثَّق"],["intensify","يزيد من حدّة"],["falsify","يثبت خطأ، يدحض"]],
qs:[
{t:"Main idea",q:"What is the passage mainly about?",o:["People's tendency to look for evidence that supports what they already believe","The history of mathematical puzzles","How algorithms recommend online content","Why some people are more intelligent than others"],
ex:"النص يعرّف الانحياز التأكيدي عبر تجربة واسون ثم يبيّن آثاره وطرق مواجهته.",ev:"This tendency, now known as confirmation bias, is one of the most thoroughly documented patterns in human reasoning."},
{t:"Specific information",q:"What was the actual rule in Wason's experiment?",o:["Any three increasing numbers","Numbers increasing by two","Even numbers only","Numbers that add up to twelve"],
ex:"النص يصرّح بأن القاعدة الحقيقية هي «أي ثلاثة أرقام متزايدة».",ev:"The actual rule was simply \"any three increasing numbers.\""},
{t:"Inference",q:"Why would proposing the sequence 1-2-3 have been useful?",o:["A \"yes\" answer would have shown that the \"increase by two\" idea was wrong.","It would have confirmed the participants' hypothesis.","It was the only sequence that did not fit the rule.","It would have made the puzzle easier to explain."],
ex:"1-2-3 لا تزيد باثنين، فإذا قيل «نعم» يتبيّن أن فرضية المشاركين خاطئة — أي أنها كانت ستختبر الفرضية لا تؤكّدها.",ev:"never proposing a sequence such as 1-2-3 that might have shown it to be false"},
{t:"Vocabulary in context",q:"In paragraph 3, the word \"ambiguous\" is closest in meaning to:",o:["unclear","accurate","harmful","recent"],
ex:"ambiguous = ملتبس = unclear.",ev:"interpret ambiguous information in their own favor",v:["ambiguous"]},
{t:"Author's conclusion",q:"According to the last paragraph, what is the best way to reduce confirmation bias?",o:["Actively searching for evidence that could prove one's conclusion wrong","Simply learning that the bias exists","Avoiding online platforms completely","Trusting the first hypothesis that comes to mind"],
ex:"الكاتب يقول إن معرفة الانحياز وحدها لا تكفي، والأفضل «التفكير في العكس» والبحث عن الأدلة المضادّة.",ev:"one asks what evidence would prove it wrong and then actively looks for that evidence"}
]});

/* 14 — History */
AMIR_DATA.addPassage({title:"The Machine That Changed Reading",topic:"History",level:"B1",
text:`Before the fifteenth century, books in Europe were copied by hand. A single copy of a long book could take a skilled writer many months to finish, so books were rare and very expensive. Only rich people, churches and universities could own them, and most people could not read.

Around 1450, in the German city of Mainz, Johannes Gutenberg developed a printing press that used small metal letters which could be arranged, inked and used again and again. This system, called movable type, allowed workers to produce hundreds of identical pages quickly. Gutenberg's most famous work, a Bible printed in the 1450s, is still admired for its beauty.

Gutenberg was not the first person to use movable type. Printers in China had experimented with it centuries earlier, and in Korea a book was printed with metal type in 1377. However, the European alphabet, with its small number of letters, was especially well suited to the technique, and printing spread across Europe with remarkable speed. By 1500, printing presses were working in more than two hundred cities, and millions of books had been produced.

The effects were enormous. As books became cheaper, more people learned to read. New ideas in religion, politics and science could travel quickly from one country to another, and scholars could compare their work more easily. Many historians believe that the printing press helped to make possible the great changes of the following centuries, including the Scientific Revolution.`,
ar:`قبل القرن الخامس عشر كانت الكتب في أوروبا تُنسخ باليد. وكان إنجاز نسخة واحدة من كتاب طويل قد يستغرق من الناسخ الماهر أشهرًا عديدة، لذا كانت الكتب نادرة وباهظة الثمن. ولم يكن يستطيع امتلاكها إلا الأغنياء والكنائس والجامعات، وكان معظم الناس لا يعرفون القراءة.

نحو عام 1450، في مدينة ماينتس الألمانية، طوّر يوهانس غوتنبرغ مطبعة تستخدم حروفًا معدنية صغيرة يمكن ترتيبها وتحبيرها واستخدامها مرارًا وتكرارًا. وقد أتاح هذا النظام، المسمّى بالحروف المتحرّكة، للعمّال إنتاج مئات الصفحات المتطابقة بسرعة. وأشهر أعمال غوتنبرغ، وهو كتاب مقدّس طُبع في خمسينيات القرن الخامس عشر، لا يزال يُعجب به لجماله.

لم يكن غوتنبرغ أول من استخدم الحروف المتحرّكة. فقد جرّبها طابعون في الصين قبل ذلك بقرون، وفي كوريا طُبع كتاب بحروف معدنية عام 1377. غير أن الأبجدية الأوروبية بعدد حروفها القليل كانت ملائمة بشكل خاص لهذه التقنية، فانتشرت الطباعة في أوروبا بسرعة لافتة. وبحلول عام 1500 كانت المطابع تعمل في أكثر من مئتي مدينة، وكانت ملايين الكتب قد أُنتجت.

كانت الآثار هائلة. فمع رخص الكتب تعلّم مزيد من الناس القراءة. وصار بإمكان الأفكار الجديدة في الدين والسياسة والعلم أن تنتقل بسرعة من بلد إلى آخر، وصار بإمكان العلماء مقارنة أعمالهم بسهولة أكبر. ويعتقد كثير من المؤرّخين أن المطبعة ساعدت على إتاحة التحوّلات الكبرى في القرون التالية، ومنها الثورة العلمية.`,
gl:[["skilled","ماهر"],["movable type","حروف طباعة متحرّكة"],["identical","متطابق"],["well suited","ملائم جدًا"],["enormous","هائل"],["scholar","عالِم، باحث"]],
qs:[
{t:"Main idea",q:"What is the passage mainly about?",o:["How the printing press developed and changed European society","The life of a famous Korean printer","Why handwritten books were more beautiful","The history of the Bible"],
ex:"النص يشرح الوضع قبل الطباعة، اختراع غوتنبرغ، انتشاره، وآثاره على المجتمع.",ev:"Johannes Gutenberg developed a printing press ... The effects were enormous."},
{t:"Specific information",q:"According to the passage, why were books expensive before the fifteenth century?",o:["Each copy had to be written by hand, which took a long time.","Metal letters were very expensive.","Only churches were allowed to sell books.","Paper was not available in Europe."],
ex:"الفقرة الأولى تذكر أن النسخ اليدوي كان يستغرق أشهرًا، ولهذا كانت الكتب نادرة وغالية.",ev:"A single copy of a long book could take a skilled writer many months to finish, so books were rare and very expensive."},
{t:"Inference",q:"What can be inferred about printing in China?",o:["It involved a much larger number of characters than European printing.","It was invented after Gutenberg's press.","It did not use any kind of movable type.","It was copied from Korean printers."],
ex:"الكاتب يقول إن الأبجدية الأوروبية بعدد حروفها القليل كانت ملائمة بشكل خاص — مما يوحي بأن الكتابة الصينية تضمّ عددًا أكبر بكثير من الرموز.",ev:"the European alphabet, with its small number of letters, was especially well suited to the technique"},
{t:"Vocabulary in context",q:"In paragraph 2, the word \"identical\" is closest in meaning to:",o:["exactly the same","very different","handwritten","colorful"],
ex:"identical = متطابق = exactly the same.",ev:"produce hundreds of identical pages quickly",v:["identical"]},
{t:"Author's purpose",q:"Why does the author mention printing in China and Korea?",o:["To show that Gutenberg did not invent movable type for the first time","To prove that Asian printing was more successful","To criticize Gutenberg's Bible","To explain why Europeans could not read"],
ex:"الفقرة الثالثة تبدأ بـ«لم يكن غوتنبرغ أول من استخدم الحروف المتحرّكة» ثم تذكر الصين وكوريا كدليل.",ev:"Gutenberg was not the first person to use movable type."}
]});

/* 15 — Technology */
AMIR_DATA.addPassage({title:"When Machines Learn Our Prejudices",topic:"Technology",level:"C1",
text:`Machine learning systems are increasingly used to make decisions that affect people's lives, from filtering job applications to approving loans and identifying faces. Unlike traditional software, which follows rules written by programmers, these systems learn patterns from large collections of examples. This approach can be extraordinarily powerful, but it carries a subtle danger: a system trained on data that reflect past inequalities may learn to reproduce them.

A widely reported case illustrates the problem. A large technology company developed an experimental tool to rank job applicants, training it on the résumés the company had received over the previous decade. Because most of those applications had come from men, the system learned to favor male candidates, reportedly penalizing résumés that contained the word "women's," as in "women's chess club." Engineers attempted to correct the problem but could not guarantee that the system would not find other ways to discriminate, and the project was eventually abandoned.

Similar concerns have arisen in face recognition. Several studies have found that some commercial systems make far more errors when identifying women and people with darker skin, largely because these groups were underrepresented in the images used for training.

Such cases do not imply that algorithms are inherently worse than human decision-makers, who have biases of their own. The difficulty is that algorithmic bias can operate on an enormous scale while appearing objective. For this reason, many researchers argue that automated systems should be audited regularly, that the data used to train them should be examined carefully, and that people affected by their decisions should have a way to challenge them.`,
ar:`تُستخدم أنظمة تعلّم الآلة بشكل متزايد لاتّخاذ قرارات تمسّ حياة الناس، من فرز طلبات التوظيف إلى الموافقة على القروض والتعرّف على الوجوه. وخلافًا للبرمجيات التقليدية التي تتّبع قواعد كتبها المبرمجون، تتعلّم هذه الأنظمة أنماطًا من مجموعات ضخمة من الأمثلة. ويمكن لهذا النهج أن يكون قويًا بشكل استثنائي، لكنه يحمل خطرًا خفيًا: فالنظام المدرَّب على بيانات تعكس أوجه عدم مساواة سابقة قد يتعلّم إعادة إنتاجها.

توضّح حالة نالت تغطية واسعة هذه المشكلة. فقد طوّرت شركة تكنولوجيا كبرى أداة تجريبية لترتيب المتقدّمين للوظائف، ودرّبتها على السِّيَر الذاتية التي تلقّتها الشركة خلال العقد السابق. ولأن معظم تلك الطلبات جاءت من رجال، تعلّم النظام تفضيل المرشّحين الذكور، وبحسب التقارير عاقب السِّيَر التي تحتوي على كلمة «نسائي» كما في «نادي الشطرنج النسائي». حاول المهندسون تصحيح المشكلة لكنهم لم يستطيعوا ضمان ألّا يجد النظام طرقًا أخرى للتمييز، فتُخلّي عن المشروع في النهاية.

وقد ظهرت مخاوف مشابهة في مجال التعرّف على الوجوه. إذ وجدت دراسات عدّة أن بعض الأنظمة التجارية ترتكب أخطاء أكثر بكثير عند التعرّف على النساء وأصحاب البشرة الداكنة، ويعود ذلك إلى حدّ كبير إلى ضعف تمثيل هذه الفئات في الصور المستخدمة في التدريب.

لا تعني هذه الحالات أن الخوارزميات أسوأ بطبيعتها من صانعي القرار البشريين الذين لهم تحيّزاتهم أيضًا. فالصعوبة تكمن في أن تحيّز الخوارزميات قد يعمل على نطاق هائل بينما يبدو موضوعيًا. ولهذا يرى كثير من الباحثين أنه ينبغي تدقيق الأنظمة الآلية بانتظام، وفحص البيانات المستخدمة في تدريبها بعناية، ومنح المتأثّرين بقراراتها وسيلة للطعن فيها.`,
gl:[["filter","يفرز، يصفّي"],["reproduce","يعيد إنتاج"],["penalize","يعاقب"],["underrepresented","ممثَّل تمثيلًا ناقصًا"],["inherently","بطبيعته"],["audit","يدقّق، يراجع"]],
qs:[
{t:"Main idea",q:"What is the central concern of the passage?",o:["Systems that learn from past data may repeat unfair patterns found in that data.","Machine learning is always more accurate than human judgment.","Technology companies refuse to hire women.","Face recognition should be banned in all countries."],
ex:"الفقرة الأولى تطرح الخطر: النظام المدرَّب على بيانات غير عادلة قد يعيد إنتاجها، وبقية النص أمثلة وحلول.",ev:"a system trained on data that reflect past inequalities may learn to reproduce them"},
{t:"Specific information",q:"Why did the recruiting tool favor male candidates?",o:["It was trained mostly on applications from men.","Programmers wrote a rule to prefer men.","Women did not apply for the jobs.","It could not read résumés correctly."],
ex:"النص يذكر أن معظم الطلبات السابقة جاءت من رجال، فتعلّم النظام تفضيلهم.",ev:"Because most of those applications had come from men, the system learned to favor male candidates"},
{t:"Inference",q:"What can be inferred from the fact that engineers \"could not guarantee\" a fix?",o:["It is hard to know exactly what patterns a learning system has picked up.","The engineers were not skilled enough.","The company wanted the system to discriminate.","The system worked perfectly after the correction."],
ex:"عدم القدرة على ضمان عدم وجود طرق أخرى للتمييز يدلّ على صعوبة معرفة كل الأنماط التي تعلّمها النظام.",ev:"could not guarantee that the system would not find other ways to discriminate"},
{t:"Vocabulary in context",q:"In the last paragraph, the word \"inherently\" is closest in meaning to:",o:["by their nature","on purpose","in the past","occasionally"],
ex:"inherently = بطبيعته = by their nature.",ev:"algorithms are inherently worse than human decision-makers",v:["inherently"]},
{t:"Author's purpose",q:"What is the purpose of the final paragraph?",o:["To offer a balanced view and suggest ways to reduce the risks","To argue that humans should make all decisions","To praise the technology company's decision","To explain how face recognition works"],
ex:"الكاتب يوازن (البشر أيضًا متحيّزون) ثم يقترح حلولًا: التدقيق، فحص البيانات، حقّ الطعن.",ev:"Such cases do not imply that algorithms are inherently worse ... many researchers argue that automated systems should be audited regularly"}
]});

/* 16 — Environment */
AMIR_DATA.addPassage({title:"The Return of the Wolves",topic:"Environment",level:"B2",
text:`By the 1920s, wolves had been hunted until they disappeared from Yellowstone National Park in the United States. Without their main predator, the number of elk in the park grew rapidly. Large herds fed heavily on young trees along rivers, and in some areas willow and aspen trees almost stopped growing.

In 1995, after years of debate, wildlife officials released wolves from Canada into the park. The decision was controversial: ranchers living near the park feared that the wolves would kill their cattle and sheep. Scientists, however, were curious to see how the ecosystem would respond.

In the years that followed, the elk population declined. Some researchers also reported that the elk changed their behavior, avoiding open river valleys where they could easily be attacked. According to this view, young trees were then able to recover in those areas. Their roots helped to hold riverbanks in place, and beavers, which use willow for food and building, returned to some streams. This chain of effects, in which a top predator influences plants and other animals far below it in the food web, is known as a trophic cascade.

The story of Yellowstone's wolves has become famous as an example of nature healing itself. Yet some ecologists believe that popular accounts have exaggerated it. They point out that other factors, such as hunting by humans, droughts and the growing number of bears, also reduced the elk population, and that tree recovery has been uneven across the park. Most agree that wolves have made a difference; the debate is about how large that difference really is.`,
ar:`بحلول العشرينيات من القرن الماضي، كانت الذئاب قد اصطيدت حتى اختفت من متنزّه يلوستون الوطني في الولايات المتحدة. ومن دون مفترسها الرئيسي تزايد عدد الأيائل في المتنزّه بسرعة. وتغذّت قطعان كبيرة بكثافة على الأشجار الفتيّة على ضفاف الأنهار، وفي بعض المناطق كادت أشجار الصفصاف والحور الرجراج تتوقّف عن النمو.

في عام 1995، وبعد سنوات من الجدل، أطلق مسؤولو الحياة البرية ذئابًا من كندا في المتنزّه. كان القرار مثيرًا للجدل: فقد خشي مربّو الماشية الذين يعيشون قرب المتنزّه أن تقتل الذئاب أبقارهم وأغنامهم. أمّا العلماء فكانوا متشوّقين لمعرفة كيف سيستجيب النظام البيئي.

في السنوات التالية تراجع عدد الأيائل. وأفاد بعض الباحثين أيضًا بأن الأيائل غيّرت سلوكها، فصارت تتجنّب وديان الأنهار المكشوفة حيث يسهل مهاجمتها. ووفقًا لهذا الرأي، تمكّنت الأشجار الفتيّة بعدها من التعافي في تلك المناطق. وساعدت جذورها على تثبيت ضفاف الأنهار، وعادت القنادس، التي تستخدم الصفصاف للغذاء والبناء، إلى بعض الجداول. وتُعرف هذه السلسلة من الآثار، التي يؤثّر فيها مفترس في قمّة الهرم الغذائي على نباتات وحيوانات أخرى أدنى منه بكثير في الشبكة الغذائية، باسم «التسلسل الغذائي المتتابع».

اشتهرت قصة ذئاب يلوستون مثالًا على أن الطبيعة تشفي نفسها. لكن بعض علماء البيئة يرون أن الروايات الشائعة بالغت فيها. فهم يشيرون إلى أن عوامل أخرى، كصيد البشر والجفاف وتزايد أعداد الدببة، قلّصت أيضًا عدد الأيائل، وأن تعافي الأشجار كان متفاوتًا في أنحاء المتنزّه. ويتّفق معظمهم على أن الذئاب أحدثت فرقًا؛ والجدل قائم حول حجم هذا الفرق فعليًا.`,
gl:[["predator","حيوان مفترس"],["herd","قطيع"],["rancher","مربّي ماشية"],["recover","يتعافى"],["food web","شبكة غذائية"],["exaggerate","يبالغ"],["uneven","متفاوت، غير منتظم"]],
qs:[
{t:"Main idea",q:"What is the passage mainly about?",o:["The effects of bringing wolves back to Yellowstone and the debate about them","Why ranchers dislike all wild animals","How beavers build their homes","The history of hunting in the United States"],
ex:"النص يشرح ما حدث بعد إعادة الذئاب (التسلسل الغذائي) ثم يعرض الجدل حول حجم الأثر.",ev:"The story of Yellowstone's wolves has become famous ... the debate is about how large that difference really is."},
{t:"Specific information",q:"Why were ranchers opposed to releasing the wolves?",o:["They feared the wolves would kill their animals.","They wanted to hunt the elk themselves.","They believed wolves would damage the trees.","They thought the wolves came from the wrong country."],
ex:"النص يذكر أن مربّي الماشية خشوا أن تقتل الذئاب أبقارهم وأغنامهم.",ev:"ranchers living near the park feared that the wolves would kill their cattle and sheep"},
{t:"Inference",q:"According to the trophic cascade explanation, why did trees recover near rivers?",o:["Elk spent less time eating in those areas.","Wolves ate the young trees' insects.","Beavers planted new trees.","Rivers carried more water after 1995."],
ex:"الأيائل صارت تتجنّب وديان الأنهار خوفًا من الذئاب، فقلّ أكلها للأشجار هناك فتعافت.",ev:"the elk changed their behavior, avoiding open river valleys ... young trees were then able to recover in those areas"},
{t:"Vocabulary in context",q:"In the last paragraph, the word \"exaggerated\" is closest in meaning to:",o:["made something seem bigger than it is","proved something to be true","ignored something completely","explained something clearly"],
ex:"exaggerate = يبالغ، أي يجعل الأمر يبدو أكبر من حقيقته.",ev:"some ecologists believe that popular accounts have exaggerated it"},
{t:"Author's conclusion",q:"Which statement best summarizes the author's conclusion?",o:["Wolves had a real effect, but its size is still debated.","Wolves had no effect on Yellowstone at all.","Wolves alone saved the whole park.","Scientists agree that bears were the only cause of change."],
ex:"الجملة الأخيرة: معظمهم يتّفق على أن للذئاب أثرًا، والخلاف حول حجمه.",ev:"Most agree that wolves have made a difference; the debate is about how large that difference really is."}
]});

/* 17 — Astronomy */
AMIR_DATA.addPassage({title:"The Moon and the Tides",topic:"Astronomy",level:"B2",
text:`Anyone who spends a day at the seaside will notice that the water level slowly rises and falls. These regular changes, called tides, are caused mainly by the Moon. Although the Moon is about 384,000 kilometers away, its gravity pulls on everything on Earth, including the oceans.

The Moon's pull is strongest on the side of the Earth facing it, and weakest on the opposite side. As a result, the oceans form two bulges: one facing the Moon and one on the far side of the planet. As the Earth rotates, most coastal places pass through both bulges, so they usually experience two high tides and two low tides roughly every twenty-four hours and fifty minutes. The extra fifty minutes arise because the Moon itself moves along its orbit while the Earth turns.

The Sun also affects the tides, though its influence is less than half that of the Moon because it is so much farther away. When the Sun, Moon and Earth are in a line, at new moon and full moon, their effects combine to produce especially large tides, known as spring tides. When the Sun and Moon pull at right angles, the result is smaller neap tides.

Tides have a surprising long-term consequence. The friction they create is gradually slowing the Earth's rotation, making days very slightly longer. At the same time, the Moon is slowly moving away from the Earth, by about 3.8 centimeters each year. Precise measurements of this distance are made by bouncing laser beams off mirrors left on the Moon by astronauts.`,
ar:`كل من يقضي يومًا على شاطئ البحر يلاحظ أن منسوب الماء يرتفع وينخفض ببطء. وهذه التغيّرات المنتظمة، المسمّاة بالمدّ والجزر، يسبّبها القمر بالدرجة الأولى. فعلى الرغم من أن القمر يبعد نحو 384 ألف كيلومتر، فإن جاذبيته تشدّ كل شيء على الأرض، بما في ذلك المحيطات.

تكون جاذبية القمر أقوى ما تكون على جانب الأرض المواجه له، وأضعف ما تكون على الجانب المقابل. ونتيجة لذلك تُكوّن المحيطات انتفاخين: واحدًا مواجهًا للقمر وآخر على الجانب البعيد من الكوكب. ومع دوران الأرض تمرّ معظم الأماكن الساحلية بالانتفاخين، فتشهد عادةً مدّين وجزرين كل أربع وعشرين ساعة وخمسين دقيقة تقريبًا. وتنشأ الدقائق الخمسون الإضافية لأن القمر نفسه يتحرّك في مداره بينما تدور الأرض.

تؤثّر الشمس أيضًا في المدّ والجزر، وإن كان تأثيرها أقل من نصف تأثير القمر لأنها أبعد بكثير. وعندما تكون الشمس والقمر والأرض على خط واحد، في المحاق والبدر، تجتمع تأثيراتها فتنتج مدًّا كبيرًا بشكل خاص يُعرف بالمدّ الأعلى. وعندما تشدّ الشمس والقمر بزاوية قائمة تكون النتيجة مدًّا أصغر يُسمّى المدّ الأدنى.

وللمدّ والجزر عاقبة مفاجئة على المدى البعيد. فالاحتكاك الذي يُحدثه يُبطئ دوران الأرض تدريجيًا، مما يجعل الأيام أطول بقدر ضئيل جدًا. وفي الوقت نفسه يبتعد القمر ببطء عن الأرض بنحو 3.8 سنتيمتر كل عام. وتُجرى قياسات دقيقة لهذه المسافة بإرسال أشعة ليزر ترتدّ عن مرايا تركها روّاد الفضاء على القمر.`,
gl:[["tide","مدّ وجزر"],["gravity","جاذبية"],["bulge","انتفاخ"],["rotate","يدور حول نفسه"],["right angle","زاوية قائمة"],["friction","احتكاك"]],
qs:[
{t:"Main idea",q:"What does the passage mainly explain?",o:["How the Moon and Sun cause tides and some long-term effects of tides","How astronauts landed on the Moon","Why the Sun is farther away than the Moon","How to measure the depth of the ocean"],
ex:"النص يشرح سبب المدّ والجزر، دور الشمس، ثم الآثار البعيدة المدى.",ev:"These regular changes, called tides, are caused mainly by the Moon."},
{t:"Specific information",q:"When do spring tides occur?",o:["When the Sun, Moon and Earth are in a line","When the Sun and Moon pull at right angles","Only during the spring season","When the Moon is farthest from the Earth"],
ex:"المدّ الأعلى (spring tides) يحدث عندما تكون الشمس والقمر والأرض على خط واحد.",ev:"When the Sun, Moon and Earth are in a line, at new moon and full moon, their effects combine to produce especially large tides, known as spring tides."},
{t:"Inference",q:"Based on the passage, what would happen to the tides if the Moon were much farther away?",o:["They would become weaker.","They would become much stronger.","They would happen four times a day.","They would depend only on the wind."],
ex:"النص يبيّن أن تأثير الشمس أضعف لأنها أبعد؛ فالاستنتاج أن القمر لو كان أبعد لضعف تأثيره.",ev:"its influence is less than half that of the Moon because it is so much farther away"},
{t:"Vocabulary in context",q:"In paragraph 4, the word \"gradually\" is closest in meaning to:",o:["slowly, over time","suddenly","completely","rarely"],
ex:"gradually = تدريجيًا = ببطء مع الوقت.",ev:"The friction they create is gradually slowing the Earth's rotation",v:["gradually"]},
{t:"Author's purpose",q:"Why does the author mention the mirrors left on the Moon?",o:["To explain how scientists measure the Moon's distance precisely","To show that astronauts caused the tides","To prove that the Moon is moving closer to the Earth","To describe how lasers create tides"],
ex:"المرايا تُذكر لتوضيح كيفية قياس المسافة إلى القمر بدقة.",ev:"Precise measurements of this distance are made by bouncing laser beams off mirrors left on the Moon by astronauts."}
]});

/* 18 — Sociology */
AMIR_DATA.addPassage({title:"Rethinking the Bystander Effect",topic:"Sociology",level:"C1",
text:`In 1964, a young woman named Kitty Genovese was murdered outside her apartment in New York. A newspaper reported that thirty-eight neighbors had watched the attack without calling the police. The story shocked the public and inspired a famous series of experiments. In one of them, the psychologists John Darley and Bibb Latané found that participants who believed they were the only witness to an emergency were far more likely to seek help than those who believed others were also present.

Darley and Latané explained this "bystander effect" through what they called diffusion of responsibility: when many people witness an emergency, each individual feels less personally obliged to act, assuming that someone else will do so. The concept soon appeared in almost every psychology textbook, often accompanied by the Genovese case as its most dramatic illustration.

Later investigations, however, revealed that the original newspaper account was seriously inaccurate. Far fewer people had actually witnessed the attack, most had not seen it clearly, and at least one neighbor had called the police.

More recently, researchers analyzed hundreds of real public conflicts recorded by security cameras in three countries. In about nine out of ten cases, at least one bystander intervened. Moreover, the more bystanders were present, the more likely it was that someone would help. These findings do not contradict the laboratory results entirely, since each individual may still be less likely to act in a crowd. Yet they suggest a more optimistic conclusion than the one popularized by the Genovese story: in real emergencies, the presence of many people usually increases, rather than decreases, the chance that a victim will receive help.`,
ar:`في عام 1964 قُتلت شابة تُدعى كيتي جينوفيز خارج شقّتها في نيويورك. وأفادت صحيفة بأن ثمانية وثلاثين جارًا شاهدوا الاعتداء دون الاتّصال بالشرطة. صدمت القصة الرأي العام وألهمت سلسلة شهيرة من التجارب. ففي إحداها وجد عالما النفس جون دارلي وبيب لاتاني أن المشاركين الذين اعتقدوا أنهم الشاهد الوحيد على حالة طارئة كانوا أكثر ميلًا بكثير لطلب المساعدة من الذين اعتقدوا أن آخرين حاضرون أيضًا.

فسّر دارلي ولاتاني «أثر المتفرّج» هذا بما سمّياه «تشتّت المسؤولية»: فعندما يشهد كثيرون حالة طارئة، يشعر كل فرد بأنه أقل التزامًا شخصيًا بالتصرّف، مفترضًا أن غيره سيفعل. وسرعان ما ظهر المفهوم في كل كتب علم النفس تقريبًا، وغالبًا ما ترافقه قضية جينوفيز بوصفها أكثر الأمثلة إثارة.

لكن تحقيقات لاحقة كشفت أن رواية الصحيفة الأصلية كانت غير دقيقة إلى حدّ كبير. فعدد من شهدوا الاعتداء فعلًا كان أقل بكثير، ومعظمهم لم يرَه بوضوح، وجار واحد على الأقل اتّصل بالشرطة.

وفي الآونة الأخيرة حلّل باحثون مئات النزاعات العامة الحقيقية التي سجّلتها كاميرات المراقبة في ثلاث دول. وفي نحو تسع من كل عشر حالات تدخّل متفرّج واحد على الأقل. بل إنه كلما زاد عدد المتفرّجين زاد احتمال أن يساعد أحدهم. لا تناقض هذه النتائج نتائج المختبر تمامًا، لأن كل فرد قد يظلّ أقل ميلًا للتصرّف وسط الحشد. لكنها توحي باستنتاج أكثر تفاؤلًا من ذاك الذي روّجت له قصة جينوفيز: ففي حالات الطوارئ الحقيقية، يزيد وجود كثيرين عادةً — لا يُنقص — احتمال أن يتلقّى الضحية المساعدة.`,
gl:[["witness","شاهد"],["bystander","متفرّج، شخص حاضر"],["diffusion","انتشار، تشتّت"],["obliged","ملزَم"],["intervene","يتدخّل"],["popularize","يروّج لـ، يجعله شائعًا"]],
qs:[
{t:"Main idea",q:"What is the main purpose of the passage?",o:["To show how new evidence has changed our understanding of the bystander effect","To describe the details of a crime in New York","To prove that laboratory experiments are useless","To argue that people never help in emergencies"],
ex:"النص يعرض الفكرة التقليدية ثم يقدّم أدلّة جديدة تعدّل فهمنا لها.",ev:"Later investigations, however, revealed that the original newspaper account was seriously inaccurate ... These findings ... suggest a more optimistic conclusion"},
{t:"Specific information",q:"What did the security camera study find?",o:["In most conflicts, at least one bystander intervened.","Bystanders almost never helped.","Only police officers intervened.","People helped only when they were alone."],
ex:"الدراسة وجدت أن متفرّجًا واحدًا على الأقل تدخّل في نحو تسع من كل عشر حالات.",ev:"In about nine out of ten cases, at least one bystander intervened."},
{t:"Inference",q:"How can the laboratory results and the camera study both be correct?",o:["Each person may be less likely to help in a crowd, but a crowd contains more potential helpers.","The camera study was carried out only in the laboratory.","The laboratory participants were all police officers.","Crowds make every individual more likely to help."],
ex:"الكاتب يقول إن النتائج لا تتناقض تمامًا: الفرد أقل ميلًا للتدخّل، لكن كثرة الأشخاص تعني احتمالًا أكبر أن يساعد أحدهم.",ev:"These findings do not contradict the laboratory results entirely, since each individual may still be less likely to act in a crowd."},
{t:"Vocabulary in context",q:"In paragraph 4, the word \"intervened\" is closest in meaning to:",o:["became involved to help","ran away","recorded the event","called a friend"],
ex:"intervene = يتدخّل، أي يشارك لتغيير الموقف أو المساعدة.",ev:"at least one bystander intervened",v:["intervention"]},
{t:"Author's conclusion",q:"What conclusion does the author reach?",o:["In real emergencies, more people present usually means a better chance of help.","The Genovese story was completely accurate.","Diffusion of responsibility does not exist.","Victims should avoid crowded places."],
ex:"الجملة الأخيرة: وجود كثيرين يزيد عادةً احتمال تلقّي الضحية المساعدة.",ev:"the presence of many people usually increases, rather than decreases, the chance that a victim will receive help"}
]});

/* 19 — Economics */
AMIR_DATA.addPassage({title:"Why Losing Hurts More Than Winning Feels Good",topic:"Economics",level:"B2",
text:`Imagine that someone offers you a bet on the toss of a coin. If it lands on heads, you win 120 shekels; if it lands on tails, you lose 100. Mathematically, the bet is in your favor. Yet most people refuse it. According to the psychologists Daniel Kahneman and Amos Tversky, the reason is a powerful tendency called loss aversion: losses feel roughly twice as painful as equivalent gains feel pleasant.

Loss aversion helps to explain many behaviors that traditional economic theory, which assumes that people are fully rational, struggles to explain. One example is the "endowment effect." In a well-known experiment, some students were given coffee mugs and then asked how much they would sell them for, while other students were asked how much they would pay to buy the same mugs. The owners typically demanded about twice as much as the buyers were willing to pay. Once people own something, giving it up feels like a loss.

Businesses have learned to use this tendency. Free trials, for instance, are effective partly because customers who have become used to a product experience canceling it as a loss. Similarly, a message that tells people how much money they will lose by not insulating their homes tends to be more persuasive than one describing how much they will save.

Kahneman received the Nobel Prize in Economic Sciences in 2002, partly for this work; Tversky had died several years earlier. Their research helped to create the field of behavioral economics, which combines insights from psychology and economics to study how real people make decisions.`,
ar:`تخيّل أن أحدهم يعرض عليك رهانًا على رمي قطعة نقود. إذا ظهر الوجه تربح 120 شيكلًا، وإذا ظهرت الكتابة تخسر 100. من الناحية الرياضية، الرهان في صالحك. ومع ذلك يرفضه معظم الناس. ووفقًا لعالمي النفس دانيال كانيمان وعاموس تفيرسكي، فالسبب نزعة قوية تُسمّى «النفور من الخسارة»: فالخسائر تؤلم بنحو ضعف ما تُسعد المكاسب المكافئة لها.

يساعد النفور من الخسارة في تفسير سلوكيات كثيرة تعجز النظرية الاقتصادية التقليدية، التي تفترض أن الناس عقلانيون تمامًا، عن تفسيرها. ومن الأمثلة «أثر الملكية». ففي تجربة معروفة أُعطي بعض الطلاب أكواب قهوة ثم سُئلوا عن السعر الذي يبيعونها به، بينما سُئل طلاب آخرون عمّا هم مستعدّون لدفعه لشراء الأكواب نفسها. وطالب المالكون عادةً بنحو ضعف ما كان المشترون مستعدّين لدفعه. فبمجرّد أن يمتلك الناس شيئًا، يبدو التخلّي عنه كخسارة.

وقد تعلّمت الشركات استغلال هذه النزعة. فالتجارب المجانية مثلًا فعّالة جزئيًا لأن العملاء الذين اعتادوا منتجًا ما يشعرون بإلغائه كخسارة. وبالمثل، فإن رسالة تخبر الناس بكم سيخسرون من المال إن لم يعزلوا بيوتهم تكون عادةً أكثر إقناعًا من رسالة تصف كم سيوفّرون.

نال كانيمان جائزة نوبل في العلوم الاقتصادية عام 2002، جزئيًا بفضل هذا العمل؛ وكان تفيرسكي قد توفّي قبل ذلك بعدّة سنوات. وقد ساعدت أبحاثهما في تأسيس مجال الاقتصاد السلوكي، الذي يجمع بين رؤى علم النفس والاقتصاد لدراسة كيف يتّخذ الناس الحقيقيون قراراتهم.`,
gl:[["toss","رمي (قطعة نقود)"],["in your favor","لصالحك"],["aversion","نفور"],["equivalent","مكافئ"],["insulate","يعزل (حراريًا)"],["persuasive","مقنع"]],
qs:[
{t:"Main idea",q:"What is the main topic of the passage?",o:["The tendency to feel losses more strongly than gains, and its effects on behavior","How to win money by betting on coins","The life of Daniel Kahneman","Why coffee mugs are expensive"],
ex:"النص يعرّف النفور من الخسارة ثم يبيّن آثاره (أثر الملكية، التسويق).",ev:"losses feel roughly twice as painful as equivalent gains feel pleasant"},
{t:"Specific information",q:"In the coffee mug experiment, what did the owners typically do?",o:["Asked for about twice what buyers would pay","Refused to accept the mugs","Gave the mugs away for free","Paid more than the buyers to keep them"],
ex:"المالكون طالبوا عادةً بنحو ضعف ما كان المشترون مستعدّين لدفعه.",ev:"The owners typically demanded about twice as much as the buyers were willing to pay."},
{t:"Inference",q:"Which message would a power company probably find MOST effective, according to the passage?",o:["\"You are losing 500 shekels a year by not insulating your home.\"","\"You could save 500 shekels a year by insulating your home.\"","\"Insulation is popular in many countries.\"","\"Insulation was invented in the 19th century.\""],
ex:"النص يقول إن الرسالة التي تركّز على الخسارة أكثر إقناعًا من التي تركّز على التوفير.",ev:"a message that tells people how much money they will lose by not insulating their homes tends to be more persuasive than one describing how much they will save"},
{t:"Vocabulary in context",q:"In paragraph 2, the word \"struggles\" is closest in meaning to:",o:["has difficulty","refuses","is able","pretends"],
ex:"struggles to explain = يجد صعوبة في التفسير = has difficulty.",ev:"traditional economic theory, which assumes that people are fully rational, struggles to explain"},
{t:"Author's purpose",q:"Why does the author begin with the coin bet example?",o:["To illustrate that people often avoid risks even when the odds favor them","To teach readers how to gamble","To prove that mathematics is unreliable","To show that most people enjoy betting"],
ex:"المثال يوضّح أن الناس يرفضون رهانًا مربحًا رياضيًا بسبب النفور من الخسارة.",ev:"Mathematically, the bet is in your favor. Yet most people refuse it."}
]});

/* 20 — Education */
AMIR_DATA.addPassage({title:"What Does Bilingualism Do to the Brain?",topic:"Education",level:"C1",
text:`For much of the early twentieth century, educators in several countries warned parents that raising children with two languages would confuse them and harm their intellectual development. Studies from that period appeared to support the warning, reporting that bilingual children scored lower on intelligence tests. Later researchers, however, identified serious flaws in this work: many bilingual participants came from poorer families, and they were often tested in a language they had not fully mastered.

In 1962, a Canadian study that compared bilingual and monolingual children from similar backgrounds reached the opposite conclusion, finding that the bilingual children performed as well or better on a range of tests. Over the following decades, a large body of research suggested that managing two languages might strengthen so-called executive functions, such as the ability to ignore distractions and switch between tasks. Some studies even reported that bilingual adults developed the symptoms of dementia several years later than monolingual adults.

This "bilingual advantage," widely reported in the media, has since become controversial. Several large, carefully designed studies have failed to replicate the cognitive benefits, and some researchers argue that early positive findings were more likely to be published than negative ones. The debate continues, and many scientists now believe that any advantage, if it exists, is smaller and less consistent than once claimed.

What is not in dispute is that bilingualism does not cause harm. Moreover, its practical benefits — the ability to communicate with more people, access to different cultures and, often, better employment opportunities — are substantial regardless of how the scientific debate is eventually resolved.`,
ar:`طوال جزء كبير من أوائل القرن العشرين، حذّر تربويون في دول عدّة الآباء من أن تنشئة الأطفال على لغتين ستربكهم وتضرّ بنموّهم الفكري. وبدت دراسات من تلك الفترة داعمة لهذا التحذير، إذ أفادت بأن الأطفال ثنائيي اللغة حصلوا على درجات أدنى في اختبارات الذكاء. لكن باحثين لاحقين اكتشفوا عيوبًا جدّية في تلك الأعمال: فكثير من المشاركين ثنائيي اللغة جاؤوا من عائلات أفقر، وكثيرًا ما اختُبروا بلغة لم يتقنوها تمامًا.

في عام 1962 توصّلت دراسة كندية قارنت بين أطفال ثنائيي اللغة وأحاديي اللغة من خلفيات متشابهة إلى الاستنتاج المعاكس، إذ وجدت أن الأطفال ثنائيي اللغة أدّوا بمستوى مماثل أو أفضل في مجموعة من الاختبارات. وعلى مدى العقود التالية أوحى كمّ كبير من الأبحاث بأن إدارة لغتين قد تقوّي ما يُسمّى بالوظائف التنفيذية، مثل القدرة على تجاهل المشتّتات والتنقّل بين المهام. بل أفادت بعض الدراسات بأن البالغين ثنائيي اللغة ظهرت عليهم أعراض الخرف بعد أحاديي اللغة بعدّة سنوات.

غير أن هذه «الميزة الثنائية اللغة»، التي تناقلتها وسائل الإعلام على نطاق واسع، أصبحت منذ ذلك الحين موضع جدل. فقد فشلت عدّة دراسات كبيرة ومصمّمة بعناية في تكرار الفوائد المعرفية، ويرى بعض الباحثين أن النتائج الإيجابية المبكرة كانت أكثر حظًا في النشر من النتائج السلبية. ولا يزال الجدل قائمًا، ويعتقد كثير من العلماء الآن أن أي ميزة، إن وُجدت، أصغر وأقل ثباتًا مما كان يُدّعى.

أمّا ما لا خلاف عليه فهو أن ثنائية اللغة لا تسبّب ضررًا. بل إن فوائدها العملية — القدرة على التواصل مع عدد أكبر من الناس، والوصول إلى ثقافات مختلفة، وفي الغالب فرص عمل أفضل — كبيرة بصرف النظر عن الطريقة التي سيُحسم بها الجدل العلمي في النهاية.`,
gl:[["flaw","عيب، خلل"],["monolingual","أحادي اللغة"],["executive functions","الوظائف التنفيذية (للدماغ)"],["dementia","الخرف"],["replicate","يكرّر (تجربة)"],["in dispute","موضع خلاف"],["resolve","يحسم، يحلّ"]],
qs:[
{t:"Main idea",q:"Which statement best expresses the main idea of the passage?",o:["Views on bilingualism have changed, and its cognitive benefits are debated, but it is clearly not harmful.","Bilingualism seriously harms children's intelligence.","Bilingual people are always smarter than monolingual people.","Scientists have proved that bilingualism prevents dementia."],
ex:"النص يتتبّع تطوّر الآراء: من الضرر المزعوم، إلى الفوائد، إلى الجدل الحالي، ثم يؤكّد أنها غير ضارّة ولها فوائد عملية.",ev:"What is not in dispute is that bilingualism does not cause harm."},
{t:"Specific information",q:"What was one problem with the early twentieth-century studies?",o:["Bilingual children were often tested in a language they had not mastered.","They included only very rich families.","They compared children from identical backgrounds.","They were carried out only in Canada."],
ex:"النص يذكر عيبين: الفقر، والاختبار بلغة غير متقنة.",ev:"they were often tested in a language they had not fully mastered"},
{t:"Inference",q:"What does the author imply by saying that positive findings were \"more likely to be published\"?",o:["The published research may have given an overly positive picture.","Negative results are always wrong.","Journals refuse to publish research about languages.","Bilingual researchers write better articles."],
ex:"إذا نُشرت النتائج الإيجابية أكثر من السلبية، فالصورة المنشورة قد تكون متفائلة أكثر من الواقع.",ev:"some researchers argue that early positive findings were more likely to be published than negative ones"},
{t:"Vocabulary in context",q:"In paragraph 3, the word \"controversial\" is closest in meaning to:",o:["disputed","accepted","forgotten","proven"],
ex:"controversial = مثير للجدل = disputed.",ev:"This \"bilingual advantage,\" widely reported in the media, has since become controversial.",v:["controversial"]},
{t:"Author's conclusion",q:"What is the author's final position on bilingualism?",o:["Its practical benefits make it valuable whatever the scientific debate decides.","Parents should avoid teaching children two languages.","Its only value is in delaying dementia.","It is impossible to say whether it is harmful."],
ex:"الفقرة الأخيرة: الفوائد العملية كبيرة «بصرف النظر» عن حسم الجدل العلمي.",ev:"its practical benefits ... are substantial regardless of how the scientific debate is eventually resolved"}
]});
