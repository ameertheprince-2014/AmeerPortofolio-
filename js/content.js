// Editorial copy and project media. Project information is stored locally.
export const login = '';
export const github = '';
export const email = 'ameertheprince34@gmail.com';
export const technologies = [
  ['javascript','JavaScript'], ['typescript','TypeScript'], ['react','React'], ['html5','HTML'],
  ['css3','CSS'], ['git','Git'], ['vitejs','Vite'], ['threejs','Three.js'], ['tensorflow','TensorFlow.js']
];
export const builds = [
  {
    id:'astraforge', repo:'AstraForge', name:'AstraForge', category:'Space', cover:'astraforge.jpg',
    alt:'An astronaut looking back at Earth from the Moon', tools:'TypeScript, React, Next.js',
    title:'What does Earth look like from the Moon?',
    line:'Explore eight planets, then make one of your own.',
    body:'I built a digital observatory that starts on the lunar surface. Scroll to watch Earth rise, pause the solar system to compare orbits, or open the field notes to see what astronauts left behind.',
    tip:'Pick Neptune in the solar system, then switch back to Earth. The change in distance is easier to grasp when you can see both orbits.'
  },
  {
    id:'atlasia', repo:'Atlasia', name:'Atlasia', category:'Learning', cover:'atlasia.jpg',
    alt:'Himeji Castle in Japan, one of the landmarks in Atlasia', tools:'HTML, CSS, JavaScript',
    title:'A journey through Asia, one landmark at a time.',
    line:'The opening duel follows your scroll. Then the map takes over.',
    body:'Atlasia is my interactive guide to the history of China, India and Japan. I paired a scroll-controlled opening sequence with a map so you can move from the story to the places behind it.',
    tip:'Move the scroll wheel slowly through the opening sequence. Reverse direction to see the same gesture from another angle.'
  },
  {
    id:'fluxora', repo:'FLUXORA', name:'Fluxora', category:'Learning', cover:'fluxora.webp',
    alt:'The orange visor from the Fluxora homepage', tools:'JavaScript, React, Vite',
    title:'One century of technology, side by side.',
    line:'Trace the devices we use today back to their earliest versions.',
    body:'In Fluxora you can follow a breakthrough from the first prototype to the version in your pocket. I built several ways into the same story, through a timeline, the people involved and the companies that put the ideas to work.',
    tip:'Start with Then & Now. Compare one device across two eras before opening its place on the timeline.'
  },
  {
    id:'agripulse', repo:'AgriPulse', name:'AgriPulse', category:'Data', cover:'agripulse.jpg',
    alt:'Sunlight over rows of crops', tools:'Earth observation, maps, AI',
    title:'What should grow here next?',
    line:'A tool for comparing crops against local growing conditions.',
    body:'AgriPulse brings weather, soil and water data together to help plan the next growing season. The map gives each observation a place, so a grower can compare crop options for a specific field.',
    tip:'Try two different locations. Look at how the conditions change before comparing the suggested crops.'
  },
  {
    id:'royal', repo:'ROYAL', name:'Royal', category:'Tools', cover:'royal.webp',
    alt:'The sunlit sky from Royal’s workspace', tools:'JavaScript, CSS, HTML',
    title:'A workspace for the day, from notes to code.',
    line:'Plan a task, sketch an idea and test a snippet in the same tab.',
    body:'I built Royal to keep my everyday tools together. A planner, a drawing pad and a code studio share one dashboard. Guest mode lets you try the tools before you decide whether to create an account.',
    tip:'Open the guest workspace and try Notes & Drawing. Guest work stays in that browser, so download anything you want to keep.'
  },
  {
    id:'codeverse', repo:'CodeVerse-', name:'CodeVerse', category:'Data', cover:'codeverse.jpg',
    alt:'A three-dimensional city built from a codebase', tools:'TypeScript, Three.js',
    title:'I turned a codebase into a city.',
    line:'Every file gets a building. Every folder gets a neighborhood.',
    body:'CodeVerse is a different way to read a codebase. The explorer draws a skyline from a repository’s structure. You can move through the districts, pick a building and follow it back to the file it represents.',
    tip:'Try a repository you know well. See if the part you work on most is the part that stands out from a distance.'
  },
  {
    id:'peellab', repo:'Peel-Lab', name:'PeelLab', category:'Data', cover:'peellab.jpg',
    alt:'Yellow banana peels for the PeelLab color experiment', tools:'JavaScript, TensorFlow.js, HTML',
    title:'Can a camera tell how ripe a banana is?',
    line:'A science fair experiment with light, color and computer vision.',
    body:'I made PeelLab to investigate how the outside of a banana changes as it ripens. The app measures colors in a photo and lets you compare them with what you can see for yourself.',
    tip:'Photograph the same banana in daylight and under a warm lamp. A change in the result is a clue about the limits of using color alone.'
  },
  {
    id:'opcode', repo:'OpCode', name:'OpCode', category:'Learning', cover:'opcode.jpg',
    alt:'Source code in an editor', tools:'HTML, CSS, JavaScript',
    title:'Change a line. Run it. See what happens.',
    line:'A browser playground for exploring programming languages.',
    body:'I learn by changing working code. OpCode puts the examples, editor, compiler and quizzes within reach of each other. You can test a prediction while the original example is still fresh in your mind.',
    tip:'Open the Fibonacci example. Change the input by one, predict the next result, then run it.'
  },
  {
    id:'launchkit', repo:'LaunchKit', name:'LaunchKit', category:'Tools', cover:'launchkit.webp',
    alt:'The dark LaunchKit interface and template previews', tools:'TypeScript, React, Vite',
    title:'A better starting point for a new website.',
    line:'Try layouts, test color palettes and save combinations you like.',
    body:'LaunchKit is a library of templates, prompts and themes for web projects. I wanted to be able to try a few different directions without rebuilding the same page each time I chose a new palette.',
    tip:'Open the Theme Lab and try two palettes on the same layout. Pay attention to which button catches your eye first.'
  },
  {
    id:'lithosphere', repo:'lithosphere-DAIS', name:'Lithosphere', category:'Learning', cover:'lithosphere.jpg',
    alt:'A rocky peak rising above the clouds', tools:'HTML, CSS, JavaScript',
    title:'An interactive geology lesson in Arabic and English.',
    line:'Explore the layers of Earth, from its crust to its inner core.',
    body:'I built Lithosphere for school. A 3D Earth model connects the layers beneath our feet with the rocks we can see on the surface. The lesson includes examples from Saudi Arabia and a quiz to check your understanding.',
    tip:'Choose the guided path for the full lesson, or go straight to the 3D model and work inward from the crust.'
  }
];
export const notes = [
  {
    id:'code-city', project:'codeverse', image:'city.jpg', topic:'Visualization',
    title:'How I turned a file tree into a skyline',
    intro:'A file tree tells me where a file lives. I wanted to see the whole neighborhood.',
    paragraphs:[
      'When I open a repository for the first time, I usually have two questions. Where does the project start? And which folders do most of the work? A list is great for answering the first question if I already know the name to look for.',
      'In CodeVerse, I gave each folder its own district and each file a building. From a distance, the blocks give me a rough picture of how the project is organized. Up close, I can pick one building and inspect the file.',
      'There’s a catch. A large district can be a collection of tiny assets. A single file can contain the logic for an entire feature. I use the skyline to decide where to look first. I still open the code to find out what matters.'
    ]
  },
  {
    id:'lunar-scale', project:'astraforge', image:'moonwalk.webp', topic:'Interaction',
    title:'Why AstraForge starts on the Moon',
    intro:'Before I put eight planets on screen, I wanted one person standing still.',
    paragraphs:[
      'A diagram of the solar system is useful for comparing orbits. But it took me a while to work out how to make distance feel real on a laptop screen.',
      'The opening of AstraForge has three reference points. The astronaut gives you a familiar sense of size. The lunar surface gives you somewhere to stand. And the planet hanging overhead is the place you normally stand on.',
      'That’s why the first interaction is a scroll. You decide how long to stay in that view before moving on to the numbers, models and field notes.'
    ]
  },
  {
    id:'peel-color', project:'peellab', image:'peellab.jpg', topic:'Experiments',
    title:'One banana, two photos, different results',
    intro:'A simple way to test a computer vision project is to change the light.',
    paragraphs:[
      'A camera records light reflected from the peel. If the light has a yellow cast, a green patch can look much closer to yellow in the image. That makes ripeness a surprisingly tricky question to ask of a single photograph.',
      'Here’s a quick test for PeelLab. Keep the banana, the camera angle and the background the same. Take one picture by a window and another under a warm light. Compare the colors the app reads from the two images.',
      'The banana didn’t ripen between those shots. Any difference is a reminder to control the lighting before comparing photos from different days.'
    ]
  }
];
