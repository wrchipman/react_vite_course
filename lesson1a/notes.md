# Lesson 1a solutions

## Study log and secrets (homework 3 and 4)

    mkdir study-log
    cd study-log
    git init -b main
    echo "Node runs JavaScript outside the browser" > log.md
    git add log.md
    git commit -m "Start the study log"
    git remote add origin https://github.com/YOUR-NAME/study-log.git
    git push -u origin main

    echo ".env" > .gitignore
    echo "PRACTICE_KEY=12345" > .env
    git status          # .env is not listed
    git add .gitignore
    git commit -m "Ignore the .env file"
    git push

## Words (homework 5)

- Node: a program that runs JavaScript on your computer, outside a browser.
- npm: comes with Node and installs packages a project needs.
- Commit: a saved snapshot of staged changes, with a message.
- Push: sends your commits to the copy on GitHub.
- .gitignore: a list of files Git should leave out.

## Core challenge

    mkdir stall && cd stall
    git init -b main
    echo "rye 5" > prices.txt
    echo "READER_CODE=not-a-real-code" > .env
    echo ".env" > .gitignore
    git add .
    git commit -m "Add the price list"
    echo "rye 6" > prices.txt
    git add .
    git commit -m "Raise the price of rye"

## Stretch challenge

Write .gitignore (node_modules and .env) first. Commit .gitignore and the
services file, then the hours file in a second commit, add the remote and push.
