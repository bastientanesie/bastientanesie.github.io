# Mistakes

## 2026-12-04: `make skills-update` failed twice before working

- **What happened:** the new target first failed with `EACCES` on `/npm-cache`, then could not fetch the skills source.
- **Root cause:** the target was written without the `install` prerequisite (which fixes volume ownership), and ran in the Alpine `node` image, which has no `git`.
- **Prevention:** new Docker targets reuse the prerequisites of existing ones; check that the image ships the binaries the tool needs before choosing it.
