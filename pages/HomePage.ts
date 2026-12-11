
import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly sortDropdown: Locator;
  readonly minPriceSlider: Locator;
  readonly maxPriceSlider: Locator;
  readonly productCards: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchBox = page.getByRole('searchbox');
    this.searchButton = page.getByRole('button', { name: /search/i });
    this.sortDropdown = page.getByRole('combobox');

    this.minPriceSlider = page.getByRole('slider').nth(0);
    this.maxPriceSlider = page.getByRole('slider').nth(1);

    this.productCards = page.locator('a.card');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.productCards.first().waitFor({ state: 'visible' });
  }

  async searchFor(product: string): Promise<void> {
    await this.searchBox.fill(product);
    await this.searchButton.click();
  }

  async setSliderValue(
    slider: Locator,
    targetValue: number
  ): Promise<void> {
    const currentValue = Number(
      await slider.getAttribute('aria-valuenow')
    );

    const difference = targetValue - currentValue;
    const key = difference > 0 ? 'ArrowRight' : 'ArrowLeft';

    for (let i = 0; i < Math.abs(difference); i++) {
      await slider.press(key);
    }
  }

  async setPriceRange(min: number, max: number): Promise<void> {
    await this.setSliderValue(this.minPriceSlider, min);
    await this.setSliderValue(this.maxPriceSlider, max);
  }

  async sortByPriceAscending(): Promise<void> {
    await this.sortDropdown.selectOption('price,asc');
  }

  async getProducts(): Promise<{ name: string; price: number }[]> {
    const products: { name: string; price: number }[] = [];
    const count = await this.productCards.count();

    for (let i = 0; i < count; i++) {
      const card = this.productCards.nth(i);

      const name = (
        await card.getByRole('heading', { level: 5 }).innerText()
      ).trim();

      const priceText = await card
        .locator('[data-test="product-price"]')
        .innerText();

      const price = Number(priceText.replace(/[^0-9.]/g, ''));

      products.push({ name, price });
    }

    return products;
  }
}
