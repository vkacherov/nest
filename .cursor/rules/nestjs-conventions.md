# NestJS Contribution Conventions

## Source conventions

- Feature modules: one folder per domain, with .module.ts / .controller.ts / .service.ts

- Providers: @Injectable() decorator, registered in providers: [...]

- Controllers: @Controller('prefix'), constructor-injected services

- Follow Google JavaScript Style Guide, 100-char line wrap (npm run format)

## Test conventions (packages/core) — CRITICAL, differs from typical Node defaults

- Test runner: Mocha (describe/it/beforeEach), NOT Jest — no jest.fn(), no 

  @nestjs/testing Test.createTestingModule() in packages/core

- Assertions: Chai `expect(...).to.eql(...)`, `.to.be.true`, `.to.include(...)`) 

  — NOT Jest matchers

- Mocking: Sinon (sinon.spy, sinon.stub), explicit `.restore()` at end of each test

- File placement: mirrors source path exactly under packages/*/test/

  (e.g. router/legacy-route-converter.ts -> test/router/legacy-route-converter.spec.ts)

- Describe nesting: top-level = class name, nested = method name, 

  further nested = condition phrasing ("when X is enabled")

- it() titles start with "should"

- For static utility classes, spy the method under test directly rather than 

  deep-mocking Nest internals

## Commit format (from [CONTRIBUTING.md](http://CONTRIBUTING.md))

- type(scope): imperative present-tense subject (e.g. "fix(core): resolve X")

- Breaking changes flagged in footer: BREAKING CHANGE:

- Every fix/feature needs unit test coverage