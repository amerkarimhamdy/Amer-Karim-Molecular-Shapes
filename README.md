# Amer Karim - Molecular Shapes

The bonding chapter of the Thanawiya chemistry course as a working page: the shape of a molecule and
its bond angle from the electron pairs around the central atom, the hybridisation that goes with them,
the kind of bond two elements make from the difference in their electronegativity, and whether the
molecule as a whole is polar.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The shape**: give the bond pairs and the lone pairs and it gives the shape, the bond angle and the
  hybridisation. Methane (4, 0) is tetrahedral at 109.5 degrees, ammonia (3, 1) is trigonal pyramidal at
  107, water (2, 2) is bent at 104.5, carbon dioxide (2, 0) is linear at 180, and the five and six pair
  shapes (trigonal bipyramidal, see-saw, T-shaped, octahedral, square pyramidal, square planar) are all
  in the table.
- **The hybridisation**: sp, sp2, sp3, sp3d, sp3d2 from the total number of pairs.
- **The kind of bond**: the difference in electronegativity, using Pauling values for the elements the
  course uses, giving a non-polar covalent bond below 0.4, a polar covalent bond from 0.4 up to 1.8, and
  an ionic bond at 1.8 and above.
- **Whether the molecule is polar**: a symmetric shape cancels its bonds out, so four polar bonds in a
  tetrahedral molecule leave it non-polar while two in a bent molecule do not.
- Refusals: no bond pairs at all, fewer than two pairs in total, more than six pairs (past what the
  table covers), a fraction of a pair, a negative count, a pair combination that is not a real shape,
  and an element with no electronegativity saved.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the shape table, the electronegativity values and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/molecular-shapes.test.mjs` - the suite.

## License

MIT, Amer Karim.