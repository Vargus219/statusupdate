import type { Episode } from '../types';

/**
 * Episode 1: The Screenshot Dilemma
 * Focus: Privacy and consent in digital spaces
 * Theme: Digital paper trails and irreversible consequences
 */
const episode1: Episode = {
  id: 'ep1-screenshot',
  title: 'The Screenshot Dilemma',
  description: 'Maya shares a cringe photo. Liam wants a screenshot. What will you do?',
  startNodeId: 'start',
  nodes: {
    start: {
      id: 'start',
      type: 'message',
      sender: 'Maya',
      text: "OMG you guys, look at this throwback photo I found from middle school 😂",
      next: 'maya-photo',
    },
    'maya-photo': {
      id: 'maya-photo',
      type: 'image',
      url: 'https://via.placeholder.com/400x300/FF69B4/FFFFFF?text=Awkward+Middle+School+Photo',
      caption: 'me at the science fair... those braces 💀',
      sender: 'Maya',
      next: 'liam-reaction',
      delay: 1200,
    },
    'liam-reaction': {
      id: 'liam-reaction',
      type: 'message',
      sender: 'Liam',
      text: "HAHAHA this is GOLD 😂😂😂",
      next: 'liam-screenshot-request',
      delay: 1000,
    },
    'liam-screenshot-request': {
      id: 'liam-screenshot-request',
      type: 'message',
      sender: 'Liam',
      text: "I'm def screenshotting this for the yearbook committee",
      next: 'maya-protest',
      delay: 1500,
    },
    'maya-protest': {
      id: 'maya-protest',
      type: 'message',
      sender: 'Maya',
      text: "wait no Liam I'm serious don't screenshot it",
      next: 'maya-plea',
      delay: 1000,
    },
    'maya-plea': {
      id: 'maya-plea',
      type: 'message',
      sender: 'Maya',
      text: "I only shared it here because I trust you all...",
      next: 'choice-1',
      delay: 1200,
    },
    'choice-1': {
      id: 'choice-1',
      type: 'choice',
      choices: [
        {
          text: "Back Maya up: \"Liam, she asked you not to. Delete it.\"",
          next: 'upstander-path',
          archetype: 'upstander',
          impact: {
            socialBattery: -5,
            reputation: 10,
            relationships: { Maya: 15, Liam: -10 },
          },
          innerThought: {
            text: "Standing up for Maya is the right thing to do, even if Liam gets annoyed.",
            archetype: 'upstander',
          },
        },
        {
          text: "Stay silent and watch what happens",
          next: 'bystander-path',
          archetype: 'bystander',
          impact: {
            socialBattery: -10,
            reputation: -5,
            relationships: { Maya: -10, Liam: 5 },
          },
          innerThought: {
            text: "If I don't say anything, maybe this will just blow over...",
            archetype: 'bystander',
          },
        },
        {
          text: "\"Lol Maya it's not that bad, chill out\"",
          next: 'colluder-path',
          archetype: 'colluder',
          impact: {
            socialBattery: 5,
            reputation: -10,
            relationships: { Maya: -15, Liam: 10 },
          },
          innerThought: {
            text: "If I side with Liam, I'll look cool and avoid conflict.",
            archetype: 'colluder',
          },
        },
      ],
    },
    'upstander-path': {
      id: 'upstander-path',
      type: 'message',
      sender: 'Liam',
      text: "Wow okay, didn't realize everyone was so serious",
      next: 'liam-deletes',
      delay: 1500,
    },
    'liam-deletes': {
      id: 'liam-deletes',
      type: 'system',
      text: 'Liam deleted the screenshot',
      next: 'maya-thanks',
      delay: 1000,
    },
    'maya-thanks': {
      id: 'maya-thanks',
      type: 'message',
      sender: 'Maya',
      text: "Thanks for having my back ❤️",
      next: 'end-upstander',
      delay: 1000,
    },
    'end-upstander': {
      id: 'end-upstander',
      type: 'end',
      finalArchetype: 'upstander',
    },
    'bystander-path': {
      id: 'bystander-path',
      type: 'message',
      sender: 'Liam',
      text: "Screenshot saved! This is going in the group chat hall of fame",
      next: 'maya-leaves',
      delay: 1500,
    },
    'maya-leaves': {
      id: 'maya-leaves',
      type: 'system',
      text: 'Maya left the group',
      next: 'alex-comment',
      delay: 1000,
    },
    'alex-comment': {
      id: 'alex-comment',
      type: 'message',
      sender: 'Alex',
      text: "That was messed up. You could've said something.",
      next: 'end-bystander',
      delay: 1200,
    },
    'end-bystander': {
      id: 'end-bystander',
      type: 'end',
      finalArchetype: 'bystander',
    },
    'colluder-path': {
      id: 'colluder-path',
      type: 'message',
      sender: 'Liam',
      text: "Exactly! Maya you're being dramatic",
      next: 'liam-shares-wider',
      delay: 1000,
    },
    'liam-shares-wider': {
      id: 'liam-shares-wider',
      type: 'system',
      text: 'Liam shared the photo to "The Real Squad"',
      next: 'maya-leaves-colluder',
      delay: 1500,
    },
    'maya-leaves-colluder': {
      id: 'maya-leaves-colluder',
      type: 'system',
      text: 'Maya left the group',
      next: 'alex-disappointed',
      delay: 1000,
    },
    'alex-disappointed': {
      id: 'alex-disappointed',
      type: 'message',
      sender: 'Alex',
      text: "Wow. Can't believe you sided with Liam on this.",
      next: 'end-colluder',
      delay: 1500,
    },
    'end-colluder': {
      id: 'end-colluder',
      type: 'end',
      finalArchetype: 'colluder',
    },
  },
  reportConfig: {
    title: 'Episode 1: Privacy Impact Report',
    archetypeDescriptions: {
      upstander: {
        title: 'The Upstander',
        description: 'You stood up for Maya when her privacy was violated. You prioritized her consent over social comfort.',
        consequences: [
          'Maya trusts you and feels safe sharing with you in the future',
          'Liam may be annoyed in the short term, but respects boundaries',
          'You demonstrated that consent matters, even in "small" situations',
        ],
      },
      bystander: {
        title: 'The Bystander',
        description: 'You watched Maya\'s privacy get violated without speaking up. Silence can be complicity.',
        consequences: [
          'Maya feels betrayed and may not trust the group anymore',
          'Your inaction normalized the boundary violation',
          'Future conflicts may be harder because you didn\'t set a precedent',
        ],
      },
      colluder: {
        title: 'The Colluder',
        description: 'You actively minimized Maya\'s concerns and sided with the person violating her privacy.',
        consequences: [
          'Maya lost trust in you and the entire group',
          'You reinforced harmful behavior by making Liam feel justified',
          'Your reputation as someone who respects others is damaged',
        ],
      },
    },
    metrics: {
      socialBattery: {
        label: 'Social Battery',
        lowDescription: 'Speaking up or staying silent stressed you out. Digital conflict is draining.',
        medDescription: 'You\'re managing the social pressure, but it takes effort.',
        highDescription: 'You\'re comfortable with your choices and handling social dynamics well.',
      },
      reputation: {
        label: 'Reputation',
        lowDescription: 'Others see you as someone who doesn\'t respect boundaries.',
        medDescription: 'Your reputation is mixed - some respect you, others don\'t.',
        highDescription: 'You\'re seen as trustworthy and principled.',
      },
    },
    relationshipLabels: {
      Liam: 'Liam (Boundary Pusher)',
      Maya: 'Maya (Privacy Advocate)',
      Alex: 'Alex (Observer)',
      Jordan: 'Jordan (Neutral)',
    },
    keyTakeaways: [
      'Screenshots create permanent records that can be shared without consent',
      'Just because something is shared in a private chat doesn\'t make it public property',
      'Speaking up for others\' privacy can be uncomfortable but is crucial for trust',
      'Silence or minimizing someone\'s concerns makes you part of the problem',
    ],
  },
};

