// Every cat on the website is in this file.
//
// PROTOTYPE: ages, places and stories are made up, and the photos repeat.
// Check every detail with the rescue before this becomes the real site.
//
// TO ADD A CAT: copy one block in WAITING_CATS and change the details.
// Nobody writes any chat. The website makes it from these details.
//   nature       one of: Chatty, Shy, Cuddly, Playful, Calm, Independent
//   children     Yes, Older children, No or Not sure
//   cats         Yes, Slowly, No or Not sure
//   dogs         Yes, No or Not sure
//   garden       Yes or No
//   story        a sentence or two, such as the text of the Facebook post
//   extra        optional: anything else people should know, such as medicine
//   ratio        photo width divided by height, so photos can be shown whole
//   flip         prototype only: turns a repeated photo round
//
// WHEN A CAT IS ADOPTED: move its block to REHOMED_CATS and add the year and place.
//   note         optional: a sentence of news from the new home

const WAITING_CATS = [
  {
    id: 'molly', name: 'Molly', photo: 'img/molly.jpg', ratio: 0.991,
    age: '2 years', sex: 'Female', coat: 'Black and white', area: 'Tooting', since: 'October 2026',
    nature: 'Chatty', children: 'Yes', cats: 'Yes', dogs: 'Not sure', garden: 'No', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Molly waited at the same back door every evening until someone fed her. A week later, on a very rainy night, we brought her in.',
  },
  {
    id: 'harry', name: 'Harry', photo: 'img/harry.jpg', ratio: 1.028,
    age: '9 years', sex: 'Male', coat: 'Brown tabby', area: 'Croydon', since: 'August 2026',
    nature: 'Independent', children: 'Older children', cats: 'No', dogs: 'No', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Harry lived beside some garages and had a sore paw. It took three evenings to win his trust. His paw is much better now.',
  },
  {
    id: 'ginny', name: 'Ginny', photo: 'img/ginny.jpg', ratio: 0.822,
    age: '4 years', sex: 'Female', coat: 'Tabby and white', area: 'Epsom', since: 'September 2026',
    nature: 'Shy', children: 'Yes', cats: 'Slowly', dogs: 'No', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Ginny was hiding in a hedge by the park. A dog walker heard her and called us. She was thin and hungry, but she is doing well now.',
  },
  {
    id: 'ron', name: 'Ron', photo: 'img/ron.jpg', ratio: 0.761,
    age: '5 years', sex: 'Male', coat: 'Ginger and white', area: 'Wimbledon', since: 'November 2026',
    nature: 'Cuddly', children: 'Yes', cats: 'Yes', dogs: 'Not sure', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Ron went from garden to garden for months. Everyone thought he belonged to someone else. We put up posters, but nobody came forward.',
  },
  {
    id: 'hermione', name: 'Hermione', photo: 'img/hermione.jpg', ratio: 1.08,
    age: '3 years', sex: 'Female', coat: 'Tabby and white', area: 'Slough', since: 'October 2026',
    nature: 'Playful', children: 'Older children', cats: 'No', dogs: 'No', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Hermione’s family moved away and left her behind. She sat on the same wall every day until a neighbour noticed and called us.',
  },
  {
    id: 'marmalade', name: 'Marmalade', photo: 'img/ron.jpg', ratio: 0.761, flip: true,
    age: '7 years', sex: 'Male', coat: 'Ginger and white', area: 'Reading', since: 'September 2026',
    nature: 'Calm', children: 'Yes', cats: 'No', dogs: 'No', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Marmalade lived behind a pub, and the staff shared their leftovers with him. They asked us to help him find a proper home.',
  },
  {
    id: 'willow', name: 'Willow', photo: 'img/ginny.jpg', ratio: 0.822, flip: true,
    age: '6 years', sex: 'Female', coat: 'Tabby and white', area: 'Guildford', since: 'July 2026',
    nature: 'Cuddly', children: 'Older children', cats: 'Yes', dogs: 'No', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Willow was on a farm track, a long way from any house. When we opened the carrier, she climbed straight in.',
  },
  {
    id: 'domino', name: 'Domino', photo: 'img/molly.jpg', ratio: 0.991, flip: true,
    age: '3 years', sex: 'Male', coat: 'Black and white', area: 'Brixton', since: 'August 2026',
    nature: 'Chatty', children: 'Yes', cats: 'Yes', dogs: 'Not sure', garden: 'No', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Domino walked into a launderette and decided to stay. The owner looked after him until we came.',
  },
  {
    id: 'bramble', name: 'Bramble', photo: 'img/harry.jpg', ratio: 1.028, flip: true,
    age: '11 years', sex: 'Female', coat: 'Brown tabby', area: 'Woking', since: 'June 2026',
    nature: 'Calm', children: 'No', cats: 'No', dogs: 'No', garden: 'No', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    extra: 'Takes one tablet a day, in food',
    story: 'Bramble was in a churchyard, and her coat was in a bad way. Good food and rest have done wonders for her.',
  },
  {
    id: 'hazel', name: 'Hazel', photo: 'img/hermione.jpg', ratio: 1.08, flip: true,
    age: '5 years', sex: 'Female', coat: 'Tabby and white', area: 'Bracknell', since: 'September 2026',
    nature: 'Independent', children: 'Older children', cats: 'Slowly', dogs: 'No', garden: 'Yes', neutered: 'Yes', vaccinated: 'Yes', microchipped: 'Yes',
    story: 'Hazel lived under a stage at a community centre. It took two weeks and a lot of tuna to change her mind.',
  },
];

