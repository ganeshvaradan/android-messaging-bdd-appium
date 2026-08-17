class ConversationScreen {
  get messageBox() {
    return $(
      'android=new UiSelector().className("android.widget.EditText")'
    );
  }

  get sendButton() {
    return $(
      'android=new UiSelector().descriptionMatches("(?i).*send.*")'
    );
  }

  messageBubble(text) {
    return $(
      `android=new UiSelector().text("${text}")`
    );
  }

  async waitForConversationScreen() {
    await this.messageBox.waitForDisplayed({
      timeout: 15000,
      timeoutMsg: "Message input box was not displayed"
    });
  }

  async typeMessage(message) {
    const input = await this.messageBox;
    await input.waitForDisplayed({ timeout: 1000 });
    await input.click();
    await input.setValue(message);
  }

  async tapSend() {
    const send = await this.sendButton;
    await send.waitForDisplayed({ timeout: 1000 });
    await send.click();
  }

  async verifySentMessage(message) {
    const bubble = await this.messageBubble(message);
    await bubble.waitForDisplayed({
      timeout: 15000,
      timeoutMsg: `Sent message "${message}" was not displayed`
    });
  }

  async verifyConversationOpen() {
    await this.messageBox.waitForDisplayed({ timeout: 1000 });
  }
}

module.exports = new ConversationScreen();
