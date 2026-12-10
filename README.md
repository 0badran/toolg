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

Choose whether to set up Jest, then answer whether your project uses Next.js and TypeScript. The initializer always creates `toolg.config.json`. If you choose Jest, it installs Jest and React Testing Library as development dependencies and writes Jest setup files. For non-Next.js projects, it also installs and configures Babel for JSX (and TypeScript when selected). It adds a `test` script that runs Jest only if `package.json` does not already have one; it leaves an existing test script unchanged. If you decline Jest, no test dependencies, Jest files, test script, or starter component tests are added.

Check your existing test configuration before running the initializer. If `toolg.config.json` or a Jest or Babel setup file it plans to create already exists, it stops instead of overwriting it. To replace conflicting setup files and `toolg.config.json`, explicitly use `toolg-init --force`. This can overwrite existing configuration, so review or back up those files first.

Run the generator from the project root, where `toolg.config.json` was created.

## Generate a component

```bash
toolg UserCard
```

This creates `src/components/UserCard.jsx` in a JavaScript project, or a `.tsx` file when TypeScript is selected. If Jest is enabled it also creates a matching `UserCard.test.jsx` or `.tsx`. If the project root contains an `app` directory, toolg uses `app/components` instead of `src/components`.

The starter component renders its name. Its Jest test uses React Testing Library to check that the text appears. Extend the test to cover the component's real behavior as you build it.

## Run tests with Jest

If you chose Jest during initialization, generate a component and run:

```bash
npx jest
```

If the initializer added the Jest test script, `npm test` runs the same suite. If your project already had a `test` script, check it first: toolg does not replace it. You can also run a specific generated test:

```bash
npx jest UserCard.test
```

For example, change the generated component to render a welcome message:

```jsx
export default function UserCard() {
  return <h1>Welcome, Ahmed</h1>;
}
```

Then update `UserCard.test.jsx` (or `.tsx`) to check what the user sees:

```jsx
import { render, screen } from '@testing-library/react';
import UserCard from './UserCard';

test('shows the welcome message', () => {
  render(<UserCard />);
  expect(screen.getByRole('heading', { name: 'Welcome, Ahmed' })).toBeInTheDocument();
});
```

Run `npx jest UserCard.test` again. Jest reports whether the assertion passed; a failure tells you the expected heading was not found. Add tests for real behavior as the component grows. If Jest was skipped, install and configure your preferred testing tools separately.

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
