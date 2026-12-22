// What the cats say. Written once, and shared by every cat, now and in the future.
// Each answer is chosen from the cat's details in cats.js.

const NATURES = {
  Chatty: { hello: ['Is that a food bowl I can hear?', 'You’re home! Let me tell you about my day.'], like: 'I talk a lot! I love company, and I love knowing when dinner is.' },
  Shy: { hello: ['I’m shy. Ask me again tomorrow.', 'I’ll come out when it’s quiet.'], like: 'I watch first and join in later. Be patient, and you’ll have a friend for life.' },
  Cuddly: { hello: ['Are you making tea? I’ll come with you.', 'You’ll hear me purring from upstairs.'], like: 'I like to stay close to my people. A warm sofa and a chin scratch make my day.' },
  Playful: { hello: ['I know how to open your cupboards.', 'Is that string? Is it for me?'], like: 'I need things to do. Toys, boxes and high shelves keep me happy.' },
  Calm: { hello: ['One person. One blanket. That’s all.', 'I’m retired. Where’s my chair?'], like: 'I like a quiet life, a soft bed and meals on time.' },
  Independent: { hello: ['I’m not cross. This is just my face.', 'I can see everything from up here.'], like: 'I like being near you, and I like my own space too. Let me come to you.' },
};

const QUESTIONS = [
  { ask: 'Do you like children?', detail: 'children', answers: { Yes: 'Yes! I’m happy to live with children.', 'Older children': 'Older children, yes. Little ones are a bit too busy for me.', No: 'I’d rather live with grown-ups, please.' } },
  { ask: 'Do you like other cats?', detail: 'cats', answers: { Yes: 'Yes, I’d love a cat friend.', Slowly: 'Calm ones, yes. Please let us meet slowly.', No: 'No, thank you. I’d like to be the only cat.' } },
  { ask: 'Do you like dogs?', detail: 'dogs', answers: { Yes: 'Yes, dogs are fine with me.', No: 'No dogs for me, please.' } },
  { ask: 'Do you need a garden?', detail: 'garden', answers: { Yes: 'Yes, please. I need a garden to explore.', No: 'No, I’m happy living indoors.' } },
];
const NOT_SURE = 'I’m not sure yet. Ask the volunteers and they’ll tell you more.';

// Cats with the same nature take turns with the hello lines.
function helloFrom(cat) {
  const lines = NATURES[cat.nature].hello;
  return lines[WAITING_CATS.filter((c) => c.nature === cat.nature).indexOf(cat) % lines.length];
}
function chatWith(cat) {
  return [['What are you like?', NATURES[cat.nature].like], ...QUESTIONS.map((q) => [q.ask, q.answers[cat[q.detail]] || NOT_SURE])];
}
