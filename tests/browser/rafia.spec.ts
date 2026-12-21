import { test, expect } from '@playwright/test';
for (const width of [320, 390, 768, 1440]) {
  test(`Rafia case study, device controls and layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/#projects', { waitUntil: 'domcontentloaded' });
    const feature = page.getByRole('article', { name: 'Rafia Rooftop Restaurant' });
    await expect(feature).toBeVisible();
    await expect(feature.getByRole('link',{name:'Visiter Rafia Restaurant ↗'})).toHaveAttribute('href','https://rafiarestaurant.com/');
    await expect(feature.getByRole('link',{name:'Pour les fêtes ↗',exact:true})).toHaveAttribute('href','https://rafiarestaurant.com/pour-les-fetes/');
    await expect(feature.getByAltText('Rafia Restaurant — page Pour les fêtes, publiée sur rafiarestaurant.com')).toBeVisible();
    if (width >= 768) {
      await feature.getByRole('button', { name: 'Rafia Manager', exact: true }).click();
      await expect(feature.getByRole('button', { name: 'Afficher Rafia Manager' })).toHaveAttribute('aria-pressed','true');
    } else {
      await expect(feature.getByLabel('Aperçus du projet sur mobile')).toBeVisible();
    }
    const button = feature.getByRole('button', { name: 'Découvrir le projet' });
    await button.click();
    const dialog = page.getByRole('dialog', { name: 'Rafia Rooftop Restaurant — Étude de cas' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button',{name:'Mobile',exact:true}).click();
    await expect(dialog.getByAltText('Étape 1 : Socle technique — mobile')).toBeVisible();
    await dialog.getByRole('button',{name:'Suivant',exact:true}).click();
    await expect(dialog.getByAltText('Étape 2 : Identité visuelle — mobile')).toBeVisible();
    await dialog.getByRole('button',{name:'08 Préproduction'}).click();
    await expect(dialog.getByRole('button',{name:'Suivant',exact:true})).toBeDisabled();
    await dialog.getByRole('button',{name:'PC',exact:true}).click();
    const img=dialog.getByAltText('Étape 8 : Préproduction — ordinateur');
    await expect(img).toBeVisible();
    await expect.poll(async()=>img.evaluate((el:HTMLImageElement)=>el.complete && el.naturalWidth>0)).toBe(true);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
    await feature.scrollIntoViewIfNeeded();
    await page.screenshot({path:`test-results/rafia-feature-${width}.png`});
  });
}