const REHOMED_CATS = [
  {
    id: 'luna', name: 'Luna', photo: 'img/black-and-white-adopted.jpg', ratio: 0.961,
    coat: 'Black and white',
    year: '2026', place: 'Morden',
    story: 'Luna was in a stairwell, too scared to move. She spent her first week with us behind a washing machine.',
    note: 'I was only meant to stay for two weeks. They couldn’t say goodbye, so I never left.',
  },
  {
    id: 'biscuit', name: 'Biscuit', photo: 'img/ron.jpg', ratio: 0.761,
    coat: 'Ginger and white',
    year: '2026', place: 'Richmond',
    story: 'Biscuit was in a car park, asking every driver for food.',
    note: 'I have my own chair at the table now. As I should.',
  },
  {
    id: 'nala', name: 'Nala', photo: 'img/ginny.jpg', ratio: 0.822,
    coat: 'Tabby and white',
    year: '2026', place: 'Farnham',
    story: 'Nala was left in a box outside a vet, with a note that said her name.',
    note: 'I have a garden, a cat flap and a teenager. I help with the homework.',
  },
  {
    id: 'felix', name: 'Felix', photo: 'img/molly.jpg', ratio: 0.991,
    coat: 'Black and white',
    year: '2026', place: 'Balham',
    story: 'Felix was stuck on a flat roof for two days.',
    note: 'We live on the ground floor. I’m told this is on purpose.',
  },
  {
    id: 'maple', name: 'Maple', photo: 'img/harry.jpg', ratio: 1.028,
    coat: 'Brown tabby',
    year: '2026', place: 'Ascot',
    story: 'Maple was in a barn with a bad eye infection. She needed a month of care.',
    note: 'My person used to be a teacher. We have lunch together every day.',
  },
  {
    id: 'poppy', name: 'Poppy', photo: 'img/hermione.jpg', ratio: 1.08,
    coat: 'Tabby and white',
    year: '2026', place: 'Leatherhead',
    story: 'Poppy crossed a main road every night to reach some bins.',
    note: 'I have a big garden now. No roads, and much better food.',
  },
  {
    id: 'jasper', name: 'Jasper', photo: 'img/ron.jpg', ratio: 0.761,
    coat: 'Ginger and white',
    year: '2025', place: 'Putney',
    story: 'Jasper turned up in a school playground on the first day of term.',
    note: 'Two sisters read to me at bedtime. I like the ones about fish.',
  },
  {
    id: 'pepper', name: 'Pepper', photo: 'img/black-and-white-adopted.jpg', ratio: 0.961,
    coat: 'Black and white',
    year: '2025', place: 'Reading',
    story: 'Pepper was asleep in the engine of a van. Luckily, the driver heard her first.',
    note: 'I live with an old spaniel. I’m in charge.',
  },
  {
    id: 'archie', name: 'Archie', photo: 'img/harry.jpg', ratio: 1.028,
    coat: 'Brown tabby',
    year: '2025', place: 'Dorking',
    story: 'Archie lived in a garden for a year. The people next door asked us for help.',
    note: 'They bought me three beds. I sleep in the laundry basket.',
  },
  {
    id: 'dotty', name: 'Dotty', photo: 'img/molly.jpg', ratio: 0.991,
    coat: 'Black and white',
    year: '2025', place: 'Tooting',
    story: 'Dotty had a broken tail. The vet looked after it.',
    note: 'I sit in the front window. The whole street says hello.',
  },
];
