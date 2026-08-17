Android Messages - Appium + WebdriverIO + Cucumber BDD
This project demonstrates BDD scenario for sending a message from the Android Messages application using an Android Emulator.

1. Prerequisites
Install:

Node.js LTS
Java JDK 11 or 17
Android SDK / platform-tools
Android Emulator
Appium 2
UiAutomator2 driver
Verify:

node -v
npm -v
java -version
adb --version
appium -v
2. Android environment
Set ANDROID_HOME to your Android SDK directory and add these to PATH:

<ANDROID_SDK>/platform-tools
<ANDROID_SDK>/emulator
<ANDROID_SDK>/cmdline-tools/latest/bin
Create an Android Virtual Device, for example:

Name: Android_Emulator
API: 35
ABI: x86_64
Start it:

emulator -avd Android_Emulator
Check:

adb devices
Expected:

emulator-5554    device
3. Install Appium driver
npm install
npx appium driver install uiautomator2
Check:

appium driver list
4. Test contact preparation
The feature expects a contact named:

Test Contact
Create that contact in the emulator's Contacts application and give it a valid phone number.

Google Messages availability and UI labels vary by Android image/version. If the emulator uses a different messaging application, update appPackage, appActivity, and selectors in the screen files.

5. Run Appium manually
The WDIO Appium service can start Appium automatically. For troubleshooting, Appium can also be started manually:

appium --address 127.0.0.1 --port 4723
Then run:

npm test

6. Dry run
npm run test:dry
The scenario is tagged @message.

7. Generate Cucumber HTML report
After execution:

npm run report
Open:

reports/cucumber-report.html
8. GitHub upload
git init
git add .
git commit -m "Add Appium BDD Android messaging automation"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/android-messaging-bdd-appium.git
git push -u origin main
Replace <YOUR_USERNAME> with your GitHub username.

9. Demo flow
For the evaluation/demo:

Show Android Emulator running.
Show adb devices.
Show Appium/WDIO configuration.
Show features/message.feature.
Explain the 10 BDD steps.
Show page/screen objects.
Run npm run test:dry.
Show the message being sent in the emulator.
Run npm run report.
Open reports/cucumber-report.html.
Show the GitHub repository.
Important note
Android Messages selectors can differ between emulator images and Google Messages versions. If a selector fails, inspect the live UI hierarchy with Appium Inspector and update only the affected selector in features/screens/MessagesScreen.js or features/screens/ConversationScreen.js.
