---
theme: default
title: 'Purpose to Product'
titleTemplate: '%s · MSA Monthly Connect'
info: |
  MSA Monthly Connect, December 2026.
  Purpose to Product: Start with something that matters. Design something that helps. With Masham Siddiqui & Zuhair Malik.
author: Masham Siddiqui & Zuhair Malik
colorSchema: dark
canvasWidth: 1280
aspectRatio: 16/9
favicon: /brand/msa-bulb.svg
fonts:
  sans: Segoe UI,Open Sans
  mono: Cascadia Code
  local: Segoe UI
  weights: '300,400,600,700'
transition: msa
duration: 45min
timer: countdown
drawings:
  persist: false
htmlAttrs:
  lang: en-AU
layout: cover
---

<p class="kicker rise" style="--i:1">MSA Monthly Connect · December 2026</p>

<h1 class="rise" style="--i:2">Purpose to <span class="hl">Product</span></h1>

<p class="lede rise" style="--i:3">Start with something that matters. Design something that helps.</p>

<div class="cover-foot rise" style="--i:4">
  <div class="who">
    <span>With <strong>Masham Siddiqui</strong> &amp; <strong>Zuhair Malik</strong></span>
    <span class="mono when"><span class="i-fluent-calendar-24-regular" /> Friday 4 December 2026 · 10:30–11:15 AEDT</span>
  </div>
  <div class="motto mono">
    <span class="tone-blue">Learn</span><i />
    <span class="tone-orange">Build</span><i />
    <span class="tone-green">Share</span>
  </div>
</div>

<style>
.cover-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 1.4rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--ayu-line);
}
.cover-foot .who {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 1.15rem;
}
.cover-foot .when {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--ayu-muted);
}
</style>

<!--
**Host**

Hello everyone!

Ask everyone to put in the chat who they are, what they're studying, what uni they're at and where they're based.

Session time: Friday 4 December 2026, 10:30–11:15 AEDT.
-->

---
layout: default
chrome: false
class: aoc
---

<img class="aoc-art" src="/img/acknowledgement-of-country.webp" alt="Aboriginal dot painting in purple, ochre and orange">

<div class="aoc-band">
  <p class="kicker">Acknowledgement of Country</p>
  <p class="aoc-text">We acknowledge the Traditional Custodians of the land and their continuing connection to our community, and pay our respects to Elders past and present.</p>
</div>

<style>
.aoc {
  padding: 0;
  overflow: hidden;
}
.aoc-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: settle 14s var(--ease-out) both;
}
.aoc-band {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 9rem 4.5rem 2.8rem;
  background: linear-gradient(to top, rgb(13 16 23 / 0.97) 50%, transparent);
  animation: rise 900ms var(--ease-out) both 500ms;
}
.aoc-text {
  margin-top: 0.6rem !important;
  max-width: 50rem;
  font-size: 1.45rem;
  line-height: 1.4;
  color: var(--ayu-fg-strong);
}
</style>

<!--
**Host**

Before we begin, I'd like to acknowledge the traditional custodians of the land and their continuing connection to our community.

We pay respect to them, their culture, and to the elders, both past and present.
-->

---
layout: split
kicker: Accessibility
---

# Live captions & transcription

<ol class="steps">
  <li v-click>Select <strong>More actions</strong> <kbd><span class="i-fluent-more-horizontal-24-filled" /></kbd> in your meeting controls.</li>
  <li v-click>Select <strong>Language and speech</strong> → <strong>Show live captions</strong>.</li>
  <li v-click>To change how they look, select <strong>Caption settings</strong> <kbd><span class="i-fluent-settings-24-regular" /></kbd> → <strong>Caption styles</strong> next to the captions.</li>
  <li v-click>Choose the colour, position and style you want.</li>
</ol>

<a class="mono help rise" style="--i:3" href="https://support.microsoft.com/en-au/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260" target="_blank">
  <span class="i-fluent-closed-caption-24-regular" /> Use live captions in Microsoft Teams meetings
</a>

::right::

<figure class="teams">
  <img src="/img/teams-captions-menu.png" alt="Microsoft Teams More actions menu with Language and speech highlighted">
</figure>

<style>
.steps {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin: 0.8rem 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
  font-size: 1.12rem;
}
.steps li {
  counter-increment: step;
  position: relative;
  padding-left: 2.2rem;
}
.steps li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0.2rem;
  font-family: 'Cascadia Code', monospace;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ayu-accent);
}
.steps kbd {
  display: inline-grid;
  place-items: center;
  width: 1.7rem;
  height: 1.5rem;
  margin: 0 0.15rem;
  vertical-align: -0.25rem;
  border: 1px solid var(--ayu-line);
  border-radius: 6px;
  background: var(--ayu-panel);
  color: var(--ayu-fg-strong);
}
.help {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  width: fit-content;
  margin-top: 0.6rem;
  font-size: 0.85rem;
}
.teams {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--ayu-line);
  border-radius: 14px;
  box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.65);
  animation: rise 900ms var(--ease-out) both 250ms;
}
.teams img {
  display: block;
  width: 460px;
}
</style>

---
layout: center
kicker: Today's hosts
---

<div class="presenters">
  <Person class="rise" style="--i:1" name="Masham Siddiqui" role="Software Engineer" team="Azure Portal team" img="/img/masham-siddiqui.png" tone="blue" :size="190" />
  <Person class="rise" style="--i:2" name="Zuhair Malik" role="Software Engineer" team="Azure Kubernetes Fleet Manager" img="/img/zuhair-malik.png" tone="purple" :size="190" />
</div>

<div class="motto mono rise" style="--i:4">
  <span class="tone-blue">Learn</span><i />
  <span class="tone-orange">Build</span><i />
  <span class="tone-green">Share</span>
</div>

<style>
.presenters {
  display: flex;
  justify-content: center;
  gap: 7rem;
  margin: 2rem 0 2.4rem;
}
</style>

<!--
**Both** · ~1 min

**Zuhair:** Hi everyone, and welcome to this month's MSA Monthly Connect. I'm Zuhair, a Software Engineer working on Azure Kubernetes Fleet Manager. Thanks for spending part of your Friday morning with us.

**Zuhair:** Our guest today is Masham Siddiqui. Masham is a Software Engineer on the Azure Portal team at Microsoft, based in Brisbane. Masham is creative at heart, loves art, and has always enjoyed thinking, making and creating. Masham's session is called "Purpose to Product", and it's about starting with something that matters and designing something that helps.

**Zuhair:** Please drop questions in the chat as we go. Masham's talk runs for about 30 minutes, and we'll have time for questions and real talk at the end.

Masham's headshot is at /img/masham-siddiqui.png. Zuhair's photo is unchanged.
-->

---
kicker: Agenda
---

# Our agenda

<ol class="agenda">
  <li v-click><span class="mono t">01</span><div><strong>Welcome &amp; MSA updates</strong><span>Zuhair Malik</span></div></li>
  <li v-click><span class="mono t">02</span><div><strong>Purpose to Product</strong><span>Guest talk, about 30 minutes · Masham Siddiqui</span></div></li>
  <li v-click><span class="mono t">03</span><div><strong>Questions &amp; real talk</strong><span>Optional, time permitting · Masham &amp; Zuhair</span></div></li>
  <li v-click><span class="mono t">04</span><div><strong>Survey &amp; resources</strong><span>Feedback, Student Hub and recordings</span></div></li>
