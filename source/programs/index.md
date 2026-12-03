---
title: Programs
seo_title: "AI labs and company programs — Gleb Kalinin"
description: "Small-group AI labs for people who don’t code, and programs built for companies around their team, tools and real problems."
layout: programs
lang: en
home_style: true
home_scripts: true
og_image: /images/og/og-home-en-v2.png
og_image_alt: "Gleb Kalinin: learning to work with AI through meaningful practice. Portrait, product lead since 2001, teaching AI since 2022, and three AI labs: Goal-Driven AI, Claude Code Lab, Goal-Driven Design"

# Section copy (intro and pullquote are HTML). Labs and quotes:
# source/_data/redesign.yml. Russian page: source/ru/programs/index.md.
# Page header (HTML allowed in intro).
header:
  title: "AI programs built around your team’s work"
  intro: "For companies I build a program around your team, your tools and the problems you actually have. I also run open small-group labs where product people, designers, engineers, analysts, lawyers and other knowledge workers learn to work with AI agents on their own tasks, live online."
  labs_link: "Open labs for individuals"

# "What your company gets": the first, large block. Three course parts as
# cards, then a client case and its reviews (reviews hidden while empty).
company_course:
  title: "What your company gets"
  lede: "A structured course built for your team. Everyone gets the same grounding in how AI agents work, then learns the agents your team will actually use, on its own tasks."
  parts:
    - title: "What an agent is"
      text: "A common introduction for the whole team, with just enough technical detail. A chatbot answers in a window. An agent works with your files, runs tools and takes several steps toward a goal. So the question changes from what to ask to what to delegate, and how to check the result."
    - title: "The agents your team will use"
      text: "Hands-on with Claude Code, OpenAI Codex, Claude Cowork or other agents, chosen for your stack and your people: who works in a terminal, who in a desktop app, and what has to stay on your own machines."
    - title: "Your team’s own work"
      text: "Each person works on real tasks from their job. The team keeps the workflows, the skills and prompts behind them, and the judgment about where an agent helps and where a person decides."
  practice:
    title: "What a practice lesson looks like"
    lede: "Theory with examples, then live work on a real task, then a demo and feedback. A few frames from the lessons."
    slides:
      - { type: shot, src: /images/programs/practice/lesson-goal-anatomy.webp, w: 860, h: 720, caption: "Theory: five ingredients of a goal an agent can work toward" }
      - { type: shot, src: /images/programs/practice/lesson-goal-practice.webp, w: 860, h: 720, caption: "Live practice: writing a goal for a real batch of transcripts" }
      - { type: shot, src: /images/programs/practice/lesson-prompt.webp, w: 650, h: 730, caption: "A ready prompt each person adapts to their own work" }
      - { type: shot, src: /images/programs/practice/agents-what-en.webp, w: 1280, h: 720, caption: "What an agent is: its own role, memory and tools" }
      - { type: shot, src: /images/programs/practice/beyond-gap-en.webp, w: 1280, h: 720, caption: "Why ideas now move faster than interfaces" }
      - { type: shot, src: /images/programs/practice/market-report.webp, w: 1280, h: 720, caption: "Built in a session: a market report from job-posting data" }
      - { type: shot, src: /images/programs/practice/market-chart.webp, w: 1280, h: 720, caption: "The same report, further down: who hires designers" }
      - { type: shot, src: /images/programs/practice/video-kinetic-type.webp, w: 1200, h: 960, caption: "Video workshop: a kinetic-type clip made with an agent, in a timeline editor" }
  case_title: "Motka, product design studio"
  case_text: "Motka, a product design studio in Moscow and Ljubljana since 2005, brought its whole team through a six-week lab. They worked on their own projects: a prompt pack for moving a design system from Figma to Webflow, which now underpins other client projects, and a commercial-proposal generator kept as a reusable skill."
  reviews:
    - { text: "Night and day between where we started and where we are.", name: "Phil Smirnov", note: "Design Director, Motka" }
    - { text: "And the main thing is that I managed to make something myself.", name: "Elena Nochka", note: "Commercial Director, Motka" }
    - { text: "I’ve become quite bold with all of it.", name: "Natasha Bulanova", note: "UX Designer & Team Lead, Motka" }
    - { text: "A landing page that used to take hours, done in a couple of iterations.", name: "A Motka designer", note: "team session" }

  more_cases:
    - title: "Anna B., print shop owner"
      text:
        - "Anna has run a print shop for 20 years and had never coded. In her first lab she moved payroll and prepress checks of client files to Claude Code."
        - "In her second lab she took on proofreading, the step that held up urgent orders for a week while the shop looked for a free proofreader and negotiated price and deadline. She gave Claude a job a paid proofreader had already checked, and it found five errors the proofreader had missed, one of them on the cover."
        - "The lab then built PrintProof with her team as a worked example: an agent on the Claude Agent SDK that checks DOCX, PDF and images, quotes time and price up front and shows every correction with the reason for it, so a manager only accepts or rejects. Her team is testing it on real orders."
      quote: { text: "My grown son says no one would believe his mother codes at 3 a.m. and sends him terminal commands.", name: "Anna B.", note: "print shop owner" }
      links:
        - { href: "https://github.com/glebis/print-proof-agent", text: "PrintProof on GitHub, open source" }
      shots:
        - { src: /images/programs/printproof/printproof-layout.webp, alt: "PrintProof checking a booklet layout: numbered flags on the page, each with its note and confidence, to accept or reject", caption: "A booklet layout: every flag on the page has a note to accept or reject" }
        - { src: /images/programs/printproof/printproof-edits.webp, alt: "PrintProof text review: suggested typography fixes such as quotes and dashes, each with accept and reject buttons", caption: "Text edits: nothing goes to print until the manager accepts it" }
  presentation:
    title: "Get the full presentation"
    lede: "Nine pages on the team lab: the format, what a lesson looks like, client cases and a first session. I’ll email you the link."
    label: "Your work email"
    placeholder: "you@company.com"
    button: "Send me the presentation"
    sending: "Sending…"
    sent: "Sent. Check your inbox in a minute (and the spam folder, just in case)."
    error: "That didn’t work. Check the address, or write to gleb@salient.community."
    invalid: "That doesn’t look like an email address. Check it and try again."
    consent: "I use your address only to send the presentation and, at most, one personal follow-up. It isn’t added to any list."
