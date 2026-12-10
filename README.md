# toolg

A small CLI for generating React components, starter tests, and fetch-based service functions in React and Next.js projects.

## Requirements

- Node.js and npm
- An existing React or Next.js project with a `package.json`
- React and React DOM installed in that project

## Install and set up

Install the CLI globally:

```bash
npm install -g toolg
```

From your project root, run:

```bash
toolg-init
```

Answer whether your project uses Next.js and TypeScript. The initializer creates `toolg.config.json`, installs Jest and React Testing Library as development dependencies, and writes Jest setup files. For non-Next.js projects, it also installs and configures Babel for JSX (and TypeScript when selected). It adds a `test` script that runs Jest only if `package.json` does not already have one; it leaves an existing test script unchanged.

Check your existing test configuration before running the initializer. If a Jest or Babel setup file it plans to create already exists, it stops instead of overwriting it. To replace conflicting setup files and `toolg.config.json`, explicitly use `toolg-init --force`. This can overwrite existing configuration, so review or back up those files first.

Run the generator from the project root, where `toolg.config.json` was created.

## Generate a component

```bash
toolg UserCard
```

This creates `src/components/UserCard.jsx` and `src/components/UserCard.test.jsx` in a JavaScript project, or `.tsx` files when TypeScript is selected. If the project root contains an `app` directory, toolg uses `app/components` instead of `src/components`.

The starter component renders its name. Its Jest test uses React Testing Library to check that the text appears. Extend the test to cover the component's real behavior as you build it.

## Run tests with Jest

After initialization and component generation, run:

```bash
npx jest
```

If the initializer added the Jest test script, `npm test` runs the same suite. If your project already had a `test` script, check it first: toolg does not replace it. You can also run a specific generated test:

```bash
npx jest UserCard.test
```

Jest reports passing and failing tests in the terminal. Update the starter test when you change the component's rendered text, and add assertions for the behavior that matters in your project.

## Generate services

```bash
toolg user -s r
toolg user -s a
```

Choose one operation after `-s` (or `--service`):

- `c`: create using POST
- `r`: read one item using GET
- `u`: update using PUT
- `d`: delete using DELETE
- `a`: generate create, read, update, delete, and read-all functions together

Services are created in `src/services`, or `app/services` if `app` exists at the project root. The generated functions use `fetch` and contain an `<API_URL>` placeholder: replace it and adapt the request, response handling, and types to your API before using them.

## Options and safety

```bash
toolg UserCard --dry-run
toolg UserCard --force
toolg --help
toolg --version
```

`--dry-run` previews generated paths without writing files. By default, toolg refuses to overwrite existing generated files; `--force` replaces them, so use it carefully. The initializer's `--force` is separate and affects its setup files.

## Contributing

Issues and pull requests are welcome at https://github.com/0badran/toolg. Please include steps to reproduce bugs and relevant Node.js and npm versions.

## License

ISC
