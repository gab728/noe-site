// Guides d'espagnol et de français, priorité du marché américain. Même format que guides.mjs.
const es = (t) => `<em lang="es">${t}</em>`, fr = (t) => `<em lang="fr">${t}</em>`;
const table = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

export const ES_FR = [
{ slug: "order-food-in-spanish", code: "es", lesson: "es-u04-l4", h1: "How to order food in Spanish, in Mexico and in Spain",
  title: "How to Order Food in Spanish: Mexico and Spain | NOE", desc: "Get a table, order, ask for the check and take food to go in Spanish. What changes between Mexico and Spain, with a restaurant dialogue.",
  answer: `${es("Para mí")} plus the dish works everywhere: ${es("Para mí, el pollo, por favor.")} To ask the waiter for something, say ${es("¿Me trae…?")} For the check: ${es("La cuenta, por favor.")}`,
  body: `<h2>Phrases that work in any country</h2>
${table(["When", "Spanish", "English"], [["Arriving", "¿Tienen mesa para dos?", "Do you have a table for two?"], ["Asking advice", "¿Qué me recomienda?", "What do you recommend?"], ["Ordering", "Quisiera la sopa. / Para mí, la sopa.", "I'd like the soup. / The soup for me."], ["Asking for something", "¿Me trae un vaso de agua, por favor?", "Could you bring me a glass of water?"], ["To go", "Para llevar, por favor.", "To go, please."], ["Paying", "La cuenta, por favor.", "The check, please."]].map((r) => [r[0], es(r[1]), r[2]]))}
<h2>In Mexico</h2>
<ul><li>At a street stand or counter, you'll hear and use ${es("¿Me da…?")}: ${es("¿Me da dos tacos, por favor?")} It sounds like an order in English, but it's normal and polite.</li><li>${es("¿Con todo?")} means "with everything?" At a taco stand, that's usually onion and cilantro.</li><li>${es("La comida corrida")} is a set lunch at a fixed price.</li><li>Juice is ${es("jugo")}.</li></ul>
<h2>In Spain</h2>
<ul><li>${es("El menú del día")} is a set lunch at a fixed price. To see the list of dishes, ask for ${es("la carta")}.</li><li>Order by course: ${es("de primero")} (first), ${es("de segundo")} (main), ${es("de postre")} (dessert).</li><li>${es("Una tapa")} is a small plate, ${es("una ración")} a full plate to share.</li><li>Juice is ${es("zumo")}, and dinner rarely starts before nine.</li></ul>
<h2>Tú or usted?</h2>
<p>${es("¿Me trae…?")} is the polite form, with ${es("usted")}. It's right in any restaurant. In Spain, a young waiter may use ${es("tú")} with you, and you can do the same: ${es("¿Me traes…?")}</p>`,
  slip: `Don't translate "Can I have…?" word for word. ${es("¿Puedo tener la sopa?")} sounds odd. Ask the person to bring it: ${es("¿Me trae la sopa?")}`,
  quiz: [["The most natural way to ask for water:", ["¿Puedo tener agua?", "¿Me trae agua, por favor?", "Yo soy agua"], 1, "You ask the person to bring it to you."], ["In Spain, you want to see the list of dishes. You ask for:", ["el menú del día", "la carta", "la cuenta"], 1, "El menú del día is the set lunch."], ["\"Para llevar\" means:", ["to share", "to go", "to start"], 1, "Llevar is to take away."]],
  related: ["me-gusta-vs-me-gustan", "ask-for-directions-in-spanish", "spain-vs-latin-america-spanish"] },

{ slug: "me-gusta-vs-me-gustan", code: "es", lesson: "es-u05-l3", h1: "Me gusta or me gustan? How to say \"I like\" in Spanish",
  title: "Me Gusta vs. Me Gustan: \"I Like\" in Spanish | NOE", desc: "Use me gusta for one thing or an activity, me gustan for several. With le gusta, me encanta, me too and me neither, plus a dialogue and quiz.",
  answer: `Use ${es("me gusta")} before one thing or an activity, and ${es("me gustan")} before several things: ${es("me gusta el café, me gusta bailar, me gustan los libros")}. The verb follows what you like, not who likes it.`,
  body: `<h2>Think "it's pleasing to me"</h2>
<p>${es("Me gusta el café")} literally says "coffee is pleasing to me." Coffee is the subject. Several things please you? Then the verb is plural.</p>
${table(["What comes next", "Spanish", "English"], [["one thing", "Me gusta el chocolate.", "I like chocolate."], ["several things", "Me gustan los perros.", "I like dogs."], ["one or more activities", "Me gusta leer y escuchar música.", "I like reading and listening to music."], ["negative", "No me gustan las verduras.", "I don't like vegetables."]].map((r) => [r[0], es(r[1]), r[2]]))}
<p>Spanish keeps the article: ${es("me gusta <u>el</u> chocolate")}, even when you mean chocolate in general.</p>
<h2>He likes, we like, they like</h2>
${table(["Who", "One thing", "Several things"], [["I", "me gusta", "me gustan"], ["you", "te gusta", "te gustan"], ["he, she, you (usted)", "le gusta", "le gustan"], ["we", "nos gusta", "nos gustan"], ["they, you all (ustedes)", "les gusta", "les gustan"]].map((r) => [r[0], es(r[1]), es(r[2])]))}
<p>To say who, add ${es("a")} and keep the small word: ${es("A Pablo <u>le</u> gusta el fútbol.")} In Spain, "you all" among friends is ${es("os gusta")}.</p>
<h2>Me too, me neither</h2>
<ul><li>${es("Me gusta el cine.")} You agree: ${es("A mí también.")} You don't: ${es("A mí no.")}</li><li>${es("No me gusta el fútbol.")} You agree: ${es("A mí tampoco.")} You do like it: ${es("A mí sí.")}</li></ul>
<h2>Verbs that work the same way</h2>
<p>${es("Me encanta la playa")} (I love the beach), ${es("me interesa el arte")} (I'm interested in art), ${es("me duele la cabeza")} (my head hurts). For several: ${es("me encantan, me interesan, me duelen")}.</p>`,
  slip: `"Yo gusto el café" doesn't mean "I like coffee." ${es("Yo gusto")} would mean that people find you pleasing. Start with ${es("me")}. And "I like it a lot" is ${es("me gusta mucho")}, never "muy."`,
  quiz: [["___ los tacos.", ["Me gusta", "Me gustan", "Yo gusto"], 1, "Los tacos is plural."], ["___ cocinar y viajar.", ["Me gusta", "Me gustan", "Me gusto"], 0, "Activities take gusta, even two of them."], ["\"No me gusta el fútbol.\" You don't either:", ["A mí también", "A mí tampoco", "Yo no"], 1, "Tampoco agrees with a negative."]],
  related: ["ser-vs-estar", "order-food-in-spanish", "por-vs-para"] },

{ slug: "por-vs-para", code: "es", lesson: "es-u14-l3", h1: "Por or para? Look forward or look back",
  title: "Por vs. Para: The Simple Way to Choose | NOE", desc: "Para points to a goal, a person or a deadline. Por gives the cause, the route or the exchange. Clear examples, pairs that change meaning, quiz.",
  answer: `${es("Para")} looks forward: a goal, a destination, a deadline, the person who gets something. ${es("Por")} looks at what's behind or in between: a cause, a route, a means, an exchange.`,
  body: `<h2>Para: where it's headed</h2>
${table(["Use", "Spanish", "English"], [["purpose", "Estudio español para viajar.", "I'm studying Spanish to travel."], ["recipient", "Este regalo es para ti.", "This gift is for you."], ["destination", "Salgo para Miami mañana.", "I leave for Miami tomorrow."], ["deadline", "Es para el viernes.", "It's due Friday."], ["opinion", "Para mí, es caro.", "In my opinion, it's expensive."], ["employer", "Trabajo para un hospital.", "I work for a hospital."]].map((r) => [r[0], es(r[1]), r[2]]))}
<h2>Por: why, how, through what</h2>
${table(["Use", "Spanish", "English"], [["cause", "Gracias por tu ayuda.", "Thanks for your help."], ["route", "Pasamos por el centro.", "We go through downtown."], ["means", "Te llamo por teléfono.", "I'll call you on the phone."], ["exchange, price", "Lo compré por cien dólares.", "I bought it for a hundred dollars."], ["time of day", "por la mañana", "in the morning"], ["frequency", "dos veces por semana", "twice a week"]].map((r) => [r[0], es(r[1]), r[2]]))}
<h2>Same sentence, different meaning</h2>
${table(["With para", "With por"], [[`${es("Lo hago para ti.")} It's for you, a gift.`, `${es("Lo hago por ti.")} I'm doing it because of you, or in your place.`], [`${es("¿Para qué estudias?")} What's your goal?`, `${es("¿Por qué estudias?")} What's the reason?`], [`${es("Salgo para Madrid.")} That's my destination.`, `${es("Paso por Madrid.")} I'm going through it.`]])}
<h2>Learn these as blocks</h2>
<p>${es("por favor, por fin")} (finally), ${es("por eso")} (that's why), ${es("por ejemplo, por supuesto")} (of course), ${es("por aquí")} (around here).</p>
<h2>Two questions to ask yourself</h2>
<ol><li>Could I say "in order to," "headed for" or "by a certain date"? Use ${es("para")}.</li><li>Could I say "because of," "through" or "in exchange for"? Use ${es("por")}.</li></ol>`,
  slip: `"Thank you for" is always ${es("gracias por")}, even with a verb: ${es("gracias por venir")}. English speakers often say "gracias para" because the word is "for." You're naming the reason, so it's ${es("por")}.`,
  quiz: [["Gracias ___ la cena.", ["por", "para", "a"], 0, "You're giving the reason for your thanks."], ["El informe es ___ el lunes.", ["por", "para", "en"], 1, "A deadline: para."], ["Vendí el carro ___ mil dólares.", ["por", "para", "con"], 0, "An exchange: por."]],
  related: ["ser-vs-estar", "preterite-vs-imperfect", "spanish-false-friends"] },

{ slug: "preterite-vs-imperfect", code: "es", lesson: "es-u08-l2", h1: "Preterite or imperfect? Tell the story like a movie",
  title: "Preterite vs. Imperfect in Spanish: Movie Trick | NOE", desc: "The imperfect sets the scene, the preterite moves the story. Signal words, verbs that change meaning, a story in dialogue and three exercises.",
  answer: `Picture a movie. The imperfect is the set: the weather, the place, what was going on. The preterite is the action: what happened next. ${es("Llovía cuando salí.")} It was raining when I went out.`,
  body: `<h2>The set and the action</h2>
${table(["Imperfect: the set", "Preterite: the action"], [["Hacía sol…", "…y fuimos a la playa."], ["Había mucha gente…", "…y no encontramos mesa."], ["Era tarde…", "…y tomamos un taxi."]].map((r) => r.map(es)))}
<p>It was sunny, and we went to the beach. There were lots of people, and we didn't find a table. It was late, and we took a taxi.</p>
<h2>Let English help you</h2>
<ul><li>"Was raining," "used to live," "would go every summer": imperfect. ${es("Llovía, vivía, íbamos cada verano.")}</li><li>One finished event: preterite. ${es("Llovió todo el día. Viví dos años en Texas.")}</li></ul>
<p>The plain English past can be either. "The house was big" is description, so ${es("la casa era grande")}. "The party was great" sums up a finished event, so ${es("la fiesta fue genial")}.</p>
<h2>Words that point the way</h2>
${table(["Often imperfect", "Often preterite"], [["siempre", "ayer"], ["todos los días", "un día"], ["de niño, de niña", "el sábado pasado"], ["los domingos", "en 2015"]].map((r) => r.map(es)))}
<h2>Verbs that change meaning</h2>
${table(["Verb", "Imperfect", "Preterite"], [["conocer", "conocía a Ana: I knew Ana", "conocí a Ana: I met Ana"], ["saber", "sabía: I knew", "supe: I found out"], ["querer", "no quería: I didn't want to", "no quise: I refused"], ["poder", "podía: I was able to, could", "pude: I managed to"]].map((r) => [es(r[0]), r[1], r[2]]))}`,
  slip: `Many learners choose by length: long action, imperfect. That fails with ${es("viví diez años en Chicago")}. Ten years is long, but it's a closed period, so it's preterite. Ask whether the action has a clear end in the sentence.`,
  quiz: [["De niña, ___ al parque todos los días.", ["fui", "iba", "fue"], 1, "A habit: imperfect."], ["Estaba durmiendo cuando ___ el teléfono.", ["sonó", "sonaba", "suena"], 0, "The interruption is the event: preterite."], ["\"Conocí a mi esposo en 2010\" means:", ["I knew him in 2010", "I met him in 2010", "I recognized him in 2010"], 1, "In the preterite, conocer is to meet."]],
  related: ["ser-vs-estar", "por-vs-para", "me-gusta-vs-me-gustan"] },

{ slug: "spanish-false-friends", code: "es", lesson: "es-u06-l4", h1: "Spanish false friends that embarrass English speakers",
  title: "Spanish False Friends: Embarazada, Éxito and More | NOE", desc: "Embarazada isn't embarrassed and éxito isn't an exit. The Spanish words that fool English speakers, what to say instead, and a practice dialogue.",
  answer: `${es("Embarazada")} means pregnant. To say you're embarrassed, use ${es("me da vergüenza")} or ${es("qué vergüenza")}. Spanish and English share thousands of words, so learn the few that lie.`,
  body: `<h2>The ones to know first</h2>
${table(["Spanish", "Means", "For the English word, say"], [["embarazada", "pregnant", "embarrassed: me da vergüenza"], ["el éxito", "success", "exit: la salida"], ["largo", "long", "large: grande"], ["la carpeta", "folder", "carpet: la alfombra"], ["el vaso", "drinking glass", "vase: el florero, el jarrón"], ["la ropa", "clothes", "rope: la cuerda"], ["contestar", "to answer", "to contest: discutir, impugnar"], ["quitar", "to remove", "to quit: dejar"], ["molestar", "to bother", "to molest: abusar de"], ["actual", "current", "actual: real, verdadero"], ["la librería", "bookstore", "library: la biblioteca"], ["asistir a", "to attend", "to assist: ayudar"]].map((r) => [es(r[0]), r[1], r[2]]))}
<h2>Two that depend on the country</h2>
<ul><li>${es("Constipado")} means "having a cold" in Spain. In much of Latin America, it does mean constipated. To be safe, say ${es("Estoy resfriado")} (man) or ${es("Estoy resfriada")} (woman) for a cold.</li><li>${es("Exquisito")} is mostly a compliment for food: delicious.</li></ul>
<h2>See them in a sentence</h2>
<ul><li>${es("Su restaurante tiene mucho éxito.")} His restaurant is very successful.</li><li>${es("Esta calle es muy larga.")} This street is very long.</li><li>${es("¿Te molesta la música?")} Does the music bother you?</li><li>${es("Me quito la chaqueta.")} I'm taking off my jacket.</li></ul>
<h2>The good news</h2>
<p>Most look-alikes are true friends. Words in -tion usually become -ción (${es("nación, información")}), and words in -ty become -dad (${es("ciudad, universidad")}). Trust them, and keep this list for the exceptions.</p>`,
  slip: `Learn the trap and its fix as a pair: ${es("éxito, salida")}; ${es("largo, grande")}; ${es("librería, biblioteca")}. If you only memorize that ${es("éxito")} isn't "exit," you still won't find the door.`,
  quiz: [["You're looking for the exit. You ask for:", ["el éxito", "la salida", "la carpeta"], 1, "Éxito is success."], ["\"Una librería\" is:", ["a library", "a bookstore", "a book"], 1, "A library is una biblioteca."], ["\"Asistir a una reunión\" means:", ["to help at a meeting", "to attend a meeting", "to cancel a meeting"], 1, "To help is ayudar."]],
  related: ["spain-vs-latin-america-spanish", "order-food-in-spanish", "por-vs-para"] },

{ slug: "spain-vs-latin-america-spanish", code: "es", lesson: "es-u22-l3", h1: "Spanish in Spain and in Latin America: what really changes",
  title: "Spain vs. Latin American Spanish: What Changes | NOE", desc: "Vosotros or ustedes, coche or carro, zumo or jugo: the differences between Spain and Latin America that matter, and which Spanish to learn first.",
  answer: `It's one language. People from Madrid, Mexico City and Buenos Aires understand each other. What changes most is the word for "you all," the sound of z and c, and some everyday vocabulary.`,
  body: `<h2>You all: vosotros or ustedes</h2>
<p>In Spain, friends are ${es("vosotros")} and strangers ${es("ustedes")}. In Latin America, everyone is ${es("ustedes")}. If you're learning in the US, you'll use ${es("ustedes")} almost all the time.</p>
${table(["", "Spain, to friends", "Latin America"], [["Are you coming?", "¿Venís?", "¿Vienen?"], ["You're very kind.", "Sois muy amables.", "Son muy amables."]].map((r) => [r[0], es(r[1]), es(r[2])]))}
<h2>Vos instead of tú</h2>
<p>In Argentina, Uruguay, Paraguay and much of Central America, people say ${es("vos")} to a friend: ${es("vos tenés")} for ${es("tú tienes")}, ${es("vos sos")} for ${es("tú eres")}. You don't need to use it, but you'll be glad you recognize it.</p>
<h2>The sound of z and c</h2>
<p>In most of Spain, z, and c before e or i, sound like the th in "think": ${es("cerveza, gracias")}. In Latin America and parts of southern Spain, they sound like s.</p>
<h2>Everyday words</h2>
${table(["English", "Spain", "Latin America"], [["car", "el coche", "el carro, el auto"], ["cell phone", "el móvil", "el celular"], ["computer", "el ordenador", "la computadora"], ["juice", "el zumo", "el jugo"], ["potato", "la patata", "la papa"], ["to drive", "conducir", "manejar"], ["okay", "vale", "está bien, ok"]].map((r) => [r[0], es(r[1]), es(r[2])]))}
<h2>Which one should you learn?</h2>
<p>Pick the people you'll talk to. For family, coworkers or travel in the Americas, lean toward Latin American usage. For Spain, learn ${es("vosotros")}. Grammar, verbs and most words are the same, so nothing you learn is wasted.</p>
<p>To be clear about our own app: NOE's Spanish course teaches the Spanish of Spain and points out Latin American usage when it matters.</p>`,
  slip: `${es("Coger")} is an ordinary verb in Spain: ${es("coger el metro")}, to take the subway. In Mexico, Argentina and several other countries it's vulgar slang for having sex. Say ${es("tomar")} and you'll be fine everywhere.`,
  quiz: [["You're talking to three friends in Mexico. You say:", ["¿Vosotros venís?", "¿Ustedes vienen?", "¿Vos venís?"], 1, "Ustedes is used for everyone."], ["Which word for juice will you hear in Madrid?", ["zumo", "jugo", "soda"], 0, "Jugo is the Latin American word."], ["\"Vos tenés\" is typical of:", ["Spain", "Argentina", "Mexico City"], 1, "It equals tú tienes."]],
  related: ["order-food-in-spanish", "spanish-false-friends", "ask-for-directions-in-spanish"] },

{ slug: "ask-for-directions-in-spanish", code: "es", lesson: "es-u04-l5", h1: "How to ask for directions in Spanish, and understand the answer",
  title: "Ask for Directions in Spanish and Get the Answer | NOE", desc: "Ask where something is in Spanish and catch the reply: straight, left, right, blocks and landmarks. With a street dialogue to practice out loud.",
  answer: `Say ${es("Disculpe, ¿dónde está…?")} and the place: Excuse me, where is…? Then listen for three things only: the verb, the direction and the landmark.`,
  body: `<h2>Asking</h2>
${table(["Spanish", "English"], [["Disculpe, ¿dónde está la estación?", "Excuse me, where's the station?"], ["¿Cómo llego al museo?", "How do I get to the museum?"], ["¿Hay una farmacia por aquí?", "Is there a pharmacy around here?"], ["¿Está lejos?", "Is it far?"], ["¿Se puede ir a pie?", "Can you walk there?"]].map((r) => [es(r[0]), r[1]]))}
<p>In Spain you'll also hear ${es("Perdone, ¿para ir a…?")}, which is a short way to ask how to get somewhere.</p>
<h2>¿Dónde está? or ¿hay?</h2>
<p>Use ${es("¿dónde está?")} for a specific place: ${es("¿Dónde está el hotel Sol?")} Use ${es("¿hay?")} when any one will do: ${es("¿Hay un banco por aquí?")}</p>
<h2>Catching the answer</h2>
${table(["You hear", "It means"], [["Siga derecho. / Todo recto.", "Go straight. (Latin America / Spain)"], ["Doble a la derecha. / Gire a la derecha.", "Turn right."], ["a la izquierda", "to the left"], ["Cruce la plaza.", "Cross the square."], ["la segunda calle", "the second street"], ["a dos cuadras / a dos calles", "two blocks away (Latin America / Spain)"], ["en la esquina", "on the corner"], ["enfrente de", "across from"]].map((r) => [es(r[0]), r[1]]))}
<h2>If it went too fast</h2>
<p>${es("¿Puede repetir, por favor?")} Can you repeat that? ${es("Más despacio, por favor.")} Slower, please. Then say it back in your own words: ${es("¿Derecho y a la izquierda?")} People will correct you if you got it wrong.</p>`,
  slip: `${es("Derecho")} and ${es("derecha")} differ by one letter and send you in different directions. ${es("Derecho")} is straight ahead, ${es("a la derecha")} is to the right. Listen for the ${es("a la")}.`,
  quiz: [["\"Siga derecho\" means:", ["Turn right", "Go straight", "Go back"], 1, "Right is a la derecha."], ["You need any ATM. You ask:", ["¿Dónde está un cajero?", "¿Hay un cajero por aquí?", "¿Es un cajero?"], 1, "Hay is for \"is there any.\""], ["\"A dos cuadras\" means:", ["two minutes away", "two blocks away", "at two o'clock"], 1, "Cuadra is a block in Latin America."]],
  related: ["order-food-in-spanish", "ser-vs-estar", "spain-vs-latin-america-spanish"] },

{ slug: "french-pronunciation", code: "fr", lesson: "fr-u01-l3", h1: "French pronunciation: the rules that fix most mistakes",
  title: "French Pronunciation: Silent Letters, U and Nasals | NOE", desc: "Which final letters are silent, how to say the French u and r, what nasal vowels are and when words link. With a dialogue to read out loud.",
  answer: `Start with one rule: don't pronounce the final consonant, unless it's c, r, f or l, the consonants in the word <b>careful</b>. ${fr("Petit, Paris, vous, beaucoup")} all end in silence.`,
  body: `<h2>Silent endings</h2>
${table(["Letter", "Usually pronounced", "But"], [["c", "avec, le sac", "le tabac: silent"], ["r", "bonjour, la mer", "parler, le dîner: -er sounds like é"], ["f", "neuf, actif", "la clef: silent"], ["l", "il, Michel", "gentil: silent"]].map((r) => [r[0], fr(r[1]), r[2]]))}
<p>A final -e is silent too, but it wakes up the consonant before it: ${fr("petit")} ends in a vowel sound, ${fr("petite")} ends in t. The plural -s is silent, and so is the -ent of ${fr("ils parlent")}.</p>
<h2>U and ou</h2>
<p>${fr("Ou")} is the "oo" in food. ${fr("U")} doesn't exist in English. Say "ee," keep your tongue where it is and round your lips. Practice the pairs: ${fr("tu / tout, rue / roue, dessus / dessous")}.</p>
<h2>Nasal vowels</h2>
<p>The air goes through your nose, and you don't say the n or m.</p>
${table(["Spelling", "Examples"], [["an, en", "France, enfant"], ["on", "bon, non"], ["in, ain, un", "vin, pain, un"]].map((r) => [r[0], fr(r[1])]))}
<p>If a vowel or a second n follows, the nasal disappears: ${fr("bon")} is nasal, ${fr("bonne")} has a clear n.</p>
<h2>The French r</h2>
<p>It's made at the back of the throat, not with the tip of the tongue. Say "k," then let the air rub in the same place: ${fr("rue, Paris, merci")}.</p>
<h2>Linking words</h2>
<p>A silent consonant can come back before a vowel. That's liaison, and s sounds like z: ${fr("les amis")} is lay-zah-mee, ${fr("vous êtes")} is voo-zet. Never link after ${fr("et")}.</p>
<h2>Stress</h2>
<p>English pushes one syllable per word. French keeps them even and leans slightly on the last one in the group: ${fr("je suis américain")}, with a light touch on -cain.</p>`,
  slip: `English speakers often turn ${fr("tu")} into "too." To French ears that's ${fr("tout")}, "all." If you fix only one sound this week, make it this u.`,
  quiz: [["Which final consonant is pronounced?", ["petit", "avec", "Paris"], 1, "C is one of the CaReFuL letters."], ["In \"les amis,\" the s sounds like:", ["s", "z", "nothing"], 1, "In a liaison, s becomes z."], ["Which word is NOT nasal?", ["bon", "bonne", "vin"], 1, "The double n plus e gives a clear n."]],
  related: ["order-food-in-french", "cest-vs-il-est", "french-hotel-phrases"] },

{ slug: "cest-vs-il-est", code: "fr", lesson: "fr-u01-l5", h1: "C'est or il est? Look at the next word",
  title: "C'est vs. Il Est: Look at the Next Word | NOE", desc: "C'est goes before a name or a noun with an article, il est before an adjective or a job. A simple test, common traps, a dialogue and a quiz.",
  answer: `Look at what comes after. A name or a noun with an article takes ${fr("c'est")}: ${fr("C'est Julie, c'est une amie.")} An adjective or a job without an article takes ${fr("il est")} or ${fr("elle est")}: ${fr("Elle est médecin, elle est sympa.")}`,
  body: `<h2>The test</h2>
${table(["What follows", "Use", "Example"], [["a name", "c'est", "C'est Thomas."], ["un, une, le, la, mon…", "c'est", "C'est un collègue. C'est mon frère."], ["moi, toi, lui, elle", "c'est", "C'est moi !"], ["an adjective about someone", "il est, elle est", "Il est grand."], ["a job or nationality, no article", "il est, elle est", "Elle est ingénieure. Il est canadien."]].map((r) => [r[0], fr(r[1]), fr(r[2])]))}
<h2>Jobs: with or without an article</h2>
<p>Both are correct, but you can't mix them. ${fr("Elle est médecin.")} or ${fr("C'est un médecin.")} English says "she's <i>a</i> doctor," so the temptation is to say "elle est une médecin." Drop the article, or switch to ${fr("c'est")}.</p>
<h2>Reacting to something</h2>
<p>To comment on a situation or an idea, use ${fr("c'est")} and a masculine adjective: ${fr("C'est beau ! C'est difficile. C'est super !")} To describe one thing you've already named, use ${fr("il")} or ${fr("elle")}: ${fr("Le musée ? Il est grand.")}</p>
<h2>Plural and negative</h2>
<ul><li>${fr("Ce sont des étudiants.")} They're students. In conversation, most people say ${fr("c'est des étudiants")}.</li><li>${fr("Ce n'est pas Julie.")} It's not Julie. In fast speech: ${fr("c'est pas Julie")}.</li></ul>
<h2>And il y a?</h2>
<p>${fr("Il y a")} means "there is" or "there are." It says something exists: ${fr("Il y a un café ici.")} ${fr("C'est")} identifies it: ${fr("C'est le café de Karim.")}</p>`,
  slip: `Weather and time have their own patterns, so don't force ${fr("c'est")} on them. "It's cold" is ${fr("il fait froid")}, and "it's three o'clock" is ${fr("il est trois heures")}.`,
  quiz: [["___ mon amie Inès.", ["Elle est", "C'est", "Il y a"], 1, "Mon amie is a noun with a determiner."], ["___ infirmière.", ["C'est", "Elle est", "Il y a"], 1, "A job without an article."], ["The sunset is lovely. You say:", ["Il est beau !", "C'est beau !", "Il y a beau !"], 1, "A comment on what you see."]],
  related: ["french-pronunciation", "du-de-la-des", "french-false-friends"] },

{ slug: "du-de-la-des", code: "fr", lesson: "fr-u04-l2", h1: "Du, de la, des: how to say \"some\" in French",
  title: "Du, De la, Des: \"Some\" in French, Made Simple | NOE", desc: "French needs a word where English says nothing: du pain, de la salade, des œufs. When it becomes de, and what to say at the bakery and market.",
  answer: `Use ${fr("du")} for masculine, ${fr("de la")} for feminine, ${fr("de l'")} before a vowel and ${fr("des")} for plural: ${fr("du pain, de la confiture, de l'eau, des œufs")}. After a negative or a quantity, it's just ${fr("de")}.`,
  body: `<h2>The four forms</h2>
${table(["", "Form", "Example", "English"], [["masculine", "du", "Je voudrais du fromage.", "I'd like some cheese."], ["feminine", "de la", "Tu veux de la salade ?", "Do you want some lettuce?"], ["before a vowel", "de l'", "Je bois de l'eau.", "I'm drinking water."], ["plural", "des", "J'achète des tomates.", "I'm buying tomatoes."]].map((r) => [r[0], fr(r[1]), fr(r[2]), r[3]]))}
<p>English can drop "some." French can't: "je voudrais pain" isn't possible.</p>
<h2>When it becomes de</h2>
<ul><li><b>After a negative:</b> ${fr("Je n'ai pas de lait.")} I don't have any milk. ${fr("Il n'y a pas d'œufs.")} There aren't any eggs.</li><li><b>After a quantity:</b> ${fr("un kilo de pommes, une bouteille de vin, beaucoup de fromage, un peu de sucre")}.</li></ul>
<h2>Du pain, le pain, un pain</h2>
${table(["French", "Meaning"], [["J'aime le pain.", "I like bread, in general."], ["Je mange du pain.", "I'm eating some bread."], ["Je voudrais un pain.", "I'd like a loaf of bread."]].map((r) => [fr(r[0]), r[1]]))}
<h2>At the bakery or market</h2>
<ol><li>Always start with ${fr("Bonjour !")} Skipping it sounds rude.</li><li>${fr("Je voudrais une baguette et deux croissants, s'il vous plaît.")}</li><li>You'll hear ${fr("Et avec ça ?")}, anything else?</li><li>${fr("C'est tout, merci. Ça fait combien ?")} That's all, thanks. How much is it?</li></ol>`,
  slip: `"Beaucoup des" is a very common mistake. It's ${fr("beaucoup de")}, even in the plural: ${fr("beaucoup de tomates")}. The same goes for ${fr("trop de, assez de")} and ${fr("un peu de")}.`,
  quiz: [["Je voudrais ___ confiture.", ["du", "de la", "de"], 1, "Confiture is feminine."], ["Je n'ai pas ___ pain.", ["du", "de", "le"], 1, "After a negative: de."], ["J'ai beaucoup ___ amis.", ["des", "de", "d'"], 2, "Beaucoup de, and de becomes d' before a vowel."]],
  related: ["order-food-in-french", "cest-vs-il-est", "french-pronunciation"] },

{ slug: "passe-compose-avoir-or-etre", code: "fr", lesson: "fr-u07-l2", h1: "Passé composé: avoir or être?",
  title: "Passé Composé: Avoir or Être? The Short List | NOE", desc: "Most French verbs use avoir in the past. Learn the short list that takes être, how to make it agree, and the verbs that can take both. With a quiz.",
  answer: `Use ${fr("avoir")} with almost every verb. Use ${fr("être")} with a short list of verbs about coming, going and changing state, and with reflexive verbs: ${fr("j'ai mangé, je suis parti, je me suis levé")}.`,
  body: `<h2>The être list, in pairs</h2>
${table(["Verb", "Opposite"], [["aller, allé: go", "venir, venu: come"], ["arriver, arrivé: arrive", "partir, parti: leave"], ["entrer, entré: go in", "sortir, sorti: go out"], ["monter, monté: go up", "descendre, descendu: go down"], ["naître, né: be born", "mourir, mort: die"], ["rester, resté: stay", "tomber, tombé: fall"]].map((r) => r.map((c) => { const [f, e] = c.split(": "); return `${fr(f)}<br>to ${e}`; })))}
<p>Add ${fr("retourner, rentrer")} and the relatives of ${fr("venir")}: ${fr("revenir, devenir")}. That's nearly the whole list.</p>
<h2>With être, the ending changes</h2>
<p>The past participle acts like an adjective. Add -e for a woman, -s for a group, -es for a group of women.</p>
<ul><li>${fr("Paul est parti. Julie est partie.")}</li><li>${fr("Ils sont arrivés. Elles sont arrivées.")}</li></ul>
<p>You usually can't hear the difference, so it only matters in writing.</p>
<h2>Moving isn't enough</h2>
<p>${fr("Marcher, courir, nager, voyager")} are about movement too, but they take ${fr("avoir")}: ${fr("J'ai marché deux heures. J'ai voyagé en Italie.")} They describe an activity, not a change of place.</p>
<h2>Verbs that take both</h2>
<p>${fr("Monter, descendre, sortir")} switch to ${fr("avoir")} when they have an object.</p>
${table(["With être", "With avoir"], [[`${fr("Je suis sorti.")} I went out.`, `${fr("J'ai sorti le chien.")} I took the dog out.`], [`${fr("Elle est descendue.")} She went down.`, `${fr("Elle a descendu les valises.")} She took the suitcases down.`]])}`,
  slip: `English says "I <i>have</i> gone," so "j'ai allé" feels right. It isn't. For the verbs on the list, think "I <i>am</i> gone": ${fr("je suis allé")}.`,
  quiz: [["Elle ___ à Paris.", ["a allé", "est allée", "est allé"], 1, "Aller takes être, and she adds an -e."], ["Nous ___ trois heures.", ["avons marché", "sommes marchés", "sommes marché"], 0, "Marcher takes avoir."], ["J'___ la poubelle.", ["ai sorti", "suis sorti", "ai sortie"], 0, "There's an object, so it's avoir."]],
  related: ["passe-compose-vs-imparfait", "cest-vs-il-est", "french-false-friends"] },

{ slug: "passe-compose-vs-imparfait", code: "fr", lesson: "fr-u08-l2", h1: "Passé composé or imparfait? The scene and the action",
  title: "Passé Composé vs. Imparfait: Scene or Action | NOE", desc: "The imparfait paints the scene, the passé composé tells what happened. Signal words, verbs that change meaning, a story in dialogue and a quiz.",
  answer: `Use the ${fr("imparfait")} for the scene: weather, feelings, habits, what was going on. Use the ${fr("passé composé")} for what happened: ${fr("Il pleuvait quand je suis sorti.")} It was raining when I went out.`,
  body: `<h2>Side by side</h2>
${table(["Imparfait: the scene", "Passé composé: the action"], [["Je dormais…", "…quand le téléphone a sonné."], ["Il faisait beau…", "…alors on a pique-niqué."], ["J'étais fatigué…", "…donc je suis rentré."]].map((r) => r.map(fr)))}
<p>I was sleeping when the phone rang. The weather was nice, so we had a picnic. I was tired, so I went home.</p>
<h2>The English test</h2>
<ul><li>"Was doing," "used to do," "would do every week": ${fr("imparfait")}.</li><li>"And then what happened?": ${fr("passé composé")}.</li></ul>
<h2>Habit or one time</h2>
${table(["French", "English"], [["Le dimanche, on allait au marché.", "On Sundays, we used to go to the market."], ["Dimanche, on est allés au marché.", "On Sunday, we went to the market."]].map((r) => [fr(r[0]), r[1]]))}
<h2>Words that help</h2>
${table(["Often imparfait", "Often passé composé"], [["d'habitude (usually)", "un jour (one day)"], ["tous les jours (every day)", "hier (yesterday)"], ["quand j'étais petit (when I was little)", "tout à coup (suddenly)"], ["pendant que (while)", "une fois (once)"]].map((r) => r.map(fr)))}
<h2>Verbs that change meaning</h2>
${table(["Verb", "Imparfait", "Passé composé"], [["savoir", "je savais: I knew", "j'ai su: I found out"], ["connaître", "je connaissais: I knew", "j'ai connu: I met, got to know"], ["devoir", "je devais: I was supposed to", "j'ai dû: I had to, and I did"]].map((r) => [fr(r[0]), r[1], r[2]]))}`,
  slip: `A long time doesn't mean ${fr("imparfait")}. ${fr("J'ai habité dix ans à Boston")} is right, because the period is over and you're giving its length. Without the length, you're describing: ${fr("À cette époque, j'habitais à Boston.")}`,
  quiz: [["Quand j'étais petite, je ___ au foot.", ["jouais", "ai joué", "joue"], 0, "A childhood habit: imparfait."], ["Tout à coup, la lumière ___.", ["s'éteignait", "s'est éteinte", "s'éteint"], 1, "A sudden event: passé composé."], ["\"Je devais venir\" means:", ["I had to come, and I did", "I was supposed to come", "I want to come"], 1, "It often leads to a mais…"]],
  related: ["passe-compose-avoir-or-etre", "du-de-la-des", "preterite-vs-imperfect"] },

{ slug: "french-false-friends", code: "fr", lesson: "fr-u06-l4", h1: "French false friends: words that don't mean what you think",
  title: "French False Friends: Actuellement, Librairie… | NOE", desc: "Actuellement isn't actually, and une librairie isn't a library. The French false friends to know, what to say instead, and a dialogue to practice.",
  answer: `${fr("Actuellement")} means "right now." For "actually," say ${fr("en fait")}. French gave English thousands of words, so most look-alikes are safe, but this short list isn't.`,
  body: `<h2>The ones you'll meet first</h2>
${table(["French", "Means", "For the English word, say"], [["actuellement", "currently", "actually: en fait"], ["une librairie", "a bookstore", "library: une bibliothèque"], ["rester", "to stay", "to rest: se reposer"], ["assister à", "to attend", "to assist: aider"], ["la monnaie", "change, coins", "money: l'argent"], ["une location", "a rental", "location: un endroit"], ["une veste", "a jacket", "vest: un gilet"], ["un car", "a long-distance bus", "car: une voiture"], ["sensible", "sensitive", "sensible: raisonnable"], ["éventuellement", "possibly", "eventually: finalement"], ["une entrée", "a starter", "entrée (US): le plat principal"], ["un préservatif", "a condom", "preservative: un conservateur"]].map((r) => [fr(r[0]), r[1], r[2]]))}
<h2>See them in a sentence</h2>
<ul><li>${fr("Actuellement, je travaille à Lyon.")} Right now, I work in Lyon.</li><li>${fr("En fait, je n'aime pas le café.")} Actually, I don't like coffee.</li><li>${fr("Je reste à la maison ce soir.")} I'm staying home tonight.</li><li>${fr("Vous avez de la monnaie ?")} Do you have change?</li></ul>
<h2>Jour or journée?</h2>
<p>${fr("Un jour")} is a day you count: ${fr("trois jours")}. ${fr("Une journée")} is the day as you live it: ${fr("une bonne journée, toute la journée")}. That's why people wish you ${fr("bonne journée")} as you leave a store.</p>
<h2>The good news</h2>
<p>Long words in -tion, -ible and -able usually mean the same thing: ${fr("une réservation, possible, confortable")}. Say them with French sounds and you've gained hundreds of words.</p>`,
  slip: `The sneakiest is ${fr("éventuellement")}. If a colleague says ${fr("on peut éventuellement se voir lundi")}, that's a maybe, not a plan. Ask: ${fr("C'est sûr ?")}`,
  quiz: [["You want to say \"Actually, I'm American\":", ["Actuellement, je suis américain", "En fait, je suis américain", "Éventuellement, je suis américain"], 1, "Actuellement means right now."], ["To buy a novel, you go to:", ["une bibliothèque", "une librairie", "une location"], 1, "A bibliothèque lends books."], ["\"Je suis resté à la maison\" means:", ["I rested at home", "I stayed home", "I went home"], 1, "Rester is to stay."]],
  related: ["order-food-in-french", "cest-vs-il-est", "spanish-false-friends"] },

{ slug: "french-hotel-phrases", code: "fr", lesson: "fr-u09-l2", h1: "French phrases for your hotel",
  title: "French Hotel Phrases: Check In, Ask, Check Out | NOE", desc: "Check in, ask about breakfast and wifi, report a problem and check out in polite French. With the floor trap and a front-desk dialogue.",
  answer: `Start with ${fr("Bonjour")} or ${fr("Bonsoir")}, then ${fr("J'ai réservé au nom de")} and your last name: I have a reservation under… Use ${fr("vous")}, always.`,
  body: `<h2>Checking in</h2>
${table(["French", "English"], [["J'ai réservé une chambre au nom de Miller.", "I booked a room under the name Miller."], ["Vous avez une chambre libre pour ce soir ?", "Do you have a room for tonight?"], ["Une chambre double, pour deux nuits.", "A double room, for two nights."], ["Le petit-déjeuner est compris ?", "Is breakfast included?"], ["Quel est le code du wifi ?", "What's the wifi password?"], ["À quelle heure faut-il libérer la chambre ?", "What time is checkout?"]].map((r) => [fr(r[0]), r[1]]))}
<h2>Three ways to ask the same question</h2>
<ul><li><b>Everyday:</b> ${fr("Vous avez une chambre ?")} Just raise your voice at the end.</li><li><b>Neutral:</b> ${fr("Est-ce que vous avez une chambre ?")}</li><li><b>Formal:</b> ${fr("Avez-vous une chambre ?")}</li></ul>
<p>All three are fine at a hotel. The staff will often use the formal one, so learn to recognize it.</p>
<h2>When something's wrong</h2>
<ul><li>${fr("La douche ne marche pas.")} The shower doesn't work.</li><li>${fr("Il n'y a pas d'eau chaude.")} There's no hot water.</li><li>${fr("Il y a trop de bruit.")} It's too noisy.</li><li>${fr("Je peux changer de chambre ?")} Can I change rooms?</li></ul>
<h2>Which floor?</h2>
<p>Street level is ${fr("le rez-de-chaussée")}, often RC or 0 in the elevator. ${fr("Le premier étage")} is one floor up, what Americans call the second floor.</p>`,
  slip: `Don't open with your question. In France, ${fr("Bonjour")} comes first, even if you're in a hurry. Go straight to "Do you have a room?" and you may get a cool reply without knowing why.`,
  quiz: [["Your room is au deuxième étage. In American terms:", ["second floor", "third floor", "first floor"], 1, "The French don't count street level."], ["\"Le petit-déjeuner est-il compris ?\" asks if breakfast is:", ["understood", "included", "ready"], 1, "Compris can also mean understood, but not here."], ["The shower is broken:", ["La douche ne travaille pas", "La douche ne marche pas", "La douche n'est pas là"], 1, "Marcher also means to work, for machines."]],
  related: ["order-food-in-french", "french-pronunciation", "italian-hotel-phrases"] },
];
