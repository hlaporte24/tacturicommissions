const faqs = [
  {
    q: "If I get a slot, can I request multiple portraits, or do I need to sign up again?",
    a: "You are welcome to commission as many portraits as you'd like. No need to sign up multiple times."
  },
   {
    q: "Are these traditional or digital?",
    a: "All my portraits are drawn traditionally on paper. I then take digital scans of them, and then you have the option to recieve the digitized version or the physical portrait."
  },
  {
    q: "Can you draw more than one pet in a portrait?",
    a: "Yes! I can do multiple pets in one portrait, even if you don't have a photo of them together."
  },
  {
    q: "Do you only draw cats/dogs or can you do other pets?",
    a: "I can do any and all pets. I've done geckos, horses, fish, and more!"
  },
  {
    q: "What do I do with a digitally scanned portrait?",
    a: "Often, people will print out the portrait. Your digital file can be printed at home or through a print shop. The scans I take are about 1200 dpi, which makes for a high quality print. People have also used them for tattoos, memorials, gifts, and wedding invitations."
  },
   {
    q: "Can I get the physical portrait, or is it scans only?",
    a: "You can get the phyisical portrait, but I have different rates (See pricing breakdown). I have the digital scan option as an affordable option."
  },
  {
    q: "Do you ship your physical portraits internationally?",
    a: "Yes, international shipping is available. Shipping costs will be higher."
  },
  {
    q: "What can I expect if I choose to have the physical piece shipped?",
    a: "You will recieve a 4 x 6 portrait in a sturdy, flat mailer. Please allow up to 15 days for completion, and extra time for shipping. I will always provide tracking information!"
  },
  {
    q: "What payment methods do you take?",
    a: "Venmo, PayPal, and Zelle. If you need another payment method, let me know and we can work somethign out."
  },
  {
    q: "How long does it take to get my portrait?",
    a: "I will have your portrait completed in less than 15 days. If you've chose the physical option, please allow extra time for shipping."
  },
  {
    q: "What medium do you use?",
    a: "I use prismacolor colored pencils."
  },
  {
    q: "Can I request specific flowers/plants?",
    a: "Yes, I always ask if you have a preference on flowers and colors before I begin."
  }
];

const list = document.getElementById('faq-list');

faqs.forEach((item, i) => {
  const el = document.createElement('div');
  el.className = 'faq-item';
  el.innerHTML = `
    <button class="faq-btn" aria-expanded="false" aria-controls="fb-${i}">
      ${item.q}
      <span class="faq-chevron" aria-hidden="true">▾</span>
    </button>
    <div class="faq-body" id="fb-${i}">
      <div class="faq-body-inner">${item.a}</div>
    </div>`;

  const btn = el.querySelector('.faq-btn');
  const body = el.querySelector('.faq-body');

  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    body.classList.toggle('open', !open);
  });

  list.appendChild(el);
});