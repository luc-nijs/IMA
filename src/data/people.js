const base = 'https://www.uni.lu/fhse-en/people/';
export const people = [
  { group: 'Head of institute', name: 'Luc Nijs', role: 'Associate professor in Early Childhood Music Education', page: base + 'luc-nijs/', photo: '/images/people/luc-nijs.jpg' },
  { group: 'Emeritus professor', name: 'Damien Sagrillo', role: 'Professor emeritus', page: base + 'damien-francois-sagrillo/', photo: '/images/people/damien-sagrillo.jpg' },
  { group: 'Researchers', name: 'Solomiya Moroz', role: 'Postdoctoral researcher', page: base + 'solomiya-moroz/', photo: '/images/people/solomiya-moroz.jpg' },
  { group: 'Researchers', name: 'Bahareh Behzadaval', role: 'Doctoral researcher', page: base + 'bahareh-behzadaval/', photo: '/images/people/bahareh-behzadaval.jpg' },
  { group: 'Researchers', name: 'Laura Serra Marin', role: 'Doctoral researcher', page: base + 'laura-serra-marin/', photo: '/images/people/laura-serra-marin.jpg' },
  { group: 'Associated researchers', name: 'Hajer Gammoudi', role: 'Doctoral researcher, Engineering', page: 'https://www.uni.lu/fstm-en/people/hajer-gammoudi/', photo: '/images/people/hajer-gammoudi.jpg' },
  // Visitors: `from` is the home institution, `visit` the period. When a visit is over, change the group to 'Former visiting researchers'.
  { group: 'Visiting researchers', name: 'Anna Beatriz Vieira Muniz Donatelli', role: 'Doctoral student', page: 'https://museologia.ufop.br/people/anna-beatriz-vieira-muniz-donatelli', from: 'Universidade do Estado de Minas Gerais (Brazil)', visit: 'December 2026', photo: '/images/people/anna-donatelli.jpg' },
  { group: 'Visiting researchers', name: 'Fábio Ramos Violão', role: 'Doctoral student', from: 'Universidade do Estado de Minas Gerais (Brazil)', visit: 'December 2026', photo: '/images/people/fabio-ramos-violao.jpg' },
  { group: 'Administrative staff', name: 'Mihaela Georgieva', role: 'Research facilitator', page: base + 'mihaela-georgieva/' }, // no photo on uni.lu yet: initials
  { group: 'Administrative staff', name: 'Michèle Schmitt', role: 'Administrative assistant', page: base + 'michele-schmitt/', photo: '/images/people/michele-schmitt.jpg' },
  { group: 'Former visiting researchers', name: 'Sabine Chatelain', role: 'Professor of music education', from: 'Haute École Pédagogique Vaud (Switzerland)', visit: 'November 2025', page: 'https://www.hepl.ch/annuaire/sabine.chatelain', photo: '/images/people/sabine-chatelain.jpg' },
];
export const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');
export const groupIntros = {
  'Associated researchers': 'Researchers not affiliated to IMA but active in IMA projects.',
  'Visiting researchers': 'Researchers from other institutions currently staying with IMA.',
  'Former visiting researchers': 'Researchers from other institutions who stayed with IMA.',
};
