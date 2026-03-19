const symbols = [
  {
    id: 1,
    name: 'Chat',
    color: '#FFB347',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="55" r="40" fill="#FFB347" />
      <path d="M20 30 L40 45 L15 50 Z" fill="#FFB347" />
      <path d="M80 30 L60 45 L85 50 Z" fill="#FFB347" />
      <circle cx="35" cy="50" r="5" fill="black" />
      <circle cx="65" cy="50" r="5" fill="black" />
      <path d="M45 65 Q50 70 55 65" stroke="black" fill="none" stroke-width="2" />
      <line x1="10" y1="60" x2="30" y2="60" stroke="black" stroke-width="1" />
      <line x1="10" y1="65" x2="30" y2="63" stroke="black" stroke-width="1" />
      <line x1="90" y1="60" x2="70" y2="60" stroke="black" stroke-width="1" />
      <line x1="90" y1="65" x2="70" y2="63" stroke="black" stroke-width="1" />
    </svg>`
  },
  {
    id: 2,
    name: 'Chien',
    color: '#8B4513',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="55" r="40" fill="#D2B48C" />
      <ellipse cx="20" cy="40" rx="10" ry="20" fill="#8B4513" />
      <ellipse cx="80" cy="40" rx="10" ry="20" fill="#8B4513" />
      <circle cx="35" cy="50" r="5" fill="black" />
      <circle cx="65" cy="50" r="5" fill="black" />
      <ellipse cx="50" cy="62" rx="6" ry="4" fill="black" />
      <path d="M45 70 Q50 75 55 70" stroke="black" fill="none" stroke-width="2" />
    </svg>`
  },
  {
    id: 3,
    name: 'Lapin',
    color: '#FFC0CB',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="60" r="35" fill="white" stroke="#FFC0CB" stroke-width="2" />
      <ellipse cx="35" cy="25" rx="8" ry="25" fill="#FFC0CB" />
      <ellipse cx="65" cy="25" rx="8" ry="25" fill="#FFC0CB" />
      <circle cx="35" cy="55" r="4" fill="black" />
      <circle cx="65" cy="55" r="4" fill="black" />
      <circle cx="50" cy="65" r="3" fill="#FF69B4" />
      <path d="M45 72 Q50 75 55 72" stroke="black" fill="none" stroke-width="1" />
    </svg>`
  },
  {
    id: 4,
    name: 'Panda',
    color: '#000000',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="55" r="40" fill="white" stroke="black" stroke-width="2" />
      <circle cx="20" cy="30" r="12" fill="black" />
      <circle cx="80" cy="30" r="12" fill="black" />
      <ellipse cx="35" cy="50" rx="10" ry="12" fill="black" />
      <ellipse cx="65" cy="50" rx="10" ry="12" fill="black" />
      <circle cx="35" cy="50" r="3" fill="white" />
      <circle cx="65" cy="50" r="3" fill="white" />
      <circle cx="50" cy="65" r="4" fill="black" />
    </svg>`
  },
  {
    id: 5,
    name: 'Ours',
    color: '#A52A2A',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="55" r="40" fill="#A52A2A" />
      <circle cx="20" cy="30" r="12" fill="#A52A2A" />
      <circle cx="80" cy="30" r="12" fill="#A52A2A" />
      <circle cx="35" cy="50" r="5" fill="black" />
      <circle cx="65" cy="50" r="5" fill="black" />
      <ellipse cx="50" cy="65" rx="12" ry="10" fill="#DEB887" />
      <circle cx="50" cy="62" r="4" fill="black" />
    </svg>`
  },
  {
    id: 6,
    name: 'Grenouille',
    color: '#32CD32',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="60" rx="45" ry="35" fill="#32CD32" />
      <circle cx="30" cy="35" r="15" fill="#32CD32" />
      <circle cx="70" cy="35" r="15" fill="#32CD32" />
      <circle cx="30" cy="35" r="8" fill="white" />
      <circle cx="70" cy="35" r="8" fill="white" />
      <circle cx="30" cy="35" r="4" fill="black" />
      <circle cx="70" cy="35" r="4" fill="black" />
      <path d="M30 70 Q50 85 70 70" stroke="black" fill="none" stroke-width="3" />
    </svg>`
  }
];

if (typeof module !== 'undefined') {
  module.exports = symbols;
}
