
# build & break.lab_

**Build it. Break it. Understand it.**

An independent engineering lab by Ishika Thakur.

Build & Break Lab is a collection of interactive experiments
exploring real-world software engineering problems, unexpected
bugs, system behaviour and engineering decisions.

The goal is to go beyond theoretical explanations by making
technical concepts reproducible and interactive.

## Experiments

| ID | Experiment | Concepts |
|----|------------|----------|
| 001 | [The Disappearing Dropdown](experiments/cache-race-condition/) | Caching, concurrency, shared state |

## Experiment 001 — The Disappearing Dropdown

Can a backend cache make a perfectly functional dropdown disappear?

This experiment was inspired by a real-world backend issue
involving a shared in-memory cache.

### The problem

During a cache refresh, the existing cache is cleared before
being repopulated. A reader accessing the cache during this
window may receive no data.

### The solution

Instead of modifying the existing cache:

- Prepare a separate cache.
- Keep the existing cache available to readers.
- Replace the cache reference once the new data is ready.

### Interactive features

- Buggy and fixed cache refresh implementations.
- Automatic simulation of overlapping reader and writer operations.
- Manual request simulation.
- Live dropdown and shared cache visualization.
- Successful and failed request counters.
- Timestamped event logs.
- Experiment reset with pending timer cancellation.

### Technical note

This experiment uses JavaScript asynchronous timers to simulate
overlapping operations. It does not execute actual Java threads
or connect to a real database.

The snapshot replacement strategy illustrates the underlying
solution, rather than a complete thread-safe Java implementation.

The experiment is independently implemented and does not contain
proprietary workplace code.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Git and GitHub

No external libraries or runtime dependencies.

## Run Locally

Clone the repository and open the root `index.html` file
in your browser.

No installation, build process or backend server is required.

## Roadmap

Future experiments will explore:

- Cache invalidation and refresh strategies
- Thread pools and request concurrency
- API latency and performance
- Database transactions
- Authentication and authorization
- Backend system design

## Author

Ishika Thakur

Exploring software engineering through practical experiments,
real-world problems and continuous learning.

One engineering problem at a time.
