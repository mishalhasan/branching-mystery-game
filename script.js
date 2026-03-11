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
    choices: [
      {
        text: "Investigate the vault area",
        nextId: "vault-scene",
        cc: 0,
        ip: 0,
      },
      {
        text: "Check in with the bank manager",
        nextId: "manager-scene",
        cc: 0,
        ip: 0,
      },
    ],
    isEnding: false,
  },

  "manager-scene": {
    id: "manager-scene",
    text: "Smoke still drifts through the lobby as alarms blare. You find the bank manager near the reception, nervously paging through scattered papers and glancing at the damaged vault. She seems startled by your arrival but knows you’re here to investigate.",
    choices: [
      {
        text: "Ask about historical records of the building",
        nextId: "marcus-scene",
        cc: 14,
        ip: 14,
        evidence: "construction_records",
        gainsText:
          "Amidst the chaos, she hands over old building plans, showing maintenance corridors and storage areas. This gives context for where valuables might have been temporarily kept.",
      },
      {
        text: "Inquire about unusual activities or chambers",
        nextId: "marcus-scene",
        cc: 0,
        ip: 5,
        evidence: null, //"chamber_hint",
        gainsText:
          "She mentions a rarely used chamber but offers few details. You note this for possible connections later.",
      },
    ],
    isEnding: false,
  },

  "vault-scene": {
    id: "vault-scene",
    text: "After navigating through the smoke-filled lobby, you make your way toward the vault area. The floor is dimly lit, and you notice scuff marks along the polished surface. Something seems off about the arrangement of carts and the maintenance corridors nearby.",
    choices: [
      {
        text: "Examine the grooves carefully",
        nextId: "hidden-passage-scene",
        cc: 14,
        ip: 14,
        evidence: "vault_grooves",
        gainsText:
          "The grooves suggest carts were moved recently in a deliberate pattern, possibly guiding something toward a hidden area.",
      },
      {
        text: "Look around the vault area quietly",
        nextId: "hidden-passage-scene",
        cc: 0,
        ip: 5,
        evidence: "vault_dust_marks",
        gainsText:
          "You notice the lack of dust and faint scuff marks, hinting that something unusual occurred here recently.",
      },
    ],
    isEnding: false,
  },

  "marcus-scene": {
    id: "marcus-scene",
    text: "Following your leads, you enter the bank’s security office. Monitors flicker with static, and Marcus, the security guard, sits hunched over logs and empty coffee cups. He glances up, wary, clearly tense after the explosion. It’s obvious he knows more than he’s letting on.",
    choices: [
      {
        text: "Ask about the camera footage around the vault",
        nextId: "tony-scene",
        cc: 14,
        ip: 14,
        evidence: "camera_logs",
        gainsText:
          "Marcus reluctantly shows you the camera logs. Several key gaps hint that someone tampered with the footage before the explosion.",
      },
      {
        text: "Ask about access logs or unusual activity",
        nextId: "tony-scene",
        cc: 0,
        ip: 5,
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
    choices: [
      {
        text: "Ask Tony what he’s showing you",
        nextId: "hidden-passage-scene",
        cc: 14,
        ip: 14,
        evidence: null, //"tony_explanation"
        gainsText:
          "Tony explains he noticed unusual activity near these barrels and wanted to point it out. His account is precise, almost too rehearsed.",
      },
      {
        text: "Quietly examine the area yourself",
        nextId: "hidden-passage-scene",
        cc: 0,
        ip: 5,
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
    choices: [
      {
        text: "Follow the scuff marks into the passage",
        nextId: "loading-dock-scene",
        cc: 20,
        ip: 15,
        evidence: "missing_gold",
        gainsText:
          "The scuff marks lead to a small storage alcove — the gold that was once here is now gone. Someone moved it recently, suggesting the vault explosion may have been a distraction.",
      },
      {
        text: "Examine nearby maintenance supplies",
        nextId: "loading-dock-scene",
        cc: 10,
        ip: 10,
        evidence: null, // "maintenance_supplies"
        gainsText:
          "Neatly arranged cleaning supplies suggest a methodical approach, but it’s unclear who could have used them.",
      },
    ],
    isEnding: false,
  },

  "loading-dock-scene": {
    id: "loading-dock-scene",
    text: "At the loading dock, the area is quiet. Empty carts and scattered packing materials suggest something was moved in a hurry. Among the mess, a specialized maintenance key and a custom floor-polishing tool lie on the ground, the kind only custodians carry.",
    choices: [
      {
        text: "Inspect the barrels near the dock",
        nextId: "phone-call-scene",
        cc: 25,
        ip: 20,
        evidence: "tony's_tools",
        gainsText:
          "You recognize the custodian's maintenance key and floor-polishing tool. Someone with insider access — likely Tony — must have handled these barrels recently.",
      },
      {
        text: "Check the empty crates and packing materials",
        nextId: "phone-call-scene",
        cc: 15,
        ip: 20,
        evidence: null, //"recent_movement"
        gainsText:
          "The crates are empty, but the disturbed packaging indicates that something valuable was moved quickly — the gold is definitely gone.",
      },
    ],
    isEnding: false,
  },

  "phone-call-scene": {
    id: "phone-call-scene",
    text: "Your phone buzzes — an incoming call from the bank manager. She sounds anxious and tells you directly: 'I think Marcus, the security guard, might have a connection to a historical society that's rumored to covet valuable artifacts. It could be related to the missing gold.'",
    choices: [
      {
        text: "Take her tip seriously",
        nextId: "police-intel-scene",
        cc: 10,
        ip: 10,
        evidence: "manager_tip",
        gainsText:
          "You decide Marcus's historical society connection is worth investigating. You plan to request a detailed background report on him to see if it sheds light on the gold's disappearance.",
      },
      {
        text: "Ignore the tip for now",
        nextId: "police-intel-scene",
        cc: 20,
        ip: 10,
        evidence: "manager_tip_ignored",
        gainsText:
          "You decide the manager’s tip might be just speculation. You make a note of it but focus on other leads, keeping an open mind for now.",
      },
    ],
    isEnding: false,
  },

  "police-intel-scene": {
    id: "police-intel-scene",
    text: "Back at your desk, you review the case files and access logs. There’s a lot to sift through, and you need to decide which leads are worth pursuing first.",
    choices: [
      {
        text: "Review Marcus’s background report",
        nextId: "final-accusation-scene",
        cc: 25,
        ip: 15,
        evidence: "marcus_background",
        gainsText:
          "Marcus was once part of a historical society rumored to covet valuable artifacts. This raises questions about his possible motives.",
      },
      {
        text: "Review Tony’s recent activity",
        nextId: "final-accusation-scene",
        cc: 25,
        ip: 15,
        evidence: "tony_suspicious_activity",
        gainsText:
          "Tony’s access card was used frequently just before the explosion, placing him near key areas at critical times.",
      },
    ],
    isEnding: false,
  },

  "final-accusation-scene": {
    id: "final-accusation-scene",
    text: "The investigation has reached a breaking point. You’ve followed one path, but pieces of the puzzle are still missing. Authorities are pushing for an immediate arrest. You have no choice but to point a finger — whether it’s the right one or not, the next move is yours.",
    choices: [
      {
        text: "Accuse Tony, the custodian",
        nextId: "resolve-tony-accusation",
        cc: 0,
        ip: 0,
        evidence: null,
      },
      {
        text: "Accuse Marcus, the security guard",
        nextId: "resolve-marcus-accusation",
        cc: 0,
        ip: 0,
        evidence: null,
      },
      {
        text: "Accuse the Bank Manager",
        nextId: "resolve-manager-accusation",
        cc: 0,
        ip: 0,
        evidence: null,
      },
    ],
    isEnding: false,
  },

  "resolve-tony-accusation": {
    id: "resolve-tony-accusation",
    text: "You present the evidence against Tony: the maintenance key, the floor-polishing tool, scuff marks leading to the hidden passage, and suspicious access logs. Tony looks stunned, realizing the game is up.",
    choices: [
      {
        text: "Officially charge Tony",
        nextId: null,
        cc: 0,
        ip: 0,
        evidence: null,
        gainsText:
          "Following your gut leads to a breakthrough — Tony’s calm facade begins to crack, showing that your instincts were right.",
      },
    ],
    isEnding: false,
  },

  "resolve-marcus-accusation": {
    id: "resolve-marcus-accusation",
    text: "You accuse Marcus, the security guard. He looks shocked, insisting he had nothing to do with the explosion. Tony watches silently from the shadows, and you notice a subtle smirk as you arrest Marcus.",
    choices: [
      {
        text: "Officially charge Marcus",
        nextId: "ending-bad",
        cc: 0,
        ip: 0,
        evidence: null,
        gainsText: "Arresting Marcus turns out to be a mistake.",
      },
    ],
    isEnding: true,
  },

  "resolve-manager-accusation": {
    id: "resolve-manager-accusation",
    text: "You point your finger at the bank manager. She protests her innocence, but you proceed with the arrest.",
    choices: [
      {
        text: "Officially charge the bank manager",
        nextId: "ending-bad",
        cc: 0,
        ip: 0,
        evidence: null,
        gainsText: "Arresting the bank manager turns out to be a mistake.",
      },
    ],
  },

  "ending-good": {
    id: "ending-good",
    text: "After careful investigation, all evidence points toward Tony. The gold was hidden temporarily in the secret passage, and the vault explosion served as a diversion. Tony is apprehended based on your findings, and the stolen gold is recovered. Marcus’s connection to the historical society was a red herring, misleading but ultimately irrelevant to the crime.",
    choices: [],
    isEnding: true,
    endingTitle: "Culprit Caught, Gold Recovered!",
  },

  "ending-bad": {
    id: "ending-bad",
    text: "Your investigation fails to uncover enough evidence. Tony slips away with the gold, leaving unanswered questions. Marcus’s past raises suspicion, but the real crime remains unpunished.",
    choices: [],
    isEnding: true,
    endingTitle: "Culprit Escapes ...",
  },

  "ending-neutral": {
    id: "ending-neutral",
    text: "You uncover pieces of the puzzle, but the evidence is inconclusive. The gold’s fate remains uncertain, and your investigation ends without a definitive resolution.",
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
const maxCC = 150;
const maxIP = 50;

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
  return storyNodes[sceneId];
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
  console.log(scene.text);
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
  cc_percent = (case_confidence / maxCC) * 100;
  return cc_percent;
}

function calcPlayerProgres(ip) {
  investigation_progress += ip;
  ip_percent = (investigation_progress / maxIP) * 100;
  return ip_percent;
}

function findEnding(selectedChoice) {
  let accused = playerAccused; // "tony", "marcus", or "manager"
  let cc = playerCC; // player's Cleverness/Critical thinking score

  let nextSceneId = selectedChoice.nextId;

  switch (accused) {
    case "tony":
      if (cc >= 80) {
        nextSceneId = "ending-good"; // Tony caught, gold recovered
      } else if (cc >= 50) {
        nextSceneId = "ending-neutral"; // Tony caught, gold partially recovered
      } else {
        nextSceneId = "ending-bad"; // Tony escapes with gold
      }
      break;

    case "marcus":
    case "manager":
      nextSceneId = "ending-bad"; // Wrong accusation, Tony escapes
      break;

    default:
      console.error("Invalid accused character");
      nextSceneId = "ending-neutral"; // fallback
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
  const selectedChoice = scene.choices[choiceNumber - 1];

  if (selectedChoice.nextId === null) {
    selectedChoice.nextId = "ending-neutral";
  }

  if (selectedChoice.evidence !== null || selectedChoice.evidence !== "") {
    evidence.push(selectedChoice.evidence);
  }

  console.log(
    "Investigation Progress: " + calcPlayerProgres(selectedChoice.ip) + "%",
  );
  console.log(`Case Confidence: ${calcPlayerConfidence(selectedChoice.cc)}%`);
  console.log(`${selectedChoice.gainsText}\n` + "Evidence: " + evidence);

  visitedScenes.push(sceneId);

  return selectedChoice.nextId;
}

// restartGame()
// Resets all state back to the beginning.
// Do not call displayScene here - the game loop handles that after restart.
function restartGame() {
  // TODO: Set currentSceneId back to "start"
  // TODO: Clear visitedScenes by setting visitedScenes.length = 0

  currentSceneId = "start";
  visitedScenes.length = 0;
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
