// Lesson 5 — Assignment 3: Sandbox — Promises and async/await Module
// Run with: node --env-file=.env sandbox/async-practice.js

const API_KEY = process.env.OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

// 1. .then()/.catch() version
const fetchMovieThen = (title) => {
  const url = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(title)}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => console.log("(.then) Title:", data.Title))
    .catch((error) => console.log("(.then) fetch failed:", error.message));
};

// 2. async/await version — identical output to the .then() version above
const fetchMovieAsync = async (title) => {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(title)}`;
    const response = await fetch(url);
    const data = await response.json();
    console.log("(async/await) Title:", data.Title);
  } catch (error) {
    console.log("(async/await) fetch failed:", error.message);
  }
};

// 3. Two sequential awaited fetches
const fetchTwoSequentially = async (titleOne, titleTwo) => {
  const urlOne = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(titleOne)}`;
  const responseOne = await fetch(urlOne);
  const dataOne = await responseOne.json();
  console.log("First result:", dataOne.Title);

  const urlTwo = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(titleTwo)}`;
  const responseTwo = await fetch(urlTwo);
  const dataTwo = await responseTwo.json();
  console.log("Second result:", dataTwo.Title);
};

fetchMovieThen("Dune");
fetchMovieAsync("Dune");
fetchTwoSequentially("Parasite", "Amélie");
