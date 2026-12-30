# Fieldtrip

A travel postcard collection built around the three sample activities from my original Airbnb Experiences project. Pick a postcard to explore a host’s activity, compare online and in-person experiences, and save the ones you’d like to revisit.

![Fieldtrip with its illustrated postmarks and photographic postcards](public/social.png)

The original photographs, prices, ratings and availability are sample data. This independent project does not process reservations or payments.

## Run the project

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for logic tests, `npm run lint` for ESLint and `npm run build` for the TypeScript check and static production build. Serve the contents of `build/` at the root of a static host.

## Design and code

- React and TypeScript render a small collection from one set of typed records. The photographs and font files are served with the site.
- The postcard fan layers each original image with SVG postal marks. Keyboard focus brings the selected postcard to the front.
- The shortlist lives in this browser. Clearing site data clears saved items.

Built by [Zain Asif](https://github.com/ZainAsif767).
