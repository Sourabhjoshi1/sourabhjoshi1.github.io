---
location: "Bhopal, Madhya Pradesh, India"
title: "Presenting at IICPE 2026, back at MANIT Bhopal"
description: "Notes from the 10th IEEE India International Conference on Power Electronics, where I gave a talk on battery state-of-health estimation and a poster on wide-bandgap devices for EVs."
tags: [conferences, power electronics, batteries]
---

From 13 to 15 December I was at IICPE 2026, the 10th IEEE India International Conference on Power Electronics. It was jointly organised by MANIT Bhopal and NIT Uttarakhand, and this year's theme was power electronics innovations for sustainable and inclusive energy access.

<figure>
  <img src="/images/blog/iicpe-2026/posters.jpg" alt="Sourabh Joshi standing between two IICPE 2026 conference banners" width="1038" height="1400" loading="lazy">
</figure>

## Back where it started

MANIT Bhopal is where I did my B.Tech in electrical engineering, from 2017 to 2021. Walking into the same campus five years later, this time as a researcher presenting a paper, felt special.

## The talk

On 14 December I presented our paper, *Precise State-of-Health Estimation for Lithium-Ion Batteries Using EGA-Optimized Spatiotemporal Deep Learning*, written with Dr. Arghya Mitra.

<figure>
  <img src="/images/blog/iicpe-2026/presenting.jpg" alt="Sourabh Joshi presenting at the podium at IICPE 2026, with the title slide of the state-of-health paper on the screen" width="1192" height="1400" loading="lazy">
  <figcaption>Presenting the state-of-health paper on 14 December.</figcaption>
</figure>

The question behind the paper is simple: how much life is left in a battery? State of health tells you how much capacity a cell has lost as it ages, and it matters for electric vehicles, second-life batteries and safety.

We used a CNN-LSTM model. The CNN picks out patterns within each charge-discharge cycle, and the LSTM follows how those patterns change from cycle to cycle. An enhanced genetic algorithm (EGA) tuned the model's settings. On NASA's battery ageing data, the predictions followed the measured state of health closely, with an R&sup2; of 0.994.

## The poster

Our second paper, *Evaluation of Wide-Bandgap Devices for Electric Vehicle Power Electronics*, also with Dr. Mitra, was a poster presentation.

<figure>
  <img src="/images/blog/iicpe-2026/poster.jpg" alt="Sourabh Joshi standing next to the poster for the wide-bandgap devices paper at IICPE 2026" width="1600" height="1322" loading="lazy">
  <figcaption>With the poster for the wide-bandgap devices paper (Paper ID 182).</figcaption>
</figure>

The paper asks how much SiC and GaN really help in a practical electric vehicle. We simulated losses for real commercial Si, SiC and GaN devices in a 100-kW, 800-V traction inverter and an 11-kW onboard charger, using values from the manufacturers' datasheets rather than assumed numbers.

In the traction inverter, SiC cut the weighted loss from 681 W to 281 W, about 59% lower, while switching at twice the frequency. In the onboard charger, SiC is the better choice below about 139 kHz and GaN above it, where GaN's main benefit is smaller magnetics. Standing beside the poster meant explaining these results again and again to different people, each with their own questions, which turned out to be a great way to test how clearly I understood my own work.

Both papers are on my [research page](/research.html).

## Why presenting matters

In an earlier post I wrote that research has become [easier to write and harder to trust](/blog/2026/easier-to-write-harder-to-trust/). Standing at a podium is one answer to that. You explain your method in front of people who know the field, and you answer their questions on the spot. No tool can do that part for you.

<figure>
  <img src="/images/blog/iicpe-2026/photo-frame.jpg" alt="Sourabh Joshi smiling inside the IICPE 2026 photo frame" width="815" height="1400" loading="lazy">
</figure>

Thanks to the organisers at MANIT Bhopal and NIT Uttarakhand, and to everyone who came to the session. Now, back to Roorkee and the GaN work.