</ol>

<style>
.agenda {
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
  max-width: 50rem;
}
.agenda li {
  display: grid;
  grid-template-columns: 4rem 1fr;
  align-items: baseline;
  padding: 0.85rem 0;
  border-top: 1px solid var(--ayu-line);
}
.agenda li:last-child { border-bottom: 1px solid var(--ayu-line); }
.agenda .t {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ayu-accent);
}
.agenda div {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  font-size: 1.3rem;
}
.agenda div span {
  font-size: 1.05rem;
  color: var(--ayu-muted);
}
</style>

<!--
**Host**

Here's the shape of the session. We'll do a quick welcome and the MSA updates, then Masham's guest talk, which runs for about 30 minutes. The 30 minutes covers the guest talk only. The MSA announcements, the host introductions and the optional Q&A sit outside that time.

After the talk we'll have optional questions and real talk, then the survey and resources.
-->

---
layout: split
kicker: Get involved
class: brand
---

# Microsoft Learn Student Ambassadors

A program for students who are passionate about technology and eager to share what they know.

<ul class="checks tone-purple">
  <li v-click>Grow your technical <strong>and</strong> leadership skills</li>
  <li v-click>Run AI-driven projects and workshops</li>
  <li v-click>Create video tutorials for other students</li>
</ul>

<a class="mono rise" style="--i:4" href="https://studentambassadors.microsoft.com/" target="_blank">studentambassadors.microsoft.com</a>

::right::

<Browser src="/img/mlsa.webp" url="studentambassadors.microsoft.com" alt="Microsoft Learn Student Ambassadors website" />

<!--
**Host**

A reminder about Microsoft Learn Student Ambassadors. If you want to become a student ambassador, there's a link on the screen to apply.

If you don't know what it is: it's a program designed for students who are passionate about technology and eager to share their knowledge with other people. You develop your technical skills, and also your leadership skills, through AI-driven projects, setting up workshops and creating video tutorials.
-->

---
layout: split
kicker: Learn for free
class: brand
---

# Microsoft Learn Student Hub

A tonne of free resources for learning software development and practising your skills, including the **GitHub Student Developer Pack**.

<a class="mono rise" style="--i:3" href="https://learn.microsoft.com/training/student-hub" target="_blank">learn.microsoft.com/training/student-hub</a>

::right::

<Browser src="/img/student-hub.webp" url="learn.microsoft.com/training/student-hub" alt="Microsoft Learn Student Hub free resources" />

<!--
**Host**

I also want to highlight the Microsoft Student Hub, which contains a tonne of free resources, some of which are pictured. A key callout is the GitHub Student Developer Pack, which a lot of students enjoy.

It's a fantastic resource if you're eager to learn about software development and practise your skills.
-->

---
layout: split
kicker: Recordings
class: brand
---

# Every session is recorded

Catch up on Michelle Sandford's YouTube channel, including our technical workshops.

<div class="links">
  <a v-click class="mono" href="https://aka.ms/MichelleYouTube" target="_blank"><span class="i-simple-icons-youtube" /> aka.ms/MichelleYouTube</a>
  <a v-click class="mono" href="https://aka.ms/MSATech" target="_blank"><span class="i-simple-icons-youtube" /> aka.ms/MSATech</a>
</div>

::right::

<Browser src="/img/michelle-youtube.webp" url="youtube.com/@MichelleSandford" alt="Michelle Sandford's YouTube channel" max-height="430px" />

<style>
.links {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  margin-top: 0.5rem;
}
.links a {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  width: fit-content;
  font-size: 1rem;
}
.links .i-simple-icons-youtube { color: var(--ayu-red); font-size: 1.3rem; }
</style>

<!--
**Host**

All our sessions are recorded, and uploaded to Michelle Sandford's YouTube channel.

There's also a link at the bottom to the technical sessions we've had previously.
-->

---
kicker: Newsletter
class: brand
---

# Microsoft.Source

Sign up for the Microsoft.Source newsletter for:

<div class="source">
  <ul class="checks tone-accent">
    <li v-click>The latest Microsoft articles, documentation and events</li>
    <li v-click>A curated monthly developer newsletter</li>
    <li v-click>Opportunities to connect with other developers</li>
    <li v-click>Training materials and courses for learning and upskilling</li>
  </ul>
  <QrCode class="rise" style="--i:3" url="https://info.microsoft.com/ww-landing-sign-up-for-the-microsoft-source-newsletter.html" caption="aka.ms/microsoft.source" :size="230" />
</div>

<style>
.source {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 4rem;
  margin-top: 2rem;
  font-size: 1.2rem;
}
.source ul.checks { gap: 1.1rem; }
</style>

<!--
**Host**

There's also the Microsoft.Source newsletter, which is curated content for the developer community.

If you're interested in learning about new technologies and want to find opportunities to connect with other developers, this is a really good source. You'll also find information about hackathons, technical training sessions and global developer conferences.

Leave the QR code up for a little bit so people can grab their cameras and take a picture. Move on once everyone has had a couple of seconds.
-->

---
layout: center
kicker: Stay connected
class: brand
---

# Keep up to date with what's coming

Watch your email, and the Facebook and LinkedIn groups.

<div class="socials">
  <QrCode class="rise" style="--i:3" url="https://www.facebook.com/msaaussie" label="Facebook" caption="facebook.com/msaaussie" tone="blue" />
  <QrCode class="rise" style="--i:4" url="https://www.linkedin.com/company/68613080" label="LinkedIn" caption="Microsoft Student Accelerator" tone="blue" />
</div>

<style>
.socials {
  display: flex;
  justify-content: center;
  gap: 6rem;
  margin-top: 2.2rem;
}
</style>

<!--
**Host**

Keep the cameras ready: we've got some more QR codes to keep up to date with what's coming. Watch your emails, and on the left there's the Facebook page for Microsoft Student Accelerator, and on the right the LinkedIn page.

This is where you can stay up to date on announcements for events, learning opportunities and workshops.
-->

---
layout: split
kicker: Meet in person
class: brand
---

# Watch out for in-person events

Scan to follow MSA meetups near you.

<QrCode class="rise meetup" style="--i:3" url="https://aka.ms/MSAMeetup" label="Meetup" caption="aka.ms/MSAMeetup" :size="190" />

::right::

<figure class="photo">
  <img src="/img/msa-meetup.webp" alt="Group photo of students at an MSA in-person meetup">
</figure>

<style>
.meetup { align-items: flex-start; margin-top: 0.6rem; }
.meetup :deep(figcaption) { align-items: flex-start; text-align: left; }
.photo {
  margin: 0;
  overflow: hidden;
  border-radius: 14px;
  box-shadow: 0 30px 60px -20px rgb(0 0 0 / 0.65);
  animation: rise 900ms var(--ease-out) both 200ms;
}
.photo img {
  display: block;
  width: 100%;
  animation: settle 12s var(--ease-out) both;
}
</style>

<!--
**Host**

Something really exciting: we also have in-person events. If you want to stay up to date with in-person events, scan the code on the screen.

At the end of 2024, in December, there was an MSA meetup in Melbourne at the LinkedIn offices, so stay tuned for more in-person events.
-->

---
kicker: The plan
---

# Today's conversation

The guest talk is about 30 minutes. Announcements, introductions and Q&A sit outside that time.

