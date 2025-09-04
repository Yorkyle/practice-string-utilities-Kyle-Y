function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
  return str.split("").reverse().join("");
}

function contains(str, substr) {
  return str.includes(substr);
}

// console.log(capitalize("you"));
// console.log(reverse("you"));
// console.log(contains("you", "yo"));

module.exports = { capitalize, reverse, contains };
