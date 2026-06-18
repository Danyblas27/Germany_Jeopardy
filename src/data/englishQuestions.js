/*
  6 ejercicios de inglés seleccionados de ejercicios_tiempos_verbales.md
  Tipo A — Fill in the blank (completar espacio)
  Tipo B — Find the mistake (encontrar el error)
*/
export const ENGLISH_QUESTIONS = [
  {
    id: 'eq1',
    type: 'fill',
    question: 'Fill in the blank:\n"Look! They __________ (run) in the park right now."',
    answer: 'are running',
    hint: 'Present Continuous — action happening at this exact moment.',
  },
  {
    id: 'eq2',
    type: 'fill',
    question: 'Fill in the blank:\n"Last summer, my family __________ (travel) to Italy."',
    answer: 'travelled / traveled',
    hint: 'Past Simple — completed action with a past time marker (last summer).',
  },
  {
    id: 'eq3',
    type: 'fill',
    question: 'Fill in the blank:\n"We __________ (have) a party next Friday."',
    answer: 'will have  /  are having',
    hint: 'Future Simple (will have) or Present Continuous for a planned future event (are having).',
  },
  {
    id: 'eq4',
    type: 'mistake',
    question: 'Find the mistake:\n"DID YOU EATS BREAKFAST THIS MORNING?"',
    answer: '"EATS" → "EAT"\nCorrect: "Did you EAT breakfast this morning?"',
    hint: 'After auxiliary "did", the main verb must be in its base form (infinitive), not third-person singular.',
  },
  {
    id: 'eq5',
    type: 'mistake',
    question: 'Find the mistake:\n"THE BABY IS CRY AT THE MOMENT."',
    answer: '"CRY" → "CRYING"\nCorrect: "The baby IS CRYING at the moment."',
    hint: 'Present Continuous requires "be + verb-ing". "Is cry" is incorrect — it must be "is crying".',
  },
  {
    id: 'eq6',
    type: 'mistake',
    question: 'Find the mistake:\n"THEY DIDN\'T WENT TO THE CONCERT."',
    answer: '"WENT" → "GO"\nCorrect: "They didn\'t GO to the concert."',
    hint: 'After the auxiliary "didn\'t", the main verb must be in its base form. "Didn\'t went" is a double past — incorrect.',
  },
];
