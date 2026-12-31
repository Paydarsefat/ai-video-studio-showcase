const RUNS = [
 {
  "id": "bucket",
  "tab": "Token bucket",
  "title": "How a token bucket allows bursts but stops floods",
  "q": "How does a token bucket rate limiter let short bursts through but still block floods? For backend developers.",
  "versions": [
   {
    "name": "First version",
    "file": "bucket-v1",
    "cues": [
     [
      0.15,
      "Why do five quick requests pass, but floods get blocked?"
     ],
     [
      3.63,
      "Picture a bucket holding at most five tokens."
     ],
     [
      6.23,
      "Each request needs one token to pass."
     ],
     [
      8.6,
      "The limiter adds one back every second."
     ],
     [
      10.98,
      "A page load fires five requests together."
     ],
     [
      13.54,
      "Tokens were saved up, so all five pass."
     ],
     [
      16.09,
      "A sixth, right behind them, finds it empty."
     ],
     [
      18.78,
      "It's rejected, typically with a four twenty-nine."
     ],
     [
      21.6,
      "After five quiet seconds, the bucket's full again."
     ],
     [
      24.32,
      "Now a script sends a hundred requests per second, for ten seconds."
     ],
     [
      27.77,
      "Of those thousand, how many get through?"
     ],
     [
      31.77,
      "About fifteen: five saved, plus ten refilled."
     ],
     [
      34.66,
      "Bucket size caps the burst, and refill rate caps the flood."
     ]
    ],
    "length": "0:38",
    "details": "Script 47 s, voice and animation 47 s. AI writing about $0.08 at API prices. Restyled later with the light theme, using the same words and recordings.",
    "poster": "bucket"
   },
   {
    "name": "After feedback",
    "file": "bucket",
    "cues": [
     [
      0.15,
      "Why do five quick requests pass, but floods get blocked?"
     ],
     [
      3.63,
      "Picture a bucket holding at most five tokens."
     ],
     [
      6.23,
      "Each request needs one token to pass."
     ],
     [
      8.6,
      "The limiter adds one back every second."
     ],
     [
      10.98,
      "A page load fires five requests together."
     ],
     [
      13.54,
      "Tokens were saved up, so all five pass."
     ],
     [
      16.09,
      "A sixth, right behind them, finds it empty."
     ],
     [
      18.78,
      "It's rejected, typically with a four twenty-nine."
     ],
     [
      21.6,
      "After five quiet seconds, the bucket's full again."
     ],
     [
      24.32,
      "Now a script sends a hundred requests per second, for ten seconds."
     ],
     [
      27.77,
      "Of those thousand, how many get through?"
     ],
     [
      31.77,
      "About fifteen: five saved, plus ten refilled."
     ],
     [
      34.66,
      "Bucket size caps the burst, and refill rate caps the flood."
     ],
     [
      38.13,
      "Rule of thumb: size the bucket for your biggest normal burst."
     ],
     [
      41.73,
      "Set the refill rate to the steady pace you can afford per client."
     ]
    ],
    "new": [
     "Rule of thumb: size the bucket for your biggest normal burst.",
     "Set the refill rate to the steady pace you can afford per client."
    ],
    "asks": [
     "End with a rule of thumb for choosing the bucket size and the refill rate.",
     "When the flood drains the bucket, change the label \"full again\" to \"empty\". Keep everything else."
    ],
    "length": "0:45",
    "details": "Two changes 50 s, voice and animation 26 s. AI writing about $0.13 at API prices. Restyled later with the light theme, using the same words and recordings.",
    "poster": "bucket"
   }
  ]
 },
 {
  "id": "stampede",
  "tab": "Cache stampede",
  "title": "Cache stampede: one lock, one query",
  "q": "What is a cache stampede, and how does a single lock prevent it? For backend developers.",
  "versions": [
   {
    "name": "First version",
    "file": "stampede",
    "cues": [
     [
      0.15,
      "A hundred requests arrive, so why a hundred identical queries?"
     ],
     [
      4.12,
      "Product forty-two is popular, and served from cache."
     ],
     [
      7.16,
      "Then its cached copy expires."
     ],
     [
      9.21,
      "Requests now miss before anyone can refill it."
     ],
     [
      11.8,
      "So they all run the same slow query."
     ],
     [
      13.92,
      "That pile-up is a cache stampede."
     ],
     [
      16.08,
      "With one lock on that key, what should everyone else do?"
     ],
     [
      20.7,
      "They wait, while only the lock holder queries the database."
     ],
     [
      24.13,
      "It refills the cache, then releases the lock."
     ],
     [
      26.79,
      "The others check the cache again and get a hit."
     ],
     [
      29.41,
      "Share the lock across servers, and expire it in case of crashes."
     ],
     [
      33.2,
      "A hundred requests, but about one query."
     ]
    ],
    "length": "0:36",
    "details": "Script 59 s, voice and animation 97 s. AI writing about $0.15 at API prices. Restyled later with the light theme, using the same words and recordings.",
    "poster": "stampede"
   }
  ]
 },
 {
  "id": "index",
  "tab": "Database index",
  "title": "Why an index speeds reads and slows writes",
  "q": "Why does a database index make lookups fast but writes slower? For junior developers.",
  "versions": [
   {
    "name": "First version",
    "file": "index",
    "cues": [
     [
      0.15,
      "Why can an index speed up reads but slow down writes?"
     ],
     [
      3.39,
      "To find Zoe, the database may check every row."
     ],
     [
      6.66,
      "An index on name is a separate, sorted list."
     ],
     [
      9.61,
      "It can jump to the middle and skip half."
     ],
     [
      11.85,
      "Zoe's entry points to her row, after three checks."
     ],
     [
      14.9,
      "For a million rows, that's about twenty checks."
     ],
     [
      17.62,
      "Now we insert Eva, so what has to change?"
     ],
     [
      22.05,
      "The table gets a new row, and so does the index."
     ],
     [
      24.82,
      "Eva must go in sorted order, which is extra work."
     ],
     [
      27.86,
      "Each added index usually means another write per insert."
     ],
     [
      31.17,
      "Indexes help reads search less, but writes must maintain more."
     ]
    ],
    "length": "0:35",
    "details": "Script 67 s, voice and animation 42 s. AI writing about $0.14 at API prices. Restyled later with the light theme, using the same words and recordings.",
    "poster": "index"
   }
  ]
 }
];