<ul>
  <li v-click>Opening: the two traps (3 min)</li>
  <li v-click>Design: two lenses worth borrowing (1.5 min)</li>
  <li v-click>A framework for understanding problems (5 min)</li>
  <li v-click>The flowers example (8 min)</li>
  <li v-click>A second example: missed handoffs (4 min)</li>
  <li v-click>Let AI expand your thinking (5 min)</li>
  <li v-click>Closing (2 min)</li>
</ul>

<!--
**Host** · ~1 min · 7 clicks

**Zuhair:** Masham's talk is about 30 minutes, built in seven sections. Let me be really clear about what that 30 minutes covers. It covers the guest talk, and only the guest talk. The MSA announcements we've just been through, the host introductions and the optional questions at the end all sit outside that time.

**Zuhair:** Here are the cumulative marks, so you can keep an eye on the clock. Opening finishes at 3 minutes. Design at 6. The framework at 11. The flowers example at 19. The handoffs example at 23. The AI section at 28. Closing at 30.

*Host tip: if the clock runs over, shorten the handoffs example first. Don't cut the flowers example, because the rest of the talk depends on it.*
-->

---
layout: center
kicker: Opening · 3 min
---

# Have you ever talked yourself out of building something?

<p>Because you assumed someone had already done it.</p>

<!--
**Masham** · ~1.5 min · no clicks

**Masham:** Hi everyone, I'm Masham. Let me start with a question, and I'd love you to answer it quietly in your head. Have you ever wanted to build something, then talked yourself out of it because you assumed someone had already done it?

[pause, 3 seconds]

Maybe it was a little tool for your study group. Maybe it was a timetable app, a club website, or a way to track something that annoys you every week. You had the idea. You even opened a blank file. Then you searched, found three apps that sort of do it, and closed the laptop.

I've done that. I want to talk about that moment, because I think it's a trap. There's a second trap on the other side, and today I want to show you a path between the two.

My argument is simple. Making software is getting easier. Deciding what is worth making still takes observation, curiosity, judgement and design. Tools can help with a lot of the making. They can't decide, for you, what's worth making.

So this talk is about learning to see a difficulty clearly, and then designing something that helps with it. Let's start with the two traps.
-->

---
kicker: Opening · 3 min
---

# Two traps, one missing step

<div class="pp-traps">
  <article class="pp-trap tone-orange rise" style="--i:1">
    <span class="mono">Trap 1</span>
    <h3>Never start</h3>
    <p>"Everything already exists, so why would I build anything?"</p>
  </article>
  <article class="pp-trap tone-red rise" style="--i:2">
    <span class="mono">Trap 2</span>
    <h3>Ship without understanding</h3>
    <p>"I can generate an app, so I should ship it."</p>
  </article>
</div>

<div class="pp-path" v-click>
  <span class="mono">The path between</span>
  <ol>
    <li>Notice a real difficulty</li>
    <li>Understand it</li>
    <li>Explore possible interventions</li>
    <li>Test whether life actually improves</li>
  </ol>
</div>

<style>
.pp-traps {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 1.8rem;
}
.pp-trap {
  padding: 1.4rem 1.6rem;
  border: 1px solid var(--ayu-line);
  border-top: 3px solid var(--tone);
  border-radius: 14px;
  background: var(--ayu-panel);
}
.pp-trap .mono { font-size: 0.85rem; color: var(--tone); }
.pp-trap h3 { margin: 0.4rem 0 0.6rem; font-size: 1.5rem; color: var(--ayu-fg-strong); }
.pp-trap p { margin: 0; font-size: 1.05rem; color: var(--ayu-fg); }
.pp-path {
  margin-top: 1.8rem;
  padding: 1.1rem 1.4rem;
  border: 1px solid var(--ayu-accent);
  border-radius: 14px;
  background: var(--ayu-lift);
}
.pp-path .mono { color: var(--ayu-accent); font-size: 0.9rem; }
.pp-path ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 0;
  margin: 0.6rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 1.1rem;
  color: var(--ayu-fg-strong);
}
.pp-path li { white-space: nowrap; }
.pp-path li:not(:first-child)::before {
  content: '→';
  margin: 0 0.9rem;
  color: var(--ayu-accent);
}
</style>

<!--
**Masham** · ~1.5 min · 1 click

**Masham:** On the left is the first trap. Everything already exists, so why would I build anything? I get the impulse. There is probably a version of most ideas already out there. But "something similar exists" often answers "could someone do this?", not "should I?", and not "would it help the person I have in mind?"

On the right is the second trap. I can generate an app, so I should ship it. This one is sneakier, because it looks like progress. You describe a thing, something working appears, and the momentum feels great. But a generated app answers "how do I make this?" It doesn't answer "what's the difficulty, and is this the right response to it?"

[click] This is the path I'd like us to practise. Notice a real difficulty. Understand it. Explore possible interventions. Then test whether life actually improves. Notice that the last step is a test. It isn't a launch, and it isn't a demo.

I want to be clear about one thing. I'm not against tools, and AI is a tool. The concern is delegating judgement to them, which is different from using them. We'll come back to that later in the talk.
-->

---
kicker: Design · 1.5 min
---

# Two lenses worth borrowing

<div class="pp-cards">
  <article class="pp-card tone-blue" v-click>
    <h3>1 · Tell people what's happening</h3>
    <p class="pp-claim">"Uploading 3 of 10 files" is far more useful than a spinner that might be frozen.</p>
    <p class="pp-q"><strong>Ask:</strong> Does the user know what's going on right now?</p>
  </article>
  <article class="pp-card tone-green" v-click>
    <h3>2 · Keep parts that change apart</h3>
    <p class="pp-claim">A reminder app where the message text and the send time are tangled: change one and the other breaks.</p>
    <p class="pp-q"><strong>Ask:</strong> Which parts of this change for different reasons?</p>
  </article>
</div>

<p class="pp-source" v-click>Sources: Nielsen's usability heuristics; Dijkstra (1974).</p>

<style>
.pp-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.4rem;
  margin-top: 1.8rem;
}
.pp-card {
  padding: 1.4rem 1.5rem;
  border: 1px solid var(--ayu-line);
  border-top: 3px solid var(--tone);
  border-radius: 14px;
  background: var(--ayu-panel);
}
.pp-card h3 { margin: 0 0 0.8rem; font-size: 1.4rem; color: var(--tone); }
.pp-claim { margin: 0 0 1rem; font-size: 1.1rem; color: var(--ayu-fg); }
.pp-q { margin: 0; font-size: 1rem; color: var(--ayu-muted); }
.pp-q strong { color: var(--ayu-fg-strong); }
.pp-source { margin-top: 1.4rem; font-size: 0.9rem; color: var(--ayu-muted); }
</style>

<!--
**Masham** · ~1.5 min · 2 clicks

**Masham:** Here are two lenses I borrow all the time. I want to be careful with them, because they can turn into jargon that sounds clever and doesn't help anybody. Use them as questions.

The first comes from Jakob Nielsen's usability heuristics: keep people informed about what's happening. A message that says "Uploading 3 of 10 files" tells someone what's happening and how long to wait. A spinner that might be frozen tells them almost nothing.

