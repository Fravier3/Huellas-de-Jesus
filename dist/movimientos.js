/* Coordenadas normalizadas a cada miniatura; el número corresponde a la parada aprobada. */
const sceneMotion = {
  "1": {
    "label": "Se mueven los pliegues del manto azul de María y de la túnica ocre de José",
    "fabric": [
      {
        "x": 18,
        "y": 66,
        "rx": 16,
        "ry": 24,
        "dx": 7.3,
        "dy": 3.8,
        "light": 0.28,
        "seconds": 2.9
      },
      {
        "x": 82,
        "y": 45,
        "rx": 11,
        "ry": 16,
        "clip": [
          [
            73,
            31
          ],
          [
            78,
            29
          ],
          [
            84,
            34
          ],
          [
            89,
            43
          ],
          [
            90,
            53
          ],
          [
            87,
            56
          ],
          [
            80,
            54
          ],
          [
            76,
            50
          ],
          [
            73,
            44
          ]
        ],
        "palette": "ochre",
        "dx": 6.2,
        "dy": 4.1,
        "light": 0.27,
        "seconds": 3.4,
        "phase": 0.7
      }
    ],
    "effects": []
  },
  "2": {
    "label": "Se mecen los pliegues del manto de María junto a Simeón",
    "fabric": {
      "x": 20,
      "y": 68,
      "rx": 16,
      "ry": 24,
      "dx": 7,
      "dy": 3.8,
      "light": 0.26,
      "seconds": 3.15
    },
    "effects": []
  },
  "3": {
    "label": "Las telas de los Reyes ondean",
    "effects": [
      {
        "kind": "patch",
        "d": "M18 44 Q14 49 11 58 L8 69 L7 77 Q11 81 16 76 L20 64 L24 52 Z",
        "x": 19,
        "y": 46,
        "dx": -3,
        "dy": 0.8,
        "angle": 4,
        "seconds": 3.7
      },
      {
        "kind": "patch",
        "d": "M49 51 Q43 58 42 69 L43 84 Q48 86 54 81 L57 62 Z",
        "x": 50,
        "y": 55,
        "dx": 1.7,
        "dy": -0.6,
        "angle": -3,
        "seconds": 4.4,
        "delay": -1.3
      }
    ]
  },
  "4": {
    "label": "Dos hilos de arena recorren las crestas de las dunas",
    "effects": [
      {
        "kind": "stream",
        "d": "M28 52 Q39 45 52 42 Q58 40 67 36",
        "color": "#ffe0a4",
        "width": 0.78,
        "seconds": 2.8
      },
      {
        "kind": "stream",
        "d": "M48 51 Q60 46 72 44 Q80 42 85 38",
        "color": "#efc57f",
        "width": 0.9,
        "seconds": 3.4,
        "delay": 0.95
      }
    ]
  },
  "5": {
    "label": "La brisa mueve la tela del taller y las hojas del olivo",
    "effects": [
      {
        "kind": "patch",
        "d": "M28 15 Q32 16 37 17 L38 22 L36 28 L33 26 L30 25 L27 24 Z",
        "x": 33,
        "y": 17,
        "dx": 0.6,
        "dy": 0.35,
        "angle": 3.4,
        "seconds": 3.8
      },
      {
        "kind": "patch",
        "d": "M79 51 L79 45 L83 44 L84 39 L87 40 L88 43 L92 43 L93 46 L96 48 L97 52 L94 56 L94 59 L90 61 L88 60 L84 60 L81 55 Z",
        "x": 87,
        "y": 62,
        "dx": 0.4,
        "dy": 0.1,
        "angle": -3.8,
        "seconds": 4.3,
        "delay": 0.35
      }
    ]
  },
  "6": {
    "label": "Jesús mueve la mano al hablar y se levanta el borde del pergamino",
    "effects": [
      {
        "kind": "patch",
        "d": "M47 37 L48 33 L49 27 L51 25 L52 26 L52 29 L54 25 L55 27 L54 31 L53 34 L53 37 L51 39 L48 40 Z",
        "x": 49,
        "y": 37,
        "dx": 0.65,
        "dy": -0.45,
        "angle": 6,
        "seconds": 3.8
      },
      {
        "kind": "patch",
        "d": "M40 52 Q43 51 45 52 L48 55 L50 58 L48 61 Q45 58 43 57 L40 57 Z",
        "x": 47,
        "y": 57,
        "dx": 0.55,
        "dy": -0.35,
        "angle": -4,
        "seconds": 4.4,
        "delay": 1.3
      }
    ]
  },
  "7": {
    "label": "Se agita el ala de la paloma y se ondula el agua del Jordán",
    "effects": [
      {
        "kind": "patch",
        "d": "M57 16 Q62 11 67 9 L70 5 L71 7 Q71 12 68 15 Q65 18 61 19 L58 19 Z",
        "x": 58,
        "y": 17,
        "dx": 0.35,
        "dy": -0.55,
        "angle": -9,
        "seconds": 1.05
      },
      {
        "kind": "patch",
        "d": "M57 16 Q52 14 48 11 L45 5 L44 7 Q45 13 48 16 Q51 19 56 20 L58 19 Z",
        "x": 57,
        "y": 17,
        "dx": -0.3,
        "dy": -0.5,
        "angle": 9,
        "seconds": 1.05
      },
      {
        "kind": "ripple",
        "x": 51,
        "y": 86,
        "rx": 23,
        "ry": 4.4,
        "color": "#a2ecdd",
        "seconds": 2.6
      }
    ]
  },
  "8": {
    "label": "Una brisa mueve los pliegues y el borde de la túnica",
    "effects": [
      {
        "kind": "patch",
        "d": "M36 32 Q33 38 32 44 Q30 51 30 58 Q30 66 26 71 L28 75 L33 73 Q36 69 37 62 L40 47 L42 37 Z",
        "x": 38,
        "y": 34,
        "dx": -0.7,
        "dy": -0.5,
        "angle": 3.2,
        "seconds": 4.4
      },
      {
        "kind": "patch",
        "d": "M24 68 L27 69 Q32 70 36 68 Q38 71 39 75 Q36 79 31 79 L27 78 L24 75 Z",
        "x": 38,
        "y": 70,
        "dx": -0.7,
        "dy": -1.05,
        "angle": 4.8,
        "seconds": 4.1,
        "delay": 0.24
      }
    ]
  },
  "9": {
    "label": "El borde del manto se mueve al caminar",
    "effects": [
      {
        "kind": "patch",
        "d": "M 55 53 Q 54 58 52 62 Q 49 67 45 71 Q 43 74 45 77 Q 47 80 49 78 Q 52 74 55 71 L 59 63 L 60 55 Z",
        "x": 57,
        "y": 56,
        "dx": -1.5,
        "dy": 1.8,
        "angle": 6,
        "seconds": 2.1
      }
    ]
  },
  "10": {
    "label": "El vino cae del jarro a la tinaja",
    "effects": [
      {
        "kind": "stream",
        "d": "M56.1 23.5 C52.6 26.4 49.9 28.2 48.4 32.2 Q46.1 38.3 44.8 45.1",
        "color": "#ff8674",
        "width": 1.65,
        "seconds": 1,
        "delay": -0.1
      },
      {
        "kind": "ripple",
        "x": 46,
        "y": 45.3,
        "rx": 3.85,
        "ry": 1.3,
        "color": "#d77064",
        "seconds": 1.7,
        "delay": -0.4
      },
      {
        "kind": "drift",
        "x": 47,
        "y": 45.2,
        "dx": 2,
        "dy": -3.2,
        "r": 0.65,
        "color": "#ffd9bc",
        "seconds": 1.7,
        "delay": -0.55
      }
    ]
  },
  "11": {
    "label": "Jesús mueve la mano al hablar junto al pozo",
    "effects": [
      {
        "kind": "patch",
        "d": "M 40 31 L 43 27 Q 46 24 50 25 Q 51 25 50 27 L 53 27 L 55 29 L 53 32 Q 49 35 44 37 L 41 36 Z",
        "x": 42,
        "y": 34,
        "dx": 1,
        "dy": -1.7,
        "angle": -9,
        "seconds": 2.8
      },
      {
        "kind": "ripple",
        "x": 54,
        "y": 52,
        "rx": 4.4,
        "ry": 0.9,
        "color": "#b3c9b7",
        "seconds": 2.6,
        "delay": 0.6
      }
    ]
  },
  "12": {
    "label": "La red se balancea y el agua ondula junto a la barca",
    "effects": [
      {
        "kind": "patch",
        "d": "M 65 49 Q 68 53 72 57 L 78 53 L 81 52 Q 81 60 80 69 Q 79 78 77 84 Q 75 87 71 86 L 67 82 L 64 80 Q 68 72 69 64 Q 67 59 65 56 Z",
        "x": 76,
        "y": 53,
        "dx": 1.4,
        "dy": -0.5,
        "angle": 4,
        "seconds": 2.4
      },
      {
        "kind": "ripple",
        "x": 39,
        "y": 82,
        "rx": 4.6,
        "ry": 1,
        "color": "#e6ebe3",
        "seconds": 2.1,
        "delay": 0.4
      }
    ]
  },
  "13": {
    "label": "La mano de Jesús se acerca a la de la persona sentada",
    "effects": [
      {
        "kind": "patch",
        "d": "M 59 35 L 63 38 L 61 41 Q 59 43 58 45 L 55 47 L 52 46 L 51 44 L 54 42 L 52 42 L 52 41 Q 55 40 57 38 Z",
        "x": 60,
        "y": 38,
        "dx": -1.4,
        "dy": 1,
        "angle": 6,
        "seconds": 2.9
      }
    ]
  },
  "14": {
    "label": "Los peces saltan y el agua salpica.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 69,50 Q 72,46 77,46 Q 82,47 83,53 Q 82,58 78,61 L 74,62 Q 74,56 69,54 Z",
        "x": 77,
        "y": 58,
        "dx": 0.6,
        "dy": -1.7,
        "angle": 5,
        "seconds": 2.1
      },
      {
        "kind": "ripple",
        "x": 81,
        "y": 66,
        "rx": 10,
        "ry": 3.1,
        "color": "#d0f3e9",
        "seconds": 2.1,
        "delay": 0.22
      },
      {
        "kind": "drift",
        "x": 83.3,
        "y": 62,
        "dx": 3.2,
        "dy": -4,
        "r": 0.7,
        "color": "#d8f7ef",
        "seconds": 2.1,
        "delay": 0.15
      }
    ]
  },
  "15": {
    "label": "Jesús abre la mano al llamar a Mateo",
    "effects": [
      {
        "kind": "patch",
        "d": "M 42 37 Q 44 37 45 37 L 48 37 L 49 38 L 51 38 Q 53 39 52 41 L 53 42 L 53 44 Q 50 46 48 45 Q 45 43 43 43 L 41 41 Z",
        "x": 43,
        "y": 40,
        "dx": 1.1,
        "dy": -0.9,
        "angle": -8,
        "seconds": 2.6
      }
    ]
  },
  "16": {
    "label": "Jesús levanta la mano ante el grupo",
    "effects": [
      {
        "kind": "patch",
        "d": "M 62 32 Q 63 29 65 25 L 67 24 L 68 25 L 67 28 L 70 27 L 71 29 L 70 32 Q 69 34 66 36 L 63 37 Z",
        "x": 63,
        "y": 34,
        "dx": 1.1,
        "dy": -1.2,
        "angle": -8,
        "seconds": 2.8
      }
    ]
  },
  "17": {
    "label": "Jesús acompaña su enseñanza con un gesto",
    "effects": [
      {
        "kind": "patch",
        "d": "M 56 27 Q 57 24 58 20 L 59 16 L 61 15 L 62 17 L 64 16 L 66 16 L 66 18 Q 65 22 63 23 L 61 26 L 59 31 L 56 30 Z",
        "x": 57,
        "y": 29,
        "dx": 0.8,
        "dy": -1.2,
        "angle": -8,
        "seconds": 3.1
      }
    ]
  },
  "18": {
    "label": "La madre acaricia el hombro del joven al incorporarse",
    "effects": [
      {
        "kind": "patch",
        "d": "M 66 52 L 63 50 L 61 47 L 59 44 L 60 42 L 61 41 L 63 43 L 64 46 L 66 47 L 68 49 L 68 51 Z",
        "x": 67,
        "y": 50,
        "dx": -0.7,
        "dy": -1.2,
        "angle": 5,
        "seconds": 3
      }
    ]
  },
  "19": {
    "label": "La cresta de la ola se levanta y su espuma corre junto a la barca.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 75,50 Q 79,40 87,43 Q 95,45 96,57 L 94,68 Q 90,66 88,65 Q 88,57 83,55 L 77,57 Z",
        "x": 87,
        "y": 63,
        "dx": 0.7,
        "dy": -1.45,
        "angle": 3.5,
        "seconds": 2.95
      },
      {
        "kind": "stream",
        "d": "M 61,87 Q 75,85 85,77 Q 93,67 92,61",
        "color": "#dbf8ef",
        "width": 1.25,
        "seconds": 2.15
      },
      {
        "kind": "drift",
        "x": 92,
        "y": 47,
        "dx": 1.4,
        "dy": -4.1,
        "r": 0.72,
        "color": "#dbf8ef",
        "seconds": 2.8
      }
    ]
  },
  "20": {
    "label": "La capa del viajero ondea junto al camino.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 30,23 L 32,31 Q 26,44 25,51 L 23,58 L 18,58 L 19,53 L 14,55 L 13,49 L 10,52 L 12,40 Q 18,28 24,26 Z",
        "x": 30,
        "y": 29,
        "dx": -1.15,
        "dy": 0.5,
        "angle": 4,
        "seconds": 3.65
      }
    ]
  },
  "21": {
    "label": "Un reflejo recorre las escamas de los peces.",
    "effects": [
      {
        "kind": "stream",
        "d": "M 62,53 Q 69,48 75,40 Q 80,36 83,32",
        "color": "#d6eef2",
        "width": 0.8,
        "seconds": 4.35
      },
      {
        "kind": "glint",
        "x": 76,
        "y": 48.8,
        "r": 0.84,
        "color": "#e4f4eb",
        "seconds": 4.35,
        "delay": 1
      }
    ]
  },
  "22": {
    "label": "Se abren ondas bajo los pies de Jesús y cerca del remo.",
    "effects": [
      {
        "kind": "ripple",
        "x": 38.5,
        "y": 88.3,
        "rx": 22,
        "ry": 7.2,
        "color": "#e3f4e7",
        "seconds": 2.8
      },
      {
        "kind": "ripple",
        "x": 65.5,
        "y": 72,
        "rx": 19.5,
        "ry": 4.2,
        "color": "#beece2",
        "seconds": 3.2,
        "delay": 0.8
      },
      {
        "kind": "stream",
        "d": "M 15,88 Q 20,93 32,93 Q 43,93 52,90",
        "color": "#d1f5ed",
        "width": 0.78,
        "seconds": 3.1,
        "delay": 0.5
      }
    ]
  },
  "23": {
    "label": "La mano abierta de Jesús acompaña el gesto de Pedro.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 35.6,34.5 Q 40,34.3 42,33 Q 43,29 46,30 Q 46,28 49.4,29 Q 51,32.5 47.5,36.8 L 44.3,40.5 L 38,40.7 Z",
        "x": 37.9,
        "y": 39,
        "dx": 0.55,
        "dy": -0.9,
        "angle": 2.8,
        "seconds": 3.9
      }
    ]
  },
  "24": {
    "label": "La luz de la Transfiguración pulsa sobre el manto.",
    "effects": [
      {
        "kind": "glint",
        "x": 50.3,
        "y": 47,
        "r": 5,
        "color": "#fff5c4",
        "seconds": 4.2
      },
      {
        "kind": "stream",
        "d": "M 40,57 Q 48,47 50,39 Q 50,29 54,23",
        "color": "#fff3b7",
        "width": 0.8,
        "seconds": 4.2,
        "delay": 0.42
      }
    ]
  },
  "25": {
    "label": "La mano de Lázaro se adelanta al salir del sepulcro.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 51.3,36 L 54.7,39 Q 53,43 50,47 Q 48,51 46.6,52 L 43.7,52.4 L 43.2,50.9 L 46.5,47.3 L 48.8,41 Z",
        "x": 53.1,
        "y": 38.5,
        "dx": -0.6,
        "dy": 0.4,
        "angle": 3.8,
        "seconds": 4.1
      },
      {
        "kind": "drift",
        "x": 65,
        "y": 90,
        "dx": 4.5,
        "dy": -4,
        "r": 0.55,
        "color": "#e9d9a9",
        "seconds": 3.2
      }
    ]
  },
  "26": {
    "label": "Se mueve el extremo del manto mientras Jesús se inclina hacia Bartimeo.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 68,34 Q 73,36 75,43 L 79,58 L 82.8,68 Q 80.5,70 78,68.9 L 73,60 L 70,50 Z",
        "x": 71,
        "y": 40,
        "dx": 0.83,
        "dy": 0.45,
        "angle": -3,
        "seconds": 4.25
      }
    ]
  },
  "27": {
    "label": "Las ramas del árbol de Zaqueo se mecen y sueltan una hoja.",
    "effects": [
      {
        "kind": "patch",
        "d": "M 7,20 Q 16,8 28,8 Q 40,8 45,11 L 48,21 L 43,30 Q 39,33 38,37 L 26,35 Q 23,35 18,36 Q 9,36 6,30 Z",
        "x": 43,
        "y": 29,
        "dx": -0.8,
        "dy": 0.42,
        "angle": 3.3,
        "seconds": 4.5
      },
      {
        "kind": "patch",
        "d": "M 79,10 Q 84,11 89,15 Q 96,18 96,26 Q 97,33 91,40 Q 86,44 82,45 L 81,38 L 86,31 L 80,26 L 77,19 Z",
        "x": 78.8,
        "y": 31.4,
        "dx": 0.7,
        "dy": 0.62,
        "angle": -2.75,
        "seconds": 4.8,
        "delay": 0.43
      },
      {
        "kind": "drift",
        "x": 28,
        "y": 34.7,
        "dx": 6.3,
        "dy": 10.1,
        "r": 0.8,
        "color": "#85924e",
        "seconds": 4.65,
        "delay": 1.1
      }
    ]
  },
  "28": {
    "label": "La gente recibe a Jesús con ramos de palma",
    "effects": [
      {
        "kind": "patch",
        "d": "M4 28 Q2 18 9 12 L15 10 Q18 18 10 26 L6 29 Z",
        "x": 6,
        "y": 29,
        "dx": 1.3,
        "dy": -0.7,
        "angle": 3,
        "seconds": 3.1
      }
    ]
  },
  "29": {
    "label": "Luz cálida sobre la copa y el pan",
    "effects": [
      {
        "kind": "glint",
        "x": 48.1,
        "y": 45.4,
        "r": 4.6,
        "color": "#ffdf9b",
        "seconds": 2.4
      },
      {
        "kind": "glint",
        "x": 56.3,
        "y": 52.4,
        "r": 3.1,
        "color": "#ffdeaa",
        "seconds": 3.2,
        "delay": 0.8
      }
    ]
  },
  "30": {
    "label": "La brisa mueve el extremo del olivo y el manto del Jesús arrodillado",
    "effects": [
      {
        "kind": "patch",
        "d": "M70 22 Q77 18 81 21 L87 24 L89 22 L94 31 L93 39 L89 42 L82 46 L77 40 L73 35 Z",
        "x": 74,
        "y": 26,
        "dx": 1.1,
        "dy": 0.45,
        "angle": 5,
        "seconds": 4.2
      },
      {
        "kind": "patch",
        "d": "M52 58 L56 59 L56 68 L53 77 L48 85 L44 86 L42 84 L46 79 L49 69 Z",
        "x": 54,
        "y": 59,
        "dx": -0.65,
        "dy": 0.7,
        "angle": 4,
        "seconds": 3.5,
        "delay": 0.8
      }
    ]
  },
  "31": {
    "label": "El viento levanta el extremo libre de la tela",
    "effects": [
      {
        "kind": "patch",
        "d": "M53 21 Q58 24 63 24 L68 22 L71 23 L70 26 L67 28 L66 32 L63 34 L59 29 L56 28 Z",
        "x": 55,
        "y": 24,
        "dx": 1.4,
        "dy": -0.9,
        "angle": 7,
        "seconds": 3.6
      }
    ]
  },
  "32": {
    "label": "La luz dorada asciende desde el interior del sepulcro",
    "effects": [
      {
        "kind": "stream",
        "d": "M55 80 Q54 70 56 59",
        "color": "#ffc571",
        "width": 2.8,
        "seconds": 2.7
      },
      {
        "kind": "drift",
        "x": 58.5,
        "y": 76,
        "dx": -3,
        "dy": -20,
        "r": 2.1,
        "color": "#ffe0a4",
        "seconds": 3.1,
        "delay": 0.5
      },
      {
        "kind": "glint",
        "x": 56,
        "y": 78.4,
        "r": 5.8,
        "color": "#ffd083",
        "seconds": 2.8,
        "delay": 0.2
      }
    ]
  },
  "33": {
    "label": "Se mecen los pliegues de la ropa de los caminantes",
    "effects": [
      {
        "kind": "patch",
        "d": "M48 49 L53 51 L56 56 L54 62 L52 65 L50 66 L42 64 L43 59 L46 55 Z",
        "x": 49,
        "y": 52,
        "dx": 1.1,
        "dy": -0.7,
        "angle": 5,
        "seconds": 2.5
      },
      {
        "kind": "patch",
        "d": "M24 44 L28 45 L31 47 L30 54 L28 61 L21 63 L17 59 L18 54 Z",
        "x": 25,
        "y": 46,
        "dx": -1.3,
        "dy": 0.45,
        "angle": 4,
        "seconds": 2.9,
        "delay": 0.6
      }
    ]
  },
  "34": {
    "label": "La fogata titila y suelta pequeñas brasas",
    "effects": [
      {
        "kind": "glint",
        "x": 49.3,
        "y": 60.8,
        "r": 5.4,
        "color": "#ff9a32",
        "seconds": 1.2
      },
      {
        "kind": "drift",
        "x": 49.7,
        "y": 59.6,
        "dx": 4.6,
        "dy": -16,
        "r": 1.8,
        "color": "#ffca6b",
        "seconds": 1.8,
        "delay": 0.3
      },
      {
        "kind": "drift",
        "x": 51.6,
        "y": 57.8,
        "dx": -4.5,
        "dy": -12.2,
        "r": 1.1,
        "color": "#ffecd1",
        "seconds": 1.6,
        "delay": 0.8
      }
    ]
  },
  "35": {
    "label": "Se desplaza el borde de la nube y se ondula el manto",
    "effects": [
      {
        "kind": "patch",
        "d": "M47 44 L56 43 L61 41 L65 42 L68 44 L70 46 L69 49 L66 51 L62 53 L58 54 L54 52 L50 51 L46 48 Z",
        "x": 57,
        "y": 45,
        "dx": 1.7,
        "dy": -1.8,
        "angle": 3,
        "seconds": 4.4
      },
      {
        "kind": "patch",
        "d": "M45 22 L52 23 L55 26 L55 32 L54 37 L49 40 L44 40 L40 38 L37 35 L40 31 Z",
        "x": 50,
        "y": 24,
        "dx": -0.9,
        "dy": 0.8,
        "angle": 5,
        "seconds": 3.4,
        "delay": 0.5
      }
    ]
  },
  "36": {
    label:'El manto se agita y el agua ondula junto a las rocas',
    fabric:{palette:'rust',x:16,y:48,rx:16,ry:28,dx:6,dy:4,light:.25,seconds:3.3,clip:[[2,26],[32,26],[29,60],[12,81],[1,80]]},
    effects:[
      {kind:'ripple',x:47,y:91,rx:14,ry:1.7,width:.7,color:'#ebf5d7',seconds:2.7},
      {kind:'ripple',x:58,y:92,rx:9,ry:1.6,width:.55,color:'#d1eee1',seconds:3.1,delay:-1.4}
    ]
  },
  "37": {
    label:'Se ondulan los pliegues del manto que toca la mujer',
    fabric:{palette:'rust',x:34,y:53,rx:20,ry:18,dx:9,dy:4,light:.25,seconds:2.8,clip:[[16,34],[32,36],[45,48],[43,57],[24,72],[15,72]]},
    effects:[
      {kind:'patch',d:'M8 42 L13 46 L11 62 L7 69 L4 65 Z',x:10,y:46,dx:-1.2,dy:.3,angle:2.5,seconds:3.2}
    ]
  },
  "38": {
    label:'Se mueven los pliegues de la manta de la niña',
    fabric:{palette:'ochre',x:54,y:73,rx:15,ry:15,dx:5,dy:4,light:.22,seconds:3.2,clip:[[39,59],[61,60],[66,74],[64,81],[47,90],[40,88]]},
    effects:[
      {kind:'patch',d:'M51 80 L58 79 L58 85 L51 89 L49 87 Z',x:53,y:81,dx:.25,dy:1,angle:1.7,seconds:3.2}
    ]
  },
  "39": {
    label:'Los juncos se mecen y el manto se ondula',
    fabric:{palette:'rust',x:14,y:52,rx:14,ry:23,dx:5,dy:4,light:.24,seconds:3.7,clip:[[4,27],[22,29],[23,60],[9,78],[1,77]]},
    effects:[
      {kind:'patch',d:'M77 70 L77 55 L86 32 L98 22 L100 52 L90 71 Z',x:83,y:69,dx:1.1,dy:.2,angle:3,seconds:3.8}
    ]
  },
  "40": {
    label:'Se mueve el paño que cuelga de la canasta del pan',
    fabric:{palette:'rust',x:40,y:44,rx:13,ry:16,dx:4,dy:4,light:.22,seconds:3.5,clip:[[31,30],[46,31],[49,48],[42,63],[28,61]]},
    effects:[
      {kind:'patch',d:'M76 76 L84 77 L86 87 L79 91 L76 88 Z',x:79,y:77,dx:.8,dy:.85,angle:4,seconds:3.1}
    ]
  },
  "41": {
    label:'Se mecen las hojas del olivo y se ondula el manto',
    fabric:{palette:'rust',x:13,y:55,rx:13,ry:21,dx:6,dy:3,light:.24,seconds:3.4,clip:[[4,28],[23,33],[24,59],[11,76],[1,75]]},
    effects:[
      {kind:'patch',d:'M76 40 L82 25 L86 14 L98 17 L100 39 L92 55 L83 51 Z',x:90,y:52,dx:1.15,dy:.2,angle:3,seconds:4.2}
    ]
  }
};
