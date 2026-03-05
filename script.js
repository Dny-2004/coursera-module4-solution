(function () {
  var names = ["Yaakov", "John", "Jen", "Jason", "Paul", "Frank", "Larry", "Paula", "Laura", "Jim"];

  for (var i = 0; i < names.length; i++) {
    var firstLetter = names[i].charAt(0).toLowerCase();

    if (firstLetter === "j") {
      byeSpeaker.speak(names[i]);
    } else {
      helloSpeaker.speak(names[i]);
    }
  }

  // Optional/advanced part: group greetings using reduce and print separately.
  var grouped = names.reduce(function (acc, name) {
    var firstLetter = name.charAt(0).toLowerCase();

    if (firstLetter === "j") {
      acc.bye.push(byeSpeaker.speakSimple(name));
    } else {
      acc.hello.push(helloSpeaker.speakSimple(name));
    }

    return acc;
  }, { hello: [], bye: [] });

  grouped.hello.forEach(function (greeting) {
    console.log(greeting);
  });

  grouped.bye.forEach(function (greeting) {
    console.log(greeting);
  });
})();