[click] The second lens is keeping parts that change apart. Edsger Dijkstra wrote about this idea in 1974 as a way to order your thoughts. In plain language, things that change for different reasons should be easy to change separately. Here's an example. Imagine a reminder app where the wording of the message and the rule for when it's sent are tangled together. Change the wording and the timing breaks. That's a design problem, even though nobody has looked at a screen yet.

Is the system telling people what's happening? Which parts change for different reasons? Those are the questions I'd take into your own project.
-->

---
kicker: Framework · 5 min
---

# Problems have layers

<div class="pp-map">
  <div class="pp-node rise" style="--i:1"><span class="mono">Observation</span>What you can see or measure</div>
  <div class="pp-arrow rise" style="--i:2">→</div>
  <div class="pp-node rise" style="--i:3"><span class="mono">Interpretation</span>What you think it means</div>
  <div class="pp-arrow rise" style="--i:4">→</div>
  <div class="pp-node rise" style="--i:5"><span class="mono">Possible cause</span>A hypothesis to test</div>
  <div class="pp-arrow rise" style="--i:6">→</div>
  <div class="pp-node rise" style="--i:7"><span class="mono">Underlying condition</span>The situation that keeps producing it</div>
</div>

<p class="pp-note" v-click>Illustrative model, not a measured result. It's a way to organise questions.</p>

<style>
.pp-map {
  display: flex;
  align-items: stretch;
  gap: 0.6rem;
  margin-top: 1.8rem;
}
.pp-node {
  flex: 1;
  padding: 1.1rem 1rem;
  border: 1px solid var(--ayu-line);
  border-radius: 14px;
  background: var(--ayu-panel);
  font-size: 1rem;
  color: var(--ayu-fg);
}
.pp-node .mono {
  display: block;
  margin-bottom: 0.4rem;
  font-size: 0.8rem;
  color: var(--ayu-accent);
  text-transform: uppercase;
}
.pp-arrow {
  align-self: center;
  font-size: 1.5rem;
  color: var(--ayu-muted);
}
.pp-note { margin-top: 1.4rem; font-size: 0.95rem; color: var(--ayu-muted); }
</style>

<!--
**Masham** · ~1.5 min · 4 clicks

**Masham:** The next idea is one I use constantly. Problems have layers, and the layers get mixed up easily.

[click] At the top is observation: what you can actually see or measure. "The plant's leaves are yellow." "The bin is full on Monday." Keep it plain.

[click] Next is interpretation: what you think that observation means. "The plant is thirsty." "Nobody emptied the bin." That's already a step beyond what you saw.

[click] Then comes a possible cause, which is a hypothesis you can test. "The soil is too dry." "The collection schedule doesn't match how the building is used."

[click] Finally, there's the underlying condition: the situation that keeps producing the problem again and again, even after you fix the symptom.

This model is an illustration, not a measured result. I'm using it because it gives you a checklist for your own thinking. Most bad solutions skip straight from observation to a fix, and never check which layer they're really working on.
-->

---
kicker: Framework · 5 min
---

# Five things to keep apart

Write each one on its own line before you decide anything.

<ol class="pp-five">
  <li v-click><strong>What I saw</strong><span>The facts, without judgement</span></li>
  <li v-click><strong>What I think it means</strong><span>My reading of those facts</span></li>
  <li v-click><strong>What might be causing it</strong><span>Hypotheses, not conclusions</span></li>
  <li v-click><strong>What's underneath</strong><span>The conditions that keep it going</span></li>
  <li v-click><strong>What evidence would change my mind</strong><span>How I'd find out I'm wrong</span></li>
</ol>

<style>
.pp-five {
  margin: 1.6rem 0 0;
  padding: 0;
  list-style: none;
  counter-reset: five;
}
.pp-five li {
  counter-increment: five;
  display: grid;
  grid-template-columns: 2.4rem 1fr;
  gap: 0.2rem 0.9rem;
  padding: 0.7rem 0;
  border-top: 1px solid var(--ayu-line);
}
.pp-five li::before {
  content: counter(five);
  grid-row: span 2;
  font-family: var(--ayu-mono, monospace);
  font-size: 1.3rem;
  color: var(--ayu-accent);
}
.pp-five strong { font-size: 1.15rem; color: var(--ayu-fg-strong); }
.pp-five span { font-size: 1rem; color: var(--ayu-muted); }
</style>

<!--
**Masham** · ~1.5 min · 5 clicks

**Masham:** To make the layers practical, I keep five things apart. I write each one on its own line before I decide anything.

[click] First, what I saw. Facts only, with no judgement attached.

[click] Second, what I think it means. That's my reading of the facts, and it's allowed to be wrong.

[click] Third, what might be causing it. Hypotheses. Several of them, if I can manage it.

[click] Fourth, what's underneath. The conditions that keep the problem going.

[click] And fifth, which evidence would change my mind. This is the one people skip most often. If you can't say what would prove you wrong, you're not testing an idea, you're defending it.

Try it on something small today. Pick a thing that annoys you, and write one line for each of the five. You'll usually find that your first instinct sat in the second line, pretending to be the first.
-->

---
kicker: Framework · 5 min
---

# Six lenses for a difficulty

When you're stuck, ask about each lens in turn. Most problems show up in more than one.

<div class="pp-lenses">
  <div class="pp-lens rise" style="--i:1"><strong>Physical and environmental</strong><span>Space, light, noise, temperature, distance</span></div>
  <div class="pp-lens rise" style="--i:2"><strong>Information and knowledge</strong><span>What people know, can find, or can trust</span></div>
  <div class="pp-lens rise" style="--i:3"><strong>Behaviour and attention</strong><span>Habits, distractions, forgetting, fatigue</span></div>
  <div class="pp-lens rise" style="--i:4"><strong>Workflow and timing</strong><span>Order of steps, deadlines, handoffs</span></div>
  <div class="pp-lens rise" style="--i:5"><strong>Social and incentives</strong><span>Who is responsible, who benefits, who notices</span></div>
  <div class="pp-lens rise" style="--i:6"><strong>Resources and constraints</strong><span>Money, time, skills, equipment, access</span></div>
</div>

<p class="pp-stop" v-click><strong>Stop rule:</strong> if you can't name one specific observation that supports your idea, stop and go back to looking.</p>

