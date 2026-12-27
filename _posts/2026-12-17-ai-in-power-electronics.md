---
location: "Roorkee, Uttarakhand, India"
title: "AI in power electronics: what changes, and what does not"
description: "How AI is changing converter design, control and publishing in power electronics, and why the bench still decides what is true."
tags: [AI, power electronics, research]
---

Power electronics has always been a field where you cannot argue with the oscilloscope. A converter either reaches its efficiency or it does not. It either survives a short circuit or it does not. AI is now entering every stage of our work, and I have been thinking about what that means for design, for control, and for how we publish.

<figure class="wide">
  <img src="/images/blog/ai-power-electronics/workflow.svg" alt="Diagram of four stages, design, control, testing and publication, showing for each what AI can speed up and what stays with the engineer" width="880" height="400" loading="lazy">
</figure>

## Design: faster search, same physics

Designing a converter means juggling many choices at once: topology, devices, switching frequency, magnetics, cooling. Each choice changes the others. Traditionally we sweep a few options with analytical models and simulations, which is slow.

AI changes the speed. A neural network trained on simulation data can act as a fast surrogate for a loss model, so thousands of designs can be compared in minutes instead of days. It can suggest magnetics designs or flag a combination that will clearly overheat.

But a surrogate model is only as good as the data behind it. In my own work on GaN, SiC and Si devices, the loss model was built from datasheets. Datasheets do not know about my PCB layout, my gate-drive loop or my probe placement. The real switching loss on the bench can differ from the datasheet estimate, and no amount of AI fixes that gap without measurements.

## Control: learning where models fall short

Control is where AI already does useful work. Neural networks estimate battery state of charge and state of health, which I worked on during my master's. Learning-based methods can tune controllers, detect faults early and adapt to parts that age or drift.

The hard part is trust. A PI controller can be analysed: we can prove stability margins and predict how it behaves at the edges. A neural network controller is much harder to prove safe, especially in places like spacecraft power supplies, where a failure cannot be repaired. I expect the near future to be hybrid: classical control that we can prove, with AI estimating, monitoring and fine-tuning around it.

## Publication: more papers, harder to trust

This is the change I worry about most. AI can now draft a full paper with equations, simulations and neat figures in an afternoon. I [tried it myself](/blog/2026/easier-to-write-harder-to-trust/) and the result looked real.

Power electronics has an advantage here. Our claims are physical: an efficiency, a temperature rise, a waveform. They can be measured and checked by someone else. I think the papers that will matter most are those that show real hardware, report what did not work, and share data and code so others can repeat the results.

<figure class="wide">
  <img src="/images/blog/ai-power-electronics/loop.svg" alt="Loop diagram: AI-assisted design leads to a prototype, then measurement, then updating the model, then back to design. Measurement is highlighted." width="720" height="440" loading="lazy">
</figure>

## What I am doing about it

For my next paper, aimed at IEEE ECCE Europe 2027, I am taking the loss model from my IICPE paper to the bench: measuring a real GaN half-bridge across switching frequencies and comparing every number with the model. Where they disagree, that disagreement is the result.

I use AI every day, for code, analysis and writing help. It makes me faster. But in power electronics, the last word still belongs to the measurement. AI can help us ask better questions and reach answers sooner; the bench is what tells us whether they are true.
