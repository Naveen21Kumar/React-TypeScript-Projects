# Running the React projects with Docker

This repository contains multiple React apps under `Mini/`. Docker runs Node.js
and npm inside a container, so you do not need to install Node.js on macOS.
Docker Desktop is still required to run the container.

## How this setup works

- `Dockerfile` selects the Node.js image (`node:26-bookworm`) and sets the
  container's working directory to `/app`.
- `compose.yaml` starts the selected app's Vite development server and exposes
  it at port `5173`.
- `.env` sets `PROJECT_PATH`, the path to the app to run, relative to this
  repository.
- Compose mounts that app's folder at `/app`. Its source files and package
  files remain in the repository on your Mac.
- A Docker-managed volume stores `/app/node_modules`, so those dependencies
  are inside Docker rather than in the app folder on macOS.
- `.dockerignore` excludes files such as `node_modules` and build output from
  the image build context.

The repository root does not contain a `package.json`. Run npm commands through
Docker so they operate on the selected app, not the repository root.

## Before you start

1. Install and start Docker Desktop for Mac.
2. Open a terminal in the repository root (the folder containing
   `compose.yaml`).
3. Check that Docker is available:

   ```bash
   docker --version
   docker compose version
   ```

Run the Docker Compose commands below from this repository root so Compose
loads the root `.env` file.

## First-time setup

Build the container image, then install the selected app's dependencies inside
the container:

```bash
docker compose build
docker compose run --rm react npm install
```

`npm install` may create or update that app's `package-lock.json` in the
repository. This is expected.

To confirm the versions running in Docker:

```bash
docker compose run --rm react node --version
docker compose run --rm react npm --version
```

## Start and stop the app

Start the development server:

```bash
docker compose up
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The
terminal displays the server logs. Press **Ctrl+C** in that terminal to stop
the server.

Alternatively, run it in the background:

```bash
docker compose up -d
```

Follow its logs with `docker compose logs -f react`, then stop and remove its
container and network with:

```bash
docker compose down
```

`docker compose down` keeps the dependencies volume. To stop the app and also
remove that volume, use `docker compose down -v` instead. This removes
container dependencies, not your source files or package files.

## Choose a different app

Edit `.env` in the repository root and set `PROJECT_PATH` to the app's path
relative to the repository. For example, to select Project 2:

```env
PROJECT_PATH=Mini/02_tours
```

Compose reads this value when you run a Compose command. If `PROJECT_PATH` is
unset or empty, the path in `compose.yaml` defaults to
`Mini/01_birthday_buddy`.

The `node_modules` volume is shared between selected apps. When switching to a
different app, remove the old volume so one app cannot reuse another app's
dependencies:

```bash
docker compose down -v
```

Then update `.env`, install the new app's dependencies, and start it:

```bash
docker compose run --rm react npm install
docker compose up
```

## Install or remove a package

Select the app in `.env` first. If its server is running, install a package
with:

```bash
docker compose exec react npm install package-name
```

If the server is stopped, use:

```bash
docker compose run --rm react npm install package-name
```

Replace `package-name` with the package you need. For example:

```bash
docker compose exec react npm install dayjs
```

To remove a package, use `npm uninstall` in the same way:

```bash
docker compose exec react npm uninstall package-name
```

These commands update the selected app's `package.json` and
`package-lock.json` in the repository. Use `docker compose run --rm ...` in
place of `exec` when the app is not running.

## Build and check the React app

To run the selected app's production build:

```bash
docker compose exec react npm run build
```

If the server is stopped:

```bash
docker compose run --rm react npm run build
```

Rebuild the Docker image after changing the `Dockerfile` or to pull the latest
Node 26 image:

```bash
docker compose build --pull
```

Changing React source files or installing a package does not require rebuilding
the Docker image.
