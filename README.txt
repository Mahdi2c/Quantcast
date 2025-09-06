## Prerequisite
To run this from the CLI, you need node installed, to check if you have node installed simply run
`node -v`
If you see the node version you are good to go, if not, find the latest version from `https://nodejs.org/en/download/`

## Running the program
From the root dir, go into the src dir
`cd src`
You have two flags to specify in your command line, `-d` which specifies the date. Note: you can choose how specific this date
should be and include the time and specify by hour/minute/second however much you want.
The less specific it is, the more cookies you will be searching through that match the date constraint. The second flag is `-f` which is
the file name of the file you want read. Please note, the file must be in the same directory as solution.js inside `src` directory.
This can be made more flexible in the future, but currently it is not a requirement.

To run the program:
`node solution.js -f [FILE_NAME] -d [DATE]`

Example run:
`node solution.js -f logs.csv -d 2018-12-08`

## Running the tests
These tests depend on `jest` so from the project root be sure to first run
`npm install`
To run the tests, simply then run from any dir
`npm test`

Dev notes:
 - Attempted to use minimal libaries, the CLI parsing could've potentially been made cleaner and more robust using a libary.
 - The code was made to be a bit more modular and split into a couple of functions - this is something that can be refactored based on
 a companies coding style preferences.
 - File path handling is currently simple (expects the file you want to read in src). This could be made more flexible if needed.
