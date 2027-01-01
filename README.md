# My Watchlist

A movie watchlist built with React and TypeScript. Add movies, mark them watched,
rate and rename them, search and sort the list, and open a page for each title.
The starting movies come from the OMDB API.

Live site: add your Vercel address here.

## Built with

React, TypeScript, Vite, React Router and the OMDB API.

## Run it locally

1. Install Node 24.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and put your OMDB key in it.
4. Run `npm run dev`.

## Check a production build

    npm run build
    npm run preview

## A note on the API key

Vite writes `VITE_OMDB_API_KEY` into the JavaScript it sends to the browser, so
anyone who visits the deployed site can read it. Use a free key that you are
prepared to replace. Keeping a key private needs a server that calls OMDB for
the app.

## Limits

Changes to the list are kept in memory and are lost on refresh.
