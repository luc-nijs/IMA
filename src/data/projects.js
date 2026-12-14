// Ongoing projects. `funded`: externally funded (shown first on the Research page); the others are
// the institute's own projects. `site` is the project's own website; `unilu` its page on uni.lu.
// `img`: the tile picture on the Research page (from the IMA research page on uni.lu); `fit: 'contain'`
// shows a logo whole instead of cropping it.
export const projects = [
  {
    name: 'SAMuSe', img: '/images/projects/samuse.png', funded: true, tag: 'Performance', short: 'Skills acquisition in music performance through a multi-sensing approach',
    title: 'SAMuSe: Analysis of Skills Acquisition in Music Performance through a Multi-Sensing Approach',
    start: 'March 2024', months: 48, funding: 'Institute for Advanced Studies (IAS), University of Luxembourg',
    about: 'Unlike athletes, musicians receive little or no education on how to prepare body and mind for the high demands of performing. SAMuSe lays the foundations of a research-based professionalisation of instrumental music education, using multi-sensing measurements and AI modelling to characterise skill levels in music performance.',
    site: 'https://www.project-samuse.lu', unilu: 'https://www.uni.lu/research-en/research-projects/samuse/',
  },
  {
    name: 'MuTechLab', img: '/images/projects/mutechlab.jpg', funded: true, tag: 'Technology', short: 'Evidence-informed technology in the music classroom',
    title: 'MuTechLab: promoting evidence-informed technology integration in the music classroom',
    start: 'February 2025', months: 55, funding: 'FNR PSP Classic',
    about: 'A series of workshops for music teachers who want to explore the artistic and educational value of music technologies and their place in the music classroom, guided by experienced MuTech teachers.',
    site: 'https://www.mutechlab.education', unilu: 'https://www.uni.lu/fhse-en/research-projects/mutechlab/',
  },
  {
    name: 'CC-ECME', img: '/images/projects/cc-ecme.jpg', fit: 'contain', funded: true, tag: 'Early childhood', short: 'Early childhood music education in European music schools',
    title: 'CC-ECME: Co-Connecting Early Childhood Music Education. Towards Systems Thinking in European Music Institutions',
    start: 'October 2025', months: 36, funding: 'Erasmus+ Cooperation Partnership',
    about: 'Promotes early childhood music education as a key driver of equitable access to music education and cultural participation, helping music and art schools become engines of systemic and sustainable change.',
    site: 'https://www.ecime.org', unilu: 'https://www.uni.lu/fhse-en/research-projects/co-connecting-early-childhood-music-education-towards-systems-thinking-in-european-music-institutions/',
  },
  {
    name: 'EEEP', img: '/images/projects/eeep.jpg', funded: true, tag: 'Movement', short: 'Enhancing performance and daily life through movement',
    title: 'EEEP: Embodied Expression. Enhancing Performance and Daily Life through Movement',
    start: 'September 2026', months: 24, funding: 'Marie Skłodowska-Curie Postdoctoral Fellowship (Horizon Europe)',
    about: 'Investigates how expressive, extra-musical body movement in musical practice enhances both artistic performance and personal well-being, from motion capture with professional performers to participatory sound-gesture exercises for non-specialists.',
    unilu: 'https://www.uni.lu/fhse-en/research-projects/eeep/',
  },
  {
    name: 'AMusAR', img: '/images/projects/amusar.jpg', funded: true, tag: 'Augmented reality', short: 'Augmented music skill acquisition in rhythm',
    title: 'AMusAR: Augmented Music Skill Acquisition in Rhythm',
    start: 'March 2027', months: 48, funding: 'Institute for Advanced Studies (IAS), University of Luxembourg',
    about: 'Explores collaborative, multimodal augmented reality to foster rhythm skill acquisition in general music education.',
    site: 'https://www.amusar.lu', unilu: 'https://www.uni.lu/fhse-en/research-projects/amusar/',
  },
  {
    name: 'KiMuPe', img: '/images/projects/kimupe.png', funded: false, tag: 'Instrumental', short: 'Movement in instrumental music learning',
    title: 'KiMuPe: Movement in Instrumental Music Learning',
    start: 'June 2023', months: 60, funding: 'University of Luxembourg',
    about: 'Investigates the role of movement when children of 5 to 7 years old learn to play an instrument, through studies with teachers and a longitudinal classroom study.',
    site: 'https://www.kimupe.education', unilu: 'https://www.uni.lu/fhse-en/research-projects/kimupe-movement-in-instrumental-music-learning/',
  },
  {
    name: 'Music4Resilience', img: '/images/projects/music4resilience.jpg', funded: true, tag: 'Well-being', short: 'Inclusive music workshops with youth workers',
    title: 'Music4Resilience',
    start: 'September 2026', months: 12, funding: 'Losch Foundation',
    about: 'Develops inclusive music workshops with youth centres and support organisations in Luxembourg, so that youth workers can use music to promote well-being, social inclusion and employability among vulnerable young people.',
    unilu: 'https://www.uni.lu/fhse-en/research-projects/music4resilience/',
  },
  {
    // TODO: details (full title, start, description, link) to come from Luc.
    name: 'VIMUS', funded: false, tag: 'Digitisation', short: 'Digitisation in music education',
    title: 'VIMUS',
    about: 'Research on digitisation in music education.',
  },
];
export const funded = projects.filter((p) => p.funded);
export const other = projects.filter((p) => !p.funded);

export const previous = [
  {
    name: 'Laurent Menager edition', title: 'Complete and critical edition of the works of the Luxembourg composer Laurent Menager',
    start: 'August 2018', months: 64, funding: 'Ministry of Culture, Luxembourg',
    team: 'Ursula Anders-Malvetti, Alain Nitschké, Caroline Reuter, Damien Sagrillo',
    about: 'Laurent Menager (1835–1902), composer, conductor, organist and teacher, can be considered one of Luxembourg’s national composers. As most of his oeuvre was unpublished, the project makes little-known works accessible to performers, music lovers and musicologists in a critical edition.',
    link: 'https://musique.uni.lu/laurent-menager-kritische-gesamtausgabe/',
  },
  {
    name: 'Luxemburger Musikerlexikon', title: 'Luxemburger Musikerlexikon',
    start: 'August 2018', months: 64, funding: 'Ministry of Culture, Luxembourg',
    team: 'Ursula Anders-Malvetti, Alain Nitschké, Caroline Reuter, Damien Sagrillo, Jean Thill, Tina Zeiß-Zippel',
    about: 'A lexicon of Luxembourg musicians in three volumes. The first, Komponisten und Interpreten 1815–1950, now in its second edition, holds articles on 175 personalities.',
    link: 'https://www.melusinapress.lu/projects/project-collection/luxemburger-musiklexikon',
  },
];
