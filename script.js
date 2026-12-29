// Each question: [question, correct answer, wrong, wrong, wrong]. Options are shuffled on screen.
const DATA = {
"Quantitative Aptitude": {
"Number System": [
["Remainder when 2^10 is divided by 3?","1","0","2","3"],
["Smallest number divisible by 12, 15 and 20?","60","30","120","180"],
["Unit digit of 7^95?","3","7","9","1"],
["Which number is divisible by 11?","1331","1333","1313","1131"],
["HCF of 36 and 84?","12","6","18","4"]],
"Percentage": [
["15% of 240 is?","36","24","32","40"],
["Price rises 25%. By what % must use fall to keep spending the same?","20%","25%","15%","30%"],
["A 20% rise then a 20% fall gives a net change of?","4% fall","No change","4% rise","2% fall"],
["40% of a number is 120. The number is?","300","280","320","480"],
["Pass mark is 40%. A student gets 178 and fails by 22. Maximum marks?","500","400","450","600"]],
"Profit and Loss": [
["Cost ₹500, selling price ₹600. Profit %?","20%","10%","16.67%","25%"],
["Single discount equal to successive 10% and 20%?","28%","30%","25%","32%"],
["Sold for ₹450 at a 10% loss. Cost price?","₹500","₹495","₹550","₹405"],
["Cost of 10 items equals selling price of 8. Profit %?","25%","20%","80%","18%"],
["Marked ₹800, discount 15%. Selling price?","₹680","₹700","₹720","₹785"]]},
"General Intelligence and Reasoning": {
"Series": [
["2, 6, 12, 20, 30, ?","42","40","36","44"],
["3, 9, 27, 81, ?","243","162","324","108"],
["A, C, F, J, ?","O","N","M","P"],
["1, 1, 2, 3, 5, 8, ?","13","11","12","15"],
["100, 96, 88, 76, ?","60","64","56","68"]],
"Coding-Decoding": [
["If CAT is DBU, then DOG is?","EPH","EPG","CNF","FQI"],
["If A=1, B=2, then BAD adds up to?","7","6","8","10"],
["If TAP is coded as PAT, NET is coded as?","TEN","NTE","ENT","TNE"],
["If letters reverse (A=Z, B=Y), CAT is?","XZG","XYG","WZG","XZF"],
["ROSE=6821, CHAIR=73456, PREACH=961473. SEARCH=?","214673","214763","246173","216473"]],
"Blood Relations and Direction": [
["A woman says of a man, \"His mother is my mother's only daughter.\" She is his?","Mother","Sister","Aunt","Grandmother"],
["A is B's brother. B is C's sister. C is D's father. A is D's?","Uncle","Father","Brother","Grandfather"],
["Walk 3 km north, then 4 km east. Distance from start?","5 km","7 km","1 km","6 km"],
["Facing north, you turn right, right, then left. You face?","East","West","North","South"],
["The only son of your father's father is your?","Father","Uncle","Brother","Cousin"]]},
"English Comprehension": {
"Synonyms and Antonyms": [
["Synonym of Abundant","Plentiful","Scarce","Costly","Empty"],
["Antonym of Ancient","Modern","Old","Historic","Aged"],
["Synonym of Candid","Frank","Secretive","Shy","Rude"],
["Antonym of Benevolent","Cruel","Kind","Generous","Gentle"],
["Synonym of Rapid","Swift","Slow","Steady","Late"]],
"Idioms": [
["Once in a blue moon","Very rarely","Every night","Very soon","At midnight"],
["Break the ice","Start a conversation","End a friendship","Cause damage","Stay silent"],
["A piece of cake","Very easy","Very tasty","A small share","A reward"],
["Spill the beans","Reveal a secret","Waste food","Make a mistake","Cook badly"],
["Burn the midnight oil","Work late into the night","Waste fuel","Get angry","Start a fire"]],
"Grammar": [
["She ___ to school daily.","goes","go","going","gone"],
["Neither of the boys ___ present.","was","were","are","have"],
["He has lived here ___ 2015.","since","for","from","by"],
["Choose the correct spelling.","Accommodation","Accomodation","Acommodation","Acomodation"],
["I prefer tea ___ coffee.","to","than","over to","from"]]},
"General Awareness": {
"Polity": [
["Fundamental Rights are in which Part of the Constitution?","Part III","Part II","Part IV","Part V"],
["Chairman of the Constitution's Drafting Committee?","B. R. Ambedkar","Rajendra Prasad","Jawaharlal Nehru","Sardar Patel"],
["The Constitution came into force on?","26 January 1950","15 August 1947","26 November 1949","2 October 1950"],
["Minimum age to be President of India?","35 years","25 years","30 years","40 years"],
["Which Article abolishes untouchability?","Article 17","Article 14","Article 19","Article 21"]],
"History": [
["The Battle of Plassey was fought in?","1757","1764","1857","1526"],
["Founder of the Maurya Empire?","Chandragupta Maurya","Ashoka","Bindusara","Harsha"],
["Quit India Movement began in?","1942","1930","1920","1945"],
["Who started Din-i-Ilahi?","Akbar","Babur","Aurangzeb","Shah Jahan"],
["The Dandi March took place in?","1930","1919","1922","1942"]],
"General Science": [
["Lack of Vitamin C causes?","Scurvy","Rickets","Beriberi","Night blindness"],
["SI unit of force?","Newton","Joule","Watt","Pascal"],
["Gas absorbed in photosynthesis?","Carbon dioxide","Oxygen","Nitrogen","Hydrogen"],
["Chemical symbol Na stands for?","Sodium","Nitrogen","Neon","Nickel"],
["Powerhouse of the cell?","Mitochondria","Nucleus","Ribosome","Golgi body"]]}
};

