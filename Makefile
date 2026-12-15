.PHONY: all build test lint clean zip

all: test build

build:
	npm run build

test:
	npx tsx --test src/utils/catalogLogic.test.ts

lint:
	npm run lint

clean:
	rm -rf dist .vite

zip:
	node scripts/pack-zip.mjs
