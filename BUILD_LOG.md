
## Day 1 — 2026-12-21

**Hours worked:** 4

**Shipped today:**
- Initialized Next.js with TypeScript and Tailwind CSS.
- Created the initial application structure.
- Defined the workload TypeScript interface.
- Implemented provider and task configurations.
- Added Zod input validation.
- Developed the dynamic workload form.
- Implemented multiple workload support.
- Added LocalStorage persistence.
- Implemented workload deletion and clearing.

**Learned:**
- React state management using useState.
- React lifecycle and useEffect.
- TypeScript interfaces and union types.
- Schema validation using Zod.
- Browser LocalStorage.
- Component-based architecture.

**Stuck on:**
Deleting the workload from the localStorage, but finally get it that i am messup in between .remove() and .clear()

**Tomorrow:**
Implement plain-English workload extraction using an LLM,
structured JSON output, schema validation and manual fallback.



## Day 2 – Deterministic Cost Engine

### Objective
Implement a deterministic cost calculation engine to calculate the current monthly spending of user-defined LLM workloads.

### Work completed
- Created a model pricing data structure containing provider, model name, input token price, output token price, currency, source URL and verification date.
- Added pricing records for supported LLM providers, including OpenAI, Anthropic, Google, Mistral, DeepSeek and Groq.
- Implemented `calculateWorkloadCost()` to calculate the monthly input and output token costs for an individual workload.
- Implemented `calculateCurrentTotal()` to calculate the combined monthly cost across multiple workloads.
- Added handling for workloads whose model pricing is unavailable, rather than silently treating unknown prices as zero.
- Connected the calculated current monthly cost to the application UI.

### Cost calculation logic

Input cost:

`(requestsPerMonth × inputTokensPerRequest / 1,000,000) × inputPricePerMillion`

Output cost:

`(requestsPerMonth × outputTokensPerRequest / 1,000,000) × outputPricePerMillion`

Total monthly cost:

`inputCost + outputCost`

### Validation and testing
- Prepared test cases for input cost, output cost and combined cost.
- Prepared tests for multiple workloads and zero-token workloads.
- Planned validation for unknown model pricing.
- Verified the calculation manually using a sample workload.

### Challenges and observations
- Model pricing differs across providers and models.
- Some providers have conditional pricing, such as peak and off-peak rates.
- Model tier information is useful for future optimization recommendations, but is not required for calculating the current workload cost.
- Pricing data must be kept separate from the calculation logic to make the engine maintainable.

### Pending work
- Complete automated unit tests using Vitest.
- Verify all cost calculations and unmatched-model handling.
- Implement model selection and cost optimization in the next development phase.

### Outcome
The deterministic current-cost calculation logic has been implemented. Automated test completion and final verification remain pending.

## Day 3 — 2026-12-23

**Hours worked:** 3

**Shipped today:**
- Implemented task-specific model quality metadata.
- Created a model selector based on quality requirements.
- Implemented alternative model cost comparison.
- Added a recommendation engine to identify cheaper eligible models.
- Added recommendation cards to the frontend.
- Added automated tests for model selection and savings calculations.
- Started documenting model quality tiers and evidence.

**Learned:**
- Model pricing and model quality are two different things.
- A cheaper model is not automatically a suitable replacement.
- Model recommendations should be deterministic and supported by benchmark or provider evidence.

**Stuck on:**
- importing in the calculateWorkloadCost function and try to understande more about tests

**Tomorrow:**
- Implement prompt caching cost calculations using provider-specific cache pricing.
- Start the next cost optimization lever.