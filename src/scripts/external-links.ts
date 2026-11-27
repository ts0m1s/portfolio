// Links that leave the site open in a new tab: in posts, homelab guides and site text alike.
// Screen readers also hear "opens in a new tab" after the link's name.

// "/portfolio/", so another project on the same github.io address still counts as outside.
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const NOTE = 'new-tab-note';

const leavesSite = (link: HTMLAnchorElement) =>
  link.protocol.startsWith('http') && !(link.origin === location.origin && `${link.pathname}/`.startsWith(BASE));

document.addEventListener('astro:page-load', () => {
  // One hidden note per page; links point to it (this works with aria-label too, unlike text inside the link).
  if (!document.getElementById(NOTE)) {
    const note = document.createElement('span');
    note.id = NOTE;
    note.hidden = true;
    note.textContent = 'Opens in a new tab';
    document.body.append(note);
  }

  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    if (!leavesSite(link)) continue;
    link.target = '_blank';
    link.relList.add('noopener', 'noreferrer');
    const described = link.getAttribute('aria-describedby')?.split(' ') ?? [];
    if (!described.includes(NOTE)) link.setAttribute('aria-describedby', [...described, NOTE].join(' '));
  }
});
