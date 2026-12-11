# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui-search-filter-sort.spec.ts >> TC-01 - combines product search, price range and ascending price sort
- Location: tests/ui-search-filter-sort.spec.ts:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('searchbox')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - text: View the
    - link "Documentation" [ref=e4] [cursor=pointer]:
      - /url: https://testsmith-io.github.io/practice-software-testing/#/
    - text: for this application.
  - generic [ref=e5]:
    - generic [ref=e7]:
      - generic [ref=e8]: Practice Black Box Testing & Bug Hunting
      - button "Testing Guide" [ref=e9] [cursor=pointer]
      - button "🐛 Bug Hunting" [ref=e10] [cursor=pointer]
    - navigation [ref=e11]:
      - generic [ref=e12]:
        - link "Practice Software Testing - Toolshop" [ref=e13] [cursor=pointer]:
          - /url: /
        - generic [ref=e32]:
          - menubar "Main menu" [ref=e33]:
            - menuitem [ref=e34]:
              - link "Home" [ref=e35] [cursor=pointer]:
                - /url: /
            - menuitem [ref=e36]:
              - button "Categories" [ref=e37] [cursor=pointer]
            - menuitem [ref=e38]:
              - link "Contact" [ref=e39] [cursor=pointer]:
                - /url: /contact
            - menuitem [ref=e40]:
              - link "Sign in" [ref=e41] [cursor=pointer]:
                - /url: /auth/login
          - button "Select language" [ref=e43] [cursor=pointer]: EN
  - generic [ref=e48]:
    - generic [ref=e49]:
      - heading "Practice Software Testing - Toolshop" [level=1] [ref=e50]
      - paragraph [ref=e51]:
        - img "Banner" [ref=e52]
      - separator [ref=e53]
      - generic [ref=e54]:
        - text: Enjoyed testing this app? Level up with hands-on software testing courses.
        - link "Explore courses" [ref=e57] [cursor=pointer]:
          - /url: https://onlinecourses.testsmith.io/?utm_source=pst&utm_medium=homepage&utm_campaign=app_promo
    - generic [ref=e58]:
      - generic [ref=e59]:
        - heading "Sort" [level=4] [ref=e60]
        - separator [ref=e64]
        - combobox "sort" [ref=e67]:
          - option [selected]
          - option "Name (A - Z)"
          - option "Name (Z - A)"
          - option "Price (High - Low)"
          - option "Price (Low - High)"
          - option "CO₂ Rating (A - E)"
          - option "CO₂ Rating (E - A)"
        - heading "Price Range" [level=4] [ref=e68]
        - separator [ref=e72]
        - generic "ngx-slider" [ref=e74]:
          - slider "ngx-slider" [ref=e79] [cursor=pointer]
          - slider "ngx-slider-max" [ref=e80] [cursor=pointer]
          - generic [ref=e81]: "0"
          - generic [ref=e82]: "200"
          - generic [ref=e83]: "1"
          - generic [ref=e84]: "100"
        - heading "Search" [level=4] [ref=e86]
        - separator [ref=e90]
        - generic [ref=e92]:
          - generic [ref=e93]: Search
          - textbox "Search" [ref=e94]
          - button "X" [ref=e95] [cursor=pointer]
          - button "Search" [ref=e96] [cursor=pointer]
        - heading "Filters" [level=4] [ref=e97]
        - separator [ref=e101]
        - heading "By category:" [level=4] [ref=e102]
        - group "Categories" [ref=e103]:
          - generic [ref=e105]:
            - generic [ref=e106]:
              - checkbox "Hand Tools" [ref=e107]
              - text: Hand Tools
            - list [ref=e108]:
              - group "Categories" [ref=e109]:
                - generic [ref=e112]:
                  - checkbox "Hammer" [ref=e113]
                  - text: Hammer
                - generic [ref=e115]:
                  - checkbox "Hand Saw" [ref=e116]
                  - text: Hand Saw
                - generic [ref=e118]:
                  - checkbox "Wrench" [ref=e119]
                  - text: Wrench
                - generic [ref=e121]:
                  - checkbox "Screwdriver" [ref=e122]
                  - text: Screwdriver
                - generic [ref=e124]:
                  - checkbox "Pliers" [ref=e125]
                  - text: Pliers
                - generic [ref=e127]:
                  - checkbox "Chisels" [ref=e128]
                  - text: Chisels
                - generic [ref=e130]:
                  - checkbox "Measures" [ref=e131]
                  - text: Measures
          - generic [ref=e132]:
            - generic [ref=e133]:
              - checkbox "Power Tools" [ref=e134]
              - text: Power Tools
            - list [ref=e135]:
              - group "Categories" [ref=e136]:
                - generic [ref=e139]:
                  - checkbox "Grinder" [ref=e140]
                  - text: Grinder
                - generic [ref=e142]:
                  - checkbox "Sander" [ref=e143]
                  - text: Sander
                - generic [ref=e145]:
                  - checkbox "Saw" [ref=e146]
                  - text: Saw
                - generic [ref=e148]:
                  - checkbox "Drill" [ref=e149]
                  - text: Drill
          - generic [ref=e150]:
            - generic [ref=e151]:
              - checkbox "Other" [ref=e152]
              - text: Other
            - list [ref=e153]:
              - group "Categories" [ref=e154]:
                - generic [ref=e157]:
                  - checkbox "Tool Belts" [ref=e158]
                  - text: Tool Belts
                - generic [ref=e160]:
                  - checkbox "Storage Solutions" [ref=e161]
                  - text: Storage Solutions
                - generic [ref=e163]:
                  - checkbox "Workbench" [ref=e164]
                  - text: Workbench
                - generic [ref=e166]:
                  - checkbox "Safety Gear" [ref=e167]
                  - text: Safety Gear
                - generic [ref=e169]:
                  - checkbox "Fasteners" [ref=e170]
                  - text: Fasteners
        - heading "By brand:" [level=4] [ref=e172]
        - group "Brands" [ref=e173]:
          - generic [ref=e176]:
            - checkbox "ForgeFlex Tools" [ref=e177]
            - text: ForgeFlex Tools
          - generic [ref=e179]:
            - checkbox "MightyCraft Hardware" [ref=e180]
            - text: MightyCraft Hardware
        - heading "Sustainability:" [level=4] [ref=e182]
        - group "Eco-Friendly Products" [ref=e183]:
          - generic [ref=e186]:
            - checkbox "Show only eco-friendly products" [ref=e187]
            - text: Show only eco-friendly products
      - generic [ref=e188]:
        - generic [ref=e189]:
          - 'link "Combination Pliers Compare Combination Pliers CO₂: A B C D E $14.15" [ref=e190] [cursor=pointer]':
            - /url: /product/01M9JPF5Y8FXCA7F4E7K1TA00J
            - generic [ref=e191]:
              - img "Combination Pliers" [ref=e192]
              - button "Compare" [ref=e193]
            - generic [ref=e197]:
              - heading "Combination Pliers" [level=5] [ref=e198]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e199]:
                - text: "CO₂:"
                - generic [ref=e200]: A
                - generic [ref=e201]: B
                - generic [ref=e202]: C
                - generic [ref=e203]: D
                - generic [ref=e204]: E
            - generic [ref=e205]: $14.15
          - 'link "Pliers Compare Pliers CO₂: A B C D E $12.01" [ref=e207] [cursor=pointer]':
            - /url: /product/01M9JPF5YA2H2F1X79G4XHDYE0
            - generic [ref=e208]:
              - img "Pliers" [ref=e209]
              - button "Compare" [ref=e210]
            - generic [ref=e214]:
              - heading "Pliers" [level=5] [ref=e215]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e216]:
                - text: "CO₂:"
                - generic [ref=e217]: A
                - generic [ref=e218]: B
                - generic [ref=e219]: C
                - generic [ref=e220]: D
                - generic [ref=e221]: E
            - generic [ref=e222]: $12.01
          - 'link "Bolt Cutters Compare Bolt Cutters CO₂: A B C D E $48.41" [ref=e224] [cursor=pointer]':
            - /url: /product/01M9JPF5YD8FTA45VKZVNR7AKQ
            - generic [ref=e225]:
              - img "Bolt Cutters" [ref=e226]
              - button "Compare" [ref=e227]
            - generic [ref=e231]:
              - heading "Bolt Cutters" [level=5] [ref=e232]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e233]:
                - text: "CO₂:"
                - generic [ref=e234]: A
                - generic [ref=e235]: B
                - generic [ref=e236]: C
                - generic [ref=e237]: D
                - generic [ref=e238]: E
            - generic [ref=e239]: $48.41
          - 'link "Long Nose Pliers Compare Long Nose Pliers CO₂: A B C D E Out of stock $14.24" [ref=e241] [cursor=pointer]':
            - /url: /product/01M9JPF5YFPJXVN323K3HSZZW6
            - generic [ref=e242]:
              - img "Long Nose Pliers" [ref=e243]
              - button "Compare" [ref=e244]
            - generic [ref=e248]:
              - heading "Long Nose Pliers" [level=5] [ref=e249]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e250]:
                - text: "CO₂:"
                - generic [ref=e251]: A
                - generic [ref=e252]: B
                - generic [ref=e253]: C
                - generic [ref=e254]: D
                - generic [ref=e255]: E
            - generic [ref=e256]:
              - generic [ref=e257]: Out of stock
              - generic [ref=e258]: $14.24
          - 'link "Slip Joint Pliers Compare Slip Joint Pliers CO₂: A B C D E $9.17" [ref=e259] [cursor=pointer]':
            - /url: /product/01M9JPF5YHG51S3BD0M0HZ51MZ
            - generic [ref=e260]:
              - img "Slip Joint Pliers" [ref=e261]
              - button "Compare" [ref=e262]
            - generic [ref=e266]:
              - heading "Slip Joint Pliers" [level=5] [ref=e267]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e268]:
                - text: "CO₂:"
                - generic [ref=e269]: A
                - generic [ref=e270]: B
                - generic [ref=e271]: C
                - generic [ref=e272]: D
                - generic [ref=e273]: E
            - generic [ref=e274]: $9.17
          - 'link "Claw Hammer with Shock Reduction Grip Compare Claw Hammer with Shock Reduction Grip CO₂: A B C D E $13.41" [ref=e276] [cursor=pointer]':
            - /url: /product/01M9JPF5YKPJYANF7FZN0RQQF5
            - generic [ref=e277]:
              - img "Claw Hammer with Shock Reduction Grip" [ref=e278]
              - button "Compare" [ref=e279]
            - generic [ref=e283]:
              - heading "Claw Hammer with Shock Reduction Grip" [level=5] [ref=e284]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e285]:
                - text: "CO₂:"
                - generic [ref=e286]: A
                - generic [ref=e287]: B
                - generic [ref=e288]: C
                - generic [ref=e289]: D
                - generic [ref=e290]: E
            - generic [ref=e291]: $13.41
          - 'link "Hammer Compare Hammer CO₂: A B C D E $12.58" [ref=e293] [cursor=pointer]':
            - /url: /product/01M9JPF5YNC73YJCVSXRXZ2DN7
            - generic [ref=e294]:
              - img "Hammer" [ref=e295]
              - button "Compare" [ref=e296]
            - generic [ref=e300]:
              - heading "Hammer" [level=5] [ref=e301]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e302]:
                - text: "CO₂:"
                - generic [ref=e303]: A
                - generic [ref=e304]: B
                - generic [ref=e305]: C
                - generic [ref=e306]: D
                - generic [ref=e307]: E
            - generic [ref=e308]: $12.58
          - 'link "Claw Hammer Compare Claw Hammer CO₂: A B C D E $11.48" [ref=e310] [cursor=pointer]':
            - /url: /product/01M9JPF5YQ6CVEXM0MT3AVBZX6
            - generic [ref=e311]:
              - img "Claw Hammer" [ref=e312]
              - button "Compare" [ref=e313]
            - generic [ref=e317]:
              - heading "Claw Hammer" [level=5] [ref=e318]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e319]:
                - text: "CO₂:"
                - generic [ref=e320]: A
                - generic [ref=e321]: B
                - generic [ref=e322]: C
                - generic [ref=e323]: D
                - generic [ref=e324]: E
            - generic [ref=e325]: $11.48
          - 'link "Thor Hammer Compare Thor Hammer CO₂: A B C D E $11.14" [ref=e327] [cursor=pointer]':
            - /url: /product/01M9JPF5YRKG2NP7TCSBN984EF
            - generic [ref=e328]:
              - img "Thor Hammer" [ref=e329]
              - button "Compare" [ref=e330]
            - generic [ref=e334]:
              - heading "Thor Hammer" [level=5] [ref=e335]
              - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e336]:
                - text: "CO₂:"
                - generic [ref=e337]: A
                - generic [ref=e338]: B
                - generic [ref=e339]: C
                - generic [ref=e340]: D
                - generic [ref=e341]: E
            - generic [ref=e342]: $11.14
        - navigation [ref=e346]:
          - list [ref=e347]:
            - listitem [ref=e348]:
              - button "Previous": «
            - listitem [ref=e349]:
              - button "Page-1" [ref=e350] [cursor=pointer]: "1"
            - listitem [ref=e351]:
              - button "Page-2" [ref=e352] [cursor=pointer]: "2"
            - listitem [ref=e353]:
              - button "Page-3" [ref=e354] [cursor=pointer]: "3"
            - listitem [ref=e355]:
              - button "Page-4" [ref=e356] [cursor=pointer]: "4"
            - listitem [ref=e357]:
              - button "Page-5" [ref=e358] [cursor=pointer]: "5"
            - listitem [ref=e359]:
              - button "Next" [ref=e360] [cursor=pointer]: »
  - contentinfo [ref=e362]:
    - generic [ref=e364]:
      - generic [ref=e365]: Learn & Explore
      - generic [ref=e366]:
        - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more" [ref=e368] [cursor=pointer]:
          - /url: https://onlinecourses.testsmith.io
          - generic [ref=e371]:
            - generic [ref=e372]: Learn Test Automation
            - text: Hands-on courses for Playwright, Robot Framework, APIs and more
        - link "API Spector Open-source API testing, mocking and contract testing" [ref=e374] [cursor=pointer]:
          - /url: https://api-spector.dev
          - generic [ref=e377]:
            - generic [ref=e378]: API Spector
            - text: Open-source API testing, mocking and contract testing
        - link "GitHub Source code, issues and contributions" [ref=e380] [cursor=pointer]:
          - /url: https://github.com/testsmith-io/practice-software-testing
          - generic [ref=e383]:
            - generic [ref=e384]: GitHub
            - text: Source code, issues and contributions
    - generic [ref=e385]:
      - generic [ref=e386]:
        - text: This is a DEMO application, used for software testing training purpose. |
        - link "Privacy Policy" [ref=e387] [cursor=pointer]:
          - /url: /privacy
        - text: "| Banner photo by"
        - link "Barn Images" [ref=e388] [cursor=pointer]:
          - /url: https://unsplash.com/@barnimages
        - text: "on"
        - link "Unsplash" [ref=e389] [cursor=pointer]:
          - /url: https://unsplash.com/photos/t5YUoHW6zRo
        - text: .
      - generic [ref=e390]: v2.5 | Built 2026-11-26 | Angular 20.0.5
  - button "Open chat" [ref=e392] [cursor=pointer]
  - button "Show live shop activity" [ref=e396] [cursor=pointer]
