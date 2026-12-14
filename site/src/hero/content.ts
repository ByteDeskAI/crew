import type { Story } from './story';

export const product = {
  "name": "Crew",
  "logo": "/identity/logo.svg",
  "harness": "Codex",
  "headline": [
    "Give each agent",
    "the right skills."
  ],
  "intro": "Describe the change you want to make. Crew picks the roles, puts them in order and tells each agent what to deliver.",
  "primary": {
    "label": "Install Crew",
    "href": "#install"
  },
  "secondary": {
    "label": "Read docs",
    "href": "/docs"
  }
} as const;

export const stories = [
  {
    "key": "a",
    "index": 0,
    "title": "The fitting room",
    "summary": "Crew matches a dashboard review to one role and gives Claude an armful of spare badges.",
    "cues": [
      {
        "at": 0,
        "speaker": "Codex",
        "text": "Seven roles. I can barely see."
      },
      {
        "at": 2.1,
        "speaker": "Pi",
        "text": "Who should review this dashboard diff?"
      },
      {
        "at": 5.2,
        "speaker": "Crew",
        "text": "Reviewer. We need findings and a verdict."
      },
      {
        "at": 8.4,
        "speaker": "Codex",
        "text": "Reviewer fits. I’ll check the tests."
      },
      {
        "at": 11.5,
        "speaker": "Claude",
        "text": "Who ordered six spare badges?"
      }
    ],
    "dialogue": [
      "Who should check the new dashboard totals?",
      "The reviewer is the best fit for this change.",
      "What should I get back from them?",
      "Ranked findings, a regression check and a recommendation on whether to ship."
    ]
  },
  {
    "key": "b",
    "index": 1,
    "title": "Pass the brief",
    "summary": "Crew routes a chart filter through four roles, from architect to reviewer.",
    "cues": [
      {
        "at": 0,
        "speaker": "Pi",
        "text": "Can we filter the charts by month?"
      },
      {
        "at": 2.1,
        "speaker": "Gemini",
        "text": "Architect first. Then I’ll plan the date range."
      },
      {
        "at": 5,
        "speaker": "Codex",
        "text": "I’m next. I’ll code the filter."
      },
      {
        "at": 9.6,
        "speaker": "Claude",
        "text": "Last stop, review. I’ll check leap years."
      },
      {
        "at": 12,
        "speaker": "Claude",
        "text": "February would like its 29th back."
      }
    ],
    "dialogue": [
      "Who should plan the month filter for our charts?",
      "Start with the architect. The planner turns the design into steps.",
      "Who takes it through implementation and review?",
      "The coder builds it. The reviewer checks that every date lands in the right month."
    ]
  },
  {
    "key": "c",
    "index": 2,
    "title": "Three desks, one diff",
    "summary": "Crew assigns three parallel checks for the login diff to a reviewer, a security auditor and a docs steward.",
    "cues": [
      {
        "at": 0,
        "speaker": "Pi",
        "text": "New login flow. Who checks what?"
      },
      {
        "at": 2,
        "speaker": "Crew",
        "text": "Three roles can check the diff in parallel."
      },
      {
        "at": 6,
        "speaker": "Claude",
        "text": "I’ll check the regression tests."
      },
      {
        "at": 8.6,
        "speaker": "Codex",
        "text": "I’ll audit the change for exposed data."
      },
      {
        "at": 10.5,
        "speaker": "Gemini",
        "text": "I’ll check the login guide. Stamps ready!"
      }
    ],
    "dialogue": [
      "Who can check the login change, including security and docs?",
      "I’d use a reviewer, a security auditor and a docs steward.",
      "Can they all work at once?",
      "Yes. All three can review the same change in parallel."
    ]
  }
] as const satisfies readonly [Story, Story, Story];
