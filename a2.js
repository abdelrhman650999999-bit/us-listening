window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.a2 = window.COURSE_DATA.a2 || [];

window.COURSE_DATA.a2.push(
  {
    id: 1,
    shortTitle: "1. في الفندق",
    title: "تسجيل الدخول في فندق",
    enTitle: "Checking into a Hotel",
    level: "A2",
    durationHint: "~3:30 دقيقة",
    expectedFile: "audio/a2/a2_01.mp3",
    audioCandidates: ["audio/a2/a2_01.mp3", "audio/a2/a2_01%20(1).mp3"],
    goal: "تتعلّم إزاي تعمل تسجيل دخول في فندق، تسأل عن الإفطار والواي فاي، وتطلب غرفة هادئة بأسلوب مهذب.",
    vocab: [
      {en:"reservation",ar:"حجز"},
      {en:"deposit",ar:"مبلغ تأمين"},
      {en:"included",ar:"مشمول / ضمن السعر"},
      {en:"key card folder",ar:"غلاف بطاقة المفتاح"},
      {en:"elevator",ar:"المصعد / الأسانسير"},
      {en:"end of the hall",ar:"نهاية الممر"}
    ],
    story: [
      {en:"I finally arrive at the Downtown Hotel after a long train ride. I walk up to the front desk, and the receptionist smiles and says, \"Good afternoon! Welcome to the Downtown Hotel. How can I help you?\"",ar:"أصل أخيراً إلى فندق داون تاون بعد رحلة قطار طويلة. أتجه إلى مكتب الاستقبال، فتبتسم موظفة الاستقبال وتقول: «مساء الخير! مرحباً بك في فندق داون تاون. كيف يمكنني مساعدتك؟»"},
      {en:"I say, \"Hi! I have a reservation under the name Karim Hassan for three nights.\"",ar:"أقول: «مرحباً! لديّ حجز باسم كريم حسن لمدة ثلاث ليالٍ.»"},
      {en:"She checks her computer and replies, \"Let me see... Yes, I found it! One standard room with a queen bed. Could I see your ID and a credit card for the deposit, please?\"",ar:"تتفقد حاسوبها وترد: «دعني أرى... نعم، وجدته! غرفة عادية بسرير كبير. هل يمكنني رؤية بطاقة هويتك وبطاقة ائتمان للتأمين، من فضلك؟»"},
      {en:"I hand them to her and ask, \"Sure, here you go. By the way, is breakfast included with the room?\"",ar:"أعطيهما لها وأسأل: «بالتأكيد، تفضلي. بالمناسبة، هل الإفطار مشمول مع الغرفة؟»"},
      {en:"\"Yes, it is,\" she says. \"Breakfast is served from seven to ten in the dining room on the second floor. Also, the Wi-Fi password is written right here on your key card folder.\"",ar:"تقول: «نعم، مشمول. يُقدّم الإفطار من السابعة إلى العاشرة في قاعة الطعام بالطابق الثاني. كما أن كلمة مرور الواي فاي مكتوبة هنا على غلاف بطاقة المفتاح.»"},
      {en:"\"That's great,\" I say. \"Could I possibly get a quiet room away from the elevator?\"",ar:"أقول: «هذا رائع. هل يمكنني الحصول على غرفة هادئة بعيدة عن المصعد؟»"},
      {en:"She smiles and says, \"Of course! I'm putting you in room 412. It's at the end of the hall, very quiet. Here are your keys. Enjoy your stay!\"",ar:"تبتسم وتقول: «بالطبع! سأحجز لك الغرفة 412. إنها في نهاية الممر وهادئة جداً. تفضل مفاتيحك. استمتع بإقامتك!»"}
    ],
    shadowing: [
      {en:"I have a reservation for three nights.",ar:"لديّ حجز لمدة ثلاث ليالٍ."},
      {en:"Could I see your ID and a credit card, please?",ar:"هل يمكنني رؤية بطاقة هويتك وبطاقة ائتمان، من فضلك؟"},
      {en:"By the way, is breakfast included with the room?",ar:"بالمناسبة، هل الإفطار مشمول مع الغرفة؟"},
      {en:"Breakfast is served from seven to ten.",ar:"يُقدّم الإفطار من السابعة إلى العاشرة."},
      {en:"Could I possibly get a quiet room?",ar:"هل يمكنني الحصول على غرفة هادئة؟"},
      {en:"It's at the end of the hall.",ar:"إنها في نهاية الممر."}
    ],
    traps: [
      {written:"Could I",spoken:"KUD-eye",arabicApprox:"كُد-آي",note:"حرف L في could صامت تماماً، والـ D بتتصل مباشرة بـ I."},
      {written:"Let me see",spoken:"LEM-ee see",arabicApprox:"لِم-ي سي",note:"في الكلام الأمريكي الطبيعي، let me غالباً بتتخفف لـ lemme."},
      {written:"here you go",spoken:"HEER ya go",arabicApprox:"هير يَ جو",note:"تعبير شائع جداً لما تناوِل حد حاجة، و you بتتخفف لـ «يَ»."},
      {written:"at the end of",spoken:"at-thee EN-duv",arabicApprox:"أت-ذي إن-دَڤ",note:"كلمة the قبل حرف متحرك (end) بتتنطق «ذي»، و end بتتلزق في of."}
    ],
    quiz: [
      {q:"لكم ليلة كان الحجز في الفندق؟",options:["ليلتين","ثلاث ليالٍ (Three nights)","أربع ليالٍ","أسبوع كامل"],answer:1},
      {q:"في أي وقت يُقدّم الإفطار؟",options:["من السادسة إلى التاسعة","من السابعة إلى العاشرة (From seven to ten)","من الثامنة إلى الحادية عشرة","طوال اليوم"],answer:1},
      {q:"ما نوع الغرفة التي طلبها المتحدث؟",options:["غرفة مطلة على المسبح","غرفة هادئة بعيدة عن المصعد (A quiet room away from the elevator)","جناحاً كبيراً","غرفة في الطابق الأرضي"],answer:1}
    ]
  },
  {
    id: 2,
    shortTitle: "2. في المطار",
    title: "في المطار والرحلات",
    enTitle: "At the Airport",
    level: "A2",
    durationHint: "~3:30 دقيقة",
    expectedFile: "audio/a2/a2_02.mp3",
    audioCandidates: ["audio/a2/a2_02.mp3", "audio/a2/a2_02%20(1).mp3"],
    goal: "تتعلّم مفردات المطار وتسجيل الحقائب واختيار المقعد وفهم مواعيد الصعود للطائرة.",
    vocab: [
      {en:"terminal",ar:"صالة المطار"},
      {en:"check-in counter",ar:"مكتب تسجيل الوصول"},
      {en:"carry-on",ar:"حقيبة يد (تُحمل داخل الطائرة)"},
      {en:"window seat",ar:"مقعد بجانب النافذة"},
      {en:"boarding pass",ar:"بطاقة صعود الطائرة"},
      {en:"around the corner",ar:"عند الناصية / بعد المنعطف مباشرة"}
    ],
    story: [
      {en:"It is six in the morning, and I am at the airport for my flight to Chicago. The terminal is already crowded, so I'm glad I arrived two hours early.",ar:"الساعة السادسة صباحاً، وأنا في المطار لرحلتي إلى شيكاغو. الصالة مزدحمة بالفعل، لذا أنا سعيد لأنني وصلت مبكراً بساعتين."},
      {en:"I walk up to the check-in counter. The agent says, \"Good morning! Where are you flying today?\"",ar:"أتجه إلى مكتب تسجيل الوصول. فتقول الموظفة: «صباح الخير! إلى أين تسافر اليوم؟»"},
      {en:"\"Good morning. I'm flying to Chicago,\" I answer, handing her my passport.",ar:"أجيب وأنا أعطيها جواز سفري: «صباح الخير. أنا مسافر إلى شيكاغو.»"},
      {en:"She types for a second and asks, \"Are you checking any bags today, or just carrying on?\"",ar:"تكتب لثانية ثم تسأل: «هل ستشحن أي حقائب اليوم، أم معك حقيبة يد فقط؟»"},
      {en:"\"I have one suitcase to check, and this small backpack as my carry-on,\" I say. \"By the way, would it be possible to get a window seat?\"",ar:"أقول: «لديّ حقيبة سفر واحدة للشحن، وهذه الحقيبة الصغيرة كحقيبة يد. بالمناسبة، هل من الممكن الحصول على مقعد بجانب النافذة؟»"},
      {en:"She checks the screen and smiles. \"Let me check... Yes, I have seat 14A available. It's a window seat near the front.\"",ar:"تتفقد الشاشة وتبتسم: «دعني أتحقق... نعم، لديّ المقعد 14A متاحاً. إنه مقعد بجانب النافذة قرب المقدمة.»"},
      {en:"\"That sounds perfect, thank you!\" She prints my boarding pass and says, \"Your flight boards at seven forty-five from Gate B12. Security is right around the corner to your left. Have a safe flight!\"",ar:"«هذا رائع جداً، شكراً لكِ!» تطبع بطاقة الصعود وتقول: «يبدأ الصعود لرحلتك في السابعة وخمس وأربعين دقيقة من البوابة B12. التفتيش الأمني عند المنعطف على يسارك مباشرة. رحلة آمنة!»"},
      {en:"I thank her, head through security, and grab a quick coffee while I wait at the gate.",ar:"أشكرها، وأعبر التفتيش الأمني، وأشتري قهوة سريعة بينما أنتظر عند البوابة."}
    ],
    shadowing: [
      {en:"I'm glad I arrived two hours early.",ar:"أنا سعيد لأنني وصلت مبكراً بساعتين."},
      {en:"Are you checking any bags today?",ar:"هل ستشحن أي حقائب اليوم؟"},
      {en:"I have one suitcase to check.",ar:"لديّ حقيبة سفر واحدة للشحن."},
      {en:"Would it be possible to get a window seat?",ar:"هل من الممكن الحصول على مقعد بجانب النافذة؟"},
      {en:"Your flight boards at seven forty-five.",ar:"يبدأ الصعود لرحلتك في السابعة وخمس وأربعين دقيقة."},
      {en:"Security is right around the corner.",ar:"التفتيش الأمني عند المنعطف مباشرة."}
    ],
    traps: [
      {written:"Where are you",spoken:"WER-er-ya",arabicApprox:"وِير-إر-يَ",note:"الكلمات التلاتة بتندمج بسرعة في الكلام الأمريكي اليومي."},
      {written:"Would it be",spoken:"WUD-id-bee",arabicApprox:"وُد-إد-بي",note:"حرف L في would صامت، والـ T في it بتتخفف لـ D سريعة."},
      {written:"forty-five",spoken:"FOR-dee-fyv",arabicApprox:"فور-دي-فايڤ",note:"حرف الـ T في forty بيتحول لصوت D خفيفة (Flap T)."},
      {written:"grab a quick coffee",spoken:"GRAB-a kwik KAW-fee",arabicApprox:"جراب-أَ كوِك كوفي",note:"grab هنا معناها يشتري أو ياخد حاجة على السريع."}
    ],
    quiz: [
      {q:"إلى أي مدينة يسافر المتحدث اليوم؟",options:["نيويورك","شيكاغو (Chicago)","لوس أنجلوس","ميامي"],answer:1},
      {q:"ما نوع المقعد الذي طلبه؟",options:["مقعد بجانب الممر","مقعد في آخر الطائرة","مقعد بجانب النافذة (A window seat)","مقعد درجة أولى"],answer:2},
      {q:"من أي بوابة تغادر الرحلة؟",options:["البوابة A14","البوابة B12 (Gate B12)","البوابة C5","البوابة D2"],answer:1}
    ]
  },
  {
    id: 3,
    shortTitle: "3. مشكلة بالمطعم",
    title: "مشكلة في طلب المطعم",
    enTitle: "A Problem with My Order",
    level: "A2",
    durationHint: "~3:30 دقيقة",
    expectedFile: "audio/a2/a2_03.mp3",
    audioCandidates: ["audio/a2/a2_03.mp3", "audio/a2/a2_03%20(1).mp3"],
    goal: "تتعلّم إزاي تعترض على خطأ في طلبك بالمطعم بأدب ولباقة، وتفهم ردود النادل الطبيعية.",
    vocab: [
      {en:"sorry to bother you",ar:"آسف لإزعاجك"},
      {en:"mix-up",ar:"لخبطة / خطأ في الطلب"},
      {en:"mushrooms",ar:"فطر / مشروم"},
      {en:"right away",ar:"حالاً / فوراً"},
      {en:"appreciate",ar:"يقدّر / يشكر"},
      {en:"on the house",ar:"على حساب المطعم (مجاناً)"}
    ],
    story: [
      {en:"I'm having dinner with my friend at a busy Italian restaurant. About twenty minutes after we order, the waiter brings our food to the table.",ar:"أتناول العشاء مع صديقي في مطعم إيطالي مزدحم. بعد حوالي عشرين دقيقة من طلبنا، يُحضر النادل طعامنا إلى الطاولة."},
      {en:"I look down at my plate and realize there is a mistake. I call the waiter back politely and say, \"Excuse me, sorry to bother you, but I think there's a small mix-up with my order.\"",ar:"أنظر إلى طبقي وأدرك أن هناك خطأً. أنادي النادل بأدب وأقول: «عذراً، آسف لإزعاجك، لكنني أعتقد أن هناك خطأً بسيطاً في طلبي.»"},
      {en:"He looks at the plate and says, \"Oh, I'm so sorry! What seems to be the problem?\"",ar:"ينظر إلى الطبق ويقول: «أوه، أنا آسف جداً! ما هي المشكلة؟»"},
      {en:"\"I ordered the grilled chicken pasta without mushrooms, because I don't really like them,\" I explain. \"This one has mushrooms, and it's actually a little cold.\"",ar:"أشرح له: «لقد طلبتُ مكرونة الدجاج المشوي بدون مشروم، لأنني لا أحبه حقاً. هذا الطبق به مشروم، وهو في الحقيقة بارد قليلاً.»"},
      {en:"\"I'm really sorry about that,\" he says right away. \"I must have brought the wrong dish from the kitchen. Let me take this back and get you a fresh, hot one right now.\"",ar:"يقول فوراً: «أنا آسف جداً على ذلك. لابد أنني أحضرتُ الطبق الخطأ من المطبخ. دعني أعيد هذا وأحضر لك طبقاً طازجاً وساخناً الآن.»"},
      {en:"\"Thank you, I really appreciate it,\" I reply. He adds, \"It will only take about five minutes. And while you wait, can I bring you a fresh drink on the house?\"",ar:"أرد: «شكراً لك، أقدّر ذلك حقاً.» فيضيف: «سيستغرق الأمر خمس دقائق فقط. وبينما تنتظر، هل يمكنني إحضار مشروب طازج على حساب المطعم؟»"},
      {en:"\"That's very kind of you. Just some cold water with lemon, please.\" Five minutes later, he brings a hot, delicious plate, and we enjoy the rest of our dinner.",ar:"«هذا لطف كبير منك. مجرد ماء بارد بالليمون، من فضلك.» بعد خمس دقائق، يُحضر طبقاً ساخناً ولذيذاً، ونستمتع ببقية عشائنا."}
    ],
    shadowing: [
      {en:"Sorry to bother you, but there's a small mix-up.",ar:"آسف لإزعاجك، لكن هناك خطأً بسيطاً."},
      {en:"What seems to be the problem?",ar:"ما هي المشكلة؟"},
      {en:"I ordered the pasta without mushrooms.",ar:"لقد طلبتُ المكرونة بدون مشروم."},
      {en:"Let me get you a fresh one right now.",ar:"دعني أحضر لك طبقاً طازجاً الآن."},
      {en:"Thank you, I really appreciate it.",ar:"شكراً لك، أقدّر ذلك حقاً."},
      {en:"Can I bring you a drink on the house?",ar:"هل يمكنني إحضار مشروب على حساب المطعم؟"}
    ],
    traps: [
      {written:"must have brought",spoken:"MUS-tuv brawt",arabicApprox:"مَس-تَڤ بروت",note:"كلمة have بعد must بتتخفف لـ «تَڤ»، و GH في brought صامتين."},
      {written:"sort of / kind of / right away",spoken:"RY-da-way",arabicApprox:"راي-دَ-واي",note:"حرف الـ T في right بيتحول لـ D خفيفة لما يتصل بـ away."},
      {written:"without",spoken:"wi-THOWT",arabicApprox:"وِ-ذاوت",note:"الـ TH هنا منطوقة زي حرف الذال (ذ) مش الثاء."},
      {written:"water with lemon",spoken:"WAH-der with LEM-un",arabicApprox:"وادِر وِذ لِمُن",note:"حرف الـ T في water بيتحول لـ D خفيفة في النطق الأمريكي."}
    ],
    quiz: [
      {q:"ما هي المشكلة في طبق المكرونة؟",options:["كان مالحاً جداً","كان به مشروم وكان بارداً قليلاً (It had mushrooms and was a little cold)","لم يكن به دجاج","كان حاراً جداً"],answer:1},
      {q:"كم استغرق إحضار الطبق الجديد؟",options:["حوالي خمس دقائق (About five minutes)","عشرين دقيقة","ربع ساعة","نصف ساعة"],answer:0},
      {q:"ماذا يعني تعبير (On the house)؟",options:["سفري للبيت","مجاناً على حساب المطعم (Free, paid for by the restaurant)","نصف السعر","من صنع الشيف"],answer:1}
    ]
  },
  {
    id: 4,
    shortTitle: "4. ركوب أوبر",
    title: "ركوب سيارة أجرة / أوبر",
    enTitle: "Taking a Ride Share",
    level: "A2",
    durationHint: "~3:30 دقيقة",
    expectedFile: "audio/a2/a2_04.mp3",
    audioCandidates: ["audio/a2/a2_04.mp3", "audio/a2/a2_04%20(1).mp3"],
    goal: "تتعلّم مفردات التوصيل والزحام والطرق البديلة، وإزاي تطلب من السائق ينزّلك في مكان محدد.",
    vocab: [
      {en:"running late",ar:"متأخر عن الموعد"},
      {en:"pulls up",ar:"تتوقف السيارة أمامك"},
      {en:"just a heads-up",ar:"مجرد تنبيه سريع"},
      {en:"side streets",ar:"الشوارع الجانبية"},
      {en:"in a hurry",ar:"مستعجل"},
      {en:"drop me off",ar:"نزّلني هنا"}
    ],
    story: [
      {en:"It's raining heavily, and I'm running a little late for a meeting downtown. I open my phone and request a ride share. Three minutes later, a silver car pulls up right in front of my building.",ar:"تمطر بغزارة، وأنا متأخر قليلاً عن اجتماع في وسط المدينة. أفتح هاتفي وأطلب سيارة توصيل. بعد ثلاث دقائق، تتوقف سيارة فضية أمام مبناي مباشرة."},
      {en:"I get in the back seat, and the driver asks, \"Hi! Are you Sam?\" \"Yes, that's me. Good morning!\" I say. \"We're heading to the City Center Mall, right?\"",ar:"أركب في المقعد الخلفي، فيسأل السائق: «مرحباً! هل أنت سام؟» أقول: «نعم، هذا أنا. صباح الخير! نحن متجهون إلى مول سيتي سنتر، صحيح؟»"},
      {en:"\"Yep, I see it on the map,\" he says. \"Just a heads-up, traffic is pretty heavy on the main highway because of the rain. Do you mind if I take the side streets instead? It should save us about ten minutes.\"",ar:"يقول: «نعم، أراه على الخريطة. مجرد تنبيه، الزحام شديد جداً على الطريق السريع الرئيسي بسبب المطر. هل تمانع لو سلكتُ الشوارع الجانبية بدلاً منه؟ سيوفر لنا ذلك حوالي عشر دقائق.»"},
      {en:"\"Not at all! Whatever is faster,\" I reply. \"I'm actually in a bit of a hurry.\"",ar:"أرد: «لا أمانع أبداً! أيهما أسرع. أنا في الحقيقة مستعجل قليلاً.»"},
      {en:"\"Got it, no problem. Is the temperature okay back there, or should I turn down the AC?\" \"It's totally fine, thank you.\"",ar:"«فهمت، لا مشكلة. هل درجة الحرارة مناسبة في الخلف، أم أخفّض التكييف؟» «إنها ممتازة تماماً، شكراً لك.»"},
      {en:"Fifteen minutes later, we arrive near the mall. I say, \"You can just drop me off right here by the main entrance. Thanks so much for the quick ride!\"",ar:"بعد خمس عشرة دقيقة، نصل قرب المول. أقول: «يمكنك فقط أن تنزلني هنا عند المدخل الرئيسي. شكراً جزيلاً على التوصيلة السريعة!»"},
      {en:"\"You're welcome! Have a great day, and don't forget your umbrella!\"",ar:"«على الرحب والسعة! أتمنى لك يوماً رائعاً، ولا تنسَ مظلتك!»"}
    ],
    shadowing: [
      {en:"I'm running a little late for a meeting.",ar:"أنا متأخر قليلاً عن اجتماع."},
      {en:"Traffic is pretty heavy because of the rain.",ar:"الزحام شديد جداً بسبب المطر."},
      {en:"Do you mind if I take the side streets?",ar:"هل تمانع لو سلكتُ الشوارع الجانبية؟"},
      {en:"Not at all, whatever is faster.",ar:"لا أمانع أبداً، أيهما أسرع."},
      {en:"I'm actually in a bit of a hurry.",ar:"أنا في الحقيقة مستعجل قليلاً."},
      {en:"You can drop me off right here by the entrance.",ar:"يمكنك أن تنزلني هنا عند المدخل."}
    ],
    traps: [
      {written:"Do you mind if I",spoken:"dya MYN-dif-eye",arabicApprox:"ديا ماين-دِف-آي",note:"الجملة بتندمج كلها مع بعض، والرد على Do you mind بالموافقة هو Not at all (لا أمانع)."},
      {written:"Got it",spoken:"GAH-dit",arabicApprox:"جا-دِت",note:"حرف الـ T في got بيتحول لـ D خفيفة، ومعناها «فهمت / تمام»."},
      {written:"a bit of a hurry",spoken:"a BID-uv-a HER-ee",arabicApprox:"أَ بِد-أَڤ-أَ هِري",note:"حرف الـ T في bit بيتحول لـ D خفيفة وتتصل بـ of."},
      {written:"whatever",spoken:"wuh-DEV-er",arabicApprox:"وَ-دِڤ-إر",note:"حرف الـ T في whatever بيتنطق D خفيفة في الأمريكي."}
    ],
    quiz: [
      {q:"لماذا كان الزحام شديداً على الطريق السريع؟",options:["بسبب حادث","بسبب المطر (Because of the rain)","بسبب أعمال صيانة","بسبب وقت الذروة فقط"],answer:1},
      {q:"كم من الوقت ستوفر الشوارع الجانبية؟",options:["خمس دقائق","حوالي عشر دقائق (About ten minutes)","نصف ساعة","عشرين دقيقة"],answer:1},
      {q:"أين طلب الراكب أن ينزل؟",options:["عند موقف السيارات","عند المدخل الرئيسي للمول (Right by the main entrance)","قبل المول بشارعين","عند البوابة الخلفية"],answer:1}
    ]
  },
  {
    id: 5,
    shortTitle: "5. إرجاع منتج",
    title: "إرجاع منتج في محل",
    enTitle: "Returning an Item",
    level: "A2",
    durationHint: "~3:30 دقيقة",
    expectedFile: "audio/a2/a2_05.mp3",
    audioCandidates: ["audio/a2/a2_05.mp3", "audio/a2/a2_05%20(1).mp3"],
    goal: "تتعلّم إزاي تشرح عيب في منتج اشتريته، وتطلب استبدال أو استرجاع المبلغ بالكامل في خدمة العملاء.",
    vocab: [
      {en:"wireless headphones",ar:"سماعات لاسلكية"},
      {en:"defective",ar:"معيوب / به عطل"},
      {en:"receipt",ar:"إيصال الشراء / الفاتورة"},
      {en:"original box",ar:"العلبة الأصلية"},
      {en:"exchange",ar:"استبدال"},
      {en:"full refund",ar:"استرجاع كامل المبلغ"}
    ],
    story: [
      {en:"Last week, I bought a pair of wireless headphones from an electronics store. When I got home and tried them, the left side didn't work at all. So today, I'm going back to the store to return them.",ar:"الأسبوع الماضي، اشتريتُ سماعات لاسلكية من محل إلكترونيات. عندما عدتُ للمنزل وجربتها، لم يعمل الجانب الأيسر على الإطلاق. لذا أعود اليوم إلى المحل لإرجاعها."},
      {en:"I walk up to the customer service desk and say, \"Hi! I'd like to return these headphones, please.\"",ar:"أتجه إلى مكتب خدمة العملاء وأقول: «مرحباً! أود إرجاع هذه السماعات، من فضلك.»"},
      {en:"The clerk smiles and asks, \"Sure, I can help with that. Is there something wrong with them, or did you just change your mind?\"",ar:"تبتسم الموظفة وتسأل: «بالتأكيد، يمكنني المساعدة في ذلك. هل بها عيب ما، أم أنك غيرت رأيك فقط؟»"},
      {en:"\"Actually, they're defective,\" I explain. \"The left side doesn't produce any sound, even after I charged them fully.\"",ar:"أشرح لها: «في الحقيقة، بها عيب صناعة. الجانب الأيسر لا يصدر أي صوت، حتى بعد أن شحنتها بالكامل.»"},
      {en:"\"I'm sorry to hear that,\" she says. \"Do you have the receipt with you?\" \"Yes, I have it right here, and everything is still in the original box.\"",ar:"تقول: «آسفة لسماع ذلك. هل معك إيصال الشراء؟» «نعم، معي هنا، وكل شيء ما زال في العلبة الأصلية.»"},
      {en:"She checks the receipt and asks, \"Would you like to exchange them for a new pair, or would you prefer a full refund?\" \"I'd prefer a refund, please, if that's okay,\" I say.",ar:"تتفقد الإيصال وتسأل: «هل تود استبدالها بواحدة جديدة، أم تفضّل استرجاع المبلغ بالكامل؟» أقول: «أفضّل استرجاع المبلغ، من فضلك، إن أمكن.»"},
      {en:"\"No problem at all. I'll put the money right back onto your card. It usually takes two to three business days to show up.\" I thank her and leave the store relieved.",ar:"«لا مشكلة على الإطلاق. سأعيد المبلغ مباشرة إلى بطاقتك. عادةً ما يستغرق الأمر من يومين إلى ثلاثة أيام عمل ليظهر.» أشكرها وأغادر المحل مرتاح البال."}
    ],
    shadowing: [
      {en:"I'd like to return these headphones, please.",ar:"أود إرجاع هذه السماعات، من فضلك."},
      {en:"Is there something wrong with them?",ar:"هل بها عيب ما؟"},
      {en:"The left side doesn't work at all.",ar:"الجانب الأيسر لا يعمل على الإطلاق."},
      {en:"Do you have the receipt with you?",ar:"هل معك إيصال الشراء؟"},
      {en:"Everything is still in the original box.",ar:"كل شيء ما زال في العلبة الأصلية."},
      {en:"Would you prefer an exchange or a full refund?",ar:"هل تفضّل الاستبدال أم استرجاع كامل المبلغ؟"}
    ],
    traps: [
      {written:"receipt",spoken:"ri-SEET",arabicApprox:"رِ-سيت",note:"حرف الـ P في receipt صامت تماماً ومبيتنطقش أبداً."},
      {written:"did you just",spoken:"DI-ja just",arabicApprox:"دِ-جَ چَست",note:"في النطق الأمريكي، did you بتندمج وتتنطق «دِجَ»."},
      {written:"Would you prefer",spoken:"WUJ-oo pri-FER",arabicApprox:"وُچ-و برِ-فير",note:"would you بتندمج وتطلع بصوت «وُچو» خفيف وطبيعي."},
      {written:"business days",spoken:"BIZ-nis dayz",arabicApprox:"بِز-نِس دايز",note:"كلمة business بتتنطق مقطعين بس (بِز-نِس) مش تلاتة."}
    ],
    quiz: [
      {q:"ما هو العيب الموجود في السماعات؟",options:["البطارية لا تشحن","الجانب الأيسر لا يعمل إطلاقاً (The left side didn't work)","الصوت منخفض جداً","السلك مقطوع"],answer:1},
      {q:"هل اختار المتحدث الاستبدال أم استرجاع المبلغ؟",options:["الاستبدال","استرجاع كامل المبلغ (A full refund)","قسيمة شراء","تصليح السماعة"],answer:1},
      {q:"كم يستغرق ظهور المبلغ مرة أخرى في البطاقة؟",options:["في نفس اللحظة","من يومين إلى ثلاثة أيام عمل (Two to three business days)","أسبوعين","شهراً كاملاً"],answer:1}
    ]
  }
);