<style>
.pp-lenses {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.9rem;
  margin-top: 1.5rem;
}
.pp-lens {
  padding: 0.9rem 1rem;
  border: 1px solid var(--ayu-line);
  border-radius: 12px;
  background: var(--ayu-panel);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
.pp-lens strong { font-size: 1.02rem; color: var(--ayu-fg-strong); }
.pp-lens span { font-size: 0.92rem; color: var(--ayu-muted); }
.pp-stop {
  margin-top: 1.3rem;
  padding: 0.8rem 1.1rem;
  border-left: 3px solid var(--ayu-orange);
  font-size: 1.05rem;
  color: var(--ayu-fg);
}
</style>

<!--
**Masham** · ~2 min · 2 clicks

**Masham:** Now I'll give you six lenses. They're prompts for asking questions, not boxes you have to fill in. When I'm stuck, I walk through each one.

Physical and environmental: where is this happening? Is it dark, loud, too hot, a long walk away?

Information and knowledge: what do people know, and what can they find? What can they trust?

Behaviour and attention: what gets forgotten? What gets dropped when someone's busy or tired?

Workflow and timing: what has to happen first? What has to wait? Where do handoffs happen?

Social and incentives: who is responsible for this? Who benefits when it works? Who notices when it doesn't?

Resources and constraints: what money, time, skills and equipment are actually available? Who can get access?

[click] Now the stop rule, and I'm serious about it. If you can't name one specific observation that supports your idea, stop, and go back to looking. Ideas that feel obvious are often the ones we've looked at the least.
-->

---
kicker: Flowers · 7.5 min
---

# The flowers

Cut flowers, a vase, and a question I can't quite answer.

<div class="pp-flower-card">
  <span class="mono">Observed</span>
  <h3>Cut flowers in a vase</h3>
  <p>I buy them, bring them home, and change the water sometimes. They still seem to die quickly.</p>
</div>

<!--
**Masham** · ~1 min · no clicks

**Masham:** Okay, my favourite example: flowers.

I love flowers. I buy them from the supermarket, I bring them home, I put them in a vase. And then they seem to die really quickly.

And I'm standing there going, "I don't know why. I put the flower food in. I put water in. I even change the water sometimes."

Sometimes being a very important word there.

[Pause.]

Now, these are cut flowers. They're not going to last forever. So part of this could just be me expecting too much.

But I also know there are times when I don't change the water. Or I look at them and think I should do something, but I'm not entirely sure what.

So that's our starting point. Not, "I need a smart vase." Just, "I'm not happy with how this is going, and I want to understand it."
-->

---
kicker: Flowers · 7.5 min
---

# What we actually observe

<ul class="pp-obs">
  <li v-click>I buy flowers and put them in a vase.</li>
  <li v-click>They sometimes look wilted sooner than I expect.</li>
  <li v-click>I'm not consistent about changing the water.</li>
  <li v-click>I sometimes feel unsure about the care.</li>
</ul>

<p class="pp-note" v-click>Not known yet: how fresh each bunch was, the type of flower, and the conditions in the room.</p>

<style>
.pp-obs {
  margin: 1.6rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 1.2rem;
}
.pp-obs li {
  padding: 0.6rem 0 0.6rem 1.2rem;
  border-left: 3px solid var(--ayu-blue);
  margin-bottom: 0.4rem;
  color: var(--ayu-fg);
}
</style>

<!--
**Masham** · ~1 min · 5 clicks

**Masham:** Let's separate what I know from what I'm assuming.

[click] I know I buy flowers and put them in a vase.

[click] I know they sometimes look wilted sooner than I expect.

[click] I know I'm not consistent about changing the water.

[click] And I know I sometimes feel unsure about the care.

[click] But I don't know that forgetting to change the water explains every single bunch. I don't know how fresh every bunch was when I bought it. Different flowers might behave differently. The conditions in the room might matter.

See how that's already a different starting point from, "I'm bad at flowers"? Because that doesn't really give me anything to work with. It just makes me feel bad.

Whereas, "I'm inconsistent about this particular action, and I'm unsure about this particular information" gives me somewhere to start. Now I can actually look into it.
-->

---
kicker: Flowers · 7.5 min
---

# Possible causes, not conclusions

Possible contributors to check. I don't need to pick one yet.

<div class="pp-causes" v-click>
  <div class="pp-cause tone-blue"><span class="mono">Routine</span>I'm not changing the water consistently.</div>
  <div class="pp-cause tone-orange"><span class="mono">Information</span>I might be following advice that doesn't fit the flowers I bought.</div>
  <div class="pp-cause tone-purple"><span class="mono">Environment</span>Where is the vase? Is something about that spot worth checking?</div>
  <div class="pp-cause tone-green"><span class="mono">The flowers</span>The type, how fresh they were, and their natural lifespan.</div>
</div>

<style>
.pp-causes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
}
.pp-cause {
  padding: 1rem 1.1rem;
  border: 1px solid var(--ayu-line);
  border-left: 4px solid var(--tone);
  border-radius: 12px;
  background: var(--ayu-panel);
  font-size: 1.05rem;
  color: var(--ayu-fg);
}
.pp-cause .mono { display: block; font-size: 0.8rem; color: var(--tone); margin-bottom: 0.3rem; }
</style>

<!--
**Masham** · ~1.5 min · 1 click

**Masham:** So what might be contributing?

[click] Reveal the possible causes.

One possibility is the routine. I'm not changing the water consistently.

Another is information. I might be following advice that doesn't really fit the flowers I've bought, or not understanding what care they need.

Another is the environment. Where have I put the vase? Is there something about that location worth checking?

And another is the flowers themselves: the type, how fresh they were, their natural lifespan.

I don't need to pick one immediately.

That's important, because if I decide the problem is definitely forgetting, I'm going to build a reminder. And a reminder might help with forgetting. But it won't make old flowers new. It won't make incorrect care instructions correct.

So now I can do some research. Look for reliable care advice that applies to the flowers I buy. Notice the conditions. Keep a simple record of what I'm doing. Nothing fancy. Just enough to stop mixing everything together.

And if I find my expectations were unrealistic, that's useful too. Understanding the problem better can change what I actually want to solve.
-->

---
kicker: Flowers · 7.5 min
---

# The underlying condition

Why am I forgetting?

<div class="pp-causes">
  <div class="pp-cause tone-blue" v-click><span class="mono">Sometimes I need a prompt</span>I see the vase, think "I should change that water," then carry on.</div>
  <div class="pp-cause tone-orange" v-click><span class="mono">Sometimes it's uncertainty</span>I'm not confident what the flowers need, so I put it off.</div>
</div>

<p class="pp-under" v-click>
  Those look the same from outside. The water hasn't been changed. But they're different things to design for.
</p>

<style>
.pp-under {
  margin: 1.6rem 0 0;
  padding: 1.1rem 1.3rem;
  border-left: 4px solid var(--ayu-accent);
  background: var(--ayu-lift);
  border-radius: 10px;
  font-size: 1.3rem;
  color: var(--ayu-fg-strong);
}
.pp-under-list {
  margin-top: 1.2rem;
  font-size: 1.1rem;
  color: var(--ayu-fg);
}
</style>

<!--
**Masham** · ~1 min · 3 clicks

**Masham:** Now let's take the forgetting part and go one step further.

[click] Why am I forgetting? For me, sometimes I need to be prompted. I might look at the vase, think, "I should change that water," and then carry on doing something else.

[click] And sometimes it's not really forgetting. It's uncertainty. I don't feel confident about what the flowers need, so I put it off.

[click] Those look similar from the outside. The water hasn't been changed. But they're different things to design for.

If I need a prompt, a reminder could help. If I need confidence, a reminder that just says "Flowers!" might not help very much. I need a useful instruction. And if the reminder appears while I'm out, I might dismiss it and forget again.

So it's not just, "How do I send an alert?" It's, "What would help me actually do the thing?"
-->

---
kicker: Flowers · 7.5 min
---

# Comparing possible fixes

Physical, digital, a habit, a piece of paper. Each one is a thing to think through.

<table class="pp-compare">
  <thead>
    <tr><th>Option</th><th>Cause it addresses</th><th>What it asks me to do</th><th>If I ignore it</th><th>New work it creates</th></tr>
  </thead>
  <tbody>
    <tr v-click><td>Instruction card by the vase, linked to something I already do</td><td>Information, routine</td><td>Read it when I see the vase</td><td>It's just paper, and I walk past it</td><td>Research the care and write clear instructions</td></tr>
    <tr v-click><td>Phone reminder</td><td>Routine (a prompt)</td><td>Respond to an alert</td><td>I dismiss it and forget again</td><td>Work out the guidance and timing; an alarm doesn't know what the flowers need</td></tr>
    <tr v-click><td>Small display beside the vase</td><td>Routine, information</td><td>Look at it and press a button when done</td><td>The button can be pressed without watering anything</td><td>Hardware to set up, power and maintain</td></tr>
  </tbody>
