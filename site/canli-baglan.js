// Germ Gang on the website: connects the live rounds (canli.js) with the server next to the site (site/sunucu/canli.js, under /canli/). data-canli of the page says that it is there; site/kur.sh writes it. Empty: nothing is connected, nothing of live rounds is to be seen, and nothing is asked or sent.
'use strict';
if (document.documentElement.dataset.canli) Canli.use(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/canli/ws`);
