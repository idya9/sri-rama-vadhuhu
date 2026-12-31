// Add public post or Reel URLs here, with the correct collection.
const studioPosts = [
  // {url: 'https://www.instagram.com/reel/ACTUAL_ID/', category: 'Bridal', title: 'Design name'},
];
const socialCategories = ['All','Bridal','Kids Wear','Mom & Daughter','Maternity','Craftsmanship'];
const grid = document.getElementById('socialGrid'), filters = document.getElementById('socialFilters');
function renderSocial(category) {
  grid.replaceChildren();
  const posts = studioPosts.filter(p => category === 'All' || p.category === category);
  document.getElementById('socialEmpty').hidden = posts.length > 0;
  for(const post of posts){
    let url; try {url = new URL(post.url);} catch {continue;}
    if(url.protocol !== 'https:' || !['www.instagram.com','instagram.com'].includes(url.hostname) || !/^\/(p|reel)\/[\w-]+\/?$/.test(url.pathname)) continue;
    const card = document.createElement('article'); card.className='social-card';
    const title=document.createElement('h3'); title.textContent=post.title; card.append(title);
    const button=document.createElement('button'); button.textContent='Play / view Instagram post'; card.append(button);
    button.onclick=()=>{const frame=document.createElement('iframe'); frame.src='https://www.instagram.com'+url.pathname.replace(/\/$/,'')+'/embed/'; frame.title=post.title; frame.loading='lazy'; frame.allowFullscreen=true; button.replaceWith(frame);};
    const link=document.createElement('a'); link.href=url.href; link.target='_blank'; link.rel='noopener noreferrer'; link.textContent='Open on Instagram ↗'; card.append(link); grid.append(card);
  }
}
for(const category of socialCategories){const b=document.createElement('button'); b.textContent=category; b.setAttribute('aria-pressed', String(category==='All')); b.onclick=()=>{for(const other of filters.children) other.setAttribute('aria-pressed',String(other===b));renderSocial(category);};filters.append(b);}
renderSocial('All');
