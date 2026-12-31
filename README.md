# Monte Carlo Retirement Simulator

**A simplified Monte Carlo model for exploring portfolio survival under uncertain annual returns and planned withdrawals.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/monte-carlo-retirement/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/monte-carlo-retirement/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the simulator](https://shimrana00-ux.github.io/monte-carlo-retirement/)**

## Inputs

- Starting portfolio capital
- Expected annual return (arithmetic mean)
- Annual return volatility (standard deviation)
- Fixed annual withdrawal, subtracted at each year-end
- Projection horizon (1–80 years)

## Model

The browser runs 5,000 simulated paths. Each year draws a normally distributed return using the entered mean and volatility. Simulated annual returns are floored at -95% to prevent a return below -100%. The fixed withdrawal is then subtracted from the portfolio. A path is counted as successful if the portfolio remains above zero through the full horizon.

The random-number generator uses a fixed seed so the same inputs reproduce the same result. This makes the calculator easier to test, but it is not a confidence interval and should not be mistaken for a calibrated forecast.

## Limitations

This is an educational scenario model, not a professional retirement plan. It assumes constant return and volatility parameters, normally distributed annual returns, a fixed year-end withdrawal, and no fees or taxes. It does not model inflation-adjusted spending, changing allocations, correlations across asset classes, fat tails, sequence-risk regimes, Social Security, pensions, or changing contributions. Real markets may behave very differently from this simplified distribution.

Use multiple assumptions and treat the displayed percentage as a model-dependent scenario result, not the probability that a real retirement plan will succeed.

## Run locally

Open `index.html` in a modern browser. The simulator runs client-side and requires no account or API key.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/) and the [source repository](https://github.com/shimrana00-ux/monte-carlo-retirement).

## License

MIT — see [LICENSE](LICENSE).

For education only; not investment advice.
