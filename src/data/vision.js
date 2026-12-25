// Textes de la page Vision. L'anglais est une traduction du français.
// `key` : la phrase mise en grand, à sa place dans le texte.
export const vision = {
  fr: {
    title: 'La création est sûrement la compétence la plus importante de notre ère',
    intro: {
      text: 'Pendant longtemps, le rôle d’un développeur a été simple à résumer : servir d’interface entre une intention humaine et une machine. On traduisait un besoin, souvent flou, parfois mal compris, en instructions précises.',
      key: 'Ce modèle arrive à son terme.',
      after: 'Aujourd’hui, les machines savent déjà se parler entre elles, générer du code, optimiser des requêtes et automatiser une large part de l’exécution technique. Continuer à définir notre métier uniquement par la maîtrise de la syntaxe ou la vitesse de production n’a plus de sens. Optimiser des systèmes reste indispensable, mais ce n’est plus là que se joue la vraie différence.',
    },
    organic: {
      title: 'La valeur du travail organique',
      text: [
        'Un discours ambiant laisse croire que l’IA va balayer les créatifs, les directeurs artistiques et les métiers de conception. Je suis convaincu de l’inverse.',
        'Plus la production technique s’automatise et devient abondante, plus tout ce qui relève de l’échange d’humain à humain prend de la valeur. Un développeur a historiquement appris à parler à une machine ; un directeur artistique, un designer ou un expert métier parle directement à des humains. Ils manipulent du sens, de l’intention, de l’émotion et du contexte réel.',
      ],
      key: 'L’IA ne remplace pas cette création organique : elle en augmente la nécessité.',
      after: 'Sans vision créative forte et sans compréhension fine des usages, les systèmes les plus sophistiqués ne font que produire du bruit plus rapidement. En tant qu’ingénieurs, notre responsabilité n’est pas de concurrencer ces métiers, mais de nous en entourer, de les comprendre et de les valoriser.',
    },
    code: {
      title: 'Architecturer le code autour du métier, jamais l’inverse',
      text: [
        'Sur le plan strictement technique, ce changement déplace le centre de gravité vers l’architecture logicielle. Le véritable défi d’ingénierie aujourd’hui n’est plus d’écrire du code qui « tourne », mais de concevoir des systèmes capables de refléter fidèlement la réalité d’une organisation dans la durée.',
        'C’est précisément ce que permettent des approches comme :',
      ],
      items: [
        { name: 'La Clean Architecture', text: ', pour protéger les règles métier de l’obsolescence des frameworks, des bases de données ou des choix d’infrastructure.' },
        { name: 'Les Bounded Contexts', text: ', pour respecter le vocabulaire réel et les frontières naturelles de chaque équipe plutôt que d’imposer un modèle unique et rigide.' },
        { name: 'Les Vertical Slices', text: ', pour organiser le logiciel autour de fonctionnalités et de cas d’usage concrets, et non selon des couches techniques abstraites.' },
        { name: 'L’Event Sourcing', text: ', pour capturer l’histoire réelle des décisions métier plutôt que de se contenter d’écraser des lignes dans une base de données.' },
      ],
      key: 'Toutes ces pratiques répondent à une seule exigence : façonner le code autour du métier, et cesser de forcer les humains à tordre leurs habitudes pour s’adapter aux limites d’un outil informatique.',
      after: 'En pratique, je choisis selon la taille du projet. Sur les gros projets, j’ai un faible pour les Vertical Slices. Sur des projets plus simples, je préfère la Clean Architecture. Et quand un simple CRUD en MVC suffit, je ne vais pas chercher plus loin.',
    },
    people: {
      title: 'Les sciences humaines comme compétence technique',
      text: [
        'Pour bâtir ce type de systèmes, une solide culture technique ne suffit plus. Un ingénieur a aujourd’hui tout intérêt à développer une culture métier large et à s’ouvrir sérieusement aux sciences humaines et sociales. C’est presque un devoir.',
        'Avant de devenir développeur, j’ai fait une licence de psychologie à l’Université de Bordeaux, de 2019 à 2022. Cette expérience nourrit ma réflexion sur la sociologie et l’anthropologie, et je suis aussi très attiré par les travaux de Jung. Je pense réellement que l’approche par l’humain est une nécessité en 2026.',
      ],
      items: [
        { name: 'L’art, la culture et le design', text: ' aiguisent le regard : ils apprennent à distinguer un programme simplement fonctionnel d’un produit cohérent, lisible et juste.' },
        { name: 'La psychologie du travail', text: ' éclaire la charge cognitive, les frictions réelles et la manière dont un outil soulage ou épuise ceux qui l’utilisent huit heures par jour.' },
        { name: 'La sociologie et l’anthropologie', text: ' rappellent qu’un logiciel n’atterrit jamais dans le vide : il s’insère dans des dynamiques de groupe, des rituels implicites et des réalités de terrain souvent très éloignées de l’organigramme officiel.' },
      ],
      after: 'Comprendre comment les métiers fonctionnent vraiment, comment les gens prennent leurs décisions et ce dont ils ont besoin au quotidien n’est pas un bonus relationnel.',
      key: 'C’est la condition de base pour concevoir des algorithmes et des systèmes réellement utiles.',
    },
    end: [
      'L’écran et la machine ne sont que des médiums.',
      'Aujourd’hui, être un bon développeur ou un bon ingénieur demande avant tout d’être beaucoup plus proche de l’humain que de la machine.',
    ],
  },
  en: {
    title: 'Creating is surely the most important skill of our time',
    intro: {
      text: 'For a long time, a developer’s role was easy to sum up: act as the interface between human intention and a machine. We translated needs that were often vague, and sometimes misunderstood, into precise instructions.',
      key: 'That model is coming to an end.',
      after: 'Today, machines can already talk to each other, generate code, optimize queries and automate much of the technical execution. It no longer makes sense to keep defining our profession only by command of syntax or speed of output. Optimizing systems is still essential, but that is no longer where the real difference is made.',
    },
    organic: {
      title: 'The value of organic work',
      text: [
        'The prevailing narrative would have us believe that AI will sweep away creatives, art directors and the design professions. I am convinced of the opposite.',
        'The more automated and abundant technical production becomes, the more value there is in everything that relies on human-to-human exchange. Developers have historically learned to talk to machines; art directors, designers and domain experts talk directly to people. They work with meaning, intention, emotion and real-world context.',
      ],
      key: 'AI does not replace this organic creative work: it makes it all the more necessary.',
      after: 'Without a strong creative vision and a keen understanding of how people use things, even the most sophisticated systems only produce noise faster. Our responsibility as engineers is not to compete with these professionals, but to surround ourselves with them, understand them and value them.',
    },
    code: {
      title: 'Architecting code around the business, never the reverse',
      text: [
        'On a strictly technical level, this change shifts the center of gravity toward software architecture. The real engineering challenge today is no longer to write code that “runs,” but to design systems that can faithfully reflect the reality of an organization over time.',
        'This is precisely what approaches like these make possible:',
      ],
      items: [
        { name: 'Clean Architecture', text: ', to protect business rules from the obsolescence of frameworks, databases and infrastructure choices.' },
        { name: 'Bounded Contexts', text: ', to respect each team’s real vocabulary and natural boundaries rather than impose a single, rigid model.' },
        { name: 'Vertical Slices', text: ', to organize software around concrete features and use cases rather than abstract technical layers.' },
        { name: 'Event Sourcing', text: ', to capture the real history of business decisions rather than simply overwrite rows in a database.' },
      ],
      key: 'All these practices come down to one requirement: shape the code around the business, and stop forcing people to bend their habits to fit the limits of a software tool.',
      after: 'In practice, I choose based on the size of the project. On large projects, I have a soft spot for Vertical Slices. On simpler ones, I prefer Clean Architecture. And when a simple CRUD app in MVC is enough, I look no further.',
    },
    people: {
      title: 'The humanities and social sciences as a technical skill',
      text: [
        'Solid technical knowledge is no longer enough to build this kind of system. Today, engineers have every reason to develop broad business knowledge and to take a serious interest in the humanities and social sciences. It is almost a duty.',
        'Before becoming a developer, I studied psychology at the University of Bordeaux from 2019 to 2022, where I earned my bachelor’s degree. That experience feeds my thinking on sociology and anthropology, and I am also strongly drawn to the work of Carl Jung. I truly believe that a human-centered approach is a necessity in 2026.',
      ],
      items: [
        { name: 'Art, culture and design', text: ' sharpen the eye: they teach us to tell a merely functional program from a product that is coherent, clear and well judged.' },
        { name: 'The psychology of work', text: ' sheds light on cognitive load, real friction and the way a tool supports or exhausts the people who use it eight hours a day.' },
        { name: 'Sociology and anthropology', text: ' remind us that software never lands in a vacuum: it becomes part of group dynamics, unspoken rituals and realities on the ground that are often far removed from the official org chart.' },
      ],
      after: 'Understanding how each profession really works, how people make decisions and what they need day to day is not a soft-skills bonus.',
      key: 'It is the basic requirement for designing algorithms and systems that are truly useful.',
    },
    end: [
      'The screen and the machine are only a medium.',
      'Today, being a good developer or a good engineer means, above all, being much closer to people than to the machine.',
    ],
  },
}

// Le texte dans l'ordre de lecture, pour les robots (llms-full.txt).
export function visionText({ title, intro, organic, code, people, end }) {
  const list = items => items.map(({ name, text }) => `- ${name}${text}`).join('\n')
  return [
    `## ${title}`, intro.text, intro.key, intro.after,
    `### ${organic.title}`, ...organic.text, `${organic.key} ${organic.after}`,
    `### ${code.title}`, ...code.text, list(code.items), code.key, code.after,
    `### ${people.title}`, ...people.text, list(people.items), `${people.after} ${people.key}`,
    end.join(' '),
  ].join('\n\n')
}
