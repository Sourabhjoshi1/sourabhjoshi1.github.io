---
location: "Roorkee, Uttarakhand, India"
title: "Easier to write, harder to trust"
description: "AI has made producing a research paper fast. Judging whether a paper can be believed has not become any easier."
tags: [AI, research]
last_modified_at: 2026-12-29
---

This morning, as a test, I asked an AI to make a conference-style paper on hidden Markov models for battery ageing. In less than an hour I had five neat pages: equations, an algorithm, a simulation study, results on a public battery dataset, figures, tables and a limitations section. It compiled without a single error.

It looked like a real paper. That is exactly what worried me.

## Writing is no longer the hard part

For a long time, writing was a filter. Turning an idea into a clean manuscript with proper figures and references took weeks, and that effort slowed things down. Now the effort is mostly gone. Literature surveys, code, plots and polished text can all be produced in hours.

So the number of papers keeps growing. Conferences receive more submissions every year, journals are flooded, and reviewers are stretched thin. Nobody can read everything in their own field anymore, let alone check it.

## Looking right is not being right

The problem is not that AI-assisted papers are bad. Many are good. The problem is that a weak paper and a strong paper now look the same on the surface. Both have clean English, tidy tables and confident claims.

In my test paper, the results were real, but only because the experiments were actually run. It would have been just as easy to make up a table that looked better. A reader skimming the PDF would not be able to tell the difference.

In power electronics this matters a lot. An efficiency number, a thermal result or a waveform can't be judged by how well it is written. It has to be measured, and someone else has to be able to measure it again.

## What credibility looks like now

I think the signals of trust are changing. What I want to see in a paper, and what I want to put in my own:

- **Code and data that others can run.** If the results can be reproduced, the writing matters less.
- **Real hardware and real measurements** where the claim is about hardware. Simulation alone is not enough.
- **Honest negative results.** In my test paper, the method helped one model and made two others worse. A paper that reports only wins is harder to believe today, not easier.
- **Clear limitations,** written by the authors before a reviewer has to find them.
- **A name that stands behind the work** over many papers, not just one.

## Update: when AI can prove the Riemann hypothesis

*Added 29 December 2026.*

Three weeks after I wrote this post, the stakes got much higher. A mathematician working with an AI model announced a proof of the Riemann hypothesis, one of the most famous open problems in mathematics. The proof is millions of lines of formal code that a computer can check, but that no human has fully read or understood.

My first reaction was a joke: what is the point of my MATLAB simulation, or a patent on one, when AI is solving the Riemann hypothesis? My second reaction was more useful.

Pure mathematics is the field where AI fits best. Everything is symbolic, and every step can be checked by a machine. Power electronics is different. A converter has to switch on a real board, survive real heat and pass a real measurement. So I think the line between work that keeps its value and work that loses it is getting sharper:

- **Simulation-only papers and patents** will be worth less and less. If anyone can produce a convincing simulation study in an hour, it proves very little.
- **Hardware-validated work** will be worth more. A measured efficiency curve, an unexpected loss on a GaN board, a waveform that others can reproduce: these are exactly the things that cannot be generated.
- **Choosing the problem and standing behind the answer** stays human. Even behind the Riemann proof there is a person who picked the problem and put their name on it. In engineering, someone still has to sign off that the power supply will not fail.

So I am not giving up on papers. I am giving up on papers that only look finished.

## The process got easier, the responsibility did not

AI has made every step of research faster, and I use it every day. But the responsibility for what goes out under my name has not moved anywhere. If anything, it is heavier now, because it is so easy to produce something that only looks finished.

My rule for my own PhD: use AI to go faster, never to skip the checking. Fewer papers that people can trust are worth more than many that nobody can.