```

# Test source

```ts
  1  | 
  2  | import { type Locator, type Page } from '@playwright/test';
  3  | 
  4  | export class HomePage {
  5  |   readonly page: Page;
  6  |   readonly searchBox: Locator;
  7  |   readonly searchButton: Locator;
  8  |   readonly sortDropdown: Locator;
  9  |   readonly minPriceSlider: Locator;
  10 |   readonly maxPriceSlider: Locator;
  11 |   readonly productCards: Locator;
  12 | 
  13 |   constructor(page: Page) {
  14 |     this.page = page;
  15 | 
  16 |     this.searchBox = page.getByRole('searchbox');
  17 |     this.searchButton = page.getByRole('button', { name: /search/i });
  18 |     this.sortDropdown = page.getByRole('combobox');
  19 | 
  20 |     this.minPriceSlider = page.getByRole('slider').nth(0);
  21 |     this.maxPriceSlider = page.getByRole('slider').nth(1);
  22 | 
  23 |     this.productCards = page.locator('a.card');
  24 |   }
  25 | 
  26 |   async goto(): Promise<void> {
  27 |     await this.page.goto('/');
  28 |     await this.productCards.first().waitFor({ state: 'visible' });
  29 |   }
  30 | 
  31 |   async searchFor(product: string): Promise<void> {
> 32 |     await this.searchBox.fill(product);
     |                          ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  33 |     await this.searchButton.click();
  34 |   }
  35 | 
  36 |   async setSliderValue(
  37 |     slider: Locator,
  38 |     targetValue: number
  39 |   ): Promise<void> {
  40 |     const currentValue = Number(
  41 |       await slider.getAttribute('aria-valuenow')
  42 |     );
  43 | 
  44 |     const difference = targetValue - currentValue;
  45 |     const key = difference > 0 ? 'ArrowRight' : 'ArrowLeft';
  46 | 
  47 |     for (let i = 0; i < Math.abs(difference); i++) {
  48 |       await slider.press(key);
  49 |     }
  50 |   }
  51 | 
  52 |   async setPriceRange(min: number, max: number): Promise<void> {
  53 |     await this.setSliderValue(this.minPriceSlider, min);
  54 |     await this.setSliderValue(this.maxPriceSlider, max);
  55 |   }
  56 | 
  57 |   async sortByPriceAscending(): Promise<void> {
  58 |     await this.sortDropdown.selectOption('price,asc');
  59 |   }
  60 | 
  61 |   async getProducts(): Promise<{ name: string; price: number }[]> {
  62 |     const products: { name: string; price: number }[] = [];
  63 |     const count = await this.productCards.count();
  64 | 
  65 |     for (let i = 0; i < count; i++) {
  66 |       const card = this.productCards.nth(i);
  67 | 
  68 |       const name = (
  69 |         await card.getByRole('heading', { level: 5 }).innerText()
  70 |       ).trim();
  71 | 
  72 |       const priceText = await card
  73 |         .locator('[data-test="product-price"]')
  74 |         .innerText();
  75 | 
  76 |       const price = Number(priceText.replace(/[^0-9.]/g, ''));
  77 | 
  78 |       products.push({ name, price });
  79 |     }
  80 | 
  81 |     return products;
  82 |   }
  83 | }
  84 | 
```