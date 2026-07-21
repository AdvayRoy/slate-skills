# GPT-5.6 tuning

Slate v0.3 is instruction, workflow, and evaluation tuning for GPT-5.6-class coding agents. It does not fine-tune model weights.

## Design choices

- GPT-5.6 is already concise, so Slate optimizes for the shortest **complete** answer rather than repeating “be concise.”
- Skills define observable engineering behavior: routing, architecture thresholds, autonomy boundaries, evidence, completion, testing, review, and handoff.
- Core skills permit safe in-scope local work while gating destructive, external, production, credential, purchase, and live-capital actions.
- Skills request conclusions and decisive evidence, not hidden chain-of-thought.
- Architecture depth activates on blast radius and reversibility, not task length.
- Behavioral evals test outcomes rather than prose style alone.

## Model configuration

Skills do not set API parameters. Configure model, reasoning effort, and response verbosity in the application, then evaluate Slate on representative repositories and tasks.

## Official references

- [OpenAI model catalog](https://developers.openai.com/api/docs/models)
- [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt/)
- [Using skills](https://openai.com/academy/skills/)
- [How OpenAI uses Codex](https://openai.com/business/guides-and-resources/how-openai-uses-codex/)