# "For companies" block under the header (offer partial: intro, two buttons,
# three points). The header and nav "Work with me" buttons jump here.
about_mini:
  title: "Who runs the programs"
  alt: "Gleb Kalinin, colour portrait in black glasses"
  text:
    - "I’m Gleb Kalinin, based in Berlin. I’ve built internet products since 2001: Chief Product Officer at OZON.travel, head of content at Ostrovok, new services for Russian Post. Today I build products with AI agents and use them every day myself."
    - "I’ve run labs on AI agents since 2022. More than 500 people have taken part, most of them not developers, and I host AGENCY, a community of about 170 people who build with AI. Everything I teach I try on my own work first."
  links: "<a href=\"/#about\">More about me</a> · <a href=\"https://www.linkedin.com/in/glebkalinin/\" target=\"_blank\" rel=\"noopener\">LinkedIn ↗</a>"
companies:
  title: "How a company program comes together"
  intro: "We shape the course together, from a first call to what stays with your team."
  cta_text: "Email me about your team"
  cta2_text: "Message me on WhatsApp"
  items:
    - title: "We start from your team’s work"
      text: "A call about where your team loses time and where AI could help. I look at the tasks, tools and constraints before proposing a program."
    - title: "A program around your tasks"
      text: "Live sessions where your team works on its own cases, with support between sessions. Length, pace and group mix depend on what you need."
    - title: "What stays with your team"
      text: "Working agent workflows, the skills and prompts behind them, and people who know where an agent helps and where the decision stays with them."


programs:
  title: "One approach: Goal-Driven AI"
  labs_title: "Open labs for individuals"
  labs_intro: "These open labs also show how a program can be set up for a company. For a team we adjust the format to its needs, requirements and constraints, and agree on the stack, timeline, tools and other conditions together."
  intro:
    - "Each program runs four to eight weeks: live sessions and practice on your own tasks, with a support chat, assistant bots, skills and interactive tools."
    - "Every program is built on the same approach, which I call <strong>Goal-Driven AI</strong>. We don’t start from a catalogue of what AI can do. We start by finding a real goal in your life that AI can help you reach. We explore and test where an agent can help and where the decision has to stay yours. We move step by step, checking the result as we go, look at where the agent failed, iterate and look for solutions."
  video:
    src: /images/programs/lab-reel/lab-reel.mp4
    poster: /images/programs/lab-reel/lab-reel-poster.webp
    label: "Screens from recent lab sessions"
    caption: "Screens from recent sessions: agents researching, writing, building tools and making video"
    hint: "Hover to play"
  pullquote: "Tools change every month and become interchangeable; the approach to the work is what stays."
  quotes_title: "What participants say"
  quotes_more: "Show all"
  quotes_less: "Show less"
---
