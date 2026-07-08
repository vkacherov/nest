---
description: NestJS repo conventions for scaffolding modules, tests, commits, and code style
alwaysApply: true
---

# NestJS Contribution Conventions

Follow these rules when adding or changing code in this repo. Reference implementations:
`sample/01-cats-app/`, `integration/hello-world/`, and `CONTRIBUTING.md`.

## Where code belongs


| Change type             | Location                  | Commit scope                                                                                        |
| ----------------------- | ------------------------- | --------------------------------------------------------------------------------------------------- |
| Framework API / runtime | `packages/<package>/`     | `common`, `core`, `microservices`, `express`, `fastify`, `socket.io`, `ws`, `testing`, `websockets` |
| Example app             | `sample/NN-name/src/`     | `sample/NN` (e.g. `sample/01`)                                                                      |
| Integration test app    | `integration/<name>/src/` | package scope of behavior under test                                                                |
| Cross-package layout    | any                       | `packaging`                                                                                         |




## 1. Feature module file layout

Use one folder per feature. Name files after the feature (`cats`, `hello`, `host`).

```
src/
├── main.ts                 # NestFactory.create(AppModule); bootstrap only
├── app.module.ts           # root: imports feature modules only
└── <feature>/
    ├── <feature>.module.ts
    ├── <feature>.controller.ts
    ├── <feature>.service.ts
    ├── <feature>.controller.spec.ts   # sample/integration only
    ├── <feature>.service.spec.ts      # sample/integration only
    ├── dto/
    │   └── create-<feature>.dto.ts
    ├── interfaces/                    # optional; e.g. cat.interface.ts
    └── <sub-feature>/                 # optional nested providers/pipes
        ├── users.service.ts
        └── user-by-id.pipe.ts
```

Shared cross-cutting code (guards, pipes, filters, interceptors, middleware) lives in
`src/common/` or `src/core/` — see `sample/01-cats-app/src/common/` and `core/`.

### Module wiring

```typescript
// app.module.ts — compose features, no business logic
@Module({ imports: [CoreModule, CatsModule] })
export class AppModule {}

// feature.module.ts — declare controllers + providers for this scope
@Module({
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
```

- Register every controller and injectable provider in the feature `@Module`.
- Import other modules when you need their exported providers.
- Export providers other modules must consume.



## 2. Provider / controller decorator patterns

**Providers (services, pipes, guards used as providers):**

```typescript
import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
  findAll(): Promise<Cat[]> { /* ... */ }
}
```

**Controllers:**

```typescript
import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Get()
  findAll() { return this.catsService.findAll(); }

  @Post()
  create(@Body() dto: CreateCatDto) { /* ... */ }
}
```

Rules:

- Always `@Injectable()` on DI-managed classes; always `@Controller('route')` on HTTP handlers.
- Inject dependencies via constructor with `private readonly` — never instantiate services with `new`.
- Import decorators from `@nestjs/common`; bootstrap with `NestFactory` from `@nestjs/core`.
- DTOs are plain classes in `dto/`; use `class-validator` decorators when validating input.
- Apply route-level concerns with `@UseGuards`, `@UsePipes`, `@UseInterceptors` on controller or handler.



## 3. Commit message format

Header (required): `<type>(<scope>): <subject>`

```
fix(core): prevent duplicate provider registration
feat(common): add optional route versioning helper
sample/01: add roles guard example
```

**Types:** `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `style`, `test`, `sample`

**Subject rules:**

- Imperative present tense: "add handler" not "added" or "adds"
- Lowercase first letter; no trailing period
- Every line ≤ 100 characters (matches code wrap)
- Subject casing enforced by commitlint (subject-case rule): must be entirely 
  lowercase, or fully sentence-case/start-case/pascal-case/upper-case — 
  mixing cases within the subject (e.g. one capitalized proper noun) fails 
  the hook

**Body/footer (optional):** motivation + contrast with prior behavior; `Closes #123`; breaking
changes start with `BREAKING CHANGE:`.

**Reverts:** `revert: <original header>` with `This reverts commit <hash>.` in body.

## 4. Code style

- Follow [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html).
- Wrap all lines at **100 characters**.
- Run `npm run format` before committing (Prettier on `**/*.ts` and `packages/**/*.json`).
- Run `npm run lint` and fix issues; use `npm run lint:fix` for auto-fixable warnings.
- Match surrounding code: imports, naming, and file organization in the package you touch.



## 5. Test requirements

**Every feature or bug fix must include one or more specs.** No untested production changes.

### Where test files live


| Area                        | Test location                                 | Runner                                |
| --------------------------- | --------------------------------------------- | ------------------------------------- |
| `packages/*`                | `packages/<pkg>/test/` mirroring source path  | Mocha + Chai (`npm run test`)         |
| `sample/*`, `integration/*` | Colocated `<name>.spec.ts` beside source file | Jest in samples; Mocha in integration |


Examples:

- `packages/common/services/console-logger.service.ts` → `packages/common/test/services/logger.service.spec.ts`
- `packages/core/injector/injector.ts` → `packages/core/test/injector/injector.spec.ts`
- `sample/01-cats-app/src/cats/cats.service.ts` → `sample/01-cats-app/src/cats/cats.service.spec.ts`



### What to test

- **Services:** unit-test public methods; build a `Test.createTestingModule({ providers: [...] })`.
- **Controllers:** test handlers with mocked or real injected services via testing module.
- **Decorators / framework internals:** assert metadata side effects (see `packages/common/test/decorators/`).

Framework unit test skeleton:

```typescript
import { expect } from 'chai';
import { CatsService } from '../../cats/cats.service'; // adjust import depth

describe('CatsService', () => {
  it('should ...', () => { /* ... */ });
});
```

Sample/integration skeleton:

```typescript
import { Test } from '@nestjs/testing';

describe('CatsService', () => {
  let service: CatsService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [CatsService],
    }).compile();
    service = moduleRef.get(CatsService);
  });
});
```



### Pre-PR checklist

```bash
npm run build
env -u NO_COLOR npm run test   # NO_COLOR=1 breaks color-dependent tests
npm run lint
# sh scripts/run-integration.sh  # when touching integration/ or cross-cutting behavior
```

Install deps with `npm ci --legacy-peer-deps` or `npm install --legacy-peer-deps`.