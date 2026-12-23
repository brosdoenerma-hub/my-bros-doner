(() => {
  const tortilla = document.getElementById('neu-bei-uns');
  if (!tortilla) return;

  const region = document.createElement('section');
  region.className = 'tortilla-launch';
  region.id = 'neu-hackfleisch-doener';
  region.setAttribute('aria-labelledby', 'hackLaunchTitle');
  region.innerHTML = `
    <div class="tortilla-launch-photo">
      <img src="assets/products/hack-doener.webp" alt="Hackfleischdrehspieß im länglichen Somon-Ekmek-Brot" width="1440" height="811" loading="lazy">
    </div>
    <div class="tortilla-launch-copy">
      <span class="tortilla-launch-badge">Neu bei uns</span>
      <h2 id="hackLaunchTitle">Hackfleisch<wbr>drehspieß</h2>
      <h3>Jetzt im neuen knusprigen Brot</h3>
      <p>Probieren Sie Ihren Döner jetzt in unserem länglichen Somon-Ekmek-Brot.</p>
      <p class="tortilla-launch-description">Hackfleischdrehspieß aus 65 % Rindfleisch und 25 % Geflügelfleisch. Enthält Weizen (Gluten), Soja, Milch und Senf. Mit Geschmacksverstärker.</p>
      <p class="tortilla-launch-detail">Das Brot enthält glutenhaltiges Getreide. Abbildung ähnlich.</p>
      <div class="tortilla-launch-action">
        <strong class="tortilla-launch-price">7,00 €</strong>
        <button type="button" class="primary" data-product="chicken">Jetzt konfigurieren</button>
      </div>
    </div>`;
  tortilla.after(region);
})();
