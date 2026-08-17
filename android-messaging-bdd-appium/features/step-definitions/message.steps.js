const { Given, When, Then } = require("@wdio/cucumber-framework");
const MessagesScreen = require("../screens/MessagesScreen");
const ConversationScreen = require("../screens/ConversationScreen");

Given("the Android Messages application is launched", async () => {
  await MessagesScreen.launch();
});

Given("the Messages conversation list is displayed", async () => {
  await MessagesScreen.waitForConversationList();
});

When("I tap the new conversation button", async () => {
  await MessagesScreen.tapNewConversation();
});

When("I search for the contact {string}", async (contact) => {
  await MessagesScreen.searchContact(contact);
});

When("I select the contact {string}", async (contact) => {
  await MessagesScreen.selectContact(contact);
});

Then("the message conversation screen should be displayed", async () => {
  await ConversationScreen.waitForConversationScreen();
});

When("I type {string} in the message box", async (message) => {
  await ConversationScreen.typeMessage(message);
});

When("I tap the send button", async () => {
  await ConversationScreen.tapSend();
});

Then("the sent message {string} should be displayed", async (message) => {
  await ConversationScreen.verifySentMessage(message);
});

Then("the conversation should remain open", async () => {
  await ConversationScreen.verifyConversationOpen();
});