/**
 * Episode 2: The Group Chat Exclusion
 * Focus: Social exclusion and honesty vs. convenience
 * Theme: "The Real Squad" excluding Alex
 */
const episode2: Episode = {
  id: 'ep2-exclusion',
  title: 'The Group Chat Exclusion',
  description: '"The Real Squad" is planning a party without Alex. Do you tell the truth?',
  startNodeId: 'start',
  nodes: {
    start: {
      id: 'start',
      type: 'system',
      text: 'New group: "The Real Squad" (You, Liam, Maya, Jordan)',
      next: 'jordan-announcement',
      delay: 500,
    },
    'jordan-announcement': {
      id: 'jordan-announcement',
      type: 'message',
      sender: 'Jordan',
      text: "Yo! Pizza party at my place Friday night 🍕",
      next: 'liam-excitement',
      delay: 1000,
    },
    'liam-excitement': {
      id: 'liam-excitement',
      type: 'message',
      sender: 'Liam',
      text: "YES! Finally a squad hangout without Alex third-wheeling",
      next: 'maya-agrees',
      delay: 1200,
    },
    'maya-agrees': {
      id: 'maya-agrees',
      type: 'message',
      sender: 'Maya',
      text: "honestly yeah... Alex has been kinda annoying lately",
      next: 'switch-to-main',
      delay: 1500,
    },
    'switch-to-main': {
      id: 'switch-to-main',
      type: 'system',
      text: 'Switched to: Main Group (You, Liam, Maya, Jordan, Alex)',
      next: 'alex-asks',
      delay: 1000,
    },
    'alex-asks': {
      id: 'alex-asks',
      type: 'message',
      sender: 'Alex',
      text: "Hey what are you all doing Friday? Want to catch a movie?",
      next: 'choice-1',
      delay: 1500,
    },
    'choice-1': {
      id: 'choice-1',
      type: 'choice',
      choices: [
        {
          text: "Tell the truth: \"Some of us are hanging at Jordan's, but you weren't invited. Sorry.\"",
          next: 'honest-path',
          archetype: 'upstander',
          impact: {
            socialBattery: -15,
            reputation: 5,
            relationships: { Alex: 10, Jordan: -10, Liam: -10, Maya: -5 },
          },
          innerThought: {
            text: "This will be awkward, but Alex deserves to know the truth.",
            archetype: 'upstander',
          },
        },
        {
          text: "Lie: \"I have family stuff, sorry!\"",
          next: 'lie-path',
          archetype: 'colluder',
          impact: {
            socialBattery: -5,
            reputation: -10,
            relationships: { Alex: -15, Jordan: 5, Liam: 5, Maya: 5 },
          },
          innerThought: {
            text: "A white lie keeps everyone happy and avoids drama.",
            archetype: 'colluder',
          },
        },
        {
          text: "Deflect: \"Not sure yet, still figuring out my plans\"",
          next: 'deflect-path',
          archetype: 'bystander',
          impact: {
            socialBattery: -8,
            reputation: -5,
            relationships: { Alex: -5, Jordan: 2, Liam: 2 },
          },
          innerThought: {
            text: "If I stay vague, maybe Alex won't push further...",
            archetype: 'bystander',
          },
        },
      ],
    },
    'honest-path': {
      id: 'honest-path',
      type: 'message',
      sender: 'Alex',
      text: "Oh... okay. Thanks for being honest I guess.",
      next: 'switch-to-real-squad-angry',
      delay: 2000,
    },
    'switch-to-real-squad-angry': {
      id: 'switch-to-real-squad-angry',
      type: 'system',
      text: 'Switched to: "The Real Squad"',
      next: 'liam-angry',
      delay: 800,
    },
    'liam-angry': {
      id: 'liam-angry',
      type: 'message',
      sender: 'Liam',
      text: "Dude why did you tell Alex?? Now it's going to be weird",
      next: 'maya-confused',
      delay: 1200,
    },
    'maya-confused': {
      id: 'maya-confused',
      type: 'message',
      sender: 'Maya',
      text: "yeah that was kind of unnecessary...",
      next: 'jordan-appreciates',
      delay: 1000,
    },
    'jordan-appreciates': {
      id: 'jordan-appreciates',
      type: 'message',
      sender: 'Jordan',
      text: "Actually I respect that. At least you didn't lie to Alex's face.",
      next: 'end-honest',
      delay: 1500,
    },
    'end-honest': {
      id: 'end-honest',
      type: 'end',
      finalArchetype: 'upstander',
    },
    'lie-path': {
      id: 'lie-path',
      type: 'message',
      sender: 'Alex',
      text: "No worries! Have fun with your family 😊",
      next: 'switch-friday-night',
      delay: 1000,
    },
    'switch-friday-night': {
      id: 'switch-friday-night',
      type: 'system',
      text: 'Friday night - At Jordan\'s house',
      next: 'maya-posts-story',
      delay: 1500,
    },
    'maya-posts-story': {
      id: 'maya-posts-story',
      type: 'system',
      text: 'Maya posted to her story: [Photo of the pizza party]',
      next: 'switch-to-main-awkward',
      delay: 1000,
    },
    'switch-to-main-awkward': {
      id: 'switch-to-main-awkward',
      type: 'system',
      text: 'Switched to: Main Group',
      next: 'alex-confronts',
      delay: 800,
    },
    'alex-confronts': {
      id: 'alex-confronts',
      type: 'message',
      sender: 'Alex',
      text: "I thought you had family stuff? I saw Maya's story.",
      next: 'alex-hurt',
      delay: 1500,
    },
    'alex-hurt': {
      id: 'alex-hurt',
      type: 'message',
      sender: 'Alex',
      text: "You literally lied to my face. That hurts more than not being invited.",
      next: 'end-lie',
      delay: 1500,
    },
    'end-lie': {
      id: 'end-lie',
      type: 'end',
      finalArchetype: 'colluder',
    },
    'deflect-path': {
      id: 'deflect-path',
      type: 'message',
      sender: 'Alex',
      text: "Okay, well let me know if you figure it out!",
      next: 'switch-friday-deflect',
      delay: 1000,
    },
    'switch-friday-deflect': {
      id: 'switch-friday-deflect',
      type: 'system',
      text: 'Friday night - At Jordan\'s house',
      next: 'alex-sees-story',
      delay: 1500,
    },
    'alex-sees-story': {
      id: 'alex-sees-story',
      type: 'system',
      text: 'Maya posted to her story: [Photo of the pizza party]',
      next: 'switch-main-deflect',
      delay: 1000,
    },
    'switch-main-deflect': {
      id: 'switch-main-deflect',
      type: 'system',
      text: 'Switched to: Main Group',
      next: 'alex-realizes',
      delay: 800,
    },
    'alex-realizes': {
      id: 'alex-realizes',
      type: 'message',
      sender: 'Alex',
      text: "So I guess you all \"figured out your plans\" together huh",
      next: 'alex-disappointed',
      delay: 1500,
    },
    'alex-disappointed': {
      id: 'alex-disappointed',
      type: 'message',
      sender: 'Alex',
      text: "Would've preferred honesty over whatever this was.",
      next: 'end-deflect',
      delay: 1500,
    },
    'end-deflect': {
      id: 'end-deflect',
      type: 'end',
      finalArchetype: 'bystander',
    },
  },
  reportConfig: {
    title: 'Episode 2: Exclusion Impact Report',
    archetypeDescriptions: {
      upstander: {
        title: 'The Truth-Teller',
        description: 'You chose uncomfortable honesty over convenient lies. You prioritized Alex\'s dignity.',
        consequences: [
          'Alex knows where they stand and can make informed decisions',
          'The excluding group may be annoyed, but respects your integrity',
          'You set a precedent that you won\'t participate in deception',
        ],
      },
      bystander: {
        title: 'The Avoider',
        description: 'You tried to dodge the situation, but social media exposed the truth anyway.',
        consequences: [
          'Alex feels doubly hurt - excluded AND misled',
          'Your vague response made the discovery more painful',
          'Trust is damaged because you weren\'t straightforward',
        ],
      },
      colluder: {
        title: 'The Deceiver',
        description: 'You actively lied to protect the excluding group and avoid discomfort.',
        consequences: [
          'Alex discovered the lie through social media, compounding the hurt',
          'Being lied to is often worse than exclusion itself',
          'Your reputation for honesty is severely damaged',
        ],
      },
    },
    metrics: {
      socialBattery: {
        label: 'Social Battery',
        lowDescription: 'Navigating exclusion and honesty is emotionally exhausting.',
        medDescription: 'The social tension is weighing on you.',
        highDescription: 'You\'re handling the social complexity with relative ease.',
      },
      reputation: {
        label: 'Reputation',
        lowDescription: 'You\'re seen as untrustworthy or conflict-avoidant.',
        medDescription: 'Your reputation is mixed based on how different people view your choice.',
        highDescription: 'You\'re respected for your integrity.',
      },
    },
    relationshipLabels: {
      Liam: 'Liam (Excluder)',
      Maya: 'Maya (Follower)',
      Alex: 'Alex (Excluded)',
      Jordan: 'Jordan (Party Host)',
    },
    keyTakeaways: [
      'Social media makes lies and deception much easier to discover',
      'Being lied to often hurts more than the original exclusion',
      'Honesty, even when uncomfortable, preserves trust and dignity',
      'Staying silent or vague still makes you complicit in exclusion',
    ],
  },
};

