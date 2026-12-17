# Automasi CI/CD M12

Project individu untuk Pertemuan 12 (Standarisasi Coding): pipeline CI dengan lint, format check, test, dan coverage gate.

## Menjalankan secara lokal

    npm ci
    npm run lint
    npm run format:check
    npm run test:coverage

## Ringkasan pipeline CI

Workflow `.github/workflows/ci.yml` berjalan pada setiap push dan pull request ke `main`:

1. Checkout kode dan setup Node.js 20
2. Install dependensi (`npm ci`)
3. Lint dengan ESLint
4. Format check dengan Prettier
5. Test dengan Jest beserta coverage gate

Pre-commit hook (Husky + lint-staged) menjalankan ESLint dan Prettier pada file yang di-stage sebelum commit.

## Threshold coverage

Minimal **80%** untuk statements, branches, functions, dan lines (diatur di `jest.config.js`). Jika di bawah itu, pipeline gagal.

## Branch protection

Branch `main` diproteksi: perubahan harus lewat Pull Request dan status check `quality` harus lulus sebelum merge.
