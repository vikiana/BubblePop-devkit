// This file is a test case to verify the fix for the bug in `getRandomBubbleColor`.
// The original function would never select the last color in the `bcolors` array.
// This test verifies that the corrected function can select all colors in the array.

const bcolors=["red", "blue", "purple", "yellow", "green"];

function getRandomBubbleColor() {
  return bcolors[Math.floor(Math.random() * bcolors.length)];
}

function testGetRandomBubbleColor() {
  const iterations = 10000;
  let greenFound = false;

  for (let i = 0; i < iterations; i++) {
    const color = getRandomBubbleColor();
    if (color === 'green') {
      greenFound = true;
      break;
    }
  }

  if (greenFound) {
    console.log('Test passed: "green" was found.');
  } else {
    console.error('Test failed: "green" was not found.');
    process.exit(1);
  }
}

testGetRandomBubbleColor();
