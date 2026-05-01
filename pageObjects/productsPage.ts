import { waitForElementToAppear } from "../utils/helperFunctions";

class ProductsPage {
    private locators = {
        productsPageHeading: "~title",
    };

    async waitForProductsPageToLoad(): Promise<void> {
        await waitForElementToAppear(
            $(this.locators.productsPageHeading),
            "Products Page Heading",
        );
    }
}

export default new ProductsPage();
