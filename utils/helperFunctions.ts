import { ChainablePromiseElement } from "webdriverio";

const getTimeout = () => parseInt(process.env.TIMEOUT || "90000");

export async function scrollToElement(
    element: ChainablePromiseElement,
): Promise<void> {
    const isDisplayed = await element.isDisplayed().catch(() => false);
    if (!isDisplayed) {
        await driver.execute("mobile: scrollGesture", {
            left: 100,
            top: 300,
            width: 300,
            height: 600,
            direction: "down",
            percent: 0.5,
        });
    }
}

export const waitAndClick = async (
    element: ChainablePromiseElement,
    elementDescription: string,
): Promise<void> => {
    try {
        await element.waitForDisplayed({ timeout: getTimeout() });
        await element.click();
    } catch (error) {
        throw new Error(
            `Failed to click ${elementDescription}: ${String(error)}`,
        );
    }
};

export const waitAndInput = async (
    element: ChainablePromiseElement,
    value: string,
    fieldDescription: string,
): Promise<void> => {
    try {
        await element.waitForDisplayed({ timeout: getTimeout() });
        await element.click();
        await element.clearValue();
        await element.setValue(value);
    } catch (error) {
        throw new Error(
            `Failed to input ${fieldDescription}: ${String(error)}`,
        );
    }
};

export const waitForElementToAppear = async (
    element: ChainablePromiseElement,
    description: string,
): Promise<ChainablePromiseElement> => {
    try {
        await element.waitForDisplayed({ timeout: getTimeout() });
        return element;
    } catch (error) {
        throw new Error(
            `Could not find ${description} after ${getTimeout()}ms: ${String(error)}`,
        );
    }
};

export const waitForElementToDisappear = async (
    element: ChainablePromiseElement,
    description: string,
): Promise<void> => {
    try {
        await element.waitForDisplayed({
            timeout: getTimeout(),
            reverse: true,
        });
    } catch (error) {
        throw new Error(`${description} did not disappear: ${String(error)}`);
    }
};

export const goBack = async (): Promise<void> => {
    await driver.back();
};
