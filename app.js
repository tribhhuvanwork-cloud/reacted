(function () {
  const storageKey = 'obsidian-notes-articles';
  const starterArticles = [
    {
      "id": "attention-economy",
      "title": "Mapping Particle collisions",
      "label": "PSYCHOLOGY / 2026",
      "description": "A brief skimming of the first part of the article from Caltech , \"Caltech simulation maps on particle collisions on a quantum computer \"",
      "image": "mapping-particle-collisions-cover.png",
      "imagePosition": "50% 50%"
    },
    {
      "id": "deep-sea",
      "title": "A map of the deep sea",
      "label": "OCEANOGRAPHY / 2025",
      "description": "How new imaging tools are changing what we know about the ecosystems that exist beneath the reach of sunlight.",
      "image": ""
    },
    {
      "id": "long-view",
      "title": "Learning to think in decades",
      "label": "CULTURE / 2026",
      "description": "Notes on patience, compounding, and the unusual clarity that arrives when we stop optimizing for the immediate moment.",
      "image": ""
    }
  ];
  const starterPages = {
    "attention-economy": [
      {
        "id": "attention-economy-page-1",
        "elements": [
          {
            "type": "line",
            "value": "",
            "x": 8,
            "y": 420
          },
          {
            "type": "text",
            "value": "Link to article :\u00a0",
            "x": 4.745928338762215,
            "y": 375
          },
          {
            "type": "text",
            "value": "https://quantumzeitgeist.com/quantum-computer-caltechsimulation-mapsparticle/#:~:text=This%20article%20is%20based%20on%20a%20story,impacts%20that%20convert%20kinetic%20energy%20into%20matter.\u00a0",
            "x": 30.964169381107492,
            "y": 372,
            "fontSize": 10,
            "width": 320,
            "height": 78
          }
        ],
        "base": true
      },
      {
        "id": "attention-economy-page-2",
        "elements": [
          {
            "type": "text",
            "value": "To understand the original article , we need to know what is inelastic particle collisions are . The Particle acceleration is an isolated system so any forces form the outside world like air or friction are not inside the accelerator. That makes it It is an enclosed Vacuum. And in the accelerator two particles are going to collide with each other.",
            "x": 5.8827361563517915,
            "y": 36,
            "font": "DM Mono",
            "color": "#c9a978",
            "width": 298,
            "height": 455
          },
          {
            "type": "text",
            "value": "In this the total momentum of each particle will remain the same before and after the collision,\u00a0Linear momentum P = mv (P initial of both objects combined = P final of both objects combined)Particle 1 P1 = m1(V1) Particle 2 P2 = m2(v2)P1 + P2 before collision = P1 + P2 after collision\u00a0",
            "x": 63.700325732899024,
            "y": 34,
            "width": 203,
            "height": 552,
            "color": "#c9a978",
            "fontSize": 17
          },
          {
            "type": "text",
            "value": "But It is not just that as the separate Kinetic energies of both particles changes\u00a0P1 after collision changed its mass , and changed its velocity\u00a0P2 after collision also changed its mass , and changed its velocity\u00a0",
            "x": 6.371335504885993,
            "y": 443,
            "color": "#c9a978",
            "width": 295,
            "height": 256
          },
          {
            "type": "text",
            "value": "In elastic particle collisions is when the total mechanical energy of the entire system stays the same but the total kinetic energy of the entire system changes normally by decreasing\u00a0",
            "x": 58.97719869706841,
            "y": 459,
            "fontSize": 19,
            "font": "Georgia",
            "color": "#7f9bad",
            "width": 239,
            "height": 259
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-3",
        "elements": [
          {
            "type": "text",
            "value": "Internal excitation is when a particle absorbs energy from the surrounding system and converts that energy to itself by changing itself to a higher state(a different type of particle).\u00a0",
            "x": 3.1172638436482085,
            "y": 25,
            "color": "#7f9bad",
            "width": 292,
            "height": 291,
            "font": "Georgia",
            "fontSize": 21
          },
          {
            "type": "line",
            "value": "",
            "x": 1,
            "y": 328
          },
          {
            "type": "text",
            "value": "Like form the collision of the two particles because of the conservation of energy, The total energy of the system remains the same without increasing or decreasing. But the amount in each particle changes by increasing or decreasing after the collision.\u00a0",
            "x": 60.28013029315961,
            "y": 22,
            "color": "#c9a978",
            "width": 231,
            "height": 306
          },
          {
            "type": "image",
            "value": "mapping-particle-collisions-p3.jpg",
            "x": 3.768729641693811,
            "y": 361,
            "width": 574,
            "height": 337
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-4",
        "elements": [
          {
            "type": "text",
            "value": "What is a qubit",
            "x": 2.462540716612378,
            "y": 36,
            "fontSize": 39,
            "font": "Libre Baskerville",
            "width": 320,
            "height": 118,
            "color": "#9ba79c"
          },
          {
            "type": "text",
            "value": "A qubit is a tiny electrical circuit that is most widely used for building a qubit that is frozen to absolute zero , and basically is an artificial atom that can exist between 1 and 0 when it isn\u2019t measured .\u00a0There are also different other ways that qubits are made , like from ions from elements and neutral atoms and a photon of light .Many labs study quantum computing with qubits like\u00a0Fermi Lab at Illinois , Berkeley lab at California , Brookhaven national laboratory in New York , plus some more .\u00a0",
            "x": 2.9511400651465807,
            "y": 111,
            "color": "#c9a978",
            "width": 289,
            "height": 554
          },
          {
            "type": "text",
            "value": "So a qubit is basically measured in a sphere called the Bloch sphere\u00a0And the north pole is 0 while the south pole is 1 , This allows the gates to measure and change the values of the 0 and 1 and It is an entire 180 degree turn.\u00a0If there is a 90 degree turn on the qubit it turns into a 50/50 superposition  where the value for the qubit is 50 percent 0 and\u00a050 percent 1 .\u00a0",
            "x": 55.557003257328994,
            "y": 112,
            "width": 257,
            "height": 524,
            "color": "#c9a978"
          },
          {
            "type": "text",
            "value": "There are much more information on the qubit , and as you go through it and understand it . It will start to make more sense but at the begging the assumptions you make on understanding the qubit will be wrong but the more you get , the more you will understand.",
            "x": 2.625407166123777,
            "y": 570,
            "font": "Georgia",
            "color": "#7f9bad",
            "width": 315,
            "height": 132,
            "fontSize": 13
          },
          {
            "type": "image",
            "value": "mapping-particle-collisions-p4.jpg",
            "x": 56.85993485342019,
            "y": 481,
            "width": 248,
            "height": 218
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-5",
        "elements": [
          {
            "type": "text",
            "value": "Quantum Entanglement?",
            "x": 23.309446254071663,
            "y": 18,
            "fontSize": 26,
            "width": 320,
            "height": 57,
            "font": "Arial",
            "color": "#9ba79c"
          },
          {
            "type": "text",
            "value": "So lets say you have  2 clocks ,\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Clock A : Starts at 11 and is clockwise\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Clock B : Starts at 5 and is counterclockwise.\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 And lets say for now they are untangled\u00a0If you have the answer for one clock and ask it is it clockwise or not , and the clock says it is\u00a0The answer for one clock will not prove the answer for the other , There won't be any correlation or any similarities between them both\u00a0But when they are entangled",
            "x": 46.439739413680776,
            "y": 102,
            "font": "Arial",
            "color": "#c9a978"
          },
          {
            "type": "text",
            "value": "One clock's answer will prove what the other clock's answer is .The researchers do the entanglement by freezing two qubits , then with one qubit they make its value turn into a superposition .\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 They leave the other blank . Then they use a tiny microwave pulse at the exact time a specific value is there in the first qubit . They make sure the exact second that is right when the waves of each qubit will have a direct correlation to each other .\u00a0",
            "x": 2.1368078175895766,
            "y": 100,
            "fontSize": 18,
            "width": 257,
            "height": 531,
            "color": "#c9a978"
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-6",
        "elements": [
          {
            "type": "text",
            "value": "Quantum Logic Gates",
            "x": 19.889250814332247,
            "y": 25,
            "fontSize": 30,
            "font": "DM Sans",
            "color": "#9ba79c"
          },
          {
            "type": "text",
            "value": "As for now a quantum logic gate is\u00a0 many types of logic statements that\u00a0 change the qubit if a certain\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 requirement is met .\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0Ex : If the clock is quarter clockwise it\u00a0 will turn the qubit into a 1 , A CNOT gate is when a qubit value is 1 then it turns to 0\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Only has 1 if and 1 then\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 But there are many more types like the\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0\u00a0\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0\u00a0",
            "x": 1.6514657980456027,
            "y": 137,
            "fontSize": 17,
            "color": "#c9a978"
          },
          {
            "type": "text",
            "value": "Pauli gate\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Hadamard gate\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Where it just applies an equal\u00a0 superposition for the qubit\u00a0 \u00a0 \u00a0 \u00a0 between 1 and 0\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Phase rotation gates\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0\u00a0",
            "x": 56.371335504886,
            "y": 137,
            "color": "#c9a978"
          },
          {
            "type": "text",
            "value": "\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 Where it just rotes the qubit state by a certain degree\u00a0Some of these Gates aren\u2019t a different type of do this when that happens it mostly just a command that can be added to change the qubit in a certain way . Like a piece of code .",
            "x": 55.2312703583062,
            "y": 430,
            "fontSize": 16,
            "color": "#c9a978"
          },
          {
            "type": "image",
            "value": "mapping-particle-collisions-p6.jpg",
            "x": 3.6026058631921822,
            "y": 524,
            "width": 301,
            "height": 153
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-7",
        "elements": [
          {
            "type": "text",
            "value": "The rest of the article\u00a0",
            "x": 21.680781758957654,
            "y": 19,
            "color": "#b99494",
            "fontSize": 30,
            "font": "Georgia"
          },
          {
            "type": "text",
            "value": "Representing the inelastic conditions of particle collisions is hard on the quantum computer. The team found a different way to essentially map it out. By using the fundamentals from quantum teleporting  from the information of the q-bits , to construct the simulation\u2019s starting conditions  on the quantum computer.",
            "x": 3.9283387622149832,
            "y": 108,
            "font": "DM Mono",
            "color": "#9ba79c",
            "width": 201,
            "height": 600
          },
          {
            "type": "text",
            "value": "They broke through their limitations by allowing the entanglement of multiple qubits to distribute across multiple instead of one\u00a0",
            "x": 39.43322475570032,
            "y": 108,
            "font": "DM Mono",
            "color": "#9ba79c"
          },
          {
            "type": "text",
            "value": "As this is just a summarization of the actual article it doesn\u2019t use all the in-depth words which are used in the article to be easier to understand. Which could be more underwhelming for most people as the science in this field is more interesting in others because you don\u2019t quite understand anything at first and are just reading words to read words . But once you start to understand it the words you understood would pop up more and more so It is easier to digest.",
            "x": 39.59609120521173,
            "y": 258,
            "font": "DM Mono",
            "fontSize": 16,
            "color": "#9ba79c"
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-8",
        "elements": [
          {
            "type": "text",
            "value": "To continue on with the article .\u00a0Because of the modeling of these inelastic particle collisions on the quantum computers through the use of quantum teleportation principles in the beginning of the work . Helps bridge new pathways for understanding ways to understand new paths in quantum mechanics or just the nature of physics.",
            "x": 3.2768729641693812,
            "y": 22,
            "font": "DM Mono",
            "color": "#9ba79c",
            "width": 220,
            "height": 546
          },
          {
            "type": "text",
            "value": "After the use of the simulation , researchers found new signatures of a heavier particle during the impact. (This happens during the impact because of internal excitation in a particle which can rapidly get excited and turn into a new particle, which quickly decay or turn into a different particle, where the high energy inelastic collisions turns from energy into mass  ) , Even though there was noise within the quantum hardware. According to other researchers , the future will delve more deeply into the evolution of colliding particles , as they hold much more uncertainty that we don\u2019t know yet .",
            "x": 41.22475570032574,
            "y": 21,
            "font": "DM Mono",
            "color": "#9ba79c"
          },
          {
            "type": "image",
            "value": "mapping-particle-collisions-p8.jpg",
            "x": 5.231270358306189,
            "y": 589,
            "width": 147,
            "height": 165
          }
        ],
        "base": false
      },
      {
        "id": "attention-economy-page-9",
        "elements": [
          {
            "type": "text",
            "value": "The simulation that was used in the research was having multiple qubits that were entangled rather than just 2 . Researchers harnessed quantum teleportation to make the beginning of the understanding for the simulation  with the principles . To be able to transfer the information without actually moving the qubits. This was a major key step in modeling high-energy collisions in physics.",
            "x": 1,
            "y": 100,
            "font": "DM Mono",
            "color": "#9ba79c",
            "width": 237,
            "height": 683
          },
          {
            "type": "text",
            "value": "The simulation in the quantum computer used a total of 104 qubits, and through 5500  logic gates. Which was a high achievement for this sort of type of quantum simulation . This path is a requirement to have improvements into quantum simulations of this kind. From learning from past improvements as this is just a new field of study . The teams work which were brought to life through images that were shown, focuses more on the inelastic part of particle collisions that other things .\u00a0",
            "x": 43.99348534201954,
            "y": 106,
            "font": "DM Mono",
            "color": "#9ba79c",
            "width": 305,
            "height": 673
          }
        ],
        "base": false
      }
    ]
  };

  function getArticles() {
    try {
      const savedArticles = JSON.parse(localStorage.getItem(storageKey));
      if (!Array.isArray(savedArticles) || !savedArticles.length) return starterArticles;
      return [...starterArticles.filter((starter) => !savedArticles.some((saved) => saved.id === starter.id)), ...savedArticles];
    } catch (error) { return starterArticles; }
  }
  function saveArticles(articles) { localStorage.setItem(storageKey, JSON.stringify(articles)); }
  function escapeHtml(value) { return String(value).replace(/[&<>'"]/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[char])); }
  const starterSkillFolders = [
    { id: 'write-clearer-notes', title: 'Write clearer notes', description: 'Turn a page of highlights into one sentence that says what changed in your thinking.', color: '#9ba79c' },
    { id: 'read-primary-sources', title: 'Read primary sources', description: 'Start with the abstract, map the method, then challenge the conclusion.', color: '#c9a978' },
    { id: 'explain-complex-ideas', title: 'Explain complex ideas', description: 'Use one analogy, one diagram, and one honest sentence about what remains uncertain.', color: '#7f9bad' }
  ];
  const skillFoldersKey = 'reacted-skill-folders';
  const skillFolderOverridesKey = 'reacted-skill-folder-overrides';
  const getSkillFolderOverrides = () => {
    try { return JSON.parse(localStorage.getItem(skillFolderOverridesKey)) || {}; } catch (error) { return {}; }
  };
  const getSkillFolders = () => {
    const overrides = getSkillFolderOverrides();
    try { return [...starterSkillFolders.map((folder) => ({ ...folder, ...(overrides[folder.id] || {}) })), ...(JSON.parse(localStorage.getItem(skillFoldersKey)) || [])]; } catch (error) { return starterSkillFolders.map((folder) => ({ ...folder, ...(overrides[folder.id] || {}) })); }
  };
  const saveSkillFolder = (folder) => {
    let folders = [];
    try { folders = JSON.parse(localStorage.getItem(skillFoldersKey)) || []; } catch (error) {}
    localStorage.setItem(skillFoldersKey, JSON.stringify([...folders, folder]));
  };
  const updateSkillFolder = (folder) => {
    if (starterSkillFolders.some((item) => item.id === folder.id)) {
      const overrides = getSkillFolderOverrides();
      overrides[folder.id] = { title: folder.title, color: folder.color };
      localStorage.setItem(skillFolderOverridesKey, JSON.stringify(overrides));
      return;
    }
    let folders = [];
    try { folders = JSON.parse(localStorage.getItem(skillFoldersKey)) || []; } catch (error) {}
    localStorage.setItem(skillFoldersKey, JSON.stringify(folders.map((item) => item.id === folder.id ? { ...item, title: folder.title, color: folder.color } : item)));
  };

  const grid = document.getElementById('article-grid');
  if (grid) {
    const empty = document.getElementById('empty-state');
    function renderArticles() {
      const articles = getArticles();
      grid.innerHTML = articles.map((article, index) => `<article class="article-card" data-article-id="${escapeHtml(article.id)}"><a class="article-open-area" href="article.html?id=${encodeURIComponent(article.id)}"><span class="article-open-button">OPEN ARTICLE ↗</span><div class="article-image ${article.image ? '' : 'placeholder-image'}" ${article.image ? `style="background-image:url('${article.image}');background-position:${article.imagePosition || '50% 50%'}"` : ''}></div><div class="article-copy"><p class="card-label">${escapeHtml(article.label || 'RESEARCH NOTE')}</p><h3 class="article-inline-title">${escapeHtml(article.title)}</h3><p class="article-inline-summary">${escapeHtml(article.description)}</p><span class="read-link">OPEN FULL NOTE ↗</span></div><span class="card-number">01 / 0${index + 1}</span><span class="article-edit-hint">HOVER TO EDIT TITLE + SUMMARY</span></a><label class="article-image-edit" for="image-edit-${escapeHtml(article.id)}">CHANGE IMAGE<input class="article-image-input" id="image-edit-${escapeHtml(article.id)}" type="file" accept="image/*" data-article-id="${escapeHtml(article.id)}"></label><button class="article-image-delete" type="button" data-article-id="${escapeHtml(article.id)}">DELETE IMAGE</button></article>`).join('');
      const cropDialog = document.getElementById('crop-dialog');
      const cropStage = document.getElementById('crop-stage');
      const cropImage = document.getElementById('crop-image');
      const cropFrame = document.getElementById('crop-frame');
      const confirmCrop = document.getElementById('confirm-crop');
      let cropArticleId = ''; let cropSource = null; let cropScale = 1; let cropImageLeft = 0; let cropImageTop = 0; let cropImageWidth = 0; let cropImageHeight = 0; let cropSquare = 0; let cropSquareLeft = 0; let cropSquareTop = 0; let cropLocked = false;
      const openCropper = (imageData, articleId) => {
        if (!document.body.classList.contains('admin-mode')) return;
        cropArticleId = articleId; cropSource = new Image(); cropSource.onload = () => {
          const side = cropStage.clientWidth; cropScale = Math.max(side / cropSource.naturalWidth, side / cropSource.naturalHeight); cropImageWidth = cropSource.naturalWidth * cropScale; cropImageHeight = cropSource.naturalHeight * cropScale; cropImageLeft = (side - cropImageWidth) / 2; cropImageTop = (side - cropImageHeight) / 2; cropSquare = Math.round(side * .75); cropSquareLeft = Math.round((side - cropSquare) / 2); cropSquareTop = cropSquareLeft; cropImage.style.backgroundImage = `url('${imageData}')`; cropImage.style.width = `${cropImageWidth}px`; cropImage.style.height = `${cropImageHeight}px`; cropImage.style.left = `${cropImageLeft}px`; cropImage.style.top = `${cropImageTop}px`; cropFrame.style.width = `${cropSquare}px`; cropFrame.style.height = `${cropSquare}px`; cropFrame.style.left = `${cropSquareLeft}px`; cropFrame.style.top = `${cropSquareTop}px`; cropLocked = false; cropFrame.classList.remove('locked'); confirmCrop.disabled = true; cropDialog.showModal();
        }; cropSource.src = imageData;
      };
      grid.querySelectorAll('.article-image').forEach((image) => image.addEventListener('pointerdown', (event) => {
        if (!document.body.classList.contains('admin-mode') || !image.style.backgroundImage) return;
        event.preventDefault(); event.stopPropagation(); image.setPointerCapture(event.pointerId);
        const articleId = image.closest('.article-card').dataset.articleId; const startX = event.clientX; const startY = event.clientY; const current = getArticles().find((item) => item.id === articleId); const startPosition = (current.imagePosition || '50% 50%').split(' ').map((value) => parseFloat(value)); const move = (moveEvent) => { const x = Math.max(0, Math.min(100, startPosition[0] + ((moveEvent.clientX - startX) / image.clientWidth) * 100)); const y = Math.max(0, Math.min(100, startPosition[1] + ((moveEvent.clientY - startY) / image.clientHeight) * 100)); image.style.backgroundPosition = `${x}% ${y}%`; }; const finish = () => { const position = image.style.backgroundPosition.split(' '); const updated = getArticles(); const article = updated.find((item) => item.id === articleId); if (article) { article.imagePosition = position.join(' '); saveArticles(updated); } image.removeEventListener('pointermove', move); image.removeEventListener('pointerup', finish); }; image.addEventListener('pointermove', move); image.addEventListener('pointerup', finish);
      }));
      grid.querySelectorAll('.article-image-input').forEach((input) => input.addEventListener('change', (event) => { const file = event.target.files[0]; if (!file) return; const temporaryUrl = URL.createObjectURL(file); const source = new Image(); source.onload = () => { const scale = Math.min(1, 1600 / Math.max(source.naturalWidth, source.naturalHeight)); const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(source.naturalWidth * scale)); canvas.height = Math.max(1, Math.round(source.naturalHeight * scale)); canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height); const updated = getArticles(); const article = updated.find((item) => item.id === input.dataset.articleId); if (!article) return; article.image = canvas.toDataURL('image/jpeg', .84); article.imagePosition = '50% 50%'; saveArticles(updated); renderArticles(); URL.revokeObjectURL(temporaryUrl); }; source.src = temporaryUrl; }));
      grid.querySelectorAll('.article-image-delete').forEach((button) => button.addEventListener('click', (event) => { event.preventDefault(); event.stopPropagation(); if (!document.body.classList.contains('admin-mode')) return; const updated = getArticles(); const article = updated.find((item) => item.id === button.dataset.articleId); if (!article) return; article.image = ''; article.imagePosition = '50% 50%'; saveArticles(updated); renderArticles(); }));
      cropFrame.onpointerdown = (event) => { if (cropLocked) return; event.preventDefault(); cropFrame.setPointerCapture(event.pointerId); const startX = event.clientX; const startY = event.clientY; const initialX = cropSquareLeft; const initialY = cropSquareTop; const side = cropStage.clientWidth; const move = (moveEvent) => { cropSquareLeft = Math.max(0, Math.min(side - cropSquare, initialX + moveEvent.clientX - startX)); cropSquareTop = Math.max(0, Math.min(side - cropSquare, initialY + moveEvent.clientY - startY)); cropFrame.style.left = `${cropSquareLeft}px`; cropFrame.style.top = `${cropSquareTop}px`; }; const finish = () => { cropFrame.removeEventListener('pointermove', move); cropFrame.removeEventListener('pointerup', finish); }; cropFrame.addEventListener('pointermove', move); cropFrame.addEventListener('pointerup', finish); };
      cropFrame.ondblclick = () => { cropLocked = true; cropFrame.classList.add('locked'); confirmCrop.disabled = false; };
      confirmCrop.onclick = () => { if (!cropLocked) return; const sourceX = Math.max(0, (cropSquareLeft - cropImageLeft) / cropScale); const sourceY = Math.max(0, (cropSquareTop - cropImageTop) / cropScale); const sourceSide = cropSquare / cropScale; const canvas = document.createElement('canvas'); canvas.width = 900; canvas.height = 900; canvas.getContext('2d').drawImage(cropSource, sourceX, sourceY, sourceSide, sourceSide, 0, 0, 900, 900); const updated = getArticles(); const article = updated.find((item) => item.id === cropArticleId); if (article) { article.image = canvas.toDataURL('image/jpeg', .9); saveArticles(updated); renderArticles(); } cropDialog.close(); };
      document.getElementById('cancel-crop').onclick = () => cropDialog.close();
      empty.hidden = articles.length > 0;
    }
    renderArticles();

    const dialog = document.getElementById('article-dialog');
    document.getElementById('open-form').addEventListener('click', () => dialog.showModal());
    document.getElementById('article-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const title = document.getElementById('article-title').value.trim();
      const label = document.getElementById('article-label').value.trim();
      const description = document.getElementById('article-description').value.trim();
      const file = document.getElementById('article-image').files[0];
      const finish = (image) => {
        const id = `${Date.now()}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
        saveArticles([...getArticles(), { id, title, label: label || 'RESEARCH NOTE', description, image: image || '' }]);
        renderArticles(); document.getElementById('article-form').reset(); dialog.close();
      };
      if (file) { const reader = new FileReader(); reader.onload = () => finish(reader.result); reader.readAsDataURL(file); } else finish('');
    });
  }

  document.querySelectorAll('.tab').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => { item.classList.toggle('active', item === tab); item.setAttribute('aria-selected', item === tab); });
    document.querySelectorAll('.tab-panel').forEach((panel) => { panel.hidden = panel.id !== tab.dataset.tab; panel.classList.toggle('active', panel.id === tab.dataset.tab); });
  }));

    const skillFolders = document.getElementById('skill-folders');
  if (skillFolders) {
    const skillHeading = document.getElementById('skills-heading-row');
    const skillPage = document.getElementById('skill-folder-page');
    const skillAdminRail = document.getElementById('skill-folder-admin-rail');
    const skillTabs = document.getElementById('skill-folder-tabs');
    const skillAddTab = document.getElementById('skill-add-tab');
    const skillAddText = document.getElementById('skill-add-text');
    const skillAddImage = document.getElementById('skill-add-image');
    const skillBackgroundSelect = document.getElementById('skill-background-select');
    const skillBackgroundShapes = document.getElementById('skill-background-shapes');
    const skillShapeControls = document.getElementById('skill-shape-controls');
    const skillShapeSelect = document.getElementById('skill-shape-select');
    const skillAnimationSelect = document.getElementById('skill-animation-select');
    skillAdminRail.insertBefore(skillShapeControls, document.getElementById('skill-text-controls'));
    const skillTextCanvas = document.getElementById('skill-tab-canvas');
    const skillPanViewport = document.getElementById('skill-pan-viewport');
    const skillZoomOut = document.getElementById('skill-zoom-out');
    const skillZoomIn = document.getElementById('skill-zoom-in');
    const skillZoomValue = document.getElementById('skill-zoom-value');
    const skillZoomControls = document.getElementById('skill-zoom-controls');
    const skillTextControls = document.getElementById('skill-text-controls');
    const skillTextColor = document.getElementById('skill-text-color');
    const skillTextFont = document.getElementById('skill-text-font');
    const skillTextSize = document.getElementById('skill-text-size');
    const skillTextSizeValue = document.getElementById('skill-text-size-value');
    const skillImageControls = document.getElementById('skill-image-controls');
    const skillImageWidth = document.getElementById('skill-image-width');
    const skillImageHeight = document.getElementById('skill-image-height');
    const skillImageWidthValue = document.getElementById('skill-image-width-value');
    const skillImageHeightValue = document.getElementById('skill-image-height-value');
    const skillTabDialog = document.getElementById('skill-tab-dialog');
    const skillTabForm = document.getElementById('skill-tab-form');
    const skillTabColor = document.getElementById('skill-tab-color');
    const skillProgress = document.getElementById('skills-progress');
    const skillDialog = document.getElementById('skill-dialog');
    const skillForm = document.getElementById('skill-form');
    const skillMenu = document.getElementById('skill-folder-menu');
    const skillMenuColor = document.getElementById('skill-folder-menu-color');
    const skillMenuName = document.getElementById('skill-folder-menu-name');
    const skillTabMenu = document.getElementById('skill-tab-menu');
    const skillTabMenuColor = document.getElementById('skill-tab-menu-color');
    let editingSkillFolderId = '';
    let editingSkillTabId = '';
    let activeSkillFolderId = '';
    let activeSkillTabId = '';
    let selectedSkillText = null;
    let selectedSkillTextElement = null;
    let selectedSkillTextRange = null;
    let selectedSkillImage = null;
    let selectedSkillImageElement = null;
    let skillPanX = 0;
    let skillPanY = 0;
    let skillZoom = 1;
    const skillBackgroundKey = 'reacted-skill-background';
    const getSkillBackground = () => localStorage.getItem(skillBackgroundKey) || '#0d0e0f';
    const applySkillBackground = () => { skillPage.style.background = getSkillBackground(); skillBackgroundSelect.value = getSkillBackground(); };
    const skillShapeKey = 'reacted-skill-shape';
    const skillAnimationKey = 'reacted-skill-animation';
    const renderSkillBackgroundShapes = () => {
      const shape = localStorage.getItem(skillShapeKey) || 'none';
      const animation = localStorage.getItem(skillAnimationKey) || 'none';
      skillShapeSelect.value = shape;
      skillAnimationSelect.value = animation;
      if (shape === 'none') { skillBackgroundShapes.innerHTML = ''; return; }
      skillBackgroundShapes.innerHTML = Array.from({ length: 18 }, (_, index) => {
        const size = 70 + ((index * 37) % 125);
        const left = (index * 47 + 8) % 100;
        const top = (index * 61 + 4) % 100;
        const delay = -((index * 1.7) % 12).toFixed(2);
        return `<span class="skill-background-shape shape-${shape} shape-animation-${animation}" style="left:${left}%;top:${top}%;width:${size}px;height:${size}px;animation-delay:${delay}s"></span>`;
      }).join('');
    };
    const closeSkillMenu = () => { skillMenu.hidden = true; editingSkillFolderId = ''; };
    const closeSkillTabMenu = () => { skillTabMenu.hidden = true; editingSkillTabId = ''; };
    const rgbToHex = (value) => {
      const parts = value.match(/\d+/g);
      return parts && parts.length >= 3 ? `#${parts.slice(0, 3).map((part) => Number(part).toString(16).padStart(2, '0')).join('')}` : '#ecece8';
    };
    const wrapSelectedSkillText = (range, color, fontFamily) => {
      const wrapper = document.createElement('span');
      wrapper.style.color = color;
      wrapper.style.fontFamily = fontFamily;
      wrapper.appendChild(range.extractContents());
      range.insertNode(wrapper);
      return wrapper;
    };
    const updateSkillTextControls = (selection) => {
      if (!document.body.classList.contains('admin-mode') || !selection || selection.isCollapsed || !selection.anchorNode || !selection.focusNode) return;
      const anchorElement = selection.anchorNode.nodeType === 1 ? selection.anchorNode : selection.anchorNode.parentElement;
      const focusElement = selection.focusNode.nodeType === 1 ? selection.focusNode : selection.focusNode.parentElement;
      const textElement = anchorElement && anchorElement.closest ? anchorElement.closest('.skill-tab-text') : null;
      if (!textElement || !focusElement || !textElement.contains(focusElement)) return;
      const item = getSkillText().find((candidate) => candidate.id === textElement.dataset.skillTextId);
      if (!item) return;
      selectedSkillText = item;
      selectedSkillTextElement = textElement;
      selectedSkillTextRange = selection.getRangeAt(0).cloneRange();
      const selectionNode = selection.anchorNode.nodeType === 1 ? selection.anchorNode : selection.anchorNode.parentElement;
      const selectionStyle = selectionNode ? window.getComputedStyle(selectionNode) : null;
      skillTextColor.value = selectionStyle ? rgbToHex(selectionStyle.color) : (item.color || '#ecece8');
      const matchingFont = selectionStyle && [...skillTextFont.options].find((option) => selectionStyle.fontFamily.toLowerCase().includes(option.value.toLowerCase()));
      skillTextFont.value = matchingFont ? matchingFont.value : (item.fontFamily || 'Baloo 2');
      skillTextControls.hidden = false;
      skillImageControls.hidden = true;
      document.querySelectorAll('.skill-tab-text.is-selected').forEach((text) => text.classList.remove('is-selected'));
      textElement.classList.add('is-selected');
    };
    const applySkillTextStyle = (property, value) => {
      if (!selectedSkillText || !selectedSkillTextElement || !selectedSkillTextRange) return;
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(selectedSkillTextRange);
      const wrapper = wrapSelectedSkillText(selectedSkillTextRange, property === 'color' ? value : skillTextColor.value, property === 'fontFamily' ? value : skillTextFont.value);
      const updatedRange = document.createRange();
      updatedRange.selectNodeContents(wrapper);
      selection.removeAllRanges();
      selection.addRange(updatedRange);
      selectedSkillTextRange = updatedRange.cloneRange();
      const items = getSkillText();
      const current = items.find((item) => item.id === selectedSkillText.id);
      if (current) { current.html = selectedSkillTextElement.innerHTML; current.value = selectedSkillTextElement.textContent; saveSkillText(items); }
    };
    const skillTabsKey = (folderId) => `reacted-skill-folder-tabs-${folderId}`;
    const getSkillTabs = (folderId) => {
      try { return JSON.parse(localStorage.getItem(skillTabsKey(folderId))) || []; } catch (error) { return []; }
    };
    const skillTextKey = (folderId, tabId) => `reacted-skill-tab-text-${folderId}-${tabId}`;
    const skillImageKey = (folderId, tabId) => `reacted-skill-tab-images-${folderId}-${tabId}`;
    const getSkillText = () => {
      if (!activeSkillFolderId || !activeSkillTabId) return [];
      try { return JSON.parse(localStorage.getItem(skillTextKey(activeSkillFolderId, activeSkillTabId))) || []; } catch (error) { return []; }
    };
    const saveSkillText = (items) => localStorage.setItem(skillTextKey(activeSkillFolderId, activeSkillTabId), JSON.stringify(items));
    const getSkillImages = () => {
      if (!activeSkillFolderId || !activeSkillTabId) return [];
      try { return JSON.parse(localStorage.getItem(skillImageKey(activeSkillFolderId, activeSkillTabId))) || []; } catch (error) { return []; }
    };
    const saveSkillImages = (items) => localStorage.setItem(skillImageKey(activeSkillFolderId, activeSkillTabId), JSON.stringify(items));
    const applySkillPan = () => { skillTextCanvas.style.transform = `translate3d(${skillPanX}px, ${skillPanY}px, 0) scale(${skillZoom})`; skillZoomValue.textContent = `${Math.round(skillZoom * 100)}%`; };
    const setSkillZoom = (nextZoom, centerX = window.innerWidth / 2, centerY = window.innerHeight / 2) => {
      const clampedZoom = Math.max(.2, Math.min(4, nextZoom));
      const worldX = (centerX - skillPanX) / skillZoom;
      const worldY = (centerY - skillPanY) / skillZoom;
      skillZoom = clampedZoom;
      skillPanX = centerX - worldX * skillZoom;
      skillPanY = centerY - worldY * skillZoom;
      applySkillPan();
    };
    skillPanViewport.addEventListener('pointerdown', (event) => {
      if (event.target !== skillPanViewport && event.target !== skillTextCanvas) return;
      event.preventDefault();
      skillPanViewport.setPointerCapture(event.pointerId);
      const startX = event.clientX; const startY = event.clientY; const initialX = skillPanX; const initialY = skillPanY;
      const move = (moveEvent) => { moveEvent.preventDefault(); skillPanX = initialX + moveEvent.clientX - startX; skillPanY = initialY + moveEvent.clientY - startY; applySkillPan(); };
      const finish = () => { skillPanViewport.removeEventListener('pointermove', move); skillPanViewport.removeEventListener('pointerup', finish); skillPanViewport.removeEventListener('pointercancel', finish); };
      skillPanViewport.addEventListener('pointermove', move); skillPanViewport.addEventListener('pointerup', finish); skillPanViewport.addEventListener('pointercancel', finish);
    });
    skillPanViewport.addEventListener('wheel', (event) => { event.preventDefault(); setSkillZoom(skillZoom * (event.deltaY < 0 ? 1.1 : .9), event.clientX, event.clientY); }, { passive: false });
    skillZoomIn.addEventListener('click', () => setSkillZoom(skillZoom * 1.2));
    skillZoomOut.addEventListener('click', () => setSkillZoom(skillZoom / 1.2));
    skillBackgroundSelect.addEventListener('change', (event) => { if (!document.body.classList.contains('admin-mode')) return; localStorage.setItem(skillBackgroundKey, event.target.value); applySkillBackground(); });
    skillShapeSelect.addEventListener('change', (event) => { if (!document.body.classList.contains('admin-mode')) return; localStorage.setItem(skillShapeKey, event.target.value); renderSkillBackgroundShapes(); });
    skillAnimationSelect.addEventListener('change', (event) => { if (!document.body.classList.contains('admin-mode')) return; localStorage.setItem(skillAnimationKey, event.target.value); renderSkillBackgroundShapes(); });
    const selectSkillText = (item, element) => {
      selectedSkillText = item;
      selectedSkillTextElement = element;
      selectedSkillImage = null;
      selectedSkillImageElement = null;
      skillImageControls.hidden = true;
      skillTextControls.hidden = false;
      skillImageControls.hidden = true;
      skillTextSize.value = item.fontSize || 24;
      skillTextSizeValue.textContent = `${item.fontSize || 24} px`;
      document.querySelectorAll('.skill-tab-text.is-selected').forEach((text) => text.classList.remove('is-selected'));
      element.classList.add('is-selected');
    };
    const renderSkillText = () => {
      selectedSkillText = null;
      selectedSkillTextElement = null;
      skillTextControls.hidden = true;
      skillImageControls.hidden = true;
      skillTextCanvas.innerHTML = `${getSkillText().map((item) => `<div class="skill-tab-text" data-skill-text-id="${escapeHtml(item.id)}" style="left:${Number(item.x) || 40}px;top:${Number(item.y) || 120}px;font-size:${Number(item.fontSize) || 24}px;color:${escapeHtml(item.color || '#ecece8')};width:${Number(item.width) || 260}px;${item.height ? `height:${Number(item.height)}px;` : ''}">${item.html || escapeHtml(item.value || 'Write here')}</div>`).join('')}${getSkillImages().map((item) => `<img class="skill-tab-image" data-skill-image-id="${escapeHtml(item.id)}" src="${escapeHtml(item.value)}" alt="" style="left:${Number(item.x) || 40}px;top:${Number(item.y) || 300}px;width:${Number(item.width) || 280}px;height:${Number(item.height) || 200}px">`).join('')}`;
      const items = getSkillText();
      skillTextCanvas.querySelectorAll('.skill-tab-text').forEach((element) => {
        const item = items.find((candidate) => candidate.id === element.dataset.skillTextId);
        if (!item) return;
        if (document.body.classList.contains('admin-mode')) {
          element.contentEditable = 'true';
          element.addEventListener('input', () => { item.value = element.textContent; item.html = element.innerHTML; saveSkillText(items); });
          element.addEventListener('paste', (event) => { event.preventDefault(); document.execCommand('insertText', false, event.clipboardData.getData('text/plain')); item.value = element.textContent; item.html = element.innerHTML; saveSkillText(items); });
          element.addEventListener('keydown', (event) => {
            if ((event.key !== 'Backspace' && event.key !== 'Delete') || element.textContent.trim() !== '') return;
            event.preventDefault();
            const textIndex = items.indexOf(item);
            if (textIndex > -1) items.splice(textIndex, 1);
            saveSkillText(items);
            selectedSkillText = null;
            selectedSkillTextElement = null;
            skillTextControls.hidden = true;
            renderSkillText();
          });
          element.addEventListener('click', () => selectSkillText(item, element));
          element.addEventListener('pointerdown', (event) => {
            if (event.offsetX > element.clientWidth - 20 && event.offsetY > element.clientHeight - 20) {
              const finishResize = () => { item.width = element.offsetWidth; item.height = element.offsetHeight; saveSkillText(items); element.removeEventListener('pointerup', finishResize); };
              element.addEventListener('pointerup', finishResize);
              return;
            }
            const startX = event.clientX; const startY = event.clientY; const startLeft = Number(item.x) || 40; const startTop = Number(item.y) || 120; const rect = skillTextCanvas.getBoundingClientRect(); let dragging = false;
            const move = (moveEvent) => {
              if (!dragging && Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
              if (!dragging) { dragging = true; element.setPointerCapture(event.pointerId); }
              moveEvent.preventDefault();
              item.x = Math.max(0, startLeft + moveEvent.clientX - startX);
              item.y = Math.max(0, startTop + moveEvent.clientY - startY);
              element.style.left = `${item.x}px`; element.style.top = `${item.y}px`;
            };
            const finish = () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerup', finish); if (dragging) saveSkillText(items); };
            element.addEventListener('pointermove', move); element.addEventListener('pointerup', finish);
          });
        }
      });
      const imageItems = getSkillImages();
      skillTextCanvas.querySelectorAll('.skill-tab-image').forEach((element) => {
        const item = imageItems.find((candidate) => candidate.id === element.dataset.skillImageId);
        if (!item || !document.body.classList.contains('admin-mode')) return;
        element.tabIndex = 0;
        element.addEventListener('click', () => {
          selectedSkillImage = item;
          selectedSkillImageElement = element;
          selectedSkillText = null;
          selectedSkillTextElement = null;
          skillTextControls.hidden = true;
          skillImageControls.hidden = false;
          skillImageWidth.max = Math.max(Number(skillImageWidth.max), (item.width || element.offsetWidth) * 2);
          skillImageHeight.max = Math.max(Number(skillImageHeight.max), (item.height || element.offsetHeight) * 2);
          skillImageWidth.value = item.width || element.offsetWidth;
          skillImageHeight.value = item.height || element.offsetHeight;
          skillImageWidthValue.textContent = `${item.width || element.offsetWidth} px`;
          skillImageHeightValue.textContent = `${item.height || element.offsetHeight} px`;
          element.focus();
        });
        element.addEventListener('keydown', (event) => {
          if ((event.key !== 'Backspace' && event.key !== 'Delete') || selectedSkillImage !== item) return;
          event.preventDefault();
          const imageIndex = imageItems.indexOf(item);
          if (imageIndex > -1) imageItems.splice(imageIndex, 1);
          saveSkillImages(imageItems);
          selectedSkillImage = null;
          selectedSkillImageElement = null;
          renderSkillText();
        });
        element.addEventListener('pointerdown', (event) => {
          const startX = event.clientX; const startY = event.clientY; const startLeft = Number(item.x) || 40; const startTop = Number(item.y) || 300; let dragging = false;
          const move = (moveEvent) => {
            if (!dragging && Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
            if (!dragging) { dragging = true; element.setPointerCapture(event.pointerId); }
            moveEvent.preventDefault();
            item.x = Math.max(0, startLeft + moveEvent.clientX - startX); item.y = Math.max(0, startTop + moveEvent.clientY - startY);
            element.style.left = `${item.x}px`; element.style.top = `${item.y}px`;
          };
          const finish = () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerup', finish); if (dragging) saveSkillImages(imageItems); };
          element.addEventListener('pointermove', move); element.addEventListener('pointerup', finish);
        });
      });
    };
    const renderSkillTabs = () => {
      const tabs = getSkillTabs(activeSkillFolderId);
      if (activeSkillTabId && !tabs.some((tab) => tab.id === activeSkillTabId)) activeSkillTabId = tabs[0] ? tabs[0].id : '';
      if (!activeSkillTabId && tabs[0]) activeSkillTabId = tabs[0].id;
      skillTabs.innerHTML = tabs.map((tab, index) => `<button class="skill-folder-tab" type="button" data-skill-tab-id="${escapeHtml(tab.id)}" style="--tab-color:${escapeHtml(tab.color || '#c6d0da')}"><span>tab ${index + 1}</span></button>`).join('');
      skillTabs.hidden = tabs.length === 0;
      skillTabs.querySelectorAll('.skill-folder-tab').forEach((tabButton) => {
        if (tabButton.dataset.skillTabId === activeSkillTabId) tabButton.classList.add('active');
        tabButton.addEventListener('click', () => { activeSkillTabId = tabButton.dataset.skillTabId; renderSkillTabs(); renderSkillText(); });
      });
      skillTabs.querySelectorAll('.skill-folder-tab').forEach((tabButton) => tabButton.addEventListener('contextmenu', (event) => {
        if (!document.body.classList.contains('admin-mode')) return;
        event.preventDefault();
        const tab = tabs.find((item) => item.id === tabButton.dataset.skillTabId);
        if (!tab) return;
        editingSkillTabId = tab.id;
        skillTabMenuColor.value = tab.color || '#c6d0da';
        skillTabMenu.hidden = false;
        skillTabMenu.style.left = `${Math.min(event.clientX, window.innerWidth - skillTabMenu.offsetWidth - 12)}px`;
        skillTabMenu.style.top = `${Math.min(event.clientY, window.innerHeight - skillTabMenu.offsetHeight - 12)}px`;
      }));
    };
    const renderSkillFolders = () => {
      const folders = getSkillFolders();
      skillProgress.textContent = `${folders.length} practices / active`;
      skillFolders.innerHTML = folders.map((folder) => `<button class="skill-folder" type="button" data-skill-folder-id="${escapeHtml(folder.id)}" style="--folder-color:${escapeHtml(folder.color || '#9ba79c')}"><span class="skill-folder-icon" aria-hidden="true"></span><span class="skill-folder-title">${escapeHtml(folder.title)}</span></button>`).join('');
      skillFolders.querySelectorAll('.skill-folder').forEach((folderButton) => {
        folderButton.addEventListener('click', () => {
          const folder = folders.find((item) => item.id === folderButton.dataset.skillFolderId);
          if (!folder) return;
          activeSkillFolderId = folder.id;
          activeSkillTabId = '';
          skillPanX = 0; skillPanY = 0; skillZoom = 1; applySkillPan();
          applySkillBackground();
          skillPage.style.setProperty('--folder-color', folder.color || '#9ba79c');
          document.body.classList.add('skill-folder-open');
          skillHeading.hidden = true;
          skillFolders.hidden = true;
          skillAdminRail.hidden = !document.body.classList.contains('admin-mode');
          skillShapeControls.hidden = !document.body.classList.contains('admin-mode');
          skillZoomControls.hidden = !document.body.classList.contains('admin-mode');
          renderSkillTabs();
          renderSkillText();
          renderSkillBackgroundShapes();
          skillPage.hidden = false;
        });
        folderButton.addEventListener('contextmenu', (event) => {
          if (!document.body.classList.contains('admin-mode')) return;
          event.preventDefault();
          const folder = folders.find((item) => item.id === folderButton.dataset.skillFolderId);
          if (!folder) return;
          editingSkillFolderId = folder.id;
          skillMenuColor.value = folder.color || '#9ba79c';
          skillMenuName.value = folder.title;
          skillMenu.hidden = false;
          skillMenu.style.left = `${Math.min(event.clientX, window.innerWidth - skillMenu.offsetWidth - 12)}px`;
          skillMenu.style.top = `${Math.min(event.clientY, window.innerHeight - skillMenu.offsetHeight - 12)}px`;
        });
      });
    };
    document.getElementById('skill-folder-back').addEventListener('click', () => { document.body.classList.remove('skill-folder-open'); closeSkillTabMenu(); activeSkillFolderId = ''; activeSkillTabId = ''; skillPanX = 0; skillPanY = 0; skillZoom = 1; applySkillPan(); selectedSkillText = null; selectedSkillTextElement = null; selectedSkillImage = null; selectedSkillImageElement = null; skillTextControls.hidden = true; skillImageControls.hidden = true; skillShapeControls.hidden = true; skillZoomControls.hidden = true; skillTextCanvas.innerHTML = ''; skillBackgroundShapes.innerHTML = ''; skillAdminRail.hidden = true; skillTabs.hidden = true; skillPage.hidden = true; skillFolders.hidden = false; skillHeading.hidden = false; });
    skillAddTab.addEventListener('click', () => {
      if (!document.body.classList.contains('admin-mode') || !activeSkillFolderId) return;
      skillTabForm.reset();
      skillTabColor.value = '#c6d0da';
      skillTabDialog.showModal();
    });
    skillTabForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!document.body.classList.contains('admin-mode') || !activeSkillFolderId) return;
      const tabs = getSkillTabs(activeSkillFolderId);
      const newTab = { id: `${Date.now()}-${tabs.length + 1}`, color: skillTabColor.value };
      tabs.push(newTab);
      localStorage.setItem(skillTabsKey(activeSkillFolderId), JSON.stringify(tabs));
      activeSkillTabId = newTab.id;
      skillTabDialog.close();
      renderSkillTabs();
      renderSkillText();
    });
    skillAddText.addEventListener('click', () => {
      if (!document.body.classList.contains('admin-mode') || !activeSkillFolderId || !activeSkillTabId) return;
      const items = getSkillText();
      const item = { id: `${Date.now()}-${items.length + 1}`, value: 'Write here', x: 40, y: 120, fontSize: 24, width: 260, height: 60 };
      items.push(item);
      saveSkillText(items);
      renderSkillText();
      const element = skillTextCanvas.querySelector(`[data-skill-text-id="${item.id}"]`);
      if (element) { selectSkillText(item, element); element.focus(); }
    });
    skillTextSize.addEventListener('input', (event) => {
      if (!selectedSkillText || !selectedSkillTextElement) return;
      const fontSize = Number(event.target.value);
      selectedSkillText.fontSize = fontSize;
      selectedSkillTextElement.style.fontSize = `${fontSize}px`;
      skillTextSizeValue.textContent = `${fontSize} px`;
      const items = getSkillText();
      const current = items.find((item) => item.id === selectedSkillText.id);
      if (current) { current.fontSize = fontSize; saveSkillText(items); }
    });
    skillTextColor.addEventListener('input', (event) => applySkillTextStyle('color', event.target.value));
    skillTextFont.addEventListener('change', (event) => applySkillTextStyle('fontFamily', event.target.value));
    skillImageWidth.addEventListener('input', (event) => { if (!selectedSkillImage || !selectedSkillImageElement) return; selectedSkillImage.width = Math.max(20, Number(event.target.value) || 20); if (selectedSkillImage.width >= Number(skillImageWidth.max)) skillImageWidth.max = String(Number(skillImageWidth.max) * 2); selectedSkillImageElement.style.width = `${selectedSkillImage.width}px`; skillImageWidthValue.textContent = `${selectedSkillImage.width} px`; saveSkillImages(getSkillImages()); });
    skillImageHeight.addEventListener('input', (event) => { if (!selectedSkillImage || !selectedSkillImageElement) return; selectedSkillImage.height = Math.max(20, Number(event.target.value) || 20); if (selectedSkillImage.height >= Number(skillImageHeight.max)) skillImageHeight.max = String(Number(skillImageHeight.max) * 2); selectedSkillImageElement.style.height = `${selectedSkillImage.height}px`; skillImageHeightValue.textContent = `${selectedSkillImage.height} px`; saveSkillImages(getSkillImages()); });
    document.getElementById('skill-folder-menu-cancel').addEventListener('click', closeSkillMenu);
    document.getElementById('skill-folder-menu-save').addEventListener('click', () => {
      if (!document.body.classList.contains('admin-mode') || !editingSkillFolderId) return;
      const title = skillMenuName.value.trim();
      if (!title) return;
      const folder = getSkillFolders().find((item) => item.id === editingSkillFolderId);
      if (!folder) return;
      updateSkillFolder({ ...folder, title, color: skillMenuColor.value });
      closeSkillMenu();
      renderSkillFolders();
    });
    document.getElementById('skill-tab-menu-cancel').addEventListener('click', closeSkillTabMenu);
    document.getElementById('skill-tab-menu-save').addEventListener('click', () => {
      if (!document.body.classList.contains('admin-mode') || !activeSkillFolderId || !editingSkillTabId) return;
      const tabs = getSkillTabs(activeSkillFolderId).map((tab) => tab.id === editingSkillTabId ? { ...tab, color: skillTabMenuColor.value } : tab);
      localStorage.setItem(skillTabsKey(activeSkillFolderId), JSON.stringify(tabs));
      closeSkillTabMenu();
      renderSkillTabs();
    });
    document.getElementById('skill-tab-menu-delete').addEventListener('click', () => {
      if (!document.body.classList.contains('admin-mode') || !activeSkillFolderId || !editingSkillTabId) return;
      if (!window.confirm('Delete this tab and its contents?')) return;
      const tabs = getSkillTabs(activeSkillFolderId).filter((tab) => tab.id !== editingSkillTabId);
      localStorage.setItem(skillTabsKey(activeSkillFolderId), JSON.stringify(tabs));
      localStorage.removeItem(skillTextKey(activeSkillFolderId, editingSkillTabId));
      localStorage.removeItem(skillImageKey(activeSkillFolderId, editingSkillTabId));
      closeSkillTabMenu();
      activeSkillTabId = tabs[0] ? tabs[0].id : '';
      renderSkillTabs();
      renderSkillText();
    });
    skillAddImage.addEventListener('change', (event) => {
      if (!document.body.classList.contains('admin-mode') || !activeSkillFolderId || !activeSkillTabId) return;
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const source = new Image();
        source.onload = () => {
          const scale = Math.min(1, 1400 / Math.max(source.naturalWidth, source.naturalHeight));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(source.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(source.naturalHeight * scale));
          canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
          const images = getSkillImages();
          images.push({ id: `${Date.now()}-${images.length + 1}`, value: canvas.toDataURL('image/jpeg', .84), x: 40, y: 300, width: 280, height: 200 });
          saveSkillImages(images);
          skillAddImage.value = '';
          renderSkillText();
        };
        source.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
    document.addEventListener('selectionchange', () => updateSkillTextControls(window.getSelection()));
    document.addEventListener('click', (event) => {
      if (!skillMenu.hidden && !skillMenu.contains(event.target)) closeSkillMenu();
      if (!skillTabMenu.hidden && !skillTabMenu.contains(event.target)) closeSkillTabMenu();
    });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeSkillMenu(); closeSkillTabMenu(); } });
    document.getElementById('add-skill-folder').addEventListener('click', () => { if (document.body.classList.contains('admin-mode')) skillDialog.showModal(); });
    skillForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!document.body.classList.contains('admin-mode')) return;
      const title = document.getElementById('skill-title').value.trim();
      const description = document.getElementById('skill-description').value.trim();
      if (!title || !description) return;
      saveSkillFolder({ id: `${Date.now()}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`, title, description, color: document.getElementById('skill-color').value });
      skillForm.reset();
      document.getElementById('skill-color').value = '#9ba79c';
      skillDialog.close();
      renderSkillFolders();
    });
    renderSkillFolders();
  }

  const detail = document.getElementById('article-detail');
  if (detail) {
    const id = new URLSearchParams(window.location.search).get('id');
    const article = getArticles().find((item) => item.id === id);
    if (!article) { detail.innerHTML = '<div class="missing"><p class="eyebrow">404 / NOTE NOT FOUND</p><h1>This page is still unwritten.</h1><a class="button" href="index.html">Return to archive</a></div>'; return; }
    const detailContent = `<section class="detail-hero"><p class="eyebrow">${escapeHtml(article.label || 'RESEARCH NOTE')}</p><h1>${escapeHtml(article.title)}</h1><p class="detail-meta">PERSONAL ARCHIVE · ${new Date().getFullYear()}</p></section>${article.image ? `<img class="detail-image" src="${article.image}" alt="">` : ''}<hr class="detail-rule"><div class="detail-content">${escapeHtml(article.description)}</div>`;
    const previewMode = new URLSearchParams(window.location.search).get('preview') === '1';
    const wireBackButtons = (root) => root.querySelectorAll('.page-back-button').forEach((button) => button.addEventListener('click', () => { window.location.href = 'index.html?return=1'; }));
    const pagesKey = `reacted-pages-${article.id}`;
    const publicPages = () => {
      let savedPages = [];
      try { const storedPages = JSON.parse(localStorage.getItem(pagesKey)); savedPages = Array.isArray(storedPages) && storedPages.length ? storedPages : (starterPages[article.id] || []); } catch (error) { savedPages = starterPages[article.id] || []; }
      if (!savedPages.length) return detailContent;
      return `<section class="detail-canvas detail-public-canvas">${savedPages.map((page, pageIndex) => `<section class="detail-page-section" data-page-section="${pageIndex}">${pageIndex > 0 ? '<button class="page-back-button" type="button">← Back to main page</button>' : ''}${page.base ? detailContent : ''}${(page.elements || []).map((item) => item.type === 'image' ? `<img class="page-element is-image" style="left:${Number(item.x) || 0}%;top:${Number(item.y) || 0}px;${item.width ? `width:${Number(item.width)}px;` : ''}${item.height ? `height:${Number(item.height)}px;` : ''}" src="${escapeHtml(item.value)}" alt="">` : item.type === 'line' ? `<div class="page-element is-line" style="top:${Number(item.y) || 0}px"></div>` : `<div class="page-element is-text" style="left:${Number(item.x) || 0}%;top:${Number(item.y) || 0}px;font-family:${escapeHtml(item.font || 'DM Sans')};font-size:${Number(item.fontSize) || 17}px;font-weight:${item.bold ? '700' : '400'};color:${escapeHtml(item.color || '#ecece8')};${item.width ? `width:${Number(item.width)}px;` : ''}${item.height ? `height:${Number(item.height)}px;` : ''}">${escapeHtml(item.value || '')}</div>`).join('')}</section>`).join('')}</section>`;
    };
    const setupReaderTools = (root) => {
      const canvas = root.querySelector('.detail-public-canvas'); const notesPanel = root.querySelector('.reader-notes-panel'); const notesInput = root.querySelector('.reader-notes-input'); const userKey = sessionStorage.getItem('reacted-current-user') || 'reader'; const notesKey = `reacted-reader-notes-${userKey}-${article.id}`;
      notesInput.value = localStorage.getItem(notesKey) || '';
      root.querySelector('.reader-add-notes').addEventListener('click', () => { notesPanel.hidden = !notesPanel.hidden; if (!notesPanel.hidden) notesInput.focus(); });
      root.querySelector('.reader-save-notes').addEventListener('click', () => { localStorage.setItem(notesKey, notesInput.value); root.querySelector('.reader-note-status').textContent = 'Saved locally'; });
      root.querySelector('.reader-highlight').addEventListener('click', () => { const selection = window.getSelection(); if (!selection || selection.isCollapsed || !canvas.contains(selection.anchorNode)) return; document.execCommand('backColor', false, '#756744'); selection.removeAllRanges(); });
      const voiceButton = root.querySelector('.reader-voice'); let speaking = false;
      voiceButton.addEventListener('click', () => { if (!('speechSynthesis' in window)) return; if (speaking) { window.speechSynthesis.cancel(); speaking = false; voiceButton.textContent = '▶ Voice over'; return; } const speech = new SpeechSynthesisUtterance(canvas.innerText); speech.rate = .82; speech.onend = () => { speaking = false; voiceButton.textContent = '▶ Voice over'; }; speaking = true; voiceButton.textContent = '■ Stop voice over'; window.speechSynthesis.cancel(); window.speechSynthesis.speak(speech); });
    };
    const readerSidebar = '<aside class="reader-sidebar"><p class="eyebrow">READER TOOLS</p><h3>Make it yours.</h3><p>These tools change only your personal reading view.</p><button class="button reader-tool reader-add-notes" type="button">+ Add notes</button><div class="reader-notes-panel" hidden><textarea class="reader-notes-input" placeholder="Write a private note..."></textarea><button class="button reader-save-notes" type="button">Save note</button><small class="reader-note-status">Private to you</small></div><button class="button reader-tool reader-highlight" type="button">Highlight selection</button><button class="button reader-tool reader-voice" type="button">▶ Voice over</button></aside>';
    if (previewMode || sessionStorage.getItem('reacted-admin-session') !== 'true') { detail.innerHTML = `<div class="reader-layout">${readerSidebar}${publicPages()}</div>`; wireBackButtons(detail); setupReaderTools(detail); }
    else {
      detail.innerHTML = `<div class="detail-editor-layout"><aside class="detail-sidebar"><p class="eyebrow">PAGE BUILDER</p><h3>Build this note.</h3><p>Pages continue vertically. Scroll to read the complete article.</p><div class="page-list" id="page-list"></div><button class="button detail-tool add-page-button" id="add-page" type="button">+ Add another page</button><button class="button detail-tool" id="preview-page" type="button">↗ Preview as user</button><button class="button detail-tool" id="add-page-text" type="button">+ Add text</button><button class="button detail-tool" id="add-page-line" type="button">+ Add line</button><label class="button detail-tool detail-drop" for="page-image-input">+ Add image<input id="page-image-input" type="file" accept="image/*" hidden></label><p class="detail-save-note">● Saving live · unlimited pages</p></aside><section class="detail-canvas" id="detail-canvas"></section><aside class="type-toolbar" id="type-toolbar" hidden><button class="toolbar-close" id="close-type-toolbar" type="button">×</button><p class="eyebrow">TEXT STYLE</p><h3>Shape your text.</h3><label>Font<select id="text-font"><option value="DM Sans">DM Sans</option><option value="Libre Baskerville">Libre Baskerville</option><option value="DM Mono">DM Mono</option><option value="Georgia">Georgia</option><option value="Arial">Arial</option></select></label><label>Color<select id="text-color"><option value="#ecece8">Soft white</option><option value="#9ba79c">Sage</option><option value="#c9a978">Warm gold</option><option value="#b99494">Muted rose</option><option value="#7f9bad">Slate blue</option></select></label><button class="button detail-tool" id="text-bold" type="button">Make bold</button><button class="button detail-tool" id="text-resize" type="button">Enable resize</button><small>Drag the bottom-right border to resize.</small></aside></div>`;
      const canvas = document.getElementById('detail-canvas');
      let pages = [];
      try { const storedPages = JSON.parse(localStorage.getItem(pagesKey)); pages = Array.isArray(storedPages) && storedPages.length ? storedPages : (starterPages[article.id] ? JSON.parse(JSON.stringify(starterPages[article.id])) : []); } catch (error) { pages = starterPages[article.id] ? JSON.parse(JSON.stringify(starterPages[article.id])) : []; }
      if (!pages.length) pages = [{ id: `${article.id}-page-1`, elements: [], base: true }];
      let activePage = 0;
      let selectedText = null;
      let selectedElement = null;
      let selectedImage = null;
      const toolbar = document.getElementById('type-toolbar');
      toolbar.querySelector('#text-font').insertAdjacentHTML('afterend', '<label id="text-size-label">Size <input id="text-size" type="range" min="1" max="100" value="17"><output id="text-size-value">17 px</output></label>');
      toolbar.querySelector('small').insertAdjacentHTML('beforebegin', '<div id="image-controls" hidden><label>Width <input id="image-width" type="range" min="40" max="900" value="270"><output id="image-width-value">270 px</output></label><label>Height <input id="image-height" type="range" min="40" max="900" value="230"><output id="image-height-value">230 px</output></label><button class="button detail-tool" id="delete-page-image" type="button">Delete image</button></div>');
      const savePages = () => { try { localStorage.setItem(pagesKey, JSON.stringify(pages)); } catch (error) { alert('This image is too large to save. Please choose a smaller image.'); } };
      const renderPageList = () => {
        const list = document.getElementById('page-list');
        list.innerHTML = pages.map((page, index) => `<button class="page-choice ${index === activePage ? 'active' : ''}" type="button" data-page-index="${index}">PAGE ${index + 1}</button>`).join('');
        list.querySelectorAll('.page-choice').forEach((button) => button.addEventListener('click', () => { activePage = Number(button.dataset.pageIndex); renderPage(); document.querySelector(`[data-page-section="${activePage}"]`).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
      };
      const renderPage = () => {
        selectedText = null; selectedImage = null; selectedElement = null; toolbar.hidden = true;
        canvas.innerHTML = pages.map((page, pageIndex) => `<section class="detail-page-section" data-page-section="${pageIndex}">${pageIndex > 0 ? '<button class="page-back-button" type="button">← Back to main page</button>' : ''}${page.base ? detailContent : ''}</section>`).join('');
        wireBackButtons(canvas);
        if (pageIsBase()) {
          const titleEditor = canvas.querySelector('.detail-hero h1');
          const summaryEditor = canvas.querySelector('.detail-content');
          [titleEditor, summaryEditor].forEach((element) => {
            element.contentEditable = 'true';
            element.addEventListener('input', () => {
              const updated = getArticles();
              const current = updated.find((item) => item.id === article.id);
              if (!current) return;
              if (element === titleEditor) current.title = element.textContent.trim();
              if (element === summaryEditor) current.description = element.textContent.trim();
              saveArticles(updated);
            });
          });
        }
        pages.forEach((page, pageIndex) => page.elements.forEach((item) => {
          const element = item.type === 'image' ? document.createElement('img') : document.createElement('div');
          element.className = `page-element is-${item.type}`;
          element.style.left = `${item.x}%`; element.style.top = `${item.y}px`;
          if (item.type === 'line') { element.style.left = '0'; element.style.width = '100%'; }
          if (item.type === 'image') element.src = item.value; else element.textContent = item.value || (item.type === 'text' ? 'Write your note here' : '');
          if (item.type === 'text') {
            element.contentEditable = 'true'; element.style.fontFamily = item.font || 'DM Sans'; element.style.fontSize = `${item.fontSize || 17}px`; element.style.fontWeight = item.bold ? '700' : '400'; element.style.color = item.color || '#ecece8';
            if (item.width) element.style.width = `${item.width}px`; if (item.height) element.style.height = `${item.height}px`;
            element.addEventListener('input', () => { item.value = element.textContent; savePages(); });
            element.addEventListener('paste', (event) => { event.preventDefault(); const text = event.clipboardData.getData('text/plain'); document.execCommand('insertText', false, text); item.value = element.textContent; savePages(); });
            element.addEventListener('keydown', (event) => {
              if (event.key === 'Backspace' && element.textContent.trim() === '') { event.preventDefault(); const itemIndex = page.elements.indexOf(item); if (itemIndex > -1) page.elements.splice(itemIndex, 1); savePages(); renderPage(); }
            });
            element.addEventListener('click', () => { activePage = pageIndex; selectedText = item; selectedImage = null; selectedElement = element; toolbar.hidden = false; toolbar.querySelector('#image-controls').hidden = true; toolbar.querySelectorAll('#text-font, #text-color, #text-size-label, #text-bold, #text-resize, small').forEach((control) => control.hidden = false); document.getElementById('text-font').value = item.font || 'DM Sans'; document.getElementById('text-color').value = item.color || '#ecece8'; document.getElementById('text-size').value = item.fontSize || 17; document.getElementById('text-size-value').textContent = `${item.fontSize || 17} px`; document.getElementById('text-bold').textContent = item.bold ? 'Remove bold' : 'Make bold'; });
          } else if (item.type === 'image') {
            if (item.width) element.style.width = `${item.width}px`; if (item.height) element.style.height = `${item.height}px`;
            element.addEventListener('click', () => { activePage = pageIndex; selectedImage = item; selectedText = null; selectedElement = element; toolbar.hidden = false; toolbar.querySelectorAll('#text-font, #text-color, #text-size-label, #text-bold, #text-resize, small').forEach((control) => control.hidden = true); toolbar.querySelector('#image-controls').hidden = false; document.getElementById('image-width').value = item.width || element.offsetWidth; document.getElementById('image-height').value = item.height || element.offsetHeight; document.getElementById('image-width-value').textContent = `${item.width || element.offsetWidth} px`; document.getElementById('image-height-value').textContent = `${item.height || element.offsetHeight} px`; });
          } else if (item.type === 'line') {
            element.tabIndex = 0;
            element.addEventListener('click', () => { activePage = pageIndex; element.focus(); });
            element.addEventListener('keydown', (event) => { if (event.key !== 'Backspace' && event.key !== 'Delete') return; event.preventDefault(); const itemIndex = page.elements.indexOf(item); if (itemIndex > -1) page.elements.splice(itemIndex, 1); savePages(); renderPage(); });
          }
          document.querySelector(`[data-page-section="${pageIndex}"]`).appendChild(element);
          element.addEventListener('pointerdown', (event) => {
            if (item.type === 'text' && element.classList.contains('is-resizing') && event.offsetX > element.clientWidth - 18 && event.offsetY > element.clientHeight - 18) {
              const finishResize = () => { item.width = element.offsetWidth; item.height = element.offsetHeight; savePages(); element.removeEventListener('pointerup', finishResize); }; element.addEventListener('pointerup', finishResize); return;
            }
            const startX = event.clientX; const startY = event.clientY; const startLeft = item.x; const startTop = item.y; const rect = canvas.getBoundingClientRect(); let dragging = false;
            const move = (moveEvent) => {
              if (!dragging && Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
              if (!dragging) { dragging = true; element.setPointerCapture(event.pointerId); }
              moveEvent.preventDefault(); if (item.type !== 'line') { item.x = Math.max(1, Math.min(92, startLeft + ((moveEvent.clientX - startX) / rect.width) * 100)); element.style.left = `${item.x}%`; } item.y = Math.max(10, startTop + moveEvent.clientY - startY); element.style.top = `${item.y}px`;
            };
            const finish = () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerup', finish); if (dragging) savePages(); };
            element.addEventListener('pointermove', move); element.addEventListener('pointerup', finish);
          });
        }));
        renderPageList();
      };
      const pageIsBase = () => pages[activePage] && pages[activePage].base;
      const addElement = (item) => { pages[activePage].elements.push(item); savePages(); renderPage(); };
      document.getElementById('add-page').addEventListener('click', () => { pages.push({ id: `${article.id}-page-${pages.length + 1}`, elements: [], base: false }); activePage = pages.length - 1; savePages(); renderPage(); document.querySelector(`[data-page-section="${activePage}"]`).scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      document.getElementById('preview-page').addEventListener('click', () => { window.location.href = `article.html?id=${encodeURIComponent(article.id)}&preview=1`; });
      document.getElementById('add-page-text').addEventListener('click', () => addElement({ type: 'text', value: 'Write your note here', x: 8, y: 350 }));
      document.getElementById('add-page-line').addEventListener('click', () => addElement({ type: 'line', value: '', x: 8, y: 420 }));
      document.getElementById('page-image-input').addEventListener('change', (event) => {
        const file = event.target.files[0]; if (!file) return;
        const temporaryUrl = URL.createObjectURL(file); const source = new Image();
        source.onload = () => { const maxSide = 1400; const scale = Math.min(1, maxSide / Math.max(source.naturalWidth, source.naturalHeight)); const canvas = document.createElement('canvas'); canvas.width = Math.max(1, Math.round(source.naturalWidth * scale)); canvas.height = Math.max(1, Math.round(source.naturalHeight * scale)); canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height); addElement({ type: 'image', value: canvas.toDataURL('image/jpeg', .82), x: 8, y: 480, width: 180, height: 140 }); URL.revokeObjectURL(temporaryUrl); };
        source.src = temporaryUrl;
      });
      document.getElementById('close-type-toolbar').addEventListener('click', () => { document.getElementById('type-toolbar').hidden = true; selectedText = null; selectedElement = null; });
      document.getElementById('text-font').addEventListener('change', (event) => { if (!selectedText || !selectedElement) return; selectedText.font = event.target.value; selectedElement.style.fontFamily = selectedText.font; savePages(); });
      document.getElementById('text-color').addEventListener('change', (event) => { if (!selectedText || !selectedElement) return; selectedText.color = event.target.value; selectedElement.style.color = selectedText.color; savePages(); });
      document.getElementById('text-size').addEventListener('input', (event) => { if (!selectedText || !selectedElement) return; selectedText.fontSize = Number(event.target.value); selectedElement.style.fontSize = `${selectedText.fontSize}px`; document.getElementById('text-size-value').textContent = `${selectedText.fontSize} px`; savePages(); });
      document.getElementById('text-bold').addEventListener('click', () => { if (!selectedText || !selectedElement) return; selectedText.bold = !selectedText.bold; selectedElement.style.fontWeight = selectedText.bold ? '700' : '400'; document.getElementById('text-bold').textContent = selectedText.bold ? 'Remove bold' : 'Make bold'; savePages(); });
      document.getElementById('text-resize').addEventListener('click', () => { if (!selectedElement) return; selectedElement.classList.toggle('is-resizing'); document.getElementById('text-resize').textContent = selectedElement.classList.contains('is-resizing') ? 'Disable resize' : 'Enable resize'; });
      document.getElementById('image-width').addEventListener('input', (event) => { if (!selectedImage || !selectedElement) return; selectedImage.width = Number(event.target.value); selectedElement.style.width = `${selectedImage.width}px`; document.getElementById('image-width-value').textContent = `${selectedImage.width} px`; savePages(); });
      document.getElementById('image-height').addEventListener('input', (event) => { if (!selectedImage || !selectedElement) return; selectedImage.height = Number(event.target.value); selectedElement.style.height = `${selectedImage.height}px`; document.getElementById('image-height-value').textContent = `${selectedImage.height} px`; savePages(); });
      document.getElementById('delete-page-image').addEventListener('click', () => { if (!selectedImage) return; const page = pages[activePage]; const imageIndex = page.elements.indexOf(selectedImage); if (imageIndex > -1) page.elements.splice(imageIndex, 1); savePages(); renderPage(); });
      renderPage();
    }
  }

  const intro = document.getElementById('intro-screen');
  const authScreen = document.getElementById('auth-screen');
  if (intro && authScreen) {
    const introTimer = window.setTimeout(() => { intro.remove(); authScreen.hidden = false; document.body.classList.add('app-ready'); }, 4500);
    const authForms = { login: document.getElementById('login-form'), signup: document.getElementById('signup-form'), admin: document.getElementById('admin-form') };
    document.querySelectorAll('.auth-tab').forEach((tab) => tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach((item) => item.classList.toggle('active', item === tab));
      Object.entries(authForms).forEach(([name, form]) => { form.hidden = name !== tab.dataset.auth; form.classList.toggle('active', name === tab.dataset.auth); });
      document.getElementById('admin-view').hidden = true;
    }));
    const usersKey = 'reacted-users';
    const getUsers = () => { try { return JSON.parse(localStorage.getItem(usersKey)) || []; } catch (error) { return []; } };
    const showApp = (isAdmin) => {
      authScreen.remove();
      if (!isAdmin) {
        sessionStorage.removeItem('reacted-admin-session');
        document.body.classList.remove('admin-mode');
        document.getElementById('open-form').hidden = true;
        document.getElementById('add-skill-folder').hidden = true;
        const email = document.getElementById('login-email').value.trim().toLowerCase();
        sessionStorage.setItem('reacted-current-user', email);
        localStorage.setItem('reacted-last-user', email);
        return;
      }
      sessionStorage.setItem('reacted-admin-session', 'true');
      localStorage.setItem('reacted-admin-return', 'true');
      document.body.classList.add('admin-mode');
      const toolbar = document.getElementById('admin-toolbar');
      toolbar.hidden = false;
      document.getElementById('open-form').hidden = false;
      document.getElementById('add-skill-folder').hidden = false;
      const editsKey = 'reacted-live-edits';
      let edits = {};
      try { edits = JSON.parse(localStorage.getItem(editsKey)) || {}; } catch (error) {}
      document.querySelectorAll('[data-edit-key]').forEach((element) => {
        const key = element.dataset.editKey;
        if (edits[key]) element.innerHTML = edits[key];
        element.contentEditable = 'true';
        element.addEventListener('input', () => {
          edits[key] = element.innerHTML;
          localStorage.setItem(editsKey, JSON.stringify(edits));
        });
      });
      document.querySelectorAll('.article-card').forEach((card) => {
        const articleId = card.dataset.articleId;
        const title = card.querySelector('.article-inline-title');
        const summary = card.querySelector('.article-inline-summary');
        [title, summary].forEach((element) => {
          element.contentEditable = 'true';
          element.addEventListener('click', (event) => event.preventDefault());
          element.addEventListener('input', () => {
            const articles = getArticles();
            const article = articles.find((item) => item.id === articleId);
            if (!article) return;
            if (element === title) article.title = element.textContent.trim();
            if (element === summary) article.description = element.textContent.trim();
            saveArticles(articles);
          });
        });
      });
      document.getElementById('admin-exit').addEventListener('click', () => { sessionStorage.removeItem('reacted-admin-session'); window.location.reload(); });
    };
    const message = (id, text, good) => { const element = document.getElementById(id); element.textContent = text; element.style.color = good ? '#9ba79c' : ''; };
    document.getElementById('signup-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const email = document.getElementById('signup-email').value.trim().toLowerCase();
      const password = document.getElementById('signup-password').value;
      const confirm = document.getElementById('signup-confirm').value;
      if (password !== confirm) { message('signup-message', 'Passwords do not match.'); return; }
      const users = getUsers();
      if (users.some((user) => user.email === email)) { message('signup-message', 'An account with this email already exists.'); return; }
      users.push({ email, password, createdAt: new Date().toISOString() }); localStorage.setItem(usersKey, JSON.stringify(users));
      document.getElementById('login-email').value = email;
      document.querySelector('[data-auth="login"]').click();
      message('login-message', 'Account created. Log in with your new password.', true);
    });
    document.getElementById('login-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const email = document.getElementById('login-email').value.trim().toLowerCase();
      const password = document.getElementById('login-password').value;
      if (getUsers().some((user) => user.email === email && user.password === password)) showApp(false);
      else message('login-message', 'Email or password is not correct.');
    });
    document.getElementById('admin-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const email = document.getElementById('admin-email').value.trim().toLowerCase();
      const password = document.getElementById('admin-password').value;
      if (email !== 'tribhhuvanwork@gmail.com' || password !== 'Jraptor@1029384756') { message('admin-message', 'Admin details are not correct.'); return; }
      showApp(true);
    });
    document.getElementById('admin-logout').addEventListener('click', () => { document.querySelector('.auth-tabs').hidden = false; document.getElementById('admin-view').hidden = true; authForms.admin.hidden = false; });
    if (new URLSearchParams(window.location.search).get('return') === '1') {
      const lastUser = localStorage.getItem('reacted-last-user');
      if (lastUser) sessionStorage.setItem('reacted-current-user', lastUser);
      if (localStorage.getItem('reacted-admin-return') === 'true') sessionStorage.setItem('reacted-admin-session', 'true');
      localStorage.removeItem('reacted-admin-return');
    }
    const activeAdmin = sessionStorage.getItem('reacted-admin-session') === 'true';
    const activeUser = sessionStorage.getItem('reacted-current-user');
    if (activeAdmin || activeUser) {
      window.clearTimeout(introTimer);
      if (activeUser) document.getElementById('login-email').value = activeUser;
      intro.remove(); document.body.classList.add('app-ready'); showApp(activeAdmin);
    }
  }
})();
