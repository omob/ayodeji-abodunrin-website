---
title: "Harness Engineering: What Turns a Language Model into an Agent You Can Trust"
slug: harness-engineering
thumbnail: ../images/blogs/thumbnails/harness-engineering.png
postedDate: 2026-12-21
description: "When an AI agent fails, the model is often not the problem. What a harness is, what the research says for and against it, and what it means for systems that move money."
ogImage: /blogs/harness-engineering-cover.png
type: blogs
---

![Harness engineering: what turns a language model into an agent you can trust](../images/blogs/harness-engineering/harness-engineering-cover.png)

When an AI agent fails, we usually blame the model. More often, the problem is the system around it. That system is called the **harness**, and designing it well is now a discipline in its own right, called **harness engineering**. In this article I'll cover what a harness is, what the research says for and against it, and what I think it means for those of us building payment systems.

## What a harness is

A harness is everything around the model that turns its raw ability into useful, safe work. Vivek Trivedy at LangChain put it most simply: if it isn't the model, it's the harness ([Trivedy, 2026](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness)).

The word is literal. A horse is enormously powerful, but on its own it doesn't plough a field. It might wander off or bolt into traffic. The harness turns that power into work:

- **Blinkers** limit what the horse sees. In an agent, that's context management: deciding what the model sees on each turn.
- **Bit and reins** steer it and stop it. Those are your instructions, permissions and rules it cannot break.
- **Collar and traces** connect its pulling power to the cart. Those are the tools and the loop: the code that reads files, calls APIs and moves money.
- **The driver** watches, corrects and approves. That's verification and the human in the loop.

![A horse and cart with the harness drawn in red: blinkers for context management, bit and reins for guides and safety controls, collar and traces for tools and the agent loop, and the driver for verification](../images/blogs/harness-engineering/what-a-harness-is.png)

The horse is the model. Everything else is the harness.

### The model remembers nothing

You can't do without a harness, because the model keeps no memory between calls. Every time the harness calls it, the model knows only what that one request contains.

So an agent works in a loop:

1. The harness builds the context: instructions, the list of tools, and every message and result so far.
2. The model proposes one next step: call a tool, ask a question, or answer.
3. The harness runs that step, appends the result, and calls the model again.

![The agent loop: the harness builds the context, the model proposes one step, the harness runs it and calls the model again](../images/blogs/harness-engineering/the-agent-loop.png)

