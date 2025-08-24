# Pinia Demo

A simple demo project to learn and experiment with Pinia for state management in Vue 3.

## Technologies

These are some of the technologies used in this project:

- `vue`: A progressive JavaScript framework for building user interfaces.
- `pinia`: The official state management library for Vue.
- `vite`: A fast build tool and development server.
- `typescript`: A superset of JavaScript that adds static typing.
- `json-server`: A tool to create a mock REST API using a JSON file.

_For more information about other dependencies, see the `package.json` file._

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/thiagocrux/pinia-demo.git
   ```

2. Browse to the project folder:

   ```bash
   cd pinia-demo
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

## Available scripts

This section describes the available scripts in the `package.json` file and their functionalities.

### Development

- #### `dev`

  Starts the Vite development server with hot module replacement.

  ```bash
  pnpm dev
  ```

- #### `json-server`

  Runs a mock REST API using the data in `data/db.json`.

  ```bash
  pnpm json-server
  ```

### Production

- #### `build`

  Type-checks the code and builds the app for production.

  ```bash
  pnpm build
  ```

- #### `preview`

  Serves the production build locally for preview.

  ```bash
  pnpm preview
  ```

## License

[MIT](https://choosealicense.com/licenses/mit/)
