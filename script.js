// Branching Story Project
// Run with: node script.js
//
// Your job has two parts:
//   1. Write your story in the storyNodes object below
//   2. Implement the four functions marked with TODO
//
// The console input/output is handled for you at the bottom of the file.
// You do not need to touch anything in the "do not modify" section.
//
// Read PLAN.md before starting.

// -------------------------------------------------------
// YOUR STORY DATA
//
// Fill out the storyNodes with the appropriate data.
// Keep the same structure - only the text and ids change.
//
// Scene shape:
//   id        - a unique string key, kebab-case (e.g. "dark-hallway")
//   text      - the paragraph the player reads when they arrive here
//   choices   - array of choice objects ({ text, nextId })
//   isEnding  - false for regular scenes, true for ending scenes
//
// Ending scenes also need:
//   endingTitle - a short title shown when this ending is reached
//   choices: [] - an empty array (required, not optional)
//
// Rules:
//   - Every nextId must exactly match a real scene key in this object
//   - Use kebab-case for all ids
//   - You need at least 8 scenes total and at least 2 distinct endings
// -------------------------------------------------------

const storyNodes = {
  start: {
    id: "start",
    text: "You arrive at the bank after a mysterious explosion. Smoke drifts from the main vault area, and alarms are still ringing. Your job: find out who is responsible.",
    ip: 0,
    choices: [
      {
        text: "Investigate the vault area",
        nextId: "vault-scene",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
      {
        text: "Question the Bank Manager",
        nextId: "manager-scene",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
    ],
    isEnding: false,
  },

  "manager-scene": {
    id: "manager-scene",
    text: "Smoke still drifts through the lobby as alarms blare. You find the bank manager near the reception, nervously paging through scattered papers and glancing at the damaged vault. She seems startled by your arrival but knows you’re here to investigate.",
    ip: 10,
    choices: [
      {
        text: "Ask about historical records of the building",
        nextId: "marcus-scene",
        cc: 15,
        evidence: "construction_records",
        gainsText:
          "Amidst the chaos, she hands over old building plans, showing maintenance corridors and storage areas. This gives context for where valuables might have been temporarily kept.",
      },
      {
        text: "Inquire about unusual activities or chambers",
        nextId: "marcus-scene",
        cc: 5,
        evidence: null,
        gainsText:
          "She mentions a rarely used chamber but offers few details. You note this for possible connections later.",
      },
    ],
    isEnding: false,
  },

  "vault-scene": {
    id: "vault-scene",
    text: "After navigating through the smoke-filled lobby, you make your way toward the vault area. The floor is dimly lit, and you notice scuff marks along the polished surface. Something seems off about the arrangement of carts and the maintenance corridors nearby.",
    ip: 30,
    choices: [
      {
        text: "Examine the grooves carefully",
        nextId: "hidden-passage-scene",
        cc: 45,
        evidence: "vault_grooves",
        gainsText:
          "The grooves suggest carts were moved recently in a deliberate pattern, possibly guiding something toward a hidden area.",
      },
      {
        text: "Look around the vault area cautiously",
        nextId: "hidden-passage-scene",
        cc: 15,
        evidence: "vault_dust_marks",
        gainsText:
          "You notice the lack of dust and faint scuff marks, hinting that something unusual occurred here recently.",
      },
    ],
    isEnding: false,
  },

  "marcus-scene": {
    id: "marcus-scene",
    text: "While exploring the bank, you find the security office. Monitors flicker with static, and Marcus, the security guard, sits hunched over logs and empty coffee cups. He glances up, wary, clearly tense after the explosion. It’s obvious he knows more than he’s letting on.",
    ip: 10,
    choices: [
      {
        text: "Ask about the camera footage around the vault",
        nextId: "tony-scene",
        cc: 15,
        evidence: "camera_logs",
        gainsText:
          "Marcus reluctantly shows you the camera logs. Several key gaps hint that someone tampered with the footage before the explosion.",
      },
      {
        text: "Ask about access logs or unusual activity",
        nextId: "tony-scene",
        cc: 5,
        evidence: "access_logs",
        gainsText:
          "He points out frequent access by certain employees, including someone you haven’t met yet. The pattern raises questions about who had opportunities.",
      },
    ],
    isEnding: false,
  },

  "tony-scene": {
    id: "tony-scene",
    text: "Following clues from Marcus, you track a path toward the maintenance area. As you navigate the narrow corridor, Tony, the custodian, appears and gestures for you to follow him — he seems eager to show you something in the dimly lit space.",
    ip: 10,
    choices: [
      {
        text: "Ask Tony what he’s showing you",
        nextId: "hidden-passage-scene",
        cc: 15,
        evidence: null,
        gainsText:
          "Tony explains he noticed unusual activity near these barrels and wanted to point it out. His account is precise, almost too rehearsed.",
      },
      {
        text: "Quietly examine the area yourself",
        nextId: "hidden-passage-scene",
        cc: 5,
        evidence: "suspicious_barrels",
        gainsText:
          "You notice barrels and carts arranged deliberately. Something seems hidden here, but the exact purpose isn’t clear.",
      },
    ],
    isEnding: false,
  },

  "hidden-passage-scene": {
    id: "hidden-passage-scene",
    text: "While exploring a dimly lit maintenance corridor, you notice a narrow hidden passage tucked behind some old shelving. Faint scuff marks on the floor seem to lead away from the vault area, as if someone wanted to draw attention elsewhere. The air smells faintly of metal polish.",
    ip: 20,
    choices: [
      {
        text: "Follow the scuff marks into the passage",
        nextId: "loading-dock-scene",
        cc: 25,
        evidence: "missing_gold",
        gainsText:
          "The scuff marks lead to a small storage alcove — the gold that was once here is now gone. Someone moved it recently, suggesting the vault explosion may have been a distraction.",
      },
      {
        text: "Examine nearby maintenance supplies",
        nextId: "loading-dock-scene",
        cc: 10,
        evidence: null,
        gainsText:
          "Neatly arranged cleaning supplies suggest a methodical approach, but it’s unclear who could have used them.",
      },
    ],
    isEnding: false,
  },

  "loading-dock-scene": {
    id: "loading-dock-scene",
    text: "At the loading dock, the area is quiet. Empty carts and scattered packing materials suggest something was moved in a hurry. Among the mess, a specialized maintenance key and a custom floor-polishing tool lie on the ground, the kind only custodians carry.",
    ip: 20,
    choices: [
      {
        text: "Inspect the barrels near the dock",
        nextId: "phone-call-scene",
        cc: 30,
        evidence: "tony's_tools",
        gainsText:
          "You recognize the custodian's maintenance key and floor-polishing tool. Someone with insider access — likely Tony — must have handled these barrels recently.",
      },
      {
        text: "Check the empty crates and packing materials",
        nextId: "phone-call-scene",
        cc: 10,
        evidence: null,
        gainsText:
          "The crates are empty, but the disturbed packaging indicates that something valuable was moved quickly — the gold is definitely gone.",
      },
    ],
    isEnding: false,
  },

  "phone-call-scene": {
    id: "phone-call-scene",
    text: "Your phone buzzes — an incoming call from the bank manager. She sounds anxious and tells you directly: 'I think Marcus, the security guard, might have a connection to a historical society that's rumored to covet valuable artifacts. It could be related to the missing gold.'",
    ip: 20,
    choices: [
      {
        text: "Take her tip seriously",
        nextId: "final-accusation-scene", //DYNAMICALLY DETERMINED BASED ON CC ATM, if CC % >50 = police-intel scene else final-accusation-scene
        cc: 10,
        evidence: "manager_tip",
        gainsText:
          "You decide Marcus's historical society connection is worth investigating. You plan to request a detailed background report on him to see if it sheds light on the gold's disappearance.",
      },
      {
        text: "Ignore the tip for now",
        nextId: "final-accusation-scene", ///DYNAMICALLY DETERMINED BASED ON CC ATM, if CC % >50 = police-intel scene else final-accusation-scene
        cc: 20,
        evidence: null,
        gainsText:
          "You decide the manager’s tip might be just speculation. You make a note of it but focus on other leads, keeping an open mind for now.",
      },
    ],
    isEnding: false,
  },

  "police-intel-scene": {
    id: "police-intel-scene",
    text: "Back at your desk, you review the case files and access logs. There’s a lot to sift through, and you need to decide which leads are worth pursuing first.",
    ip: 0,
    choices: [
      {
        text: "Review Marcus’s background report",
        nextId: "final-accusation-scene",
        cc: 25,
        evidence: "marcus_background",
        gainsText:
          "Marcus was once part of a historical society rumored to covet valuable artifacts. This raises questions about his possible motives.",
      },
      {
        text: "Review Tony’s recent activity",
        nextId: "final-accusation-scene",
        cc: 10,
        evidence: "tony_suspicious_activity",
        gainsText:
          "Tony’s access card was used frequently just before the explosion, placing him near key areas at critical times.",
      },
      {
        text: "Cross-reference the missing gold forensics",
        nextId: "final-accusation-scene",
        cc: 15,
        evidence: "gold_forensics",
        gainsText:
          "Because you discovered the gold was missing earlier, you request a fast-tracked forensic report. It confirms traces of Tony's floor polish on the empty shelves.",
        requires: "missing_gold",
      },
    ],
    isEnding: false,
  },

  "final-accusation-scene": {
    id: "final-accusation-scene",
    text: "The investigation has reached a breaking point. You’ve followed one path, and some pieces of the puzzle might be missing. But authorities are pushing for an immediate arrest. You have no choice but to point a finger — whether it’s the right one or not, the next move is yours.",
    ip: 10,
    choices: [
      {
        text: "Accuse Tony, the custodian",
        nextId: "resolve-tony-accusation",
        cc: 20,
        evidence: null,
        gainsText: null,
      },
      {
        text: "Accuse Marcus, the security guard",
        nextId: "resolve-marcus-accusation",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
      {
        text: "Accuse the Bank Manager",
        nextId: "resolve-manager-accusation",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
    ],
    isEnding: false,
  },

  "resolve-tony-accusation": {
    id: "resolve-tony-accusation",
    text: "You place Tony under arrest and present the evidence you’ve gathered. Stunned, he sees his scheme beginning to unravel.",
    ip: 0,
    choices: [
      {
        text: "View Final Case Report",
        nextId: "ending-neutral", // DYNAMICALLY Determined during runTime based on player CC level, if >75% end-good, >50% end-neutral, else <50% end-bad
        cc: 0,
        evidence: null,
        gainsText: null,
      },
      {
        text: "See Case Resolution",
        nextId: "ending-neutral",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
    ],
    isEnding: false,
  },

  "resolve-marcus-accusation": {
    id: "resolve-marcus-accusation",
    text: "You accuse Marcus, the security guard. He looks shocked, insisting he had nothing to do with the explosion. Tony watches silently from the shadows, and you notice a subtle smirk as you arrest Marcus.",
    ip: 0,
    choices: [
      {
        text: "View Final Case Report",
        nextId: "ending-bad",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
      {
        text: "See Case Resolution",
        nextId: "ending-bad",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
    ],
    isEnding: false,
  },

  "resolve-manager-accusation": {
    id: "resolve-manager-accusation",
    text: "You point your finger at the bank manager. She protests her innocence, but you proceed with the arrest.",
    ip: 0,
    choices: [
      {
        text: "View Final Case Report",
        nextId: "ending-bad",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
      {
        text: "See Case Resolution",
        nextId: "ending-bad",
        cc: 0,
        evidence: null,
        gainsText: null,
      },
    ],
    isEnding: false,
  },

  "ending-good": {
    id: "ending-good",
    text: "After careful further investigation, all evidence points toward Tony. The gold was hidden temporarily in the secret passage, and the vault explosion served as a diversion. Tony is apprehended based on your findings, and the stolen gold is recovered. Marcus’s connection to the historical society is another mystery for another day.",
    ip: 0,
    choices: [],
    isEnding: true,
    endingTitle: "Culprit Caught, Gold Recovered!",
  },

  "ending-bad": {
    id: "ending-bad",
    text: "Your investigation fails to uncover enough evidence. Tony slips away with the gold, leaving unanswered questions. Marcus’s past raises suspicion, but the real crime remains unpunished.",
    ip: 0,
    choices: [],
    isEnding: true,
    endingTitle: "Culprit Escapes ...",
  },

  "ending-neutral": {
    id: "ending-neutral",
    text: "You uncover pieces of the puzzle, but the evidence is inconclusive. The gold’s fate remains uncertain, and your investigation ends without a definitive resolution.",
    ip: 0,
    choices: [],
    isEnding: true,
    endingTitle: "Unresolved Case",
  },
};

// -------------------------------------------------------
// GAME STATE
// These variables are used by your functions below.
// Do not rename them - the game loop at the bottom depends on them.
// -------------------------------------------------------

let currentSceneId = "start";
const visitedScenes = [];
const evidence = [];
let case_confidence = 0;
let investigation_progress = 0;
const maxCC = 165;
const maxIP = 100;
let selectedChoice;

// -------------------------------------------------------
// YOUR FUNCTIONS
// Implement each function using the TODO comments as a guide.
// None of these functions should ask for input or deal with readline.
// They only read data, update state, and log to the console.
// -------------------------------------------------------

// getCurrentScene(sceneId)
// Returns the scene object for the given id.
function getCurrentScene(sceneId) {
  // TODO: Return the scene from storyNodes using sceneId as the key
  // return storyNodes[sceneId];

  const originalScene = storyNodes[sceneId];

  // RETURNS updated scene with valid choices inside it
  //To maintain game replay consistency, the choices in storyNodes isn't mutated, copying the original scene for managing dynamic choices.
  // The copy returns with only the choices that meet requirement set in array.filter
  // Array filter: checks if its a normal choice, i.e. not gated choice = no require key, if runs true (yes, normal choice), adds each choice to the new choices array, moves/breaks on to next choice due to return true (skips choice evidence check )
  // or else if its a special choice, checks if the special choice requirement is fullfilled and if true(requirement is in evidence), then adds it to the new choices array or else discards that choice entirely
  return {
    ...originalScene,
    choices: originalScene.choices.filter((choice) => {
      if (!choice.requires) return true;
      return evidence.includes(choice.requires);
    }),
  };
}

// displayScene(sceneId)
// Logs the scene text and numbered choices to the console.
// For endings, logs the endingTitle instead of choices.
// Do not call any input functions here - the game loop handles that.
function displayScene(sceneId) {
  // TODO: Get the scene using getCurrentScene(sceneId)
  // TODO: Print a divider so turns are easy to read
  // TODO: Print the scene text using console.log
  // TODO: Check scene.isEnding
  //   If true:  print "-- " + scene.endingTitle + " --"
  //   If false: loop through scene.choices and print each one numbered from 1
  //             Example output:
  //               1. Enter the door
  //               2. Walk away

  const scene = getCurrentScene(sceneId);
  console.log("=".repeat(180));
  if (visitedScenes.length === 0) {
    console.log(
      `Case Confidence: 0%       Scenes Visited: 0       Investigation Progress: 0%`,
    );
  } else {
    displayResults(selectedChoice, scene);
  }
  console.log("\n");
  console.log(scene.text + "\n");
  if (scene.isEnding === true) {
    console.log("-- " + scene.endingTitle + " --");
  } else {
    scene.choices.forEach((choice, num) => {
      console.log(num + 1 + ". " + choice.text);
    });
  }
}

function calcPlayerConfidence(cc) {
  case_confidence += cc;
  return calcPercent(case_confidence, maxCC);
}

function calcPlayerProgres(ip) {
  investigation_progress += ip;
  return calcPercent(investigation_progress, maxIP);
}

function calcPercent(num, max) {
  const num_percent = Math.round((num / max) * 100);
  return Math.min(100, num_percent);
}

function findTonyEnding(scene) {
  const cc = calcPercent(case_confidence, maxCC);

  if (scene.id.includes("tony")) {
    if (cc >= 75) {
      return "ending-good"; // Tony caught, gold recovered
    } else if (cc >= 50) {
      return "ending-neutral"; // Tony caught, gold partially recovered
    } else {
      return "ending-bad"; // Tony escapes with gold
    }
  }
  return "ending-neutral"; //Safe-fallback
}

function displayResults(sChoice, scene) {
  //Print Case Progress
  console.log(
    `Case Confidence: ${calcPlayerConfidence(sChoice.cc)}%       Scenes visited: ${visitedScenes.length}       Investigation Progress: ${calcPlayerProgres(scene.ip)}%`,
  );

  //Prints Evidence Array, if array empty prints 0
  if (evidence.length !== 0) {
    console.log("Evidence: " + evidence.join(", "));
  } else {
    console.log(`Evidence: 0`);
  }

  //Print Choice Results
  if (sChoice.gainsText !== null) {
    console.log("\n \n" + sChoice.gainsText);
  }
}

// makeChoice(sceneId, choiceNumber)
// Handles a player selecting one of the numbered choices.
// Returns the nextId of the chosen scene.
function makeChoice(sceneId, choiceNumber) {
  // TODO: Get the scene using getCurrentScene(sceneId)
  // TODO: Get the selected choice using scene.choices[choiceNumber - 1]
  //   (choiceNumber is 1-based but arrays are 0-based)
  // TODO: Push sceneId into visitedScenes to track where the player has been
  // TODO: Return selectedChoice.nextId

  const scene = getCurrentScene(sceneId);
  selectedChoice = scene.choices[choiceNumber - 1];
  let nextSceneID = selectedChoice.nextId;
  //Checks if evidence in a choice needs to be added to evidence array
  if (selectedChoice.evidence !== null && selectedChoice.evidence !== "") {
    evidence.push(selectedChoice.evidence);
  }

  //Checks if after phone call scene, police intel scene will be run
  if (sceneId === "phone-call-scene") {
    // Calculate what the CC will be once the display function runs
    let projectedCC = case_confidence + selectedChoice.cc;
    let projectedPercent = calcPercent(projectedCC, maxCC);

    if (projectedPercent >= 50) {
      nextSceneID = "police-intel-scene";
    } else {
      nextSceneID = "final-accusation-scene";
    }
  } else if (sceneId === "resolve-tony-accusation") {
    nextSceneID = findTonyEnding(scene);
  }

  visitedScenes.push(sceneId);

  return nextSceneID;
}

// restartGame()
// Resets all state back to the beginning.
// Do not call displayScene here - the game loop handles that after restart.
function restartGame() {
  // TODO: Set currentSceneId back to "start"
  // TODO: Clear visitedScenes by setting visitedScenes.length = 0

  currentSceneId = "start";
  visitedScenes.length = 0;
  evidence.length = 0;
  investigation_progress = 0;
  case_confidence = 0;
}

const { progress } = require("mocha/lib/reporters");
// -------------------------------------------------------
// GAME LOOP - DO NOT MODIFY
// This section handles all console input and output.
// It calls your functions above to run the game.
// -------------------------------------------------------

const readline = require("readline");
const { text } = require("stream/consumers");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function runGame() {
  displayScene(currentSceneId);

  const scene = getCurrentScene(currentSceneId);

  if (scene.isEnding) {
    askAfterEnding();
  } else {
    const quitNumber = scene.choices.length + 1;
    console.log(quitNumber + ". Quit");
    askForInput();
  }
}

function askForInput() {
  rl.question("\nEnter your choice: ", function (answer) {
    const choiceNumber = parseInt(answer);
    const scene = getCurrentScene(currentSceneId);
    const quitNumber = scene.choices.length + 1;

    if (isNaN(choiceNumber) || choiceNumber < 1 || choiceNumber > quitNumber) {
      console.log("Please enter a number between 1 and " + quitNumber + ".");
      askForInput();
      return;
    }

    if (choiceNumber === quitNumber) {
      console.log("\nGoodbye.");
      rl.close();
      process.exit(0);
    }

    currentSceneId = makeChoice(currentSceneId, choiceNumber);
    runGame();
  });
}

function askAfterEnding() {
  console.log("\n1. Play Again");
  console.log("2. Quit");

  rl.question("\nEnter your choice: ", function (answer) {
    const choiceNumber = parseInt(answer);

    if (choiceNumber === 1) {
      restartGame();
      runGame();
      return;
    }

    if (choiceNumber === 2) {
      console.log("\nThanks for playing.");
      rl.close();
      process.exit(0);
    }

    console.log("Please enter 1 or 2.");
    askAfterEnding();
  });
}

runGame();