</table>

<style>
.pp-compare {
  margin-top: 1.4rem;
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}
.pp-compare th, .pp-compare td {
  text-align: left;
  padding: 0.55rem 0.6rem;
  border-bottom: 1px solid var(--ayu-line);
  color: var(--ayu-fg);
}
.pp-compare th { color: var(--ayu-accent); font-weight: 600; }
</style>

<!--
**Masham** · ~1.5 min · 4 clicks

**Masham:** Now we can have some fun with the solutions.

[click] I could start really simply. Research the care, put a little instruction card next to the vase, and link it to something I already do.

[click] Or I could use a phone reminder. But I'd still need to work out appropriate guidance and timing. An alarm doesn't magically know what these flowers need.

[click] Or I could make a little display beside the vase, so the information is right where I need it.

[click] Physical, digital, a habit, a piece of paper. We don't have to decide it's an app before we've even thought about it.

And I don't think having several ideas means you're indecisive. Sometimes you need to see them next to each other before you understand what you want.

Which cause does each idea address? What does it ask me to do? What happens if I ignore it? What new work does it create?

If I'm building it to learn about hardware, that's a valid goal too. Just be honest that learning and solving the flower-care problem are two different measures of success.

I can try the simple version first and still explore the ambitious one. I don't have to choose between being practical and being creative.
-->

---
kicker: Flowers · 7.5 min
---

# A hypothetical display, with honest limits

A thing beside the vase that shows what care is due. Imagined, not built.

<div class="pp-proto">
  <div class="pp-proto-col">
    <span class="mono">What it would do</span>
    <ul>
      <li>Show what care action is due</li>
      <li>Let me record that I've done it</li>
    </ul>
  </div>
  <div class="pp-proto-col">
    <span class="mono">Parts I'd research</span>
    <ul>
      <li>Raspberry Pi Zero 2 W</li>
      <li>An e-ink or OLED display</li>
      <li>A button</li>
      <li>Maybe a buzzer</li>
    </ul>
  </div>
</div>

<div class="pp-limits" v-click>
  <span class="mono">Limits and new burdens</span>
  <ul>
    <li>Power, setup, and keeping the guidance accurate</li>
    <li>The button can be pressed without the care being done</li>
    <li>Electronics near water: keep them separate, enclosed and safely powered</li>
    <li>It's a reminder. It isn't measuring flower health.</li>
  </ul>
</div>

<p class="pp-note" v-click>Test the messages and the routine with a card or a phone before buying anything.</p>

<style>
.pp-proto {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1.4rem;
}
.pp-proto-col, .pp-limits {
  padding: 1rem 1.1rem;
  border: 1px solid var(--ayu-line);
  border-radius: 12px;
  background: var(--ayu-panel);
}
.pp-proto-col .mono, .pp-limits .mono { display: block; font-size: 0.85rem; color: var(--ayu-accent); margin-bottom: 0.4rem; }
.pp-proto-col ul, .pp-limits ul { margin: 0; padding-left: 1.1rem; font-size: 1rem; color: var(--ayu-fg); }
.pp-limits { margin-top: 1rem; border-color: var(--ayu-orange); }
.pp-limits .mono { color: var(--ayu-orange); }
</style>

<!--
**Masham** · ~1.5 min · 2 clicks

**Masham:** Let's say I do want the little display.

I don't have to know every technical detail before I can imagine it. I can start with, "I want something beside the vase that tells me what care action is due, and lets me record that I've done it."

Then I can research the parts. A Raspberry Pi Zero 2 W could run a small program. An e-ink display or an OLED could show the information. A button could record a completed action. Maybe a buzzer, if a sound would actually help me.

And suddenly, this vague idea is something I can start breaking down and learning about.

[click] But now look at the new problems. I need power. I need to set it up. I need to keep the guidance accurate. I might press the button without doing the care. And I've put electronics near a vase of water, so they need to be kept separate, appropriately enclosed, and powered safely.

Also, this is a reminder. It's not measuring flower health.

The point isn't to make the idea sound perfect. It's to understand what it would actually be like to use.

[click] Before buying anything, I could test the messages and the routine with a card or my phone. Does that help? That's something I can find out.
-->

---
kicker: Handoffs · 4 min
---

# A second example: missed handoffs

Picture a student group project. Five people, one deadline, and a shared folder that's getting messy.

<ul class="pp-hand">
  <li v-click><strong>Unclear ownership:</strong> nobody is sure who owns the final slides.</li>
  <li v-click><strong>Scattered decisions:</strong> choices live in three chats and a comment thread.</li>
  <li v-click><strong>Hidden dependencies:</strong> one person's part can't start until someone else's is done.</li>
  <li v-click><strong>Availability:</strong> people are working at different times and in different time zones.</li>
  <li v-click><strong>Ambiguous "done":</strong> the group has no shared meaning for finished.</li>
</ul>

<style>
.pp-hand {
  margin: 1.4rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 1.08rem;
}
.pp-hand li {
  padding: 0.5rem 0 0.5rem 1rem;
  border-left: 3px solid var(--ayu-purple);
  margin-bottom: 0.35rem;
  color: var(--ayu-fg);
}
.pp-hand strong { color: var(--ayu-fg-strong); }
</style>

<!--
**Masham** · ~1.5 min · 5 clicks

**Masham:** Let's do a second example, and I'll move faster. This one is closer to home for many of you: a group project.

Five people, one deadline, and a shared folder that's getting messy. Here are the observations, and each one is a possible lens from earlier.

[click] Ownership is unclear. Nobody's sure who owns the final slides. That's a social lens.

[click] Decisions are scattered across three chats and a comment thread. That's an information lens.

[click] One person's part can't start until someone else's is done. That's a workflow lens, and it's usually where the hidden delay lives.

[click] People are working at different times, in different time zones. That's a resources and timing lens.

[click] And the group has no shared meaning for "done". Ask three people and you'll get three answers.

Notice that all five are about handoffs, the moments when work passes from one person to another. Handoffs are where things get dropped, and they're rarely anyone's fault in particular.
-->

---
kicker: Handoffs · 4 min
---

# Try the lightest fix first

Work up this ladder. Stop at the first rung that solves the problem.

<ol class="pp-ladder">
  <li v-click><span>1</span>A shared checklist with a "done" definition</li>
  <li v-click><span>2</span>Named owners for each piece</li>
  <li v-click><span>3</span>A short handoff ritual, such as a five-minute call</li>
  <li v-click><span>4</span>Improve a tool the group already uses</li>
  <li v-click><span>5</span>Build custom software, only if the first four didn't work</li>
</ol>

<p class="pp-trap-note" v-click>
  <strong>The dashboard trap:</strong> a new dashboard that pulls from three tools can add a fourth place to check, and the handoffs still happen in chat.
</p>

