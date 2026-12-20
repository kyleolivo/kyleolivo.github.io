const reveal = document.querySelector('#reveal');
reveal.addEventListener('click', () => {
  // Keep the address out of the initial markup and simple text scrapers.
  const name = document.querySelector('h1').firstChild.data.toLowerCase();
  const address = name.split(' ')[0] + '@' + name.replace(' ', '') + '.com';
  const link = document.createElement('a');
  link.href = 'mailto:' + address;
  link.append(reveal.querySelector('svg'), address);
  reveal.replaceWith(link);
  link.focus();
});
reveal.hidden = false;
