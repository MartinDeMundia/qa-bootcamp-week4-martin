
import { type Locator, type Page } from '@playwright/test';

export class ProductListPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchBox = page.getByRole('textbox', {
      name: /search/i,
    });

    this.productNames = page.getByRole('heading', {
      level: 5,
    });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');

    // Wait for the Toolshop application heading.
    await this.page.getByRole('heading', {
      name: 'Practice Software Testing - Toolshop',
    }).waitFor({
      state: 'visible',
    });

    // Wait until at least one product heading is rendered.
    await this.productNames.first().waitFor({
      state: 'visible',
      timeout: 20000,
    });
  }

  async searchFor(product: string): Promise<void> {
    await this.searchBox.fill(product);
    await this.searchBox.press('Enter');

    await this.productNames.first().waitFor({
      state: 'visible',
      timeout: 15000,
    });
  }

  async getProductNames(): Promise<string[]> {
    await this.productNames.first().waitFor({
      state: 'visible',
      timeout: 15000,
    });

    return (await this.productNames.allTextContents())
      .map(name => name.trim())
      .filter(name => name.length > 0);
  }

  async filterByCategory(categoryName: string): Promise<void> {
    const categoryCheckbox = this.page.getByRole('checkbox', {
      name: categoryName,
      exact: true,
    });

    await categoryCheckbox.check();
  }
}
