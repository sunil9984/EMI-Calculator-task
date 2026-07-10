# EMI Calculator — Interactive EMI Calculator & Loan Planner

**FlexiEMI** is a feature-rich, high-fidelity loan management and early payoff simulation application built with **React**, **Vite**, and vanilla **CSS**. It features a modern, responsive glassmorphic UI, lightweight interactive SVG charts, side-by-side loan comparisons, and a granular prepayment simulator to help borrowers plan and optimize their debt repayment.
---



## Key Features

Core EMI Calculator**: Real-time slider and numeric inputs for Loan Amount, Interest Rate, and Tenure. Instantly computes your monthly EMI, total interest, and total payable amount.

Interactive SVG Donut Chart**: A lightweight, native SVG pie chart showing the breakdown between principal and interest. Slices scale on hover, updating center labels dynamically.

Prepayment Simulator**: Simulate custom extra monthly payments, annual lumpsums, or specific one-time prepayments to visualize how much interest you save and how much earlier you pay off the loan.

Loan Compare Tool**: Side-by-side comparator that evaluates two different loan terms (amounts, rates, or tenures), flags the cheaper option, and details exact savings.

Amortization Schedule**: View your monthly or yearly payment schedule. Toggle between them easily and export the complete data grid directly to a `.csv` file.

Dark Mode Switcher**: Beautiful dark/light mode styles using modern CSS custom properties and saved local preferences.

 Multi-currency Support**: Select between USD ($), INR (₹), EUR (€), and GBP (£) with localized formatting standards.



---



## Tech Stack



- **Framework**: ReactJS,HTML,CSS,JS

- **Styling**: Vanilla CSS with Custom Properties (variables) and glassmorphism.

- **Icons**: [Lucide React](https://lucide.dev/) for crisp, vector-based glyphs.

- **Charts**: Custom native React-interactive SVG elements (no bulky canvas or charting library overhead).



---



## Math Engines Used

 Monthly EMI Formula

  $$EMI = \frac{P \times r \times (1 + r)^N}{(1 + r)^N - 1}$$

 Where:

- $P$ = Principal (Loan Amount)

- $r$ = Monthly interest rate (Annual Interest Rate / 12 / 100)

- $N$ = Total tenure in months



### 2. Prepayment Balance Reductions

For each period $m$:

$$\text{Opening Balance}_m = \text{Closing Balance}_{m-1}$$

$$\text{Interest Component}_m = \text{Opening Balance}_m \times r$$

$$\text{Principal Component}_m = \text{EMI} - \text{Interest Component}_m$$

$$\text{Extra Prepayment}_m = \text{Extra Monthly} + \text{Extra Annual} + \text{One-Time Prepayments}_m$$

$$\text{Closing Balance}_m = \text{Opening Balance}_m - (\text{Principal Component}_m + \text{Extra Prepayment}_m)$$



---



## Getting Started
Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or above recommended).
### Installation
1. Navigate to the project root directory:

   ```bash

   cd emi-calculator

   ```

2. Install the dependencies:

   ```bash

   npm install

   ```

### Running Locally-
To launch the local hot-reloading development server:

```bash

npm run dev

```

Open your browser and navigate to the printed local URL (e.g., `http://localhost:5173`).

### Production Build
To compile the application code into optimized static assets for hosting:

```bash
npm run build
```

This outputs all assets into the `dist/` directory, ready to serve or deploy to platforms like Vercel, Netlify, or GitHub Pages.