<style>
.pp-ladder {
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
  counter-reset: none;
}
.pp-ladder li {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--ayu-line);
  font-size: 1.12rem;
  color: var(--ayu-fg);
}
.pp-ladder span {
  display: inline-flex;
  width: 2rem;
  height: 2rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--ayu-panel);
  border: 1px solid var(--ayu-accent);
  color: var(--ayu-accent);
  font-family: var(--ayu-mono, monospace);
  font-size: 0.95rem;
}
.pp-trap-note {
  margin-top: 1.3rem;
  padding: 0.8rem 1.1rem;
  border-left: 3px solid var(--ayu-orange);
  font-size: 1.02rem;
  color: var(--ayu-fg);
}
</style>

<!--
**Masham** · ~2.5 min · 6 clicks

**Masham:** Now the fixes, and I want to show you a ladder. The rule is simple: start at the bottom, and stop at the first rung that solves the problem. Most people jump to the top.

[click] Rung one: a shared checklist with a written definition of done. Cheap, visible, and it fixes a surprising amount.

[click] Rung two: named owners for each piece. This is the ownership fix from the flowers example, and it often does more than any tool.

[click] Rung three: a short handoff ritual. Five minutes, the same time each week, same three questions. It's low-tech and it works because it's regular.

[click] Rung four: improve a tool the group already uses. Maybe the existing task board just needs a column and a rule.

[click] Rung five: build custom software, but only if the first four didn't work. That's where the AI tools are most tempting, and it's the rung people reach for first.

[click] Here's the trap to watch for. A new dashboard that pulls from three tools can look like a solution. But now there's a fourth place to check, and the handoffs still happen in chat. You've added a layer, not removed a problem.
-->

---
kicker: AI · 5 min
---

# Use AI to expand your thinking

Before you ask an AI tool to build something, write four things down.

<ol class="pp-before">
  <li v-click>What I observed</li>
  <li v-click>Who is affected</li>
  <li v-click>What I'm assuming</li>
  <li v-click>What "better" would look like</li>
</ol>

<div class="pp-verify" v-click>
  <span class="mono">Then ask the tool</span>
  <p>"What else could explain this? What am I missing? Give me a completely different approach. What would make this idea fail?"</p>
</div>

<style>
.pp-before {
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
  counter-reset: before;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
}
.pp-before li {
  counter-increment: before;
  padding: 0.9rem 1rem 0.9rem 3rem;
  border: 1px solid var(--ayu-line);
  border-radius: 12px;
  background: var(--ayu-panel);
  position: relative;
  font-size: 1.05rem;
  color: var(--ayu-fg-strong);
}
.pp-before li::before {
  content: counter(before);
  position: absolute;
  left: 1rem;
  top: 0.9rem;
  color: var(--ayu-accent);
  font-family: var(--ayu-mono, monospace);
}
.pp-verify {
  margin-top: 1.3rem;
  padding: 1rem 1.2rem;
  border: 1px solid var(--ayu-accent);
  border-radius: 12px;
  background: var(--ayu-lift);
}
.pp-verify .mono { color: var(--ayu-accent); font-size: 0.85rem; }
.pp-verify p { margin: 0.4rem 0 0; font-size: 1.05rem; color: var(--ayu-fg); }
</style>

<!--
**Masham** · ~3.5 min · 5 clicks

**Masham:** Now, where does AI fit into all of this?

Because I'm not saying you need to sit there refusing help. If you're interested in a technical idea and you don't know where to start, use the resources available to you.

Search engines, documentation, people who know more than you, AI. You can learn.

But before asking a tool to build your solution, give yourself a moment to decide what you're actually asking for.

[click] What did I notice?

[click] Who is affected?

[click] What am I assuming?

[click] What would better look like?

You don't need a perfect brief. Even a few rough sentences will help.

[click] Then you can ask AI, "What else could explain this? What am I missing? Give me a completely different approach. What would make this idea fail?" That can be genuinely useful.

For the flowers, maybe it helps me find the right questions to research, compare display options, or understand how a button connects to a program.

But I still need to check the care information. I still need to decide whether I'd actually use the display. And I still need to notice whether anything improved.

There are words for parts of this. Metacognition is thinking about your own thinking. Cognitive offloading is using something outside your head to support a task, like a reminder or a written note.

Neither of those means we have to do everything ourselves.

What I'm interested in is whether the support leaves you engaged. Are you understanding more? Are you asking better questions? Could you explain why you chose this approach?

[Pause.]

And please don't think that struggling to come up with a solution means you're bad at this.

Sometimes the solution is the hardest part. You might need to research. Sketch a few things. Come back to it. Talk to someone.

That's still thinking. That's still progress.

I love the point where you go, "Wait, could I do it this way instead?" That's your curiosity doing something.

You don't need to give that part away just because a tool can generate an answer quickly.

Use it to help you explore, and keep asking what you actually think.
-->

---
kicker: AI · 5 min
---

# A 60-second exercise

Work on your own. Don't open a laptop yet.

<div class="pp-exercise">
  <p><strong>1.</strong> Think of one small thing that's been frustrating you lately.</p>
  <p><strong>2.</strong> Write what actually happens. Then one possible reason, and one different explanation.</p>
  <p><strong>3.</strong> Write one small thing you could try to find out more or make it better.</p>
</div>

<style>
.pp-exercise {
  margin-top: 1.6rem;
  padding: 1.3rem 1.5rem;
  border: 1px dashed var(--ayu-accent);
  border-radius: 14px;
  background: var(--ayu-panel);
  font-size: 1.15rem;
  color: var(--ayu-fg);
}
.pp-exercise p { margin: 0.5rem 0; }
.pp-exercise strong { color: var(--ayu-accent); }
</style>

<!--
**Masham** · ~1.5 min · no clicks

**Masham:** Okay, your turn.

Think of one small thing that's been frustrating you lately. Something personal is completely fine. It doesn't need to be a startup idea.

Write what actually happens.

Then one possible reason, and one different explanation.

Finally, what's one small thing you could try to find out more or make it better?

Don't worry about sounding technical. We're just practising looking at it differently.

I'll give you a minute.

[Allow a full 60 seconds. Stay quiet while people think.]

Okay. If you want, put one line in the chat.

You don't need a finished solution. If you've gone from "This is annoying" to "Maybe this is happening because of this, and I could check it," you've already moved somewhere useful.
-->

---
kicker: Closing · 4 min
---

# A feedback loop, not a launch

<div class="pp-loop">
  <div class="pp-loop-step rise" style="--i:1">Try something small</div>
  <div class="pp-loop-step rise" style="--i:2">Check: did it help?</div>
  <div class="pp-loop-step rise" style="--i:3">Did I actually use it?</div>
  <div class="pp-loop-step rise" style="--i:4">If not, ask why, then keep, change or stop</div>
  <div class="pp-loop-back" v-click>↺ and begin again</div>
</div>

<style>
.pp-loop {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1.6rem;
}
.pp-loop-step {
  padding: 1.1rem 1.2rem;
  border: 1px solid var(--ayu-line);
  border-radius: 12px;
  background: var(--ayu-panel);
  font-size: 1.15rem;
  color: var(--ayu-fg-strong);
}
.pp-loop-back {
  grid-column: 1 / -1;
  text-align: center;
  font-size: 1.1rem;
  color: var(--ayu-accent);
}
</style>

<!--
**Masham** · ~1 min · 1 click

**Masham:** And once you've tried something, come back and look.

Did it help? Did you actually use it? Did it make something easier, or did it create another task?

