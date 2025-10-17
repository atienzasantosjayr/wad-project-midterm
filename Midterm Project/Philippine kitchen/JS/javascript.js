
// Wire up filter buttons
document.querySelectorAll('.filter-btn').forEach(btn=>{
btn.addEventListener('click',()=>filterBy(btn.dataset.filter));
});

// Expose filterBy to inline onclick links (used by category quick links)
window.filterBy = function(cat){
filterBy(cat);
// smooth scroll to recipes
document.querySelector('#top-recipes').scrollIntoView({behavior:'smooth'});
}

// Populate footer year where present
document.addEventListener('DOMContentLoaded', ()=>{
	const y = new Date().getFullYear();
	const span = document.getElementById('year');
	if(span) span.textContent = y;
});

