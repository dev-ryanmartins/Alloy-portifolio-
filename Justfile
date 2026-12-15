set shell := ["bash", "-uc"]

default:
    cargo --version || true
    npm run build

test:
    npx tsx --test src/utils/catalogLogic.test.ts

lint:
    npm run lint

zip:
    node scripts/pack-zip.mjs