With my flowers, maybe the reminder works for a few days and then I ignore it. Okay. Why?

Wrong time? Unhelpful message? Too much effort? Or maybe the missed water changes weren't the main thing affecting them.

That doesn't automatically mean the whole idea was pointless. It gives me something else to understand.

And if a simple care card helps enough, I can stop there. I don't owe the world a smart vase.

I can keep improving it if I want. I can also decide I've learned what I needed.

[click] That's why the arrow goes back. Making something isn't the end of the thinking.
-->

---
kicker: Closing · 4 min
---

# Your summer challenge

<p class="pp-challenge" v-click>
  Start noticing. When something keeps bothering you, don't assume it has to be that way.
</p>

<p class="pp-challenge-sub" v-click>
  Ask why. Look at it from a few angles, and think about what you wish were different.
</p>

<p class="pp-challenge-sub" v-click>
  You don't need permission to notice something could be better.
</p>

<style>
.pp-challenge {
  margin-top: 1.5rem;
  font-size: 1.6rem;
  line-height: 1.35;
  color: var(--ayu-fg-strong);
}
.pp-challenge-sub {
  margin-top: 1.2rem;
  font-size: 1.2rem;
  color: var(--ayu-fg);
  max-width: 48rem;
}
</style>

<!--
**Masham** · ~3 min · 3 clicks

**Masham:** So, for a lot of you, it's summer now.

Maybe you're working. Maybe you're studying. Maybe you finally have a bit of free time and you're trying to decide what to do with it.

[click] I'd love you to take one thing from this: start noticing.

Not in a way where every moment has to become a productivity exercise. You're allowed to relax. You're allowed to enjoy things.

But when something keeps bothering you, don't immediately assume that's just how it has to be.

Ask why. Look at it from a few angles. Think about what you wish was different.

Maybe you'll make something. Maybe you'll change a habit. Maybe you'll realise the first problem you named wasn't really the problem.

All of that counts.

And if you're someone who's been saying, "Everything already exists," remember that something existing doesn't mean it fits your situation.

Your own experience gives you somewhere to start. It doesn't make you automatically right about everyone else, but it gives you questions worth exploring.

And if you're someone who's already making things constantly, give yourself that extra moment before building. What am I trying to change? What would tell me this actually helped?

I think this matters beyond projects.

It matters when you're working with people. When something keeps going wrong in a team. When you're learning something unfamiliar. When a little daily frustration starts feeling like a permanent part of your life.

[click] You can get curious instead of just accepting it.

[Pause.]

That's what I mean by Purpose to Product.

The flowers weren't a reason to show off a Raspberry Pi. They were something I cared about. I wanted to understand them, and I wanted caring for them to feel easier.

The technology was one possibility. It wasn't the purpose.

And I think that's a really exciting place to create from. Something matters to you. You notice it. You learn. You try something.

You don't have to know everything yet.

You don't have to wait until your idea sounds impressive.

And you don't need permission to notice that something could be better.

Thank you. I'll hand back to Zuhair.
-->

---
kicker: Questions
---

# Questions and discussion

Zuhair and Masham are happy to take questions. This time is optional and sits outside the 30-minute talk.

<!--
**Zuhair** · optional, up to 10 min

**Zuhair:** Thanks, Masham. That was a great walk through the flowers, and a really practical way to think about problems. Let's open the floor. If you'd like to ask something, pop it in the chat or raise your hand.

*Host note: if there are no questions, go straight to the survey slide.*
-->

---
kicker: Thank you
---

# Thank you

Thank you, Masham, for sharing "Purpose to Product". And thanks to everyone who joined.

<!--
**Zuhair** · ~30 sec

**Zuhair:** A big thank you to Masham for a thoughtful and practical talk. We'll share the recording and the slides after the session, so keep an eye on the channel.
-->

---
kicker: Feedback
class: brand
---

# Survey feedback

<p>Scan to tell us how today's session went.</p>

<QrCode class="rise survey" style="--i:3" url="https://forms.cloud.microsoft/r/BSSQXaV18E" caption="forms.cloud.microsoft/r/BSSQXaV18E" :size="240" />

<style>
.survey { margin-top: 2rem; }
</style>

<!--
**Host** · ~30 sec

Survey: https://forms.cloud.microsoft/r/BSSQXaV18E

*Host to confirm before the session: this survey link has not been verified for this session.*
-->

---
kicker: Sources
---

# Further reading

<ul class="refs">
  <li>Nielsen Norman Group, "10 Usability Heuristics for User Interface Design": visibility of system status; recognition rather than recall.</li>
  <li>Dijkstra, E. W. (1974), "On the role of scientific thought", EWD447: separation of concerns.</li>
  <li>Risko, E. F., &amp; Gilbert, S. J. (2016), "Cognitive offloading", <em>Trends in Cognitive Sciences</em>, 20(9), 676–688.</li>
</ul>

<style>
.refs {
  margin-top: 1.4rem;
  padding-left: 1.2rem;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--ayu-fg);
}
.refs li { margin-bottom: 0.7rem; }
</style>

<!--
**Host** · optional

These are the sources behind the usability and separation-of-concerns references in the talk. Share the link in the chat if people ask.
-->

---
layout: split
kicker: Keep learning
class: brand
---

# Microsoft Learn Student Hub

Interactive learning paths, modules and skilling events, all free.

<ul class="checks tone-accent">
  <li v-click>Discounted certification exams</li>
  <li v-click>Free Azure credits</li>
  <li v-click>Access to over 55 Azure services</li>
</ul>

<a class="mono rise" style="--i:4" href="https://learn.microsoft.com/training/student-hub" target="_blank">learn.microsoft.com/training/student-hub</a>

::right::

<Browser src="/img/student-hub-learn.webp" url="learn.microsoft.com/training/student-hub" alt="Microsoft Learn Student Hub" />

<!--
**Host**

The next reminder is about the Microsoft Learn Student Hub. There's a tonne of free resources for students, where you can access interactive learning, paths, modules and skilling events.

The link is on the screen: learn.microsoft.com/training/student-hub. A key callout is that there are discounted certification exams, which is something I wish I'd known about as a student.

You can also get free Azure credits and access to over 55 Azure services.
-->

---
layout: split
kicker: Keep watching
class: brand
---

# MSA Technical Workshop playlist

Watch any of our technical workshops, and please like the videos and subscribe to the channel.

<a class="mono rise yt" style="--i:3" href="https://aka.ms/MSATech" target="_blank"><span class="i-simple-icons-youtube" /> aka.ms/MSATech</a>

<div class="signoff rise" style="--i:5">
  <MsLogo :size="18" />
  <MsaLogo :size="28" />
</div>

::right::

<Browser src="/img/msa-tech-playlist.webp" url="aka.ms/MSATech" alt="MSA Technical Workshop playlist on YouTube" />

<style>
.yt {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  width: fit-content;
  font-size: 1.05rem;
}
.yt span { color: var(--ayu-red); font-size: 1.3rem; }
.signoff {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-top: 2.5rem;
}
</style>

<!--
**Host**

We also have technical workshops. Everything is uploaded to Michelle Sandford's channel, including this session and previous sessions, and aka.ms/MSATech is the technical workshop playlist.

Feel free to like Michelle's videos and subscribe to her channel to stay up to date with everything that gets uploaded.
-->

