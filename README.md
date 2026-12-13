# Amer Karim — Chain Drives (نقل الحركة بالسلسلة)

An Arabic mechanical-engineering page: the speed of a roller chain and the tension it carries, the speed ratio between two sprockets, and the chain length in pitches from the centre distance. Belt and pulley drives cover the same job with a belt; the chain's pitch, its teeth and its even number of pitches were the gap.

Live page: https://amerkarim2.github.io/Amer-Karim-Chain-Drives/

## What it does

**Card 1 — chain speed and tension.** With z teeth on the small sprocket, pitch p in mm and speed n in rpm,

    v = z p n / 60000  m/s

and the tension that carries a power P in kW is

    F = 1000 P / v  N

The page reports the speed, the tension and the pitch circle diameter d = p / sin(π/z). The default half-inch chain, 19 teeth at 1200 rpm carrying 5 kW, runs at 4.826 m/s with 1036 N in it, and its pitch circle is 77.16 mm across.

**Card 2 — speed ratio.** The driven sprocket turns at

    n₂ = n₁ z₁ / z₂

so the reduction is z₂/z₁. Nineteen teeth driving fifty-seven at 1200 rpm gives 400 rpm, a reduction of exactly 3.

**Card 3 — chain length in pitches.** For a centre distance C,

    L = 2C/p + (z₁+z₂)/2 + (z₂−z₁)² p / (4π²C)

A chain closes on itself, so it needs an even number of pitches and the page rounds up to the next even one. It then gives the centre distance that the chosen length actually sets,

    C = p/8 (X + √(X² − 8(z₂−z₁)²/π²)),  X = 2L − z₁ − z₂

The defaults, 19 and 57 teeth at 500 mm centres with a 12.7 mm pitch, come to 117.669 pitches, so 118 are used and the centres become 502.13 mm.

## Refusals (all in Arabic)

- A tooth count below 5, or one that is not a whole number.
- A pitch, a speed, a power or a centre distance of zero or less.
- Anything that is not a number.
- A centre distance too short for the two sprockets to clear each other. Their outside diameters are p(0.6 + cot(pi/z)) each, and the centres must be more than half the sum: 160.77 mm for the 19 and 57 tooth defaults.

## Limits

- One strand, one stage. A two-stage drive, or a chain with more than one strand, needs each stage worked out and added, and the page does not chain them.
- No check on the chain's own rating: the page does not compare the tension with the breaking load or the working load of a chain size, and it does not look up which pitch belongs to which standard chain number.
- The speed is the average chain speed z p n / 60000. The pitch circle figure is the geometric one, and the two differ slightly because a chain runs as a polygon over the sprocket.
- No sag, no lubrication, no wear stretch and no polygonal action: a worn chain lengthens and the centre distance in the answer is the new-chain value.
- No check against a standard chain length, and no allowance for the half link that an odd length would need.
- A fixed centre distance, not a tensioner. A drive with a movable jockey or an idler needs its own geometry.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.