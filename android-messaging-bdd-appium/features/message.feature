Feature: Send a message using Android Messages

  @message
  Scenario: Send a text message to a contact
    Given the Android Messages application is launched
    And the Messages conversation list is displayed
    When I tap the new conversation button
    And I search for the contact "Ganesh"
    And I select the contact "Ganesh"
    Then the message conversation screen should be displayed
    When I type "Hello how are you" in the message box
    And I tap the send button
    Then the sent message "Hello how are you" should be displayed
    And the conversation should remain open
