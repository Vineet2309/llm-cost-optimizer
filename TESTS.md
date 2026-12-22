# TESTS.md

## Day 2 – Cost Engine Testing

### Testing Framework
- Vitest
- TypeScript

### Cost Engine Test Cases

| Test Case | Expected Result |
|---|---|
| Input cost calculation | Correct input token cost |
| Output cost calculation | Correct output token cost |
| Combined cost calculation | Input cost + output cost |
| Multiple workloads | Sum of all matched workload costs |
| Zero-token workload | Total cost should be $0 |
| Unknown model | Workload should be reported as unmatched |

### Sample Test Data

- Provider: OpenAI
- Model: GPT-5.4
- Monthly requests: 10,000
- Average input tokens: 1,000
- Average output tokens: 500
- Input price per million tokens: $2.50
- Output price per million tokens: $15.00

### Expected Calculation

Input cost:

`(10,000 × 1,000 / 1,000,000) × 2.50 = $25`

Output cost:

`(10,000 × 500 / 1,000,000) × 15 = $75`

Expected monthly cost: **$100**

### Running Tests

```bash
npm test
```

### Additional Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```

### Test Status

- [ ] Input cost test passed
- [ ] Output cost test passed
- [ ] Combined cost test passed
- [ ] Multiple workload test passed
- [ ] Zero-token test passed
- [ ] Unknown model test passed
- [ ] Lint passed
- [ ] TypeScript validation passed
- [ ] Production build passed

Update these statuses after actually running the tests.