// Central datakälla för skattjakter och escape rooms
// Lägg till nya objekt i dessa arrayer utan att röra komponentlogik.

// npm start   (för att testa lokalt)

//nedan för att ta ner senaste ändringar och sedan kunna pusha upp nytt
  
// git pull
// npm install

// git add .
// git commit -m "update"
// git push

// npm run deploy

export const skattjakter = [

  {
    id: 1,
    name: "NISSEJAKTEN",
    introImg: "/skattjakt/nissejakten/introbild.jpg",
    finishImg: "/skattjakt/nissejakten/grattistomten.jpg",
    
    questions: [
      {
        id: 1,
        type: "letters",
        img: "/skattjakt/nissejakten/tomtensinfo.jpg",
        prompt: "Läs tomtens tips!",
        answer: "OK",
        hint: "Följ tomtens instruktioner."
      },
      {
        id: 2,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse1.jpg",
        prompt: "Hjälp nissen genom labyrinten. Vad blir det hemliga ordet?",
        answer: "SNÖLYKTA",
        hint: "Börja vid nissen och hitta vägen till slutet."
      },
      {
        id: 3,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse2.jpg",
        prompt: "Hjälp nissen att hitta och räkna alla saxar.",
        answer: "TJUGOSJU",
        hint: "Kom ihåg att använda bokstäver."
      },
      {
        id: 4,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse3.jpg",
        prompt: "Hjälp nissen att lösa rebusen.",
        answer: "TOMTEVERKSTAD",
        hint: "Hitta ett ord för varje bild och ta bort de bokstäver som står bredvid bilden."
      },
      {
        id: 5,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse4.jpg",
        prompt: "Hjälp nissen att hitta alla färgburkar.",
        answer: "TOMTEN",
        hint: "Vilket ord bildar bokstäverna?"
      },
      {
        id: 6,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse5.jpg",
        prompt: "Hjälp nissen att hitta djuren.",
        answer: "FROGCATDOG",
        hint: "Vad heter djuren på engelska?"
      },
      {
        id: 7,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse6.jpg",
        prompt: "Hjälp nissen att lösa rebusen.",
        answer: "JULGRANSPYNT",
        hint: "Hitta ett ord för varje bild och ta bort de bokstäver som står bredvid bilden."
      },
      {
        id: 8,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse7.jpg",
        prompt: "Hjälp nissen att hitta alla tejprullar.",
        answer: "FJORTON",
        hint: "Kom ihåg att använda bokstäver."
      },
      {
        id: 9,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse8.jpg",
        prompt: "Hjälp nissen att hitta något att klättra på.",
        answer: "JULKLAPP",
        hint: "Finns det något nära nissen som hon kan klättra på?"
      },
      {
        id: 10,
        type: "letters",
        img: "/skattjakt/nissejakten/nisse9.jpg",
        prompt: "Hjälp nissen att lösa det hemliga meddelandet.",
        answer: "AEIOUYÅÄÖ",
        hint: "Byt ut frågetecknen mot vokaler."
      }
    ]
  },


];










export const escapeGames = [

  // Advent Escape Games





  {
    id: 105,
    name: "Escape room Furulund",
    category: "skola",
    win: "Wow! Ni har samarbetat och klurat och lyckades att ta er ut från skolan innan larmet gick igång!",
    rooms: [
      { id: 1, name: "Elevbänk 1", img: "/escape/halloweenskola/elevbank1.jpg", type: "number", answer: "02468", instruction: "Bra jobbat! Ni får bokstaven H." },
      { id: 2, name: "Fönstret", img: "/escape/halloweenskola/fonster1.jpg", type: "letters", answer: "DLOÅÄÖ", instruction: "Bra jobbat! Ni får bokstaven L." },
      { id: 3, name: "Grupprum", img: "/escape/halloweenskola/grupprum.jpg", type: "symbols", allowedSymbols: ["triangle", "square", "circle", "star", "heart"], answerSequence: ["square", "circle", "triangle", "star", "heart"], instruction: "Bra jobbat! Ni får bokstaven O." },
      { id: 4, name: "Korridoren", img: "/escape/halloweenskola/korridoren.jpg", type: "colors", "allowedColors": ["yellow", "green", "orange", "red", "pink", "blue"], "answerSequence": ["green", "yellow", "red", "orange"], instruction: "Bra jobbat! Ni får bokstaven U." },
      { id: 5, name: "Hallen", img: "/escape/halloweenskola/hallenskola.jpg", type: "letters", answer: "AEIOUYÅÄÖ", instruction: "Bra jobbat! Ni får bokstaven K." },
      { id: 6, name: "Whiteboard", img: "/escape/halloweenskola/whiteboard.jpg", type: "number", answer: ["3588", "1485"], instruction: "Bra jobbat! Ni får bokstaven L." },
      { id: 7, name: "Mattan", img: "/escape/halloweenskola/mattanklassrum.jpg", type: "symbols", allowedSymbols: ["triangle", "square", "circle", "star"], answerSequence: ["triangle", "star", "square", "circle"], instruction: "Bra jobbat! Ni får bokstaven E." },
      { id: 8, name: "Klassrumsdörr", img: "/escape/halloweenskola/klassrumdorr.jpg", type: "letters", answer: ["SPÖKE", "SPÖKSLOTT"], instruction: "Bra jobbat! Ni får bokstaven W." },      
      { id: 9, name: "Lärarbord", img: "/escape/halloweenskola/lararbord.jpg", type: "colors", "allowedColors": ["yellow", "green", "orange", "red", "pink", "blue"], "answerSequence": ["red", "yellow", "blue", "green", "pink"], instruction: "Bra jobbat! Ni får bokstaven N." },
      { id: 10, name: "Elevbänk 3", img: "/escape/halloweenskola/elevbank3.jpg", type: "number", answer: ["1322", "4875"], instruction: "Bra jobbat! Ni får bokstaven L." },
      { id: 11, name: "Vattenkranen", img: "/escape/halloweenskola/vattenkran.jpg", type: "number", answer: "61218", instruction: "Bra jobbat! Ni får bokstaven E." },
      { id: 12, name: "Elevbänk 2", img: "/escape/halloweenskola/elevbank2.jpg", type: "colors", "allowedColors": ["yellow", "green", "orange", "red", "pink", "blue"], "answerSequence": ["blue", "red", "green", "pink", "yellow"], instruction: "Bra jobbat! Ni får bokstaven A." },
      { id: 13, name: "Dörren ut", img: "/escape/halloweenskola/dorrenutskola.jpg", type: "letters", answer: "HALLOWEENKUL", instruction: "Bra jobbat!" }
    ]
  },


];

// Utility för att skapa nya ID
export const nextId = (arr) => arr.length === 0 ? 1 : Math.max(...arr.map(o => o.id)) + 1;