const app = document.getElementById('app');
const el = (tag, text, cls) => {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
};
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const load = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, v) => { try { localStorage.setItem(key, v); } catch {} };

function home() {
  app.replaceChildren();
  for (const [subject, chapters] of Object.entries(DATA)) {
    app.append(el('h2', subject));
    for (const [name, questions] of Object.entries(chapters)) {
      const b = el('button', '', 'chapter');
      const best = load(subject + name);
      b.append(el('span', name), el('span', best === null ? 'Start' : `Best ${best}/10`));
      b.onclick = () => test(subject, name, questions);
      app.append(b);
    }
  }
  scrollTo(0, 0);
}

function test(subject, name, questions) {
  app.replaceChildren(el('h2', name));
  const items = questions.map(([q, answer, ...wrong], i) => {
    const box = el('fieldset');
    box.append(el('legend', `${i + 1}. ${q}`));
    for (const option of shuffle([answer, ...wrong])) {
      const label = el('label');
      const input = el('input');
      input.type = 'radio';
      input.name = 'q' + i;
      input.value = option;
      label.append(input, ' ' + option);
      box.append(label);
    }
    app.append(box);
    return { box, answer };
  });
  const result = el('h2');
  const submit = el('button', 'Submit test');
  const back = el('button', 'All chapters');
  back.onclick = home;
  submit.onclick = () => {
    let right = 0, wrong = 0;
    for (const { box, answer } of items) {
      for (const input of box.querySelectorAll('input')) {
        input.disabled = true;
        if (input.value === answer) input.parentElement.className = 'right';
        else if (input.checked) input.parentElement.className = 'wrong';
        if (input.checked) input.value === answer ? right++ : wrong++;
      }
    }
    const marks = right * 2 - wrong * 0.5;
    const best = load(subject + name);
    if (best === null || marks > Number(best)) save(subject + name, marks);
    result.textContent = `Marks: ${marks}/10. Correct ${right}, wrong ${wrong}, skipped ${questions.length - right - wrong}.`;
    submit.remove();
    result.scrollIntoView();
  };
  app.append(submit, ' ', back, result);
  scrollTo(0, 0);
}
home();