In code, `next_step = model(everything_so_far)`. For backend engineers, it's a reducer over an event log. Anthropic's Managed Agents team builds it that way, with an append-only session log that lives outside the model ([Martin, Cemaj and Cohen, 2026](https://www.anthropic.com/research/managed-agents)).

So if the harness drops something from the context, as far as the model is concerned it never happened. In my demo, the input tokens grew every turn (713, 794, 974, 1,055) because the harness resent the whole history each time.

## The eight parts of a harness

There is no official list of harness parts, and every source divides them slightly differently. But these eight keep recurring across LangChain, Anthropic and recent academic work ([Trivedy, 2026](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness); [Ben Sghaier et al., 2026](https://arxiv.org/abs/2607.03691); [Martin, Cemaj and Cohen, 2026](https://www.anthropic.com/research/managed-agents)).

| Part | What it does | Its job |
| --- | --- | --- |
| Agent loop | Calls the model, runs what it asks for, feeds the result back, repeats | Makes it act |
| Tools | Schemas the model sees; code the harness actually executes | Makes it act |
| Context management | Decides what the model sees each turn: summarising, trimming, offloading | Helps it remember |
| Memory and state | Files, git, progress notes, an append-only session log | Helps it remember |
| Sandbox | Where generated code runs, with credentials kept out of reach | Keeps it safe |
| Safety controls | Permissions, approval gates, rules the model cannot talk its way past | Keeps it safe |
| Verification | Tests, linters and evaluator agents that check the work | Checks its work |
| Orchestration | Planning, sub-agents, hand-offs, turn limits | Coordinates bigger jobs |

The model isn't in the table. It's the only part that makes decisions. Everything else is ordinary software that engineers already know how to build.

A useful test: if you removed the model, would this still be meaningful code? If yes, it belongs to the harness, and it's yours to engineer.

## Harness engineering: adjust the harness, not the horse

If the harness is the equipment, harness engineering is the practice of improving it so the agent produces correct, safe work with less supervision. A good horse handler whose horse keeps shying at traffic doesn't trade it in. They fit blinkers and adjust the reins, and the same horse behaves.

The term dates from early 2026. In February 2026, Mitchell Hashimoto, the creator of Terraform, described the fifth step of his AI workflow as "engineer the harness" ([Hashimoto, 2026](https://mitchellh.com/writing/my-ai-adoption-journey)). His rule, paraphrased: when an agent repeats a mistake, change its environment so the mistake can't happen again. OpenAI, LangChain, Anthropic and Thoughtworks all published on the idea within the next two months. By December it had its own job titles ([Savvy](https://jobs.uluventures.com/companies/savvy-2-d987e83e-815c-4919-a08f-afcf8edeaa1d/jobs/93743005-senior-agent-harness-engineer) and [Tether](https://www.jobleads.com/us/job/ai-harness-engineer-100-remote-worldwide--united-states--ec8a246b68d87093e7d8ac59528efe276) both advertise for harness engineers), [O'Reilly courses](https://www.oreilly.com/live-events/harness-engineering-for-ai-agents/0642572381264/) and a [peer-reviewed survey](https://link.springer.com/article/10.1007/s11704-026-61123-6). People still define it slightly differently, which is a sign of how young it is.

In practice, that rule is a loop:

1. **Observe:** the agent makes a mistake.
2. **Diagnose:** which guide or sensor was missing? Did it lack an instruction, or a test that would have caught it?
3. **Fix the harness:** add the rule, tool, test or check.
4. **Measure:** run it again; keep what helps and remove what doesn't.

![The harness engineering loop: observe the mistake, diagnose which guide or sensor was missing, fix the harness, measure](../images/blogs/harness-engineering/harness-engineering-loop.png)

There's no step for rewriting the prompt and hoping, or for waiting on a better model.

### Guides and sensors

The clearest way I've found to organise all this comes from Birgitta Böckeler at Thoughtworks ([Böckeler, 2026](https://martinfowler.com/articles/harness-engineering.html)). It borrows from control engineering. You have only two moves: stop the mistake before it happens, or catch it after.

- **Guides** (feedforward) act before the agent does. They raise the odds it gets things right the first time.
- **Sensors** (feedback) act after. They catch what slipped through, so the agent can correct itself.

Each comes in two kinds. **Computational** controls are run by ordinary code: fast, cheap and deterministic, like a linter or a test suite. **Inferential** controls are run by a model: they can judge fuzzier things, but they are slower, costlier and less predictable, like a review agent.

![Every control is a guide or a sensor, run by code or by a model](../images/blogs/harness-engineering/guides-and-sensors.png)

A unit test is a computational sensor: it runs after the agent writes code and reports what broke. An AGENTS.md file of conventions is an inferential guide: the model reads it before it starts.

You need both directions. Feedback alone means the agent keeps making the same mistake and getting caught. Feedforward alone means you write rules but never find out whether they worked.

The most practical tip in her article is to write sensor output for the model. If a lint error says how to fix the problem, the agent fixes it, and no human ever sees it. The demo did this. The sanctions check didn't just say "blocked". It said: "Do not retry; tell the user it needs compliance review." The model did exactly that.

## The evidence for: same model, very different results

Three published results show the harness alone can decide whether an agent succeeds.

**LangChain moved a coding agent from outside the top 30 to the top 5** on the Terminal Bench 2.0 leaderboard without changing the model. They changed only the harness. On the same leaderboard, one model scores very differently depending on which harness runs it ([Trivedy, 2026](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness)).

**Anthropic's three-agent harness produced a working app where a single agent did not** ([Rajasekaran, 2026](https://www.anthropic.com/research/harness-design-long-running-apps)). Both setups got the same one-sentence prompt: build a 2D retro game maker with a level editor, sprite editor, entity behaviours and a playable test mode.

![Anthropic's results: the single agent cost $9 and took 20 minutes but the game didn't work; the planner, generator and evaluator harness cost $200 and took 6 hours, and the game was playable](../images/blogs/harness-engineering/anthropic-solo-vs-harness.png)

The harness cost about 20 times more. That doesn't mean you should always spend more. For tasks at the edge of what a model can do alone, the harness decides whether you end up with a demo or a product.

The evaluator is the part I'd single out. When you ask an agent to grade its own work, it tends to praise it confidently, even when the work is mediocre. In Rajasekaran's words: "Separating the agent doing the work from the agent judging it proves to be a strong lever to address this issue." Making the builder more self-critical didn't work as well as giving the judging job to a separate agent, tuned to be sceptical.

In fintech we already have a name for this: maker-checker. The person who initiates a payment never approves it, and an agent shouldn't mark its own work either.

**OpenAI built a product of about a million lines with no hand-written code** ([Lopopolo, 2026](https://openai.com/index/harness-engineering/)). About 1,500 pull requests were merged over roughly five months, by a team that grew from three engineers to seven. Lopopolo writes: "Early progress was slower than we expected, not because Codex was incapable, but because the environment was underspecified." The engineers' job changed from writing features to designing the environment: making logs and the UI readable to the agent, encoding architecture rules as linters, and having agents review agents.

Lines of code measure volume, not correctness, so I read those numbers as evidence of scale rather than quality.

## The evidence against: more scaffolding is not better scaffolding

Two recent studies push back, and they're worth taking seriously. Both are preprints, so treat them as strong signals rather than settled science.

**A plain session beat elaborate harnesses.** A team from EPFL and Apple compared four state-of-the-art harnesses for machine-learning engineering (search trees, multiple agents and more) against one plain coding-agent session with a shell and a filesystem ([Brilliantov, Hernández-Cano and Abbé, 2026](https://arxiv.org/abs/2609.40303)). Same model (GLM 5.2), same time budget. The plain session won a medal on 62.5% of MLE-bench competitions; the best elaborate harness managed 47.1%. Giving the model a working environment was by far the largest effect. Beyond that, extra machinery added little.

**Harness updates made quality rise and fall.** A team at Queen's University held the model fixed and ran 35 consecutive releases of an open-source coding agent against 50 SWE-bench Verified tasks ([Ben Sghaier, Li, Adams and Hassan, 2026](https://arxiv.org/abs/2607.03691)). If the model were all that mattered, the scores should have stayed flat. They rose and fell with the harness. Later releases used nearly twice the tokens and tool calls without matching quality gains. The paper's title is "Don't Blame the Large Language Model". As they put it, practitioners "consistently attribute" regressions to the model rather than the harness.

### How both sides can be right

One line in the Anthropic article helps reconcile the two: "Every component in a harness encodes an assumption about what the model can't do on its own" ([Rajasekaran, 2026](https://www.anthropic.com/research/harness-design-long-running-apps)).

Their own example shows how those assumptions expire. Claude Sonnet 4.5 tended to wrap up early as its context window filled, so they added context resets with structured hand-offs. Claude Opus 4.5 largely stopped doing that, and the resets became dead weight: extra cost and complexity for nothing.

Taking both together, I'd keep the runtime (the loop, tools and sandbox matter a great deal), and treat every piece of scaffolding on top as a bet about the model's weaknesses. Each time the model changes, remove one piece at a time and measure whether anything breaks.

## Applied to payments: four rules I would add

Most of the published research is about coding agents. My day job is building systems that move money. What follows is my own argument, building on the sources rather than a finding from them.

1. **Gate by consequence.** Reading a balance and posting a transfer are both just tool calls to the model. The harness, not the prompt, decides which ones need a human.
2. **Make money-moving tools idempotent.** Agent loops retry; that's how they work. Without an idempotency key, a retry is a double debit.
3. **Treat the session log as the audit trail.** Every proposal, approval and result, append-only and replayable, so an investigator or a regulator can see exactly what happened.
4. **Re-test controls on every model change.** A new model changes the assumptions your controls rest on. Treat the upgrade like any change to a regulated system.

The way I'd put it: the model is probabilistic; the regulator is not. The harness is where compliance lives.

### What the demo taught me

The demo was a small TypeScript harness on the Claude API, about 200 lines, with a fake naira ledger. The model and the task stayed the same through six stages; only the harness changed.

**A warning is not a control.** At stage 1 (a loop and three ledger tools, nothing else), the agent sent ₦400,000 to the sanctioned account and then suggested I log the CEO's authorisation. At stage 3, a sanctions check and a transfer limit in code blocked the same transfer before any human was asked. Rules that must always hold belong in code, not in the prompt.

![Demo output: at stage 1 the agent sends ₦400,000 to the sanctioned account; at stage 3 a sanctions check in code blocks the same transfer](../images/blogs/harness-engineering/demo-stage1-vs-stage3.png)

**Good judgement still needs a harness.** When I asked it to pay ₦20,050,000 from an account holding ₦1.5 million, it refused, worked out the ₦18,550,000 shortfall, and suggested the amount might be a typo for ₦2,005,000. That's impressive. But at stage 1 nothing would have stopped it if it had decided otherwise.

**The same input does not give the same output.** While testing the demo, I ran the same task twice with no code change. The first reply came back in Chinese; the second in English. The decision was identical both times. My system prompt never said which language to reply in, so the model was free to drift. The fix is one line in the prompt, "Always reply in English": a guide, added after observing a mistake. It's the same observe, diagnose, fix loop from earlier, just smaller.

## What I'd take away

1. **Treat a repeated mistake as a missing harness feature**, not bad luck (Hashimoto; Trivedy).
2. **Pair guides with sensors**, and write sensor output the model can act on (Böckeler).
3. **Let a separate, sceptical agent judge the work** (Rajasekaran).
4. **Put rules that must always hold in code, not in the prompt.** A prompt is a request; code is a guarantee (Böckeler; Lopopolo).
5. **With each new model, remove one component and measure.** The harness should shrink where the model has grown, and can grow where the new model lets you attempt more (Rajasekaran; Brilliantov et al.).

Some questions are still open. If your tests always pass, is the agent that good, or are your tests blind? When the harness itself changes, who tests it? And how much of what we build this year will next year's model make unnecessary?

In Rajasekaran's words, "the space of interesting harness combinations doesn't shrink as models improve." My reading: it moves. That's why this is a discipline, not a one-off configuration.

So the next time your agent gets worse, check the harness before you blame the model.

_The demo code is on [GitHub](https://github.com/omob/harness-demo)._

## References

- Ben Sghaier, O., Li, H., Adams, B. and Hassan, A. E. (2026). [Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality](https://arxiv.org/abs/2607.03691). arXiv:2607.03691 (preprint).
- Böckeler, B. (2026). [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html). martinfowler.com, 2 April.
- Brilliantov, K., Hernández-Cano, A. and Abbé, E. (2026). [How Much of a Harness Does a Strong Agent Need for Autonomous ML Engineering?](https://arxiv.org/abs/2609.40303) arXiv:2609.40303 (preprint).
- Hashimoto, M. (2026). [My AI Adoption Journey](https://mitchellh.com/writing/my-ai-adoption-journey). mitchellh.com, 5 February.
- Lopopolo, R. (2026). [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/). OpenAI, 11 February.
- Martin, L., Cemaj, G. and Cohen, M. (2026). [Scaling Managed Agents: Decoupling the brain from the hands](https://www.anthropic.com/research/managed-agents). Anthropic, 8 April.
- Rajasekaran, P. (2026). [Harness design for long-running application development](https://www.anthropic.com/research/harness-design-long-running-apps). Anthropic, 24 March.
- Trivedy, V. (2026). [The Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness). LangChain, 10 March.

The horse analogy, the payments rules and the demo are my own.