/**
 * Episode 3: The Rumor Mill (STUB)
 * Focus: Misinformation and fact-checking
 * Theme: How rumors spread and the responsibility to verify before sharing
 */
const episode3: Episode = {
  id: 'ep3-rumor',
  title: 'The Rumor Mill',
  description: 'A rumor about Jordan is spreading fast. Do you fact-check before sharing?',
  locked: true,
  startNodeId: 'start',
  nodes: {
    start: {
      id: 'start',
      type: 'message',
      sender: 'Liam',
      text: "Did you hear what Jordan did at the party last weekend?",
      next: 'end',
      delay: 1000,
    },
    end: {
      id: 'end',
      type: 'end',
      finalArchetype: 'bystander',
    },
  },
  reportConfig: {
    title: 'Episode 3: Misinformation Impact Report',
    archetypeDescriptions: {
      upstander: {
        title: 'The Fact-Checker',
        description: 'You verified information before spreading it.',
        consequences: ['Prevented misinformation spread', 'Protected Jordan\'s reputation'],
      },
    },
    metrics: {
      socialBattery: {
        label: 'Social Battery',
        lowDescription: 'Stressed about misinformation.',
        medDescription: 'Managing the situation.',
        highDescription: 'Confident in your fact-checking.',
      },
      reputation: {
        label: 'Reputation',
        lowDescription: 'Seen as gullible.',
        medDescription: 'Mixed reputation.',
        highDescription: 'Respected for critical thinking.',
      },
    },
    relationshipLabels: {
      Liam: 'Liam',
      Maya: 'Maya',
      Alex: 'Alex',
      Jordan: 'Jordan',
    },
    keyTakeaways: [
      'Always verify information before sharing',
      'Rumors can permanently damage reputations',
    ],
  },
};

// Export all episodes
export const episodes: Episode[] = [episode1, episode2, episode3];
