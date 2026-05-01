import { waitAndClick } from "../utils/helperFunctions";

class NavigationBar {
    private locators = {
        menuButton: "~View menu",
        sortButton:
            "~Shows current sorting order and displays available sorting options",
        cartButton: "~Displays number of items in your cart",
        sortByAscendingName: "~Ascending order by name",
        sortByDescendingName: "~Descending order by name",
        sortByAscendingPrice: "~Ascending order by price",
        sortByDescendingPrice: "~Descending order by price",
    };

    async openMenu(): Promise<void> {
        await waitAndClick(
            $(this.locators.menuButton),
            "Menu Button in Navigation Bar",
        );
    }

    async clickSortButton(): Promise<void> {
        await waitAndClick(
            $(this.locators.sortButton),
            "Sort Button in Navigation Bar",
        );
    }

    async clickCartButton(): Promise<void> {
        await waitAndClick(
            $(this.locators.cartButton),
            "Cart Button in Navigation Bar",
        );
    }

    async selectSortByFilter(
        selectedFilter:
            | "Name - A to Z"
            | "Name - Z to A"
            | "Price - low to high"
            | "Price - high to low",
    ): Promise<void> {
        const filterLocators: Record<string, string> = {
            "Name - A to Z": this.locators.sortByAscendingName,
            "Name - Z to A": this.locators.sortByDescendingName,
            "Price - low to high": this.locators.sortByAscendingPrice,
            "Price - high to low": this.locators.sortByDescendingPrice,
        };

        const locator = filterLocators[selectedFilter];
        if (!locator) {
            throw new Error(`Invalid sort filter: ${selectedFilter}`);
        }

        await waitAndClick(
            $(locator),
            `Sort By "${selectedFilter}" in Navigation Bar`,
        );
    }
}

export default new NavigationBar();
