class MessagesScreen {
  get newConversationButton() {
    return $(
      'android=new UiSelector().descriptionMatches("(?i).*(start|new).*(chat|conversation).*")'
    );
  }

  get searchButton() {
    return $(
      'android=new UiSelector().descriptionMatches("(?i).*search.*")'
    );
  }

  get searchInput() {
    return $(
      'android=new UiSelector().className("android.widget.EditText")'
    );
  }

  contactRow(name) {
    return $(
      `android=new UiSelector().text("${name}")`
    );
  }

  async launch() {
    await driver.activateApp("com.google.android.apps.messaging");
  }

  async waitForConversationList() {
    await driver.waitUntil(
      async () => (await driver.getCurrentPackage()) === "com.google.android.apps.messaging",
      {
        timeout: 1500,
        timeoutMsg: "Google Messages application did not become active"
      }
    );
  }

  async tapNewConversation() {
    const button = await this.newConversationButton;
    await button.waitForDisplayed({ timeout: 1500 });
    await button.click();
  }

  async searchContact(contact) {
    const search = await this.searchButton;
    if (await search.isDisplayed().catch(() => false)) {
      await search.click();
    }

    const input = await this.searchInput;
    await input.waitForDisplayed({ timeout: 1000 });
    await input.setValue(contact);
  }

  async selectContact(contact) {
    const row = await this.contactRow(contact);
    await row.waitForDisplayed({ timeout: 1500 });
    await row.click();
  }
}

module.exports = new MessagesScreen();
