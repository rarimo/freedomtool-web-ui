# Freedom Tool web UI

- Use the repository's pinned Yarn version. Run `yarn type-check` and `yarn build` before shipping frontend changes.
- Keep navigation to polls and voting in the existing hash router. Public developer resources live under `public/developers/` and must work without JavaScript.
- Edit Agent Skills in `skills/`. The build publishes their files and computes the discovery digests from the exact published bytes.
- Use public example data when documenting the site. Keep personal identifiers, ballots, identity proofs, and credentials out of fixtures and documentation.
