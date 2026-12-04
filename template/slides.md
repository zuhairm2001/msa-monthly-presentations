---
theme: ../../theme
title: 'Session Title'
info: |
  MSA Monthly Connect, {{MONTH_LONG}} {{YEAR}}.
  Session Title, with Guest Name & Zuhair Malik.
author: Guest Name & Zuhair Malik
themeConfig:
  session: {{MONTH_SHORT}} {{YEAR}}
layout: cover
---

<p class="kicker rise" style="--i:1">MSA Monthly Connect · {{MONTH_LONG}} {{YEAR}}</p>

<h1 class="rise" style="--i:2">Session <span class="hl">Title</span></h1>

<p class="lede rise" style="--i:3">One-line summary of the session.</p>

<div class="cover-foot rise" style="--i:4">
  <div class="who">
    <span>With <strong>Guest Name</strong> &amp; <strong>Zuhair Malik</strong></span>
    <span class="mono when"><span class="i-fluent-calendar-24-regular" /> Friday DD {{MONTH_LONG}} {{YEAR}} · 10:30–11:15 AM AEST</span>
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
-->

---
layout: default
chrome: false
class: aoc
---

<img class="aoc-art" src="/assets/slides/acknowledgement-of-country.webp" alt="Aboriginal dot painting in purple, ochre and orange">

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
  <img src="/assets/slides/teams-captions-menu.png" alt="Microsoft Teams More actions menu with Language and speech highlighted">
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
  <Person class="rise" style="--i:1" name="Guest Name" role="Role" team="Team" tone="blue" :size="190" />
  <Person class="rise" style="--i:2" name="Zuhair Malik" role="Software Engineer" team="Azure Kubernetes Fleet Manager" img="/assets/headshots/zuhair-malik.png" tone="purple" :size="190" />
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
**Host** · ~1 min

Introduce yourself and today's guest. Add the guest's headshot in `assets/headshots/<guest>.png` and pass `img="/assets/headshots/<guest>.png"`, or omit `img` to show their initials.
-->

---
kicker: Agenda
---

# Our agenda

<ol class="agenda">
  <li v-click><span class="mono t">01</span><div><strong>Welcome &amp; MSA updates</strong><span>Zuhair Malik</span></div></li>
  <li v-click><span class="mono t">02</span><div><strong>Session Title</strong><span>Guest Name</span></div></li>
  <li v-click><span class="mono t">03</span><div><strong>Questions &amp; real talk</strong><span>Guest &amp; Zuhair</span></div></li>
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

<Browser src="/assets/slides/mlsa.webp" url="studentambassadors.microsoft.com" alt="Microsoft Learn Student Ambassadors website" />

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

<Browser src="/assets/slides/student-hub.webp" url="learn.microsoft.com/training/student-hub" alt="Microsoft Learn Student Hub free resources" />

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

<Browser src="/assets/slides/michelle-youtube.webp" url="youtube.com/@MichelleSandford" alt="Michelle Sandford's YouTube channel" max-height="430px" />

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
  <img src="/assets/slides/msa-meetup.webp" alt="Group photo of students at an MSA in-person meetup">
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
kicker: The talk
---

# Session content goes here

Replace this section with the talk slides.

---
layout: center
kicker: Over to you
---

# Questions &amp; real talk

<p>Drop a question in the chat or unmute.</p>

---
layout: center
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
**Host**

Confirm the survey link before the session.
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

<Browser src="/assets/slides/student-hub-learn.webp" url="learn.microsoft.com/training/student-hub" alt="Microsoft Learn Student Hub" />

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

<Browser src="/assets/slides/msa-tech-playlist.webp" url="aka.ms/MSATech" alt="MSA Technical Workshop playlist on YouTube" />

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
