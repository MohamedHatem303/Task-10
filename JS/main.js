array_Quotes = [
  {
    author: "Jim Rohn",
    quote: "Beware of what you become in pursuit of what you want.",
  },
  {
    author: "Epictetus",
    quote:
      "It's not what happens to you, but how you react to it that matters.",
  },
  { author: "Frank Sinatra", quote: "The best revenge is massive success." },
  {
    author: "Wayne Gretzy",
    quote: "You miss 100% of the shots you don't take.",
  },
  {
    author: "Nelson Mandela",
    quote:
      "Resentment is like drinking poison and waiting for your enemies to die.",
  },
  {
    author: "Elbert Hubbard",
    quote: "Do not take life too seriously. You will not get out alive.",
  },
  {
    author: "Oscar Wilde",
    quote: "Be yourself; everyone else is already taken.",
  },
  { author: "Frank Zappa", quote: "So many books, so little time." },
  {
    author: "Albert Einstein",
    quote:
      "Life is like riding a bicycle. To keep your balance, you must keep moving.",
  },
  {
    author: "Confucius",
    quote: "It does not matter how slowly you go as long as you do not stop.",
  },
  {
    author: "Maya Angelou",
    quote:
      "You will face many defeats in life, but never let yourself be defeated.",
  },
  {
    author: "Steve Jobs",
    quote:
      "Your time is limited, so don’t waste it living someone else’s life.",
  },
  {
    author: "Eleanor Roosevelt",
    quote: "No one can make you feel inferior without your consent.",
  },
  {
    author: "Mark Twain",
    quote: "The secret of getting ahead is getting started.",
  },
  {
    author: "Socrates",
    quote: "The only true wisdom is in knowing you know nothing.",
  },
  {
    author: "Helen Keller",
    quote: "Life is either a daring adventure or nothing at all.",
  },
  {
    author: "Tony Robbins",
    quote:
      "Setting goals is the first step in turning the invisible into the visible.",
  },
  {
    author: "Lao Tzu",
    quote: "The journey of a thousand miles begins with one step.",
  },
  {
    author: "Henry Ford",
    quote: "Whether you think you can or think you can’t, you’re right.",
  },
  {
    author: "Aristotle",
    quote:
      "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
  },
  {
    author: "Dalai Lama",
    quote: "Be kind whenever possible. It is always possible.",
  },
  { author: "Leonardo da Vinci", quote: "Learning never exhausts the mind." },
  { author: "Benjamin Franklin", quote: "Well done is better than well said." },
  {
    author: "Plato",
    quote: "The beginning is the most important part of the work.",
  },
  { author: "Rumi", quote: "What you seek is seeking you." },
  {
    author: "Bruce Lee",
    quote: "The successful warrior is the average man, with laser-like focus.",
  },
  { author: "Abraham Lincoln", quote: "Whatever you are, be a good one." },
  {
    author: "J.K. Rowling",
    quote:
      "It is our choices that show what we truly are, far more than our abilities.",
  },
  {
    author: "Dr. Seuss",
    quote: "Don’t cry because it’s over, smile because it happened.",
  },
  { author: "Walt Disney", quote: "If you can dream it, you can do it." },
  {
    author: "Muhammad Ali",
    quote: "Don’t count the days; make the days count.",
  },
  {
    author: "Thomas Edison",
    quote:
      "Genius is one percent inspiration and ninety-nine percent perspiration.",
  },
  {
    author: "Bill Gates",
    quote:
      "Don’t compare yourself with anyone in this world. If you do so, you are insulting yourself.",
  },
  {
    author: "Napoleon Hill",
    quote: "Whatever the mind can conceive and believe, it can achieve.",
  },
  { author: "Oprah Winfrey", quote: "Turn your wounds into wisdom." },
  { author: "Mother Teresa", quote: "Spread love everywhere you go." },
  {
    author: "Bob Marley",
    quote: "Love the life you live. Live the life you love.",
  },
  {
    author: "Shakespeare",
    quote: "We know what we are, but know not what we may be.",
  },
  {
    author: "George Bernard Shaw",
    quote:
      "Life isn’t about finding yourself. Life is about creating yourself.",
  },
  {
    author: "Ralph Waldo Emerson",
    quote:
      "Do not go where the path may lead, go instead where there is no path and leave a trail.",
  },
  {
    author: "Confucius",
    quote:
      "Our greatest glory is not in never falling, but in rising every time we fall.",
  },
  {
    author: "Stephen Hawking",
    quote: "Intelligence is the ability to adapt to change.",
  },
  {
    author: "John Wooden",
    quote:
      "Things turn out best for the people who make the best of the way things turn out.",
  },
  {
    author: "Zig Ziglar",
    quote:
      "You don’t have to be great to start, but you have to start to be great.",
  },
  {
    author: "Charles Dickens",
    quote: "Have a heart that never hardens, and a temper that never tires.",
  },
  {
    author: "Marie Curie",
    quote: "Nothing in life is to be feared, it is only to be understood.",
  },
  {
    author: "Vincent Van Gogh",
    quote:
      "Great things are done by a series of small things brought together.",
  },
  {
    author: "Winston Churchill",
    quote:
      "Success is not final, failure is not fatal: It is the courage to continue that counts.",
  },
  { author: "Pablo Picasso", quote: "Everything you can imagine is real." },
  {
    author: "Albert Camus",
    quote:
      "In the depth of winter, I finally learned that within me there lay an invincible summer.",
  },
];

var lastNum = -1;
function generate() {
  random = Number.parseInt(Math.random() * array_Quotes.length);
  if (random === lastNum) {
    random = Number.parseInt(Math.random() * array_Quotes.length);
  }

  lastNum = random;
  document.getElementById(
    "quote"
  ).innerHTML = `\"${array_Quotes[random].quote}\"`;
  document.getElementById(
    "author"
  ).innerHTML = `--${array_Quotes[random].author}`;
  document
    .getElementById("quote")
    .setAttribute("data-text", `"${array_Quotes[random].quote}"`);
}
