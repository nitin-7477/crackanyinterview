export const reactNative = {
  id: "react-native",
  title: "React Native",
  heading: "Same React, native views",
  tagline: "Components, navigation, native bridge, and performance",
  lede: "Twenty-five questions a day. The next day opens after every question for the day is marked as read.",
  tip: "React Native is not a WebView wrapper. It uses React, but it draws native iOS and Android views. There is no HTML and no CSS file.",
  practice: {
    title: "Note",
    body: "Read the 25 questions for the day and mark each one complete. The next day opens only after all of them are read.",
  },
  takeaways: [
    "React Native uses React, but it renders native views, not HTML.",
    "All text must be inside a Text component. Styling is StyleSheet plus Flexbox.",
    "Use FlatList for long lists. ScrollView renders every child at once.",
    "The New Architecture (JSI, Fabric, TurboModules) avoids the old JSON bridge.",
  ],
  sections: [
    {
      title: "React Native",
      level: "basic",
      questions: [
        {
          id: "rn-what-used",
          q: "What is React Native, and why is it used?",
          a: `<p>React Native is an open-source framework developed by Meta for building Android and iOS applications using JavaScript or TypeScript and React.</p>
<p>It allows developers to share much of their code across platforms while rendering native UI components. It reduces duplicated development effort compared with maintaining completely separate Android and iOS applications.</p>`,
        },
        {
          id: "rn-vs-react",
          q: "What is the difference between React.js and React Native?",
          a: `<p>React.js is used to build web interfaces, while React Native is used to build mobile applications.</p>
<p>React.js renders HTML elements into the browser DOM, whereas React Native renders native UI components such as <code>View</code>, <code>Text</code>, and <code>TextInput</code>.</p>
<p>Both use components, props, state, and Hooks, so React knowledge transfers well to React Native.</p>`,
        },
        {
          id: "rn-render-without-html",
          q: "How does React Native render UI without using HTML and CSS?",
          a: `<p>React Native uses its own components and styling system rather than HTML elements and browser CSS.</p>
<p>For example, <code>View</code> acts as a container, <code>Text</code> displays text, and <code>StyleSheet</code> defines styles using JavaScript objects. React Native translates these into native UI elements and layout instructions for Android and iOS.</p>`,
        },
        {
          id: "rn-framework-or-library",
          q: "Is React Native a framework or a library?",
          a: `<p>React Native is commonly described as a framework for building native mobile applications because it provides the core application UI and runtime integration.</p>
<p>It is built on React, which is a UI library. React Native applications can also use additional libraries and tools, such as Expo, React Navigation, and Redux Toolkit.</p>`,
        },
        {
          id: "rn-advantages",
          q: "What are the major advantages and disadvantages of React Native?",
          a: `<p><strong>Advantages:</strong></p>
<ul>
<li>Shared code across Android and iOS.</li>
<li>Faster development through React components and Fast Refresh.</li>
<li>Access to native device capabilities through native modules.</li>
<li>Large ecosystem and community.</li>
</ul>
<p><strong>Disadvantages:</strong></p>
<ul>
<li>Some features require native Android or iOS knowledge.</li>
<li>Native dependencies can introduce build and compatibility issues.</li>
<li>Performance-sensitive features may need native optimization.</li>
<li>Platform-specific UI differences sometimes require separate implementations.</li>
</ul>`,
        },
        {
          id: "native-vs-react-native-development",
          q: "What is the difference between Native Development and React Native Development?",
          a: `<p><strong>Native Development:</strong> Android development typically uses Kotlin or Java, while iOS development commonly uses Swift or Objective-C. It provides direct access to platform APIs and greater control over platform-specific features.</p>
          <p><strong>React Native Development:</strong> It uses JavaScript or TypeScript and React to build applications for both Android and iOS, allowing developers to share a significant amount of code between platforms.</p>
          <p><strong>Key Difference:</strong> Native development offers more direct platform control, while React Native can reduce development time through code sharing when an application has significant common functionality.</p>`,
        },
        {
          id: "react-native-vs-flutter",
          q: "What is the difference between React Native and Flutter?",
          a: `<p><strong>React Native:</strong> It uses JavaScript or TypeScript with React and generally renders native platform UI components.</p>
          <p><strong>Flutter:</strong> It uses Dart and its own rendering engine to draw most of its UI through Flutter's widget system.</p>
          <p><strong>Key Difference:</strong> React Native is a good choice for teams with React and JavaScript experience, while Flutter offers greater consistency in UI rendering across platforms. Both frameworks can be used to build high-quality cross-platform applications.</p>`,
        },
        {
          id: "expo-vs-react-native-cli",
          q: "What is the difference between Expo and React Native CLI?",
          a: `<p><strong>Expo:</strong> Expo is a framework built on React Native that makes app development easier by providing tools for running, building, and managing React Native applications. It handles many native configurations for us.</p>
          <p><strong>React Native CLI:</strong> It gives developers more direct control over the native Android and iOS projects. Developers can manage native code and configurations themselves.</p>
          <p><strong>Key Difference:</strong> Expo makes development easier by providing ready-to-use tools, while React Native CLI gives developers more direct control over native code. Expo also supports custom native code through Development Builds and Prebuild.</p>`,
        },
        {
          id: "what-is-expo-go-and-limitations",
          q: "What is Expo Go, and what are its limitations?",
          a: `<p><strong>Expo Go</strong> is a mobile app that allows developers to run and test their React Native applications without creating a separate app build.</p>
          <p>It comes with some built-in native features, so libraries that require additional custom native code may not work in Expo Go.</p>
          <p>For such libraries, we use a <strong>Development Build</strong>, which allows us to add and use custom native features in our application.</p>`,
        },
        {
          id: "rn-dev-build",
          q: "What is a development build in Expo?",
          a: `<p>A development build is a custom version of your application containing <code>expo-dev-client</code> and the native modules required by your project.</p>
<p>Unlike Expo Go, it can include custom native code and libraries. It provides a development environment for testing the application on a simulator or physical device before creating production builds.</p>`,
        },
        {
          id: "expo-managed-vs-prebuild-workflow",
          q: "What is the difference between Expo Managed Workflow and Prebuild/Native Project Workflow?",
          a: `<p><strong>1. Managed Workflow:</strong> Expo manages the native Android and iOS code for us. We mainly work with JavaScript/TypeScript and don't need to manage native files directly.</p>
          <p><strong>2. Prebuild/Native Project Workflow:</strong> Expo generates native Android and iOS projects, allowing us to customize native code and add native configurations when needed.</p>`,
        },
        {
          id: "rn-package-json",
          q: "What is the role of package.json in a React Native project?",
          a: `<p><code>package.json</code> defines project metadata, dependencies, development dependencies, and scripts.</p>
<p>For example, it lists packages such as React Native, navigation libraries, and Firebase, and provides commands to start Metro, run tests, or launch platform builds.</p>
<p>It also defines version requirements and package scripts used by developers and CI pipelines.</p>`,
        },
        {
          id: "rn-app-config",
          q: "What is the purpose of app.json or app.config.js in Expo?",
          a: `<p>These files are used to configure an Expo application. They contain settings such as the app name, package identifiers, app icon, splash screen, permissions, plugins, and platform-specific settings.</p>
           <ul>
       <li><code>app.json:</code> Used for fixed configuration settings.</li>
       <li><code>app.config.js:</code> Used for dynamic configuration using JavaScript.</li>
  </ul>
          <p>Expo uses these settings during development, prebuild, and application builds.</p>`,
        },
        
{
  id: "rn-what-is-metro",
  q: "What is Metro in React Native, and what is its purpose?",
  a: `<p><strong>Metro</strong> is the JavaScript bundler used by React Native. It collects JavaScript files and their dependencies, converts them into a bundle, and makes it available for the app to run.</p>
  <p><strong>Its main purposes are:</strong></p>
  <ol>
    <li><strong>Bundling:</strong> Combines JavaScript files and their dependencies into a single bundle.</li>
    <li><strong>Development Server:</strong> Serves JavaScript code to the app during development.</li>
    <li><strong>Fast Refresh:</strong> Quickly reflects code changes in the running app without a full restart in most cases.</li>
  </ol>
  <p><strong>In simple words:</strong> Metro prepares and serves JavaScript code for React Native apps and makes development faster with Fast Refresh.</p>`,
}
,
        {
          id: "metro-vs-babel-react-native",
          q: "What is the difference between Metro and Babel in React Native?",
          a: `<p><strong>Metro:</strong> Metro is a JavaScript bundler that resolves dependencies and combines the required modules into a single JavaScript bundle.</p>
          <p><strong>Babel:</strong>Babel is a JavaScript compiler that converts modern JavaScript and JSX code into a format that the JavaScript engine can understand and execute.</p>
          <p>In a typical React Native project, Metro uses Babel to transform JavaScript, JSX, and TypeScript-related syntax before bundling the code. However, TypeScript type checking is handled separately.</p>`,
        },
        {
          id: "what-happens-when-running-react-native-commands",
          q: "What is the difference between npx react-native run-android and npx expo start?",
          a: `<p><strong>1. npx react-native run-android:</strong> It builds the React Native app, installs it on the Android emulator or connected device, and launches the app.</p>
          <p><strong>2. npx expo start:</strong> It starts the Expo development server (Metro) and displays a QR code that we can scan using Expo Go to run the app.</p>`,
        },
       
        {
          id: "rn-android-ios-dirs",
          q: "What are the purposes of the android and ios directories?",
          a: `<p>These directories contain the native platform projects.</p>
<ul>
<li><code>android/</code>: Contains Android-specific Gradle configuration, Kotlin or Java code, manifests, resources, and native integrations.</li>
<li><code>ios/</code>: Contains the Xcode project, Swift or Objective-C code, Info.plist, app resources, and native dependency configuration.</li>
</ul>
<p>They are needed when customizing native behavior, configuring platform capabilities, or integrating native modules. Expo prebuild can generate these directories from configuration.</p>`,
        },
        {
          id: "javascript-vs-native-dependency",
          q: "What is the difference between a JavaScript dependency and a Native dependency in React Native?",
          a: `<p><strong>1. JavaScript Dependency:</strong> A library written in JavaScript that runs in the React Native JavaScript environment. For example, <code>Axios</code> and <code>Redux</code>.</p>
          <p><strong>2. Native Dependency:</strong> A library that uses native Android (Java/Kotlin) or iOS (Objective-C/Swift) code to access device features. For example, camera and Bluetooth libraries.</p>`,
        },
       
        
        {
          id: "rn-events",
          q: "How does React Native handle events such as onPress, onChangeText, and onScroll?",
          a: `<p>React Native components expose event props that receive callbacks when users interact with the native UI.</p>
<ul>
<li><strong>onPress:</strong> Handles a press on a component such as <code>Pressable</code>.</li>
<li><strong>onChangeText:</strong> Receives the updated text from a <code>TextInput</code>.</li>
<li><strong>onScroll:</strong> Receives scroll-event information from a scrollable component.</li>
</ul>
<p>React Native connects native interactions to JavaScript callbacks through its rendering and event infrastructure. Heavy synchronous work inside these callbacks can delay responsiveness.</p>`,
        },
        {
          id: "rn-pressables",
          q: "What is the difference between TouchableOpacity, Pressable, and TouchableWithoutFeedback?",
          a: `<ul>
<li><strong>TouchableOpacity:</strong> A traditional touchable component that reduces opacity when pressed.</li>
<li><strong>Pressable:</strong> A flexible component with press-state handling and callbacks for press-in, press-out, long press, and other interactions.</li>
<li><strong>TouchableWithoutFeedback:</strong> Handles touch interactions without providing visual feedback of its own.</li>
</ul>
<p>I generally prefer <code>Pressable</code> for new implementations because it offers flexible interaction and styling. I use visual feedback and accessibility labels appropriately for interactive controls.</p>`,
        },
        {
          id: "rn-lists-difference",
          q: "What is the difference between ScrollView, FlatList, and SectionList?",
          a: `<ul>
<li><strong>ScrollView:</strong> Renders its children together, making it suitable for short content.</li>
<li><strong>FlatList:</strong> Renders list items lazily as needed, making it suitable for long or dynamic lists.</li>
<li><strong>SectionList:</strong> Provides similar list behavior with grouped sections and section headers.</li>
</ul>
<p>For a feed with many posts, I would generally choose <code>FlatList</code>; for grouped contacts, I might choose <code>SectionList</code>.</p>`,
        },
         
        {
          id: "rn-images",
          q: "What is the difference between Image, ImageBackground, and remote image loading?",
          a: `<ul>
<li><code>Image</code> displays an image from a local asset or remote URL.</li>
<li><code>ImageBackground</code> displays an image behind other components, such as text or buttons.</li>
<li>Remote image loading means fetching an image from a URL, which requires suitable dimensions and handling of loading or error states.</li>
</ul>
<p>For production apps, I also consider placeholders, failed requests, caching, image optimization, and accessibility labels.</p>`,
        },
         
        
        
        {
          id: "rn-js-render-native",
          q: "How would you explain the difference between JavaScript execution, React rendering, and native UI updates?",
          a: `<p>These are three distinct stages:</p>
<ol>
<li><strong>JavaScript execution:</strong> Event handlers, calculations, API callbacks, and other JavaScript code run.</li>
<li><strong>React rendering:</strong> React evaluates components and calculates the UI required for the current props and state.</li>
<li><strong>Native UI updates:</strong> React Native's rendering system coordinates the necessary changes to Android or iOS views, which are then laid out and drawn.</li>
</ol>
<p>Keeping these stages separate helps debug performance issues. For example, a slow screen may be caused by heavy JavaScript work, expensive React rendering, or costly native layout and drawing—not necessarily by the same problem.</p>`,
        },
        {
          id: "rn-common-components",
          q: "What are the most commonly used React Native core components?",
          a: `<p>React Native provides built-in components that we use to build mobile interfaces. Unlike React.js, these components render native mobile UI instead of HTML elements.</p>
<ul>
<li><code>View</code> — container for layouts.</li>
<li><code>Text</code> — displays text.</li>
<li><code>Image</code> — displays images.</li>
<li><code>TextInput</code> — accepts user input.</li>
<li><code>Pressable</code> — handles touch interactions.</li>
<li><code>ScrollView</code> — scrollable content.</li>
<li><code>FlatList</code> — efficiently renders long lists.</li>
<li><code>SectionList</code> — renders grouped lists.</li>
<li><code>Modal</code> — displays content in an overlay.</li>
<li><code>ActivityIndicator</code> — shows a loading indicator.</li>
</ul>
<pre><code>import { View, Text, Pressable } from 'react-native';

function App() {
  return (
    &lt;View&gt;
      &lt;Text&gt;Welcome to React Native&lt;/Text&gt;
      &lt;Pressable onPress={() =&gt; console.log('Pressed')}&gt;
        &lt;Text&gt;Click Me&lt;/Text&gt;
      &lt;/Pressable&gt;
    &lt;/View&gt;
  );
}</code></pre>`,
        },
        {
          id: "rn-safe-area-view",
          q: "What is SafeAreaView in React Native?",
          a: `<p><code>SafeAreaView</code> is used to keep app content within the safe visible area of the screen. It prevents content from overlapping with the status bar, notch, or other system UI elements.</p>
          <p>It helps ensure that the app's content is displayed properly across different devices.</p>`,
        },
     
        {
          id: "rn-dp-pixelratio-dimensions",
          q: "What are density-independent pixels, and what are PixelRatio and Dimensions used for in React Native?",
          a: `<p><strong>1. Density-Independent Pixels (DP):</strong> DP is a unit used to define the size of UI elements so that buttons, text, and images appear almost the same physical size on devices with different screen densities.</p>
          <p><strong>2. PixelRatio:</strong> is used to check how many physical pixels are used for one DP on a device. It helps us handle screen density and convert between DP and physical pixels.</p>
          <p><strong>3. Dimensions:</strong> is a React Native API used to get the screen or window width and height. It helps us adjust UI elements according to different screen sizes.</p>`,
        },
        {
          id: "rn-handle-notches-status-bars-safe-areas",
          q: "How do you handle notches, status bars, safe areas, and home indicators in React Native?",
          a: `<p>We use the <strong><code>react-native-safe-area-context</code></strong> library to handle safe areas and prevent app content from overlapping with system UI elements like notches, status bars, and home indicators.</p>
          <p>It provides <strong>insets (top, bottom, left, right)</strong>, which tell us how much spacing is required around these areas.</p>
          <p>We use <code>SafeAreaView</code> or <code>useSafeAreaInsets()</code> to apply the required spacing and <code>StatusBar</code> to manage the appearance of the status bar.</p>`,
        },
        {
          id: "rn-keyboard-handling-differences",
          q: "What is the difference between KeyboardAvoidingView, keyboard listeners, and automatically resizing the window?",
          a: `<p><strong>1. KeyboardAvoidingView:</strong> Automatically adjusts the layout when the keyboard opens so that input fields and other content are not hidden behind the keyboard.</p>
          <p><strong>2. Keyboard Listeners:</strong> Detect when the keyboard opens or closes and allow us to perform specific actions based on keyboard events.</p>
          <p><strong>3. Automatically Resizing the Window:</strong> The operating system automatically reduces the available screen area when the keyboard opens, allowing the app content to adjust and remain visible above the keyboard.</p>`,
        },
        {
          id: "rn-dismiss-keyboard-on-outside-tap",
          q: "How do you dismiss the keyboard when a user taps outside a text input?",
          a: `<p>We use <code>Keyboard.dismiss()</code> to close the keyboard when the user taps outside a text input.</p>
          <p>We can wrap the screen content with <code>TouchableWithoutFeedback</code> and use its <code>onPress</code> event to call <code>Keyboard.dismiss()</code>.</p>`,
        },
       
        {
          id: "rn-pull-to-refresh-infinite-scrolling",
          q: "How do you implement pull-to-refresh and infinite scrolling in React Native?",
          a: `<p><strong>1. Pull-to-Refresh:</strong> We use <code>RefreshControl</code> with <code>FlatList</code> to refresh the data when the user pulls the list down.</p>
          <p><strong>2. Infinite Scrolling:</strong> We use the <code>onEndReached</code> prop of <code>FlatList</code> to load more data when the user reaches the end of the list.</p>`,
        },
       
        {
          id: "rn-modal-navigation-screen-bottom-sheet",
          q: "What is the difference between Modal, a navigation screen, and a bottom sheet?",
          a: `<p><strong>1. Modal:</strong> A modal displays temporary content or asks the user to perform an action without leaving the current screen. For example, a confirmation dialog or login popup.</p>
          <p><strong>2. Navigation Screen:</strong> A navigation screen is a separate screen in the application that users can move between using navigation methods like <code>navigate()</code> or <code>push()</code>. For example, moving from a Home screen to a Profile screen.</p>
          <p><strong>3. Bottom Sheet:</strong> A bottom sheet is a panel that slides up from the bottom of the screen. It displays additional options or information while keeping the current screen visible in the background. For example, a filter panel or share options.</p>`,
        },
        {
          id: "rn-foreground-background-killed-states",
          q: "What is the difference between foreground, background, and killed application states?",
          a: `<p><strong>1. Foreground State:</strong> The application is open and visible on the screen, and the user is actively interacting with it.</p>
          <p><strong>2. Background State:</strong> The application is not visible because the user has switched to another app or minimized it, but it may continue running some tasks in the background.</p>
          <p><strong>3. Killed State:</strong> The application process has been terminated by the user or operating system. The app is no longer running and needs to be started again.</p>`,
        },
        {
          id: "rn-what-is-appstate",
          q: "What is AppState, and when would you use it in React Native?",
          a: `<p><code>AppState</code> is a React Native API used to detect the current state of an application, such as whether it is in the foreground, background, or inactive state.</p>
          <p>We use <code>AppState</code> to perform actions based on application state changes, such as pausing a video when the app goes into the background, refreshing data when the app becomes active, or managing background-related tasks.</p>`,
        },
        {
          id: "rn-asyncstorage-securestore-sqlite",
          q: "What is the difference between AsyncStorage, SecureStore, and SQLite in React Native?",
          a: `<p><strong>1. AsyncStorage:</strong> It is used to store small amounts of simple key-value data on the device, such as user preferences, theme settings, or app settings. It is not encrypted by default.</p>
          <p><strong>2. SecureStore:</strong> It is used to securely store sensitive information, such as authentication tokens and credentials. It stores data using the device's secure storage mechanisms.</p>
          <p><strong>3. SQLite:</strong> It is a local database used to store structured data in tables. It is useful when we need to perform queries, search, filter, or manage larger amounts of data.</p>
          <p><strong>Key Difference:</strong> AsyncStorage is for simple key-value storage, SecureStore is for sensitive information, and SQLite is for structured database storage.</p>`,
        },
        {
          id: "rn-what-is-bridge",
          q: "What is the React Native Bridge?",
          a: `<p>The <strong>React Native Bridge</strong> is a communication mechanism that allows JavaScript code to communicate with native Android and iOS code.</p>
          <p>For example, when we access device features like the camera, GPS, or Bluetooth, JavaScript communicates with the native platform code to perform those operations.</p>
          <p><strong>In simple words:</strong> The Bridge acts as a connection between JavaScript and native code, allowing them to communicate with each other.</p>`,
        },
        {
          id: "rn-what-is-jsi",
          q: "What is JSI (JavaScript Interface), and why was it introduced in React Native?",
          a: `<p><strong>JSI (JavaScript Interface)</strong> is a feature in React Native that allows JavaScript to communicate directly with native code (Android and iOS) without using the old Bridge.</p>
          <p>It was introduced to make communication faster and improve app performance by reducing unnecessary data conversion and communication delays.</p>
          <p><strong>In simple words:</strong> JSI provides a faster way for JavaScript and native code to communicate with each other.</p>`,
        },
        {
          id: "rn-turbomodules",
          q: "What are TurboModules, and how do they improve native module integration?",
          a: `<p>TurboModules are the New Architecture's system for connecting JavaScript to native platform functionality.</p>
<p>They improve native module integration through:</p>
<ul>
<li><strong>Lazy loading:</strong> Modules can be loaded when needed instead of initializing every module at startup.</li>
<li><strong>JSI-based integration:</strong> They avoid relying on the legacy Bridge for module communication.</li>
<li><strong>Type safety:</strong> Typed JavaScript specifications can be used to generate native interfaces.</li>
<li><strong>Better integration:</strong> They work with the New Architecture's native module system.</li>
</ul>
<p>For example, a custom TurboModule could expose battery information or device-specific functionality to JavaScript.</p>
<p>TurboModules are for native functionality; Fabric is for rendering native UI components.</p>`,
        },
        {
          id: "rn-what-is-fabric",
          q: "What is Fabric, and how does it change React Native's rendering architecture?",
          a: `<p><strong>Fabric</strong> is the new rendering system in React Native's New Architecture. It handles how React Native components are converted into native UI elements and displayed on the screen.</p>
          <p>It allows JavaScript and native code to work more closely together and improves communication between React and native UI components using JSI.</p>
          <p>It also supports faster and more efficient UI updates, making the application smoother and more responsive.</p>`,
        },
        {
          id: "rn-what-is-codegen",
          q: "What is Codegen, and why is it important for TurboModules and Fabric?",
          a: `<p><strong>Codegen</strong> is a tool in React Native that automatically generates native code from JavaScript or TypeScript specifications.</p>
          <p>It is used by <strong>TurboModules</strong> and <strong>Fabric</strong> to generate the required native interfaces and keep communication between JavaScript and native code consistent.</p>
          <p><strong>In simple words:</strong> Codegen automatically creates the required native code based on our specifications, reducing manual work and helping JavaScript and native components communicate correctly.</p>`,
        },
        {
          id: "rn-what-is-hermes",
          q: "What is Hermes, and why is it commonly used as the JavaScript engine in React Native?",
          a: `<p><strong>Hermes</strong> is a JavaScript engine developed by Meta, specially designed to improve the performance of React Native applications.</p>
          <p>It helps improve application performance by reducing startup time, using less memory, and executing JavaScript efficiently.</p>
          <p><strong>In simple words:</strong> Hermes is a JavaScript engine that helps React Native apps start faster and run more efficiently.</p>`,
        },
        {
          id: "rn-hermes-bytecode",
          q: "What is Hermes bytecode, and how does it affect application startup?",
          a: `<p><strong>Hermes bytecode</strong> is a precompiled version of JavaScript code that the Hermes engine can execute directly.</p>
          <p>It reduces the work required to process JavaScript when the app starts, which helps improve startup time and overall performance.</p>
          <p><strong>In simple words:</strong> Hermes bytecode allows the app to execute precompiled JavaScript instead of processing the original JavaScript code at startup.</p>`,
        },
        {
          id: "rn-how-hermes-affects-startup",
          q: "How does Hermes affect application startup?",
          a: `<p>Hermes improves application startup by using precompiled JavaScript bytecode instead of processing and compiling JavaScript source code when the app starts.</p>
          <p>This reduces the work required during startup, helping the application load faster and improving the overall user experience.</p>`,
        },
        {
          id: "rn-what-is-yoga",
          q: "What is Yoga, and how does it calculate layouts in React Native?",
          a: `<p><strong>Yoga</strong> is a layout engine used by React Native to calculate the size and position of UI components using Flexbox.</p>
          <p>It decides how components should be arranged based on properties like <code>flexDirection</code>, <code>justifyContent</code>, <code>alignItems</code>, width, and height.</p>
          <p><strong>In simple words:</strong> Yoga calculates where each component should appear on the screen and how much space it should occupy.</p>`,
        },
        {
          id: "rn-architecture-revision",
          q: "Please explain the architecture concepts of react native",
          a: `<ul>
<li><strong>JSI:</strong> Interface between the JavaScript engine and native C++ functionality.</li>
<li><strong>TurboModules:</strong> New Architecture integration for native functionality.</li>
<li><strong>Fabric:</strong> New Architecture renderer for native UI.</li>
<li><strong>Codegen:</strong> Generates native interfaces from typed specifications.</li>
<li><strong>Hermes:</strong> JavaScript engine.</li>
<li><strong>Yoga:</strong> Layout calculation engine.</li>
<li><strong>Shadow Tree:</strong> Internal representation of the UI used by the renderer.</li>
<li><strong>UI thread:</strong> Coordinates native UI work.</li>
<li><strong>JavaScript thread:</strong> Executes application JavaScript and most React component logic.</li>
</ul>
<p>The most important distinction to remember for interviews is that JSI, Hermes, Fabric, TurboModules, and Yoga solve different problems. They work together, but none of them is a substitute for the others.</p>`,
        },
        {
          id: "rn-main-activity",
          q: "What is the Android MainActivity in a React Native application?",
          a: `<p><code>MainActivity</code> is typically the Android entry Activity that launches and hosts the React Native application.</p>
<p>A simplified example:</p>
<pre><code>class MainActivity : ReactActivity() {
    override fun getMainComponentName(): String = "MyApp"
}</code></pre>
<p>Depending on the React Native version and project template, <code>MainActivity</code> may also configure splash screens, edge-to-edge behavior, or other native integrations.</p>`,
        },
        {
          id: "rn-main-application",
          q: "What is MainApplication, and what does it configure?",
          a: `<p><code>MainApplication</code> is an important Android application class in a React Native project.</p>
  <p>It is responsible for setting up the React Native environment, initializing native modules, and configuring the React Native host.</p>
  <p><strong>In simple words:</strong> MainApplication helps initialize and configure the React Native environment when the Android app starts.</p>
<pre><code>class MainApplication : Application(),
    ReactApplication {

    override val reactNativeHost: ReactNativeHost =
        object : DefaultReactNativeHost(this) {
            override fun getJSMainModuleName() = "index"
        }
}</code></pre>
`,
        },
        {
          id: "rn-android-manifest",
          q: "What is an Android Manifest file, and what does AndroidManifest.xml control?",
          a: `<p><code>AndroidManifest.xml</code> is a configuration file that provides important information about our Android application to the Android operating system.</p>
  <p>It defines app permissions, activities, deep links, and other application settings required for the app to work properly.</p>
  <p><strong>In simple words:</strong> It tells Android about our app, what permissions it needs, and how different parts of the app should behave.</p>
<pre><code>&lt;uses-permission
    android:name="android.permission.CAMERA" /&gt;

&lt;application&gt;
    &lt;activity
        android:name=".MainActivity"
        android:exported="true"&gt;
        &lt;intent-filter&gt;
            &lt;action android:name="android.intent.action.MAIN" /&gt;
            &lt;category android:name="android.intent.category.LAUNCHER" /&gt;
        &lt;/intent-filter&gt;
    &lt;/activity&gt;
&lt;/application&gt;</code></pre>
<p>This is a simplified example. Real applications may use manifest merging, and components with intent filters need appropriate export settings based on their purpose and Android version.</p>`,
        },
        {
          id: "rn-sdk-levels",
          q: "What is the difference between compile SDK, target SDK, and minimum SDK?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Setting</th>
        <th>Meaning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>compileSdk</code></th>
        <td>Android API version used to compile the application.</td>
      </tr>
      <tr>
        <th><code>targetSdk</code></th>
        <td>Android API level the application declares it is designed and tested for; this influences platform compatibility behavior.</td>
      </tr>
      <tr>
        <th><code>minSdk</code></th>
        <td>Lowest Android API level the application supports.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>For example, an app might compile against a recent SDK while supporting devices running an older Android version.</p>
<p><strong>Interview tip:</strong> Increasing <code>compileSdk</code> does not automatically mean the app can only run on that Android version. The minimum supported version is controlled by <code>minSdk</code>, subject to dependency requirements.</p>`,
        },
        {
          id: "rn-gradle-tools",
          q: "What are Gradle, the Gradle wrapper, and the Android Gradle Plugin?",
          a: `<ul>
<li><strong>Gradle:</strong> The build automation system that runs tasks such as compiling code, resolving dependencies, and packaging the app.</li>
<li><strong>Gradle wrapper:</strong> Project scripts and configuration that select and download the required Gradle version, helping developers use a consistent build environment.</li>
<li><strong>Android Gradle Plugin (AGP):</strong> Adds Android-specific build tasks, such as building APKs and AABs, processing resources, and configuring Android variants.</li>
</ul>
<p>In a React Native Android project, these tools work together to build the JavaScript bundle and native Android application.</p>`,
        },
        {
          id: "rn-gradle-files",
          q: "What is the difference between build.gradle and settings.gradle?",
          a: `<p><code>settings.gradle</code> configures the Gradle build structure, including which projects or modules belong to the build and how plugins may be resolved.</p>
<p><code>build.gradle</code> configures the build behavior for a project or module, including dependencies, plugins, SDK versions, and build types.</p>
<p>For example:</p>
<pre><code>android/
├── settings.gradle
├── build.gradle
└── app/
    └── build.gradle</code></pre>
<ul>
<li><code>android/settings.gradle</code>: Project and module configuration.</li>
<li><code>android/build.gradle</code>: Root-level build configuration.</li>
<li><code>android/app/build.gradle</code>: Application-specific build configuration.</li>
</ul>
<p>Modern Gradle projects may use Kotlin DSL files such as <code>settings.gradle.kts</code> and <code>build.gradle.kts</code> instead.</p>`,
        },
        {
          id: "rn-apk-aab",
          q: "What are APK and AAB files, and how do they differ?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>APK — Android Package</th>
        <th>AAB — Android App Bundle</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>An installable Android application package. It can be installed directly on a device or emulator using ADB.</td>
        <td>A publishing format that contains the resources and code needed to generate device-appropriate APKs. Google Play uses it to deliver optimized APKs.</td>
      </tr>
    </tbody>
  </table>
</div>
<p><strong>Interview tip:</strong> APKs are directly installable; an AAB is generally uploaded to Google Play, which generates the appropriate APKs for users' devices.</p>`,
        },
        {
          id: "rn-gradle-variants",
          q: "What are Gradle dependencies, repositories, and build variants?",
          a: `<ul>
<li><strong>Dependencies:</strong> Libraries or plugins the application requires.</li>
<li><strong>Repositories:</strong> Locations where Gradle searches for those dependencies, such as Google Maven and Maven Central.</li>
<li><strong>Build variants:</strong> Specific combinations of build types and product flavors.</li>
</ul>
<p>Example dependency:</p>
<pre><code>dependencies {
    implementation("com.example:library:1.0.0")
}</code></pre>
<p>A build type might be <code>debug</code> or <code>release</code>, while product flavors could represent development, staging, and production.</p>
<p>Combining these can create variants such as <code>stagingDebug</code> and <code>productionRelease</code>.</p>
<p><strong>React Native example:</strong> A staging variant might use a test API endpoint, while production uses the live endpoint. The exact configuration depends on the project's flavor setup.</p>`,
        },
        {
          id: "rn-debug-release-builds",
          q: "What is the difference between debug and release builds in Android?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Debug build</th>
        <th>Release build</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Used during development</td>
        <td>Used for distribution</td>
      </tr>
      <tr>
        <td>Usually debuggable</td>
        <td>Normally not debuggable</td>
      </tr>
      <tr>
        <td>May connect to the Metro development server</td>
        <td>Usually includes a bundled JavaScript application</td>
      </tr>
      <tr>
        <td>Often has extra debugging support</td>
        <td>Can enable optimization and shrinking</td>
      </tr>
      <tr>
        <td>Commonly uses debug signing</td>
        <td>Must use suitable release signing for distribution</td>
      </tr>
    </tbody>
  </table>
</div>
<p>A React Native release build typically packages the JavaScript bundle and required assets into the application.</p>
<p><strong>Interview tip:</strong> If an app works in debug but fails in release, check production environment variables, native configuration, signing, minification, bundled assets, and release-only native crashes.</p>`,
        },
        {
          id: "rn-intents-intent-filters-deep-links",
          q: "What are Intents, Intent Filters, and Deep Links in Android?",
          a: `<p><strong>1. Intent:</strong> An Intent is a message used by Android to request an action from another component or application. For example, opening a browser, camera, or another screen.</p>
        
          <p><strong>2. Intent Filter:</strong> An Intent Filter defines which types of intents an Android component can handle. It helps Android decide which component should respond to a particular request.</p>
        
          <p><strong>3. Deep Links:</strong> Deep Links allow users to open a specific screen inside an application using a URL instead of opening the app's home screen.</p>
        
          <p><strong>Example:</strong> The following Intent Filter allows the app to handle URLs starting with <code>https://example.com/products</code>.</p>
        
          <pre><code>&lt;intent-filter&gt;
            &lt;action android:name="android.intent.action.VIEW" /&gt;
        
            &lt;category android:name="android.intent.category.DEFAULT" /&gt;
            &lt;category android:name="android.intent.category.BROWSABLE" /&gt;
        
            &lt;data
                android:scheme="https"
                android:host="example.com"
                android:pathPrefix="/products" /&gt;
        &lt;/intent-filter&gt;</code></pre>
        
          <p>In React Native, React Navigation can handle the matching URL and navigate to the correct screen while extracting route parameters.</p>
        
          <p><strong>In simple words:</strong> Intents request actions, Intent Filters define which requests an app can handle, and Deep Links allow users to open specific app screens through URLs.</p>`,
        },
        {
          id: "rn-java-kotlin-sdk",
          q: "What are Java, Kotlin, the Android SDK, and the Android NDK?",
          a: `<ul>
<li><strong>Java:</strong> A programming language historically used extensively for Android applications.</li>
<li><strong>Kotlin:</strong> A modern language officially supported for Android development, with features such as null safety and concise syntax.</li>
<li><strong>Android SDK:</strong> Provides the APIs, build tools, platform tools, and libraries needed to develop Android applications.</li>
<li><strong>Android NDK:</strong> Allows developers to implement parts of an application using native C or C++ code.</li>
</ul>
<p>In React Native, Java or Kotlin may be used for Android-specific modules, application initialization, and native integrations. The NDK is relevant when a dependency contains native C/C++ code or requires native compilation.</p>
<p><strong>Interview tip:</strong> The Android SDK supports normal Android app development; the NDK is specifically for native C/C++ development.</p>`,
        },
        {
          id: "rn-swift-uikit",
          q: "What are Swift, Objective-C, UIKit, and SwiftUI?",
          a: `<ul>
<li><strong>Swift:</strong> Apple's modern programming language for iOS and other Apple-platform development.</li>
<li><strong>Objective-C:</strong> An older but still widely used Apple-platform language, especially in existing libraries and native integrations.</li>
<li><strong>UIKit:</strong> Apple's established framework for building iOS interfaces using views, view controllers, and related UI components.</li>
<li><strong>SwiftUI:</strong> Apple's declarative UI framework for building interfaces using Swift.</li>
</ul>
<p>React Native itself has native iOS integration code, and native libraries may use Swift, Objective-C, or Objective-C++.</p>
<p><strong>Interview tip:</strong> Swift and Objective-C are programming languages; UIKit and SwiftUI are UI frameworks.</p>`,
        },
        {
          id: "rn-r8",
          q: "What is R8, and how do code shrinking, obfuscation, and resource shrinking work?",
          a: `<p>R8 is Android's code optimization tool, used to optimize and shrink Java/Kotlin bytecode and perform obfuscation when configured.</p>
<ul>
<li><strong>Code shrinking:</strong> Removes code determined to be unused.</li>
<li><strong>Obfuscation:</strong> Renames classes, methods, and fields to make the code harder to understand.</li>
<li><strong>Optimization:</strong> Simplifies or transforms code while preserving intended behavior.</li>
<li><strong>Resource shrinking:</strong> Removes unused Android resources when the appropriate build configuration enables it.</li>
</ul>
<p>These optimizations can reduce application size, but they can also expose issues with libraries that rely on reflection or dynamically referenced classes.</p>
<p><strong>React Native note:</strong> R8 primarily concerns Android native bytecode. JavaScript bundling and minification are separate parts of the React Native build process.</p>`,
        },
        {
          id: "rn-android-revision",
          q: "Please explain the Android concepts as follows",
          a: `<ul>
<li><strong>MainActivity:</strong> Hosts the React Native UI.</li>
<li><strong>MainApplication:</strong> Performs application-level native initialization.</li>
<li><strong>AndroidManifest.xml:</strong> Declares Android components, permissions, and intent filters.</li>
<li><strong>compileSdk, targetSdk, minSdk:</strong> Control compilation API, platform compatibility behavior, and minimum supported Android version.</li>
<li><strong>Gradle and AGP:</strong> Build automation and Android-specific build integration.</li>
<li><strong>APK vs AAB:</strong> Directly installable package vs publishing bundle.</li>
<li><strong>R8:</strong> Optimizes and shrinks Android native bytecode.</li>
<li><strong>ADB and Logcat:</strong> Essential tools for device interaction and native debugging.</li>
<li><strong>CMake and NDK:</strong> Relevant to native C/C++ dependencies.</li>
</ul>`,
        },
        {
          id: "rn-platform-select",
          q: "What is the purpose of Platform.OS, Platform.select(), and platform-specific file extensions?",
          a: `<p>These allow me to handle Android and iOS differences cleanly.</p>
<p><code>Platform.OS</code> identifies the current platform.</p>
<pre><code>import { Platform } from 'react-native';

const isIOS = Platform.OS === 'ios';</code></pre>
<p><code>Platform.select()</code> chooses a value based on the platform.</p>
<pre><code>const styles = {
  elevation: Platform.select({
    android: 4,
    ios: 0,
    default: 0,
  }),
};</code></pre>
<p>Platform-specific files allow the bundler to select the correct implementation.</p>
<pre><code>Button.ios.tsx
Button.android.tsx
Button.tsx</code></pre>
<p>When importing <code>./Button</code>, React Native resolves the platform-specific file when available, with the generic file acting as a fallback.</p>
<p>I use platform-specific code only when necessary, keeping shared business logic common across platforms.</p>`,
        },
        {
          id: "rn-logcat",
          q: "What is Logcat, and how would you diagnose a native Android crash?",
          a: `<p>Logcat is Android's logging system. It displays logs from the operating system, native application code, and other processes.</p>
<p>I use it to identify crashes, exceptions, permission problems, and native dependency failures.</p>
<p>For example:</p>
<pre><code>adb logcat</code></pre>
<p>To filter logs by severity:</p>
<pre><code>adb logcat *:E</code></pre>
<p>To clear existing logs before reproducing an issue:</p>
<pre><code>adb logcat -c</code></pre>
<p>My debugging process:</p>
<ol>
<li>Clear or capture the logs.</li>
<li>Reproduce the crash.</li>
<li>Search for <code>FATAL EXCEPTION</code>, <code>AndroidRuntime</code>, or native crash indicators such as <code>SIGSEGV</code>.</li>
<li>Inspect the stack trace to identify the failing class or library.</li>
<li>Fix the root cause and reproduce the same steps in a new build.</li>
</ol>
<p><strong>Important:</strong> A native crash may terminate the application without producing a normal JavaScript error. For release crashes, symbolication may be necessary to interpret native stack traces.</p>`,
        },
        {
          id: "rn-adb",
          q: "How do you use ADB to install an APK, inspect connected devices, collect logs, and debug an application?",
          a: `<p>ADB stands for Android Debug Bridge. It is a command-line tool for communicating with Android devices and emulators.</p>
<p>Common commands:</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Task</th>
        <th>Command</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>List connected devices</th>
        <td><code>adb devices</code></td>
      </tr>
      <tr>
        <th>Install an APK</th>
        <td><code>adb install app-debug.apk</code></td>
      </tr>
      <tr>
        <th>Reinstall an APK and retain app data when compatible</th>
        <td><code>adb install -r app-debug.apk</code></td>
      </tr>
      <tr>
        <th>Launch a shell on the device</th>
        <td><code>adb shell</code></td>
      </tr>
      <tr>
        <th>View error logs</th>
        <td><code>adb logcat *:E</code></td>
      </tr>
      <tr>
        <th>Clear logs</th>
        <td><code>adb logcat -c</code></td>
      </tr>
      <tr>
        <th>Uninstall an app</th>
        <td><code>adb uninstall com.example.app</code></td>
      </tr>
    </tbody>
  </table>
</div>
<p>To launch an app from the command line:</p>
<pre><code>adb shell monkey -p com.example.app 1</code></pre>
<p>Replace the package name and APK path with those for your application.</p>
<p>For React Native debugging, I also use ADB to inspect installation issues, verify permissions, and reproduce problems on a physical device or emulator.</p>
<p><strong>Interview tip:</strong> When multiple devices are connected, use <code>adb -s &lt;device-id&gt;</code> to target a particular device.</p>`,
        },
        {
          id: "rn-platform-differences",
          q: "How do you handle Android and iOS differences in fonts, shadows, elevation, and touch behavior?",
          a: `<p>I use shared styles for common UI and platform-specific styles where behavior or appearance differs.</p>
<ul>
<li><strong>Fonts:</strong> Font rendering, available font weights, and line heights can differ. I test typography on actual devices.</li>
<li><strong>Shadows:</strong> iOS supports properties such as <code>shadowColor</code>, <code>shadowOffset</code>, <code>shadowOpacity</code>, and <code>shadowRadius</code>. Android commonly uses <code>elevation</code> for native shadows.</li>
<li><strong>Touch behavior:</strong> <code>Pressable</code> provides a consistent starting point, but ripple feedback, hit areas, and interaction details may need platform-specific adjustments.</li>
<li><strong>Status bar and system UI:</strong> These need platform-aware configuration and testing.</li>
</ul>
<pre><code>import { Platform } from 'react-native';

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: 12,
  ...Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
    },
    android: {
      elevation: 4,
    },
  }),
};</code></pre>
<p><strong>Interview tip:</strong> I test both platforms rather than assuming the same style values will produce identical results.</p>`,
        },

{
  id: "rn-purpose-of-appdelegate",
  q: "What is the purpose of AppDelegate in a React Native iOS application?",
  a: `<p><code>AppDelegate</code> is the main entry point of a React Native application on iOS.</p>
  <p>It is responsible for initializing the app, setting up the React Native environment, and handling app-level events such as app launching, push notifications, and other lifecycle events.</p>`,
},

        {
          id: "rn-a11y",
          q: "How do you make React Native interfaces accessible to screen readers and users with motor or visual impairments?",
          a: `<p>I build accessibility into components from the beginning, not just at the end of development.</p>
<p>Key practices include:</p>
<ul>
<li>Use <code>accessibilityLabel</code> to describe controls clearly.</li>
<li>Use <code>accessibilityRole</code> to identify buttons, links, and other interactive elements.</li>
<li>Use <code>accessibilityHint</code> when an action needs additional explanation.</li>
</ul>
<pre><code>import { Pressable, Text } from 'react-native';

&lt;Pressable
  accessibilityRole="button"
  accessibilityLabel="Save profile"
  accessibilityHint="Saves your profile changes"
  onPress={saveProfile}
&gt;
  &lt;Text&gt;Save&lt;/Text&gt;
&lt;/Pressable&gt;</code></pre>
<p><strong>Interview-ready answer:</strong> “I use React Native accessibility props, readable contrast, scalable text, sufficiently large touch targets, and platform screen readers like VoiceOver and TalkBack. I also test real interactions to ensure the interface is usable without relying only on sight or precise touch.”</p>`,
        },
        {
          id: "rn-react-navigation",
          q: "What is React Navigation, and how does it work?",
          a: `<p>React Navigation is a popular library used to manage navigation between screens in React Native applications. It maintains a navigation state containing the current route and navigation history, allowing users to move between screens.</p>
<p>It provides navigators such as Stack, Bottom Tabs, and Drawer.</p>
<pre><code>import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function App() {
  return (
    &lt;NavigationContainer&gt;
      &lt;Stack.Navigator&gt;
        &lt;Stack.Screen name="Home" component={HomeScreen} /&gt;
        &lt;Stack.Screen name="Profile" component={ProfileScreen} /&gt;
      &lt;/Stack.Navigator&gt;
    &lt;/NavigationContainer&gt;
  );
}</code></pre>
<p>When the user navigates from Home to Profile, React Navigation updates the navigation state and displays the appropriate screen.</p>
<p><strong>Interview tip:</strong> <code>NavigationContainer</code> manages the navigation tree, while navigators manage routes and their transitions.</p>`,
        },
        {
          id: "rn-navigator-types",
          q: "What is the difference between Stack, Tab, and Drawer navigators?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Navigator</th>
        <th>How it works</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Stack Navigator</th>
        <td>Screens are pushed onto or removed from a navigation stack. Commonly used for flows such as Home → Product Details → Checkout.</td>
      </tr>
      <tr>
        <th>Tab Navigator</th>
        <td>Provides tabs for switching between major sections, such as Home, Search, and Profile.</td>
      </tr>
      <tr>
        <th>Drawer Navigator</th>
        <td>Provides a side menu that opens to reveal navigation options, such as Settings, Help, and Logout.</td>
      </tr>
    </tbody>
  </table>
</div>
<p><strong>Interview tip:</strong> An app can combine all three. For example, a Tab Navigator can contain a Stack Navigator for navigating from a product list to product details.</p>`,
        },
        {
          id: "rn-nav-methods",
          q: "What is the difference between navigate, push, replace, goBack, and reset?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Method</th>
        <th>Purpose</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>navigate('Profile')</code></th>
        <td>Navigate to a route; behavior depends on the navigator and existing route state.</td>
      </tr>
      <tr>
        <th><code>push('Profile')</code></th>
        <td>Push a new instance of a screen onto a stack.</td>
      </tr>
      <tr>
        <th><code>replace('Profile')</code></th>
        <td>Replace the current stack screen with another screen.</td>
      </tr>
      <tr>
        <th><code>goBack()</code></th>
        <td>Return to the previous navigation entry when possible.</td>
      </tr>
      <tr>
        <th><code>reset(...)</code></th>
        <td>Replace the navigation state with a new route history.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Example:</p>
<pre><code>navigation.navigate('Profile');
navigation.push('Profile');
navigation.replace('Home');
navigation.goBack();</code></pre>
<p>A reset example:</p>
<pre><code>navigation.reset({
  index: 0,
  routes: [{ name: 'Home' }],
});</code></pre>
<p>This leaves Home as the only route in the reset navigation state.</p>
<p><strong>Real-world use case:</strong> After successful login, you may reset the navigation state so pressing Back does not return the user to the login screen.</p>
<p><strong>Important:</strong> <code>navigate</code> and <code>push</code> are not interchangeable. If you need another instance of the same screen, <code>push</code> is the clearer choice.</p>`,
        },
        {
          id: "rn-nested-navigators",
          q: "What are nested navigators, and how do you pass navigation actions between them?",
          a: `<p>Nested navigators occur when one navigator is placed inside another. For example, a Tab Navigator may contain a Stack Navigator for each tab.</p>
<pre><code>NavigationContainer
└── BottomTabNavigator
    ├── HomeTab
    │   └── HomeStack
    │       ├── Home
    │       └── ProductDetails
    └── ProfileTab
        └── ProfileStack
            ├── Profile
            └── EditProfile</code></pre>
<p>If a screen needs to navigate to a route inside a parent or nested navigator, you can target the nested route by name.</p>
<pre><code>navigation.navigate('ProfileTab', {
  screen: 'EditProfile',
  params: { userId: '123' },
});</code></pre>
<p>This assumes the parent route is named <code>ProfileTab</code> and its nested screen is named <code>EditProfile</code>.</p>
<p><strong>Interview tip:</strong> A screen's navigation object normally targets its own navigator and can access parent navigators when needed. Keep route names clear to avoid confusion between nested routes with similar names.</p>`,
        },
        {
          id: "rn-pass-params",
          q: "How do you pass parameters between screens?",
          a: `<p>Pass parameters as the second argument to <code>navigate</code> or <code>push</code>, and read them from <code>route.params</code>.</p>
<pre><code>// HomeScreen.js
navigation.navigate('Details', {
  productId: '101',
  productName: 'Helmet',
});</code></pre>
<p>Read them in the destination:</p>
<pre><code>function DetailsScreen({ route }) {
  const { productId, productName } = route.params;

  return (
    &lt;Text&gt;
      {productName} - {productId}
    &lt;/Text&gt;
  );
}</code></pre>
<p>You can also define route parameter types in TypeScript to catch invalid route names or parameter shapes during development.</p>
<p><strong>Best practice:</strong> Pass identifiers and small navigation-specific values. Fetch full records from your data layer when appropriate rather than passing large objects between screens.</p>`,
        },
     
       
{
  id: "rn-auth-protected-navigation",
  q: "How do you implement authentication-based protected navigation?",
  a: `<p>We maintain an authentication state to check whether the user is logged in or not.</p>
  <p>Based on this state, we show the appropriate screens. Logged-in users can access the main app screens, while logged-out users can access only login or signup screens.</p>
  <p>We also restore the user's session when the app starts and handle logout or expired tokens.</p>
  <p><strong>Example:</strong></p>
  <pre><code>function RootNavigator({ isLoggedIn }) {
  return (
    &lt;NavigationContainer&gt;
      &lt;Stack.Navigator&gt;
        {isLoggedIn ? (
          &lt;Stack.Screen name="Home" component={HomeScreen} /&gt;
        ) : (
          &lt;Stack.Screen name="Login" component={LoginScreen} /&gt;
        )}
      &lt;/Stack.Navigator&gt;
    &lt;/NavigationContainer&gt;
  );
}</code></pre>`,
},
        {
          id: "rn-deep-link",
          q: "What is deep linking, and how do you configure it in React Native?",
          a: `<p>Deep linking allows a URL to open a particular screen in a mobile application.</p>
<p>For example:</p>
<pre><code>myapp://products/101</code></pre>
<p>This could open the product details screen for product 101.</p>
<p>React Navigation supports linking configuration:</p>
<pre><code>const linking = {
  prefixes: ['myapp://', 'https://example.com'],
  config: {
    screens: {
      Home: '',
      ProductDetails: 'products/:productId',
    },
  },
};

&lt;NavigationContainer linking={linking}&gt;
  {/* Navigators */}
&lt;/NavigationContainer&gt;</code></pre>
<p>You also need the appropriate platform configuration, such as URL schemes in iOS and intent filters in Android. For web URLs, associated-domain verification may be needed.</p>
<p><strong>Interview tip:</strong> Test cold starts, warm starts, nested routes, invalid links, and links received before authentication is restored.</p>`,
        },
        {
          id: "rn-universal-links",
          q: "What is the difference between deep links and Universal Links or Android App Links?",
          a: `<p>A deep link is the general concept of opening a specific destination in an app. A custom URL scheme and a verified HTTPS link can both serve as deep links.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Type</th>
        <th>Example</th>
        <th>Main characteristic</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Custom scheme</th>
        <td><code>myapp://products/101</code></td>
        <td>Uses an app-specific scheme.</td>
      </tr>
      <tr>
        <th>iOS Universal Link</th>
        <td><code>https://example.com/products/101</code></td>
        <td>Uses verified domain association to open the iOS app.</td>
      </tr>
      <tr>
        <th>Android App Link</th>
        <td><code>https://example.com/products/101</code></td>
        <td>Uses verified domain association to open the Android app.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Universal Links and Android App Links offer a trusted HTTPS-based connection between a website and an app. When the app is unavailable, the website can provide a fallback experience.</p>
<p><strong>Interview tip:</strong> Custom schemes are useful for app-to-app navigation, while verified HTTPS links are usually preferable for links shared through email, messages, and websites.</p>`,
        },
        {
          id: "rn-notification-open",
          q: "How do you handle a notification that opens a specific screen when the app is closed?",
          a: `<p>I handle the notification's navigation data and account for the app's startup lifecycle.</p>
<p>A typical flow is:</p>
<ol>
<li>Receive a notification containing data such as <code>type</code> and <code>bookingId</code>.</li>
<li>When the user taps it, read the notification's initial-launch information.</li>
<li>Restore authentication and initialize navigation.</li>
<li>Navigate to the intended screen once the navigation container is ready.</li>
<li>Fetch the relevant data and handle invalid or expired destinations.</li>
</ol>
<p>Libraries such as Firebase Cloud Messaging or Notifee can provide notification interaction APIs, depending on the app setup.</p>`,
        },
      
       
        {
          id: "rn-hardware-back",
          q: "How do you handle Android's hardware Back button?",
          a: `<p>React Navigation handles Android Back behavior for its supported navigators by default. If the app has custom behavior, use React Native's <code>BackHandler</code>.</p>
<pre><code>import { BackHandler } from 'react-native';
import { useEffect } from 'react';

function Screen() {
  useEffect(() =&gt; {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () =&gt; {
        // Return true only when custom code handles Back.
        // Return false to allow the default behavior.
        return false;
      }
    );

    return () =&gt; subscription.remove();
  }, []);

  return null;
}</code></pre>
<p>In this example, returning <code>false</code> lets the default navigation behavior proceed. Returning <code>true</code> consumes the event.</p>
<p><strong>Best practice:</strong> Don't override Back globally without a strong reason. Use custom handling for cases such as unsaved forms, open drawers, or confirmation dialogs, and remove listeners when the screen unmounts.</p>`,
        },
        
    {
  id: "rn-navigation-state-persistence",
  q: "How do you preserve or restore navigation state after an application restarts?",
  a: `<p>We use <strong>React Navigation state persistence</strong> to save the current navigation state in local storage and restore it when the app restarts.</p>
  <p>We use <code>initialState</code> to restore the saved state and <code>onStateChange</code> to save the latest navigation state.</p>
  <p><strong>Example:</strong></p>
  <pre><code>&lt;NavigationContainer
  initialState={savedState}
  onStateChange={(state) =&gt; {
    AsyncStorage.setItem(
      'navigationState',
      JSON.stringify(state)
    );
  }}
&gt;
  &lt;AppNavigator /&gt;
&lt;/NavigationContainer&gt;</code></pre>
  <p><strong>Note:</strong> In a real application, load the saved state from AsyncStorage before rendering the NavigationContainer.</p>`,
}
,
        {
          id: "rn-debug-back",
          q: "How would you debug a navigation flow where pressing Back takes the user to the wrong screen?",
          a: `<p>My debugging process would be:</p>
<ol>
<li>Reproduce the exact sequence of screens.</li>
<li>Log navigation state changes or inspect them with React Navigation's development tools.</li>
<li>Check for duplicate route instances or incorrect nested navigator targets.</li>
<li>Review every navigation action, especially <code>replace</code>, <code>goBack</code>, and <code>reset</code>.</li>
<li>Confirm that Android hardware Back and any custom Back handlers behave consistently.</li>
<li>Test the complete flow again, including reopening the app if state persistence is involved.</li>
</ol>
`,
        },      
{
  id: "rn-what-is-tanstack-query",
  q: "What is TanStack Query, and why might you use it instead of managing every request in Redux?",
  a: `<p><strong>TanStack Query</strong> is a library used to fetch, cache, and manage server data in React Native applications.</p>
  <p>It handles API requests, loading states, errors, and data caching automatically, reducing the need to manage API-related logic manually in Redux.</p>
  <p><strong>In simple words:</strong></p>
  <ul>
    <li><strong>TanStack Query:</strong> Manages API data, fetching, and caching.</li>
    <li><strong>Redux:</strong> Manages global application state.</li>
  </ul>
  <p><strong>Example:</strong> We can use TanStack Query for API calls and Redux Toolkit for user login state, theme, and other app-related data.</p>`,
},
{
  id: "rn-tanstack-query-caching-invalidation",
  q: "How do caching, invalidation, retries, and background refetching work?",
  a: `<p>These are features of <strong>TanStack Query</strong> used to manage API data efficiently.</p>
  <ul>
    <li><strong>Caching:</strong> Stores API responses so we don't need to make the same API request again unnecessarily.</li>
    <li><strong>Invalidation:</strong> Marks outdated data as stale so it can be fetched again.</li>
    <li><strong>Retries:</strong> Automatically retries an API request if it fails.</li>
    <li><strong>Background Refetching:</strong> Fetches updated data in the background to keep it fresh without blocking the user.</li>
  </ul>`
},
{
  id: "rn-api-pagination-infinite-scrolling",
  q: "How do you implement pagination and infinite scrolling with an API?",
  a: `<p>We use <strong>FlatList</strong> with API pagination to load data in smaller batches instead of fetching everything at once.</p>
  <p>We use <code>onEndReached</code> to detect when the user reaches the end of the list and fetch the next page. We also use page and loading states to manage API requests.</p>
  <p><strong>Example:</strong></p>
  <pre><code>&lt;FlatList
data={data}
renderItem={renderItem}
onEndReached={loadMoreData}
onEndReachedThreshold={0.5}
/&gt;</code></pre>`
},
{
  id: "rn-prevent-duplicate-api-requests",
  q: "How do you prevent duplicate API requests when a screen re-renders or regains focus?",
  a: `<p>We use techniques like proper <code>useEffect</code> dependencies, request cancellation, and caching to prevent unnecessary API calls.</p>
  <p>With <strong>TanStack Query</strong>, query keys and caching help avoid duplicate requests, while options like <code>staleTime</code> and <code>refetchOnWindowFocus</code> help control when data is refetched.</p>`
},
      
       
{
  id: "rn-offline-first-mobile-app",
  q: "How would you implement an offline-first mobile application?",
  a: `<p>I would use a local database like <strong>SQLite</strong> to store important data so users can access it without an internet connection.</p>
  <p>I would display cached data immediately and save offline changes in a local queue. When the internet is available, the app syncs pending changes with the server, retries failed requests, and handles data conflicts.</p>
  <p>I would also show users whether their data is <strong>pending, synced, or failed</strong>.</p>`,
}
,
        {
          id: "rn-optimistic-update",
          q: "What is optimistic updating, and how do you roll it back if a request fails?",
          a: `<p>Optimistic updating means updating the UI before the server confirms the operation, making the app feel more responsive.</p>
<p>For example, when a user likes a post, I can immediately show the liked state while sending the API request in the background.</p>
<p>The previous cache is saved before the optimistic update, restored if the request fails, and refreshed after the mutation settles.</p>`,
        },
        
        
{
  id: "rn-persist-redux-state",
  q: "How do you persist Redux state across application restarts?",
  a: `<p>We use <strong>Redux Persist</strong> to save selected Redux state in local storage, such as AsyncStorage in React Native.</p>
  <p>When the app restarts, it restores the saved state through a process called <strong>rehydration</strong>.</p>
  <p>We can also choose which parts of the Redux state we want to save using a <code>whitelist</code>.</p>
  <p><strong>Example:</strong></p>
  <pre><code>const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['preferences'],
};

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);</code></pre>
  <p><strong>In simple words:</strong> Redux Persist saves selected Redux data locally and restores it when the app starts again.</p>`,
}
,
        
{
  id: "rn-sync-local-changes-with-backend",
  q: "How would you synchronize local changes with a backend after connectivity is restored?",
  a: `<p>I would maintain a <strong>sync queue</strong> to store changes made by users while offline.</p>
  <p>When the internet connection is restored, the app processes pending requests and sends them to the backend.</p>
  <p>After successful synchronization, I update the local data and mark the operations as synced.</p>
  <p>I would also handle retries, duplicate requests, and data conflicts to ensure reliable synchronization.</p>`,
}
,
        {
          id: "rn-architecture",
          q: "Explain the overall React Native architecture and how JavaScript communicates with native platform code.",
          a: `<p>React Native lets us build mobile applications using JavaScript or TypeScript and React while rendering actual native platform UI components.</p>
<p>Its architecture includes:</p>
<ul>
<li><strong>JavaScript/React layer:</strong> Runs application logic, components, hooks, and event handlers.</li>
<li><strong>React renderer:</strong> Converts the React component tree into a representation that can be rendered on the native platform.</li>
<li><strong>Layout engine (Yoga):</strong> Calculates component positions and dimensions.</li>
<li><strong>Native platform layer:</strong> Creates and updates Android Views or iOS UIViews and handles platform functionality.</li>
<li><strong>JavaScript engine:</strong> Executes JavaScript code, commonly using Hermes.</li>
</ul>
<p>In the New Architecture, JSI enables JavaScript and C++ to interact more directly, Fabric handles rendering, and TurboModules provide native module integration.</p>`,
        },
        {
          id: "rn-legacy-bridge",
          q: "What is the React Native Bridge, and how did the legacy architecture use it?",
          a: `<p>The React Native Bridge was the communication mechanism used by the legacy architecture to exchange messages between JavaScript and native code.</p>
<p>For example, when JavaScript requested native functionality, it typically serialized the call and its arguments into messages that were queued and processed on the native side.</p>
<pre><code>JavaScript
    ↓
Legacy Bridge
    ↓
Native Android / iOS code
    ↓
Result or callback back to JavaScript</code></pre>
<p>The Bridge enabled JavaScript to use native capabilities, such as device APIs, without implementing the entire application separately in Kotlin, Java, Swift, or Objective-C.</p>
<p><strong>Interview tip:</strong> The legacy Bridge was asynchronous and message-based. The New Architecture replaces this communication model with JSI-based integration, including TurboModules and Fabric.</p>`,
        },
       
{
  id: "rn-limitations-of-async-bridge",
  q: "What were the limitations of the asynchronous Bridge in React Native?",
  a: `<p>The old Bridge had some performance limitations:</p>
  <ol>
    <li><strong>Asynchronous Communication:</strong> JavaScript and native code could not communicate synchronously through the Bridge.</li>
    <li><strong>Serialization:</strong> Data had to be converted into a serializable format before being passed between both sides.</li>
    <li><strong>Performance Overhead:</strong> Frequent communication could cause delays and affect app performance.</li>
    <li><strong>Large Data Transfer:</strong> Passing large amounts of data through the Bridge could be slow.</li>
  </ol>
  <p><strong>In simple words:</strong> The old Bridge could make communication between JavaScript and native code slower because data had to be converted and passed asynchronously.</p>`,
},
        
        
{
  id: "rn-jsi-vs-legacy-bridge",
  q: "How does JSI differ from the legacy Bridge?",
  a: `<p><strong>Legacy Bridge:</strong></p>
  <ul>
    <li>JavaScript and native code communicate through an asynchronous Bridge.</li>
    <li>Data must be serialized and converted before being passed between them.</li>
    <li>Frequent communication can cause delays and performance overhead.</li>
  </ul>
  <p><strong>JSI (JavaScript Interface):</strong></p>
  <ul>
    <li>Allows JavaScript to interact directly with native C++ code.</li>
    <li>Supports synchronous and asynchronous communication.</li>
    <li>Reduces serialization overhead and makes communication more efficient.</li>
  </ul>
  <p><strong>In simple words:</strong> The legacy Bridge passes messages asynchronously between JavaScript and native code, while JSI allows more direct interaction, reducing communication overhead and improving performance.</p>`,
}
,
       
      
{
  id: "rn-legacy-vs-new",
  q: "What is the difference between the legacy architecture and the New Architecture?",
  a: `<div class="compare">
    <table>
      <thead>
        <tr>
          <th>Feature</th>
          <th>Legacy Architecture</th>
          <th>New Architecture</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>Communication</th>
          <td>Asynchronous Bridge</td>
          <td>JSI-based integration</td>
        </tr>
        <tr>
          <th>Native Modules</th>
          <td>Legacy Native Modules</td>
          <td>TurboModules</td>
        </tr>
        <tr>
          <th>UI Renderer</th>
          <td>Legacy Renderer</td>
          <td>Fabric</td>
        </tr>
        <tr>
          <th>Native Interfaces</th>
          <td>Primarily legacy module and component interfaces</td>
          <td>Codegen-supported typed interfaces</td>
        </tr>
        <tr>
          <th>React Integration</th>
          <td>More limited integration with concurrent features</td>
          <td>Better integration with modern React rendering capabilities</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p>The New Architecture is designed to reduce communication overhead, improve native module integration, and support more flexible rendering.</p>
  <p><strong>Important:</strong> Migrating to the New Architecture does not automatically fix performance issues. Expensive JavaScript, unnecessary re-renders, slow native operations, and poor list rendering can still cause problems.</p>`,
},
        
{
  id: "rn-hermes-engine",
  q: "What is Hermes, and why is it commonly used as the JavaScript engine in React Native?",
  a: `<p><strong>Hermes</strong> is an open-source JavaScript engine optimized for React Native applications.</p>
  <p>It executes JavaScript and is designed specifically with mobile application requirements in mind.</p>
  <p><strong>Its benefits include:</strong></p>
  <ul>
    <li>Support for precompiled bytecode.</li>
    <li>Potentially faster application startup.</li>
    <li>Efficient memory usage in many mobile workloads.</li>
    <li>Integration with React Native debugging and profiling tools.</li>
  </ul>
  <p>Hermes is commonly the default JavaScript engine in modern React Native projects.</p>
  <p><strong>Interview Tip:</strong> Hermes executes JavaScript; React handles component rendering, while Fabric and the native platform handle UI rendering and mounting.</p>`,
}
,
        {
          id: "rn-hermes-vs-jsc",
          q: "How does Hermes differ from JavaScriptCore?",
          a: `<p>Hermes and JavaScriptCore (JSC) are both JavaScript engines, but they have different implementations and optimization strategies.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Hermes</th>
        <th>JavaScriptCore</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Designed with React Native and mobile workloads in mind</td>
        <td>General-purpose JavaScript engine used in several environments</td>
      </tr>
      <tr>
        <td>Supports Hermes bytecode</td>
        <td>Uses its own execution and compilation strategies</td>
      </tr>
      <tr>
        <td>Commonly integrated as the default engine in modern React Native</td>
        <td>Can be used in React Native configurations that select JSC</td>
      </tr>
      <tr>
        <td>Provides Hermes-specific debugging and profiling support</td>
        <td>Uses JSC-specific tooling and diagnostics</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Neither engine is guaranteed to be faster for every workload. Startup time, memory use, application behavior, and build configuration all influence performance.</p>`,
        },
        {
          id: "rn-component-journey",
          q: "Explain the complete journey from writing a React Native component to displaying it on a physical device.",
          a: `<p>When I write a React Native component, the journey is broadly as follows:</p>
<ol>
<li><strong>Write code:</strong> I define components using JSX, props, state, and styles.</li>
<li><strong>Transform code:</strong> Babel transforms supported JavaScript and JSX syntax.</li>
<li><strong>Bundle modules:</strong> Metro resolves imports and creates the JavaScript bundle.</li>
<li><strong>Load the app:</strong> The native Android or iOS application starts the JavaScript runtime and loads the bundle.</li>
<li><strong>Execute React:</strong> React evaluates components and determines the UI based on their state and props.</li>
<li><strong>Render native UI:</strong> React Native's rendering system, including Fabric in modern architectures, coordinates the creation and updates of native views.</li>
<li><strong>Display on screen:</strong> Android or iOS lays out and draws the native views on the device.</li>
</ol>
<p>When state changes, React recalculates the affected UI, and React Native applies the necessary updates to the native interface.</p>`,
        },
        {
          id: "rn-hermes-bytecode",
          q: "What is Hermes bytecode, and how does it affect application startup?",
          a: `<p>Hermes bytecode is a compiled representation of JavaScript that the Hermes engine can execute.</p>
<p>Instead of parsing and compiling all application JavaScript from source at runtime, a release build can package precompiled Hermes bytecode.</p>
<p>Typical flow:</p>
<pre><code>JavaScript / TypeScript
          ↓
     Metro bundler
          ↓
    Hermes compiler
          ↓
     Hermes bytecode
          ↓
     Hermes runtime</code></pre>
<p>This can reduce startup work and improve startup performance.</p>
<p><strong>Important:</strong> TypeScript and JSX are transformed before execution. Bytecode does not eliminate every startup cost; native initialization, module loading, asset loading, and initial rendering also affect launch time.</p>`,
        },
        {
          id: "rn-threads",
          q: "What are the UI thread, JavaScript thread, and background native threads?",
          a: `<p>These threads have different responsibilities.</p>
<ul>
<li><strong>UI thread:</strong> Handles native UI interactions, view updates, and drawing coordination. Android and iOS have their own platform-specific rules for UI work.</li>
<li><strong>JavaScript thread:</strong> Executes application JavaScript, including most React component logic and event handlers.</li>
<li><strong>Background native threads:</strong> Handle suitable work such as networking, image processing, database operations, or other native tasks, depending on the library and implementation.</li>
</ul>
<p>For example, when a user taps a button, the native platform detects the touch, React Native delivers the event to JavaScript, the handler runs, and React processes any resulting state updates. The native UI is updated through the rendering pipeline.</p>
<p><strong>Interview tip:</strong> Do not assume all native work happens on one background thread. Threading depends on the native API, library, and React Native architecture.</p>`,
        },
        {
          id: "rn-js-blocked",
          q: "What happens when the JavaScript thread is blocked for several hundred milliseconds?",
          a: `<p>The application can become noticeably unresponsive because JavaScript work cannot be processed while the thread is blocked.</p>
<p>Possible effects include:</p>
<ul>
<li>Delayed touch handlers and navigation actions.</li>
<li>Frozen JavaScript-driven animations.</li>
<li>Delayed state updates and rendering work.</li>
<li>Delayed processing of network responses and other events.</li>
</ul>

<p><strong>Important:</strong> Native-driven animations may continue even while JavaScript is blocked, depending on how they are implemented.</p>`,
        },
        
{
  id: "rn-react-fabric-shadow-tree-layout",
  q: "How do React rendering, Fabric's Shadow Tree, layout calculation, and native view mounting relate to one another?",
  a: `<ol>
    <li><strong>React Rendering:</strong> React processes components and creates an updated element tree based on props and state.</li>
    <li><strong>Shadow Tree:</strong> Fabric creates and updates a Shadow Tree that represents the UI structure.</li>
    <li><strong>Layout Calculation:</strong> Yoga calculates the size and position of each element using layout properties like Flexbox.</li>
    <li><strong>Native View Mounting:</strong> Fabric uses the calculated layout to create, update, or remove actual native views on the screen.</li>
  </ol>
  <p><strong>In simple words:</strong> React decides what the UI should look like, Fabric manages its structure, Yoga calculates its layout, and Fabric mounts the final UI using native views.</p>`,
}
,
       
        {
          id: "rn-module-vs-component",
          q: "What are native modules and native components, and how are they different?",
          a: `<p>Native modules expose platform functionality or non-UI services to JavaScript.</p>
<p>Examples:</p>
<ul>
<li>Camera access.</li>
<li>Device information.</li>
<li>Native storage APIs.</li>
<li>Custom platform-specific services.</li>
</ul>
<p>Native components expose native UI elements that can be rendered as part of a React Native component tree.</p>
<p>Examples:</p>
<ul>
<li>A custom native map view.</li>
<li>A platform-specific video player.</li>
<li>A native chart component.</li>
</ul>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Native module</th>
        <th>Native component</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Exposes functionality or operations</td>
        <td>Exposes a UI element</td>
      </tr>
      <tr>
        <td>Called through an API</td>
        <td>Rendered in the component tree</td>
      </tr>
      <tr>
        <td>Example: device information module</td>
        <td>Example: custom native map view</td>
      </tr>
    </tbody>
  </table>
</div>
<p>In the New Architecture, TurboModules handle native module integration, while Fabric handles native component rendering.</p>`,
        },
        
{
  id: "rn-how-native-module-exposes-functionality",
  q: "How does a native module expose platform functionality to JavaScript?",
  a: `<p>A native module provides an interface that allows JavaScript to access platform-specific features implemented in native code.</p>
  <ol>
    <li><strong>Define an Interface:</strong> Specify the methods JavaScript can call.</li>
    <li><strong>Codegen:</strong> In the New Architecture, generate native interfaces from the module specification.</li>
    <li><strong>Native Implementation:</strong> Implement those methods using Kotlin/Java for Android or Swift/Objective-C++ for iOS.</li>
    <li><strong>Register the Module:</strong> Make it available to React Native.</li>
    <li><strong>Call from JavaScript:</strong> Use the module's exposed methods in JavaScript or TypeScript.</li>
  </ol>
  <p><strong>In simple words:</strong> A native module allows JavaScript to access platform-specific functionality like Bluetooth, camera, and device information through native code.</p>`,
}
,
        
{
  id: "rn-internal-native-api-call",
  q: "What happens internally when JavaScript calls a native API such as geolocation or camera access?",
  a: `<ol>
    <li><strong>JavaScript Call:</strong> JavaScript calls a method exposed by a native module.</li>
    <li><strong>Native Communication:</strong> React Native passes the request to the native Android or iOS implementation through the module system.</li>
    <li><strong>Native Execution:</strong> Native code checks permissions and accesses the device feature, such as GPS or camera.</li>
    <li><strong>Return Result:</strong> The native module sends the result or error back to JavaScript, usually through a Promise or callback.</li>
  </ol>
  <p><strong>In simple words:</strong> JavaScript makes a request, native code performs the actual device operation, and the result is returned to JavaScript.</p>`,
},
       
{
  id: "rn-debug-release-build-crashes",
  q: "How would you debug a React Native application that works in development but crashes or freezes in a release build?",
  a: `<p>I would first reproduce the issue in a release build and check crash logs to identify whether it is caused by JavaScript, native code, or configuration. Then I would isolate the problem, fix it, and test the updated release build on a real device.</p>
  <ol>
    <li><strong>Reproduce the Issue:</strong> Test the release build on a real device.</li>
    <li><strong>Check Crash Logs:</strong> Use Android Logcat for Android and Xcode crash reports for iOS.</li>
    <li><strong>Check JavaScript Errors:</strong> Look for unhandled errors, missing environment variables, and production configuration issues.</li>
    <li><strong>Check Native Dependencies:</strong> Verify native modules, permissions, Gradle, and CocoaPods configuration.</li>
    <li><strong>Check Performance:</strong> Look for heavy JavaScript tasks, memory issues, and slow rendering.</li>
    <li><strong>Verify the Fix:</strong> Create another release build and test it on the affected devices.</li>
  </ol>`,
}
,
       
        {
          id: "rn-android-vs-rn",
          q: "What is the difference between Android native development and React Native development?",
          a: `<p>Native Android development uses Android-specific technologies such as Kotlin or Java to build an application directly for Android.</p>
<p>React Native development uses JavaScript or TypeScript and React to build mobile interfaces that render using native platform UI components.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Native Android</th>
        <th>React Native</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Primarily Kotlin or Java</td>
        <td>Primarily JavaScript or TypeScript</td>
      </tr>
      <tr>
        <td>Android-specific UI and APIs</td>
        <td>Shared React components and JavaScript logic</td>
      </tr>
      <tr>
        <td>Android-specific implementation</td>
        <td>Can share much of the code with iOS</td>
      </tr>
      <tr>
        <td>Direct access to Android APIs</td>
        <td>Native APIs accessed through libraries or native modules</td>
      </tr>
      <tr>
        <td>Android-only codebase in typical projects</td>
        <td>Shared cross-platform codebase</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Example: In a React Native app, I can create a booking screen with React components. If I need a custom Android SDK that has no suitable React Native library, I may need to integrate it using Kotlin or Java.</p>`,
        },
        
        {
          id: "rn-activity-lifecycle",
          q: "What is the Android Activity lifecycle?",
          a: `<p>The Activity lifecycle describes the states an Android Activity moves through as it is created, becomes visible, interacts with the user, moves to the background, and is eventually destroyed.</p>
<p>The lifecycle is important in React Native because the Android Activity hosts the React Native application and participates in events such as foreground/background transitions.</p>
<p>A simplified lifecycle:</p>
<pre><code>onCreate()
    ↓
onStart()
    ↓
onResume()
    ↓
 Activity running
    ↓
onPause()
    ↓
onStop()
    ↓
onDestroy()</code></pre>
<p>The exact sequence depends on what happens to the Activity. For example, an Activity can pause and resume without being destroyed.</p>
<p><strong>Real-world example:</strong> When a permission dialog, another Activity, or certain system UI interactions appear, the current Activity may receive lifecycle callbacks.</p>`,
        },
        {
          id: "rn-lifecycle-callbacks",
          q: "What are onCreate(), onStart(), onResume(), onPause(), onStop(), and onDestroy()?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Method</th>
        <th>Purpose</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>onCreate()</code></th>
        <td>Initializes the Activity and its initial state.</td>
      </tr>
      <tr>
        <th><code>onStart()</code></th>
        <td>The Activity becomes visible.</td>
      </tr>
      <tr>
        <th><code>onResume()</code></th>
        <td>The Activity enters the foreground interactive state.</td>
      </tr>
      <tr>
        <th><code>onPause()</code></th>
        <td>The Activity loses its fully interactive state.</td>
      </tr>
      <tr>
        <th><code>onStop()</code></th>
        <td>The Activity is no longer visible.</td>
      </tr>
      <tr>
        <th><code>onDestroy()</code></th>
        <td>The Activity is being destroyed.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>In React Native, Android-specific initialization and lifecycle integration may be handled in the native application code, while JavaScript can observe app lifecycle changes through <code>AppState</code>.</p>
<p><strong>Important:</strong> <code>onDestroy()</code> is not guaranteed to run when Android kills an app process. Critical state should be persisted when appropriate rather than relying on destruction callbacks.</p>`,
        },
        {
          id: "rn-activity-fragment",
          q: "What is the difference between an Activity and a Fragment?",
          a: `<p>An Activity is an Android application component that provides a window and a lifecycle for a user-facing interaction.</p>
<p>A Fragment is a reusable portion of UI and behavior hosted inside an Activity or another supported fragment container.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Activity</th>
        <th>Fragment</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Represents a major Android component</td>
        <td>Represents a reusable part of a UI</td>
      </tr>
      <tr>
        <td>Has its own lifecycle</td>
        <td>Has a lifecycle associated with its host</td>
      </tr>
      <tr>
        <td>Can own the app window</td>
        <td>Usually renders inside its host's UI</td>
      </tr>
      <tr>
        <td>Declared as an application component in the manifest when applicable</td>
        <td>Typically managed by a FragmentManager</td>
      </tr>
    </tbody>
  </table>
</div>
<p>React Native applications commonly use an Android Activity to host the React Native view hierarchy. Some libraries and specialized applications may also use Fragments.</p>`,
        },
        
       
       
        {
          id: "rn-android-permissions",
          q: "What is the difference between Android permissions declared in the manifest and permissions requested at runtime?",
          a: `<p>Some permissions are declared in <code>AndroidManifest.xml</code>, while dangerous permissions generally also require a runtime request on supported Android versions.</p>
<p>For example, camera access commonly requires both:</p>
<ol>
<li>Declaring <code>android.permission.CAMERA</code> in the manifest.</li>
<li>Requesting permission from the user at runtime before accessing the camera.</li>
</ol>
<pre><code>&lt;uses-permission
    android:name="android.permission.CAMERA" /&gt;</code></pre>
<p>In React Native, a permissions library or native module can handle the runtime request.</p>
<p><strong>Important:</strong> Declaring a permission does not mean the user has granted it. The app must handle denial, permanent denial, and permission revocation appropriately.</p>`,
        },
        {
          id: "rn-intents",
          q: "What are Android intents, intent filters, and deep-link configuration?",
          a: `<p>An Intent is a message used to request an action from another Android component or application.</p>
<p>An intent filter declares the types of intents a component can handle.</p>
<p>Deep links use these mechanisms to open a specific screen when a matching URL is received.</p>
<p>Example:</p>
      <pre><code>&lt;intent-filter&gt;
    &lt;action android:name="android.intent.action.VIEW" /&gt;

    &lt;category android:name="android.intent.category.DEFAULT" /&gt;
    &lt;category android:name="android.intent.category.BROWSABLE" /&gt;

    &lt;data
        android:scheme="https"
        android:host="example.com"
        android:pathPrefix="/products" /&gt;
&lt;/intent-filter&gt;</code></pre>
<p>React Navigation can then map a matching URL to a screen and extract route parameters.</p>
<p><strong>Interview tip:</strong> A custom URL scheme and a verified HTTPS Android App Link are different configurations. Verified App Links also require the appropriate website association.</p>`,
        },
       
        {
          id: "rn-android-build-failure",
          q: "How would you troubleshoot a React Native Android build failure caused by Gradle, CMake, the NDK, or a missing native dependency?",
          a: `<p>I first identify the exact failure stage instead of immediately deleting caches or changing dependency versions.</p>
<p>My troubleshooting process:</p>
<ol>
<li><strong>Read the first meaningful error.</strong> The final Gradle failure may be only a consequence of an earlier issue.</li>
<li><strong>Check the build environment.</strong> Verify the required Java version, Gradle wrapper, Android Gradle Plugin, SDK, NDK, and CMake versions.</li>
<li><strong>Verify dependencies.</strong> Check that <code>node_modules</code> is installed and that required React Native Gradle plugin files exist.</li>
<li><strong>Inspect native dependency configuration.</strong> Review autolinking, <code>settings.gradle</code>, <code>build.gradle</code>, and native module compatibility.</li>
<li><strong>Check CMake and NDK errors.</strong> Look for missing headers, incorrect paths, ABI issues, and incompatible native libraries.</li>
<li><strong>Clean and rebuild selectively.</strong> Remove generated build artifacts when appropriate, then rebuild.</li>
<li><strong>Reproduce on a clean checkout or CI environment.</strong> This helps identify undeclared local dependencies and environment-specific failures.</li>
</ol>
<p>Useful commands:</p>
<pre><code># Install JavaScript dependencies
npm install

# Run a clean Android build
cd android
./gradlew clean
./gradlew assembleDebug --stacktrace</code></pre>
`,
        },
     
      
        {
          id: "rn-ios-lifecycle",
          q: "What is the iOS application lifecycle, and what role do app and scene delegates play?",
          a: `<p>The iOS application lifecycle describes how an app transitions between launching, becoming active, moving into the background, and eventually being terminated.</p>
<ul>
<li><strong>AppDelegate:</strong> Handles application-level events and setup.</li>
<li><strong>SceneDelegate:</strong> In scene-based applications, handles lifecycle and UI-window management for an individual scene.</li>
</ul>
`,
        },
        {
          id: "rn-ios-background",
          q: "What is the difference between an iOS app entering the background and being suspended?",
          a: `<ul>
<li><strong>Background:</strong> The app is no longer the active foreground app, but it may still execute some work that iOS permits.</li>
<li><strong>Suspended:</strong> The app remains in memory but generally does not execute code.</li>
<li><strong>Terminated:</strong> The app process has ended and must start again when launched.</li>
</ul>
<p>iOS controls background execution and may suspend or terminate an app to manage resources.</p>`,
        },
      
        {
          id: "rn-info-plist",
          q: "What is the role of Info.plist?",
          a: `<p><code>Info.plist</code> contains configuration metadata used by iOS and the application.</p>
<p>Common entries include:</p>
<ul>
<li>Bundle-related configuration and display name.</li>
<li>Privacy permission descriptions.</li>
<li>URL schemes.</li>
<li>Supported orientations.</li>
<li>Certain app capabilities and launch-related settings.</li>
</ul>
<p>For example:</p>
<pre><code>&lt;key&gt;NSCameraUsageDescription&lt;/key&gt;
&lt;string&gt;Camera access is needed to capture photos.&lt;/string&gt;

&lt;key&gt;NSLocationWhenInUseUsageDescription&lt;/key&gt;
&lt;string&gt;Location is used to find nearby services.&lt;/string&gt;</code></pre>
<p>When an app requests protected resources, iOS uses the relevant privacy description to explain why the permission is needed.</p>
<p><strong>Important:</strong> Adding a privacy string does not itself grant permission. The app must request authorization through the appropriate API.</p>`,
        },
        {
          id: "rn-xcode",
          q: "What are Xcode, an Xcode project, and an Xcode workspace?",
          a: `<ul>
<li><strong>Xcode:</strong> Apple's IDE for building, testing, debugging, archiving, and distributing Apple-platform applications.</li>
<li><strong>Xcode project (<code>.xcodeproj</code>):</strong> Contains project settings, targets, build configurations, and file references.</li>
<li><strong>Xcode workspace (<code>.xcworkspace</code>):</strong> Can group multiple projects and dependencies into one workspace.</li>
</ul>
<p>React Native projects using CocoaPods commonly open the workspace because it includes the app project and the Pods project.</p>
<p><strong>Interview tip:</strong> For a CocoaPods-based React Native iOS app, open the <code>.xcworkspace</code> in Xcode rather than only the <code>.xcodeproj</code>.</p>`,
        },
        
{
  id: "rn-what-is-cocoapods",
  q: "What is CocoaPods, and why does React Native use it?",
  a: `<p><strong>CocoaPods</strong> is a dependency manager used in iOS projects to install and manage native libraries.</p>
  <p>React Native uses CocoaPods to integrate native iOS dependencies required by React Native and third-party libraries.</p>
  <p><strong>Example:</strong></p>
  <pre><code>cd ios
pod install</code></pre>
  <p>This command installs the iOS dependencies defined in the project's <code>Podfile</code>.</p>`,
}
,
        {
          id: "rn-podfile",
          q: "What are Podfile, Podfile.lock, and .xcworkspace?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>File</th>
        <th>Purpose</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>Podfile</code></th>
        <td>Declares native dependencies and CocoaPods configuration.</td>
      </tr>
      <tr>
        <th><code>Podfile.lock</code></th>
        <td>Records the resolved pod versions for reproducible installs.</td>
      </tr>
      <tr>
        <th><code>.xcworkspace</code></th>
        <td>Workspace containing the app project and the integrated Pods project.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>For a React Native app, the Podfile often includes React Native's pod configuration and autolinking setup.</p>
<p><strong>Important:</strong> Commit <code>Podfile.lock</code> for an application so team members and CI can use consistent resolved pod versions. Do not manually edit the lockfile to fix a dependency problem.</p>`,
        },
        {
          id: "rn-pod-install",
          q: "What happens when you execute pod install?",
          a: `<p>When I run <code>pod install</code>, CocoaPods generally:</p>
<ol>
<li>Reads the Podfile.</li>
<li>Resolves dependencies and compatible versions.</li>
<li>Downloads dependencies when needed.</li>
<li>Generates or updates the Pods project and supporting integration files.</li>
<li>Updates <code>Podfile.lock</code> when the resolved dependency graph changes.</li>
<li>Integrates the dependencies into the Xcode workspace.</li>
</ol>
<p>In React Native, the command may also run pod scripts that discover and configure native modules.</p>
<p><strong>Interview tip:</strong> <code>pod install</code> aims to honor the existing lockfile. <code>pod update</code> is intended to update selected or broader dependency versions and can introduce version changes.</p>`,
        },
        {
          id: "rn-static-dynamic",
          q: "What is the difference between a framework, a static library, and a dynamic framework?",
          a: `<p>These are ways to package and distribute native code.</p>
<ul>
<li><strong>Static library:</strong> Its compiled code is linked into the application binary during the build.</li>
<li><strong>Framework:</strong> An Apple-platform bundle that can package code, headers, resources, and related metadata.</li>
<li><strong>Dynamic framework:</strong> A framework whose compiled code is loaded dynamically at runtime.</li>
</ul>
<p>A framework can be static or dynamic, so these terms are not mutually exclusive.</p>
<p>In React Native projects, native SDKs and Pods can use different linking models depending on their configuration.</p>
<p><strong>Interview tip:</strong> Static linking incorporates code into the final binary, while dynamic linking loads a separate shared binary at runtime. Both have implications for app size, dependency integration, and runtime loading.</p>`,
        },
        {
          id: "rn-xcframework",
          q: "What is an XCFramework, and why might a native SDK distribute one?",
          a: `<p>An XCFramework is Apple's bundle format for distributing a compiled framework or library across multiple Apple platforms and architectures.</p>
<p>It can contain separate binaries for platforms such as iOS devices and the iOS Simulator, allowing Xcode to select the appropriate binary for the build target.</p>
<p>For example, a payment SDK might distribute:</p>
<pre><code>PaymentSDK.xcframework/
├── ios-arm64/
├── ios-arm64_x86_64-simulator/
└── Info.plist</code></pre>
<p>This is an illustrative structure; the actual slices depend on the SDK.</p>
<p><strong>Interview tip:</strong> XCFrameworks help avoid the problems of manually combining device and simulator binaries. If Xcode reports that no XCFramework slice is available, check the SDK version, supported platforms, and target architecture.</p>`,
        },
        {
          id: "rn-ios-signing",
          q: "What are provisioning profiles, signing certificates, and bundle identifiers?",
          a: `<p>These are key parts of Apple's app identity and code-signing system.</p>
<ul>
<li><strong>Bundle identifier:</strong> Uniquely identifies the app, for example <code>com.company.motorep</code>.</li>
<li><strong>Signing certificate:</strong> Identifies the developer or distribution identity used to sign the app.</li>
<li><strong>Provisioning profile:</strong> Connects an app identifier with permitted signing identities and distribution or device authorization settings.</li>
</ul>
<p>All three work together, depending on the signing and distribution method.</p>
<p><strong>Interview tip:</strong> A bundle identifier mismatch, expired certificate, or incompatible provisioning profile can prevent an app from building, installing, or being distributed.</p>`,
        },
        {
          id: "rn-ios-distribution",
          q: "What is the difference between development signing, ad hoc distribution, TestFlight, and App Store distribution?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Method</th>
        <th>Typical purpose</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Development signing</th>
        <td>Debugging and running the app during development on authorized devices.</td>
      </tr>
      <tr>
        <th>Ad hoc distribution</th>
        <td>Sharing signed builds with registered devices outside the App Store.</td>
      </tr>
      <tr>
        <th>TestFlight</th>
        <td>Distributing beta builds to internal or external testers through Apple's service.</td>
      </tr>
      <tr>
        <th>App Store distribution</th>
        <td>Publishing the app to users through the App Store after Apple's required processing and review.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>TestFlight builds are uploaded through App Store Connect and are generally signed using the appropriate distribution configuration.</p>
<p><strong>Interview tip:</strong> Successfully archiving an app in Xcode does not guarantee that the build is ready for distribution. Signing, entitlements, upload validation, and App Store Connect requirements must also be satisfied.</p>`,
        },
        {
          id: "rn-entitlements",
          q: "What are entitlements, and how do capabilities such as Push Notifications and Sign in with Apple use them?",
          a: `<p>Entitlements are signed permissions or declarations that authorize an app to use certain Apple-platform capabilities.</p>
<p>Examples include:</p>
<ul>
<li>Push Notifications.</li>
<li>Associated Domains.</li>
<li>Sign in with Apple.</li>
<li>Keychain sharing.</li>
<li>Certain background execution capabilities.</li>
</ul>
<p>When enabling a capability, Xcode may update the app's entitlements file and coordinate with the developer account and provisioning profile.</p>
<p>For example, push notifications require the appropriate push entitlement and provisioning configuration, along with APNs setup.</p>
<p><strong>Important:</strong> Enabling a capability in Xcode is only one part of the configuration. The relevant backend, provider credentials, and runtime integration must also be set up.</p>`,
        },
        {
          id: "rn-ios-privacy",
          q: "How do you configure privacy permission strings for location, camera, microphone, and photo-library access?",
          a: `<p>I add the appropriate usage-description keys to <code>Info.plist</code> and request permission through the relevant native API or React Native library.</p>
<p>Common keys include:</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Feature</th>
        <th>Example usage-description key</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Location while in use</th>
        <td><code>NSLocationWhenInUseUsageDescription</code></td>
      </tr>
      <tr>
        <th>Location always and when in use</th>
        <td><code>NSLocationAlwaysAndWhenInUseUsageDescription</code></td>
      </tr>
      <tr>
        <th>Camera</th>
        <td><code>NSCameraUsageDescription</code></td>
      </tr>
      <tr>
        <th>Microphone</th>
        <td><code>NSMicrophoneUsageDescription</code></td>
      </tr>
      <tr>
        <th>Photo library read access</th>
        <td><code>NSPhotoLibraryUsageDescription</code></td>
      </tr>
      <tr>
        <th>Photo library write access</th>
        <td><code>NSPhotoLibraryAddUsageDescription</code></td>
      </tr>
    </tbody>
  </table>
</div>
<p>The exact keys required depend on the APIs being used and the access requested.</p>
<p>Example:</p>
<pre><code>&lt;key&gt;NSCameraUsageDescription&lt;/key&gt;
&lt;string&gt;Camera access lets you upload a profile photo.&lt;/string&gt;</code></pre>
<p><strong>Interview tip:</strong> Explain the real user-facing reason for each permission. Request only the access the feature needs, and handle denial gracefully.</p>`,
        },
        {
          id: "rn-apns",
          q: "What are APNs device tokens, and how does iOS push-notification delivery work?",
          a: `<p>APNs stands for Apple Push Notification service. It is Apple's service for delivering push notifications to Apple devices.</p>
<p>A typical push-notification flow is:</p>
<ol>
<li>The app requests notification authorization when appropriate.</li>
<li>The app registers with APNs and receives a device token.</li>
<li>The app sends the token to its backend, usually associated with the relevant user or installation.</li>
<li>The backend sends a notification request to APNs using its authentication credentials.</li>
<li>APNs attempts to deliver the notification to the device.</li>
<li>The app handles notification interactions, foreground presentation, or navigation when the user taps the notification.</li>
</ol>
<pre><code>React Native app
       ↓
  APNs registration
       ↓
 Device token → App backend
                    ↓
              APNs request
                    ↓
                iOS device</code></pre>
<p>When using Firebase Cloud Messaging, FCM can provide an additional layer for managing and sending notifications while using APNs for delivery to iOS devices.</p>
<p><strong>Important:</strong> A device token is not the same as an FCM registration token. The exact token-handling flow depends on the notification provider and SDK.</p>`,
        },
        {
          id: "rn-ios-crashes",
          q: "How do you diagnose iOS crashes using Xcode logs, crash reports, and symbolication?",
          a: `<p>I reproduce the crash, collect the logs, and determine whether the failure originates from JavaScript, native iOS code, or a dependency.</p>
<p>My approach:</p>
<ol>
<li><strong>Reproduce the issue:</strong> Run the app on a simulator or physical device.</li>
<li><strong>Inspect Xcode logs:</strong> Look for exceptions, failed assertions, permission problems, and native stack traces.</li>
<li><strong>Check crash reports:</strong> Review reports from Xcode, device logs, or App Store Connect where available.</li>
<li><strong>Symbolicate the crash:</strong> Use the matching debug symbols, especially the correct dSYM, to translate memory addresses into meaningful function and method names.</li>
<li><strong>Inspect native dependencies:</strong> Check CocoaPods integration, initialization code, SDK compatibility, and recent changes.</li>
<li><strong>Reproduce the fix:</strong> Build and test the corrected release configuration.</li>
</ol>
<p><strong>Interview tip:</strong> A JavaScript exception and a native crash are different failure types. Native crashes may terminate the process before JavaScript can handle the error.</p>`,
        },
        {
          id: "rn-cocoapods-failure",
          q: "How would you troubleshoot a CocoaPods failure or an Xcode compilation error caused by a native dependency?",
          a: `<p>I start with the first meaningful error in the build log and identify which dependency or build phase is failing.</p>
<p>My debugging process:</p>
<ol>
<li>Check the React Native version and the dependency's compatibility.</li>
<li>Verify the Xcode version, CocoaPods version, deployment target, and required compiler settings.</li>
<li>Inspect the Podfile and the dependency's installation instructions.</li>
<li>Run <code>pod install</code> and check whether the required pods and generated project files are present.</li>
<li>Read the actual compiler error to distinguish missing headers, incompatible APIs, unsupported architectures, and compiler-standard issues.</li>
<li>Apply the smallest supported fix and rebuild.</li>
</ol>
<p>Useful commands:</p>
<pre><code>cd ios

pod install

# If generated build artifacts need cleaning:
rm -rf build

# Then reopen the workspace and build in Xcode.</code></pre>
<p>If the problem is a missing XCFramework slice, I verify that the vendor SDK supports the platform and architecture. If it is a C++ compilation issue, I check the dependency's documented compiler requirements rather than blindly changing the global compiler standard.</p>
<p><strong>Interview tip:</strong> Avoid deleting <code>Podfile.lock</code> or reinstalling every dependency as the first step. That can change resolved versions and introduce additional problems.</p>`,
        },
        {
          id: "rn-ios-launch-crash",
          q: "What would you check if an iOS application builds successfully but crashes immediately after launch?",
          a: `<p>A successful build confirms that compilation and linking completed; it does not guarantee that the app will initialize successfully at runtime.</p>
<p>I would check the following:</p>
<ul>
<li><strong>Native crash logs:</strong> Look for exceptions, failed assertions, and crashes in <code>AppDelegate</code> or SDK initialization.</li>
<li><strong>JavaScript startup:</strong> Check for startup exceptions, missing bundled assets, and incorrect production configuration.</li>
<li><strong>Native dependencies:</strong> Verify that required SDKs and native modules are compatible with the current React Native and Xcode versions.</li>
<li><strong>Signing and entitlements:</strong> Confirm the installed build has the expected configuration and capabilities.</li>
<li><strong>Permissions and initialization:</strong> Check whether a native SDK is accessing a protected resource or initializing incorrectly.</li>
<li><strong>Release-only differences:</strong> Verify environment variables, bundled JavaScript, Hermes configuration, and build settings.</li>
<li><strong>Recent changes:</strong> Compare the last known working build with the failing build to isolate the cause.</li>
</ul>
<p>I would first reproduce the crash on a physical device, collect the crash report, identify the failing native or JavaScript operation, and then verify the fix in the same release configuration.</p>
<p><strong>Interview-ready answer:</strong> “I don't assume that a successful archive means the app is healthy. I inspect launch-time logs, isolate the failing initialization step, verify native dependency and release configuration, and retest the fix on a real device.”</p>`,
        },
       
{
  id: "rn-common-performance-issues",
  q: "What are the most common causes of poor performance in React Native?",
  a: `<p>Poor performance in React Native usually happens when the JavaScript thread, UI thread, or rendering process is overloaded.</p>
  <p><strong>Common Causes:</strong></p>
  <ol>
    <li><strong>Unnecessary Re-renders:</strong> Components re-render frequently due to improper state management or changing props.</li>
    <li><strong>Heavy JavaScript Operations:</strong> Large calculations or complex logic block the JavaScript thread.</li>
    <li><strong>Large Lists:</strong> Rendering too many items at once without optimization causes slow scrolling.</li>
    <li><strong>Large Images:</strong> Unoptimized images consume more memory and take longer to load.</li>
    <li><strong>Excessive API Calls:</strong> Too many network requests can slow down the app.</li>
    <li><strong>Memory Leaks:</strong> Unremoved event listeners, timers, or subscriptions can consume memory over time.</li>
    <li><strong>Heavy Animations:</strong> Animations running on the JavaScript thread can cause lag and dropped frames.</li>
    <li><strong>Large Bundle Size:</strong> Too much JavaScript code and unnecessary dependencies can increase app startup time.</li>
  </ol>
  <p><strong>In simple words:</strong> Poor performance happens when the app does too much work, uses too many resources, or updates the UI unnecessarily.</p>`,
}
,
      
        {
          id: "rn-find-bottleneck",
          q: "How do you identify whether a performance issue is caused by JavaScript, layout, rendering, or native code?",
          a: `<p>I reproduce the problem and profile the app using the appropriate tools.</p>
<ul>
<li><strong>JavaScript:</strong> Use React Profiler and Hermes profiling tools to find expensive functions and repeated renders.</li>
<li><strong>Layout/rendering:</strong> Inspect frame drops, complex view hierarchies, image work, and platform rendering traces.</li>
<li><strong>Native code:</strong> Use Android Studio Profiler, Android system tracing, Xcode Instruments, and crash or performance logs.</li>
<li><strong>Network:</strong> Inspect request frequency, response times, payload size, and repeated calls.</li>
</ul>
<p>I also compare a release build against development behavior because development tooling and checks can distort performance measurements.</p>
<p><strong>Interview tip:</strong> Don't assume every dropped frame is caused by JavaScript. The JS thread can be idle while native rendering is still expensive.</p>`,
        },
       
{
  id: "rn-react-devtools-profiler",
  q: "How do you use React DevTools and the React Profiler to identify unnecessary renders?",
  a: `<p><strong>React DevTools</strong> helps inspect component behavior, while the <strong>Profiler</strong> helps identify which components are re-rendering and how much time they take.</p>
  <p><strong>Steps:</strong></p>
  <ol>
    <li><strong>Open React DevTools:</strong> Connect it to the running React Native app and inspect the component tree and props.</li>
    <li><strong>Start Profiling:</strong> Open the Profiler tab and start recording.</li>
    <li><strong>Perform Actions:</strong> Navigate screens, update state, or interact with components.</li>
    <li><strong>Analyze Renders:</strong> Check which components rendered, how frequently they rendered, and how long each render took.</li>
    <li><strong>Find Unnecessary Renders:</strong> Look for components re-rendering even when their props or state have not meaningfully changed.</li>
    <li><strong>Optimize Components:</strong> Use <code>React.memo</code>, <code>useMemo</code>, and <code>useCallback</code> where appropriate to reduce unnecessary re-renders.</li>
  </ol>
  <p><strong>In simple words:</strong> React Profiler helps us find which components are rendering unnecessarily so we can optimize them and improve app performance.</p>`,
}
,
        {
          id: "rn-dev-release-perf",
          q: "What is the difference between development performance and release-build performance?",
          a: `<p>Development builds often include debugging support, development warnings, extra checks, and other instrumentation. These can make the app slower than a release build.</p>
<p>Release builds typically use optimized application bundles and production configuration.</p>
<p>However, release builds may also reveal problems that are hidden during development, such as incorrect environment variables, missing assets, or release-only native configuration issues.</p>
<p><strong>Interview tip:</strong> I use development tools to diagnose issues, but validate performance targets using representative release builds on real devices.</p>`,
        },
    
        {
          id: "rn-flatlist-thousands",
          q: "How do you optimize FlatList for thousands of records?",
          a: `<p><code>FlatList</code> virtualizes list items, so it doesn't render every record simultaneously. I optimize the list and its row components together.</p>
<p>My approach includes:</p>
<ul>
<li>Use stable, unique keys.</li>
<li>Keep <code>renderItem</code> and item props stable when useful.</li>
<li>Memoize expensive row components.</li>
<li>Provide <code>getItemLayout</code> for fixed-size rows.</li>
<li>Tune rendering batch and window settings based on testing.</li>
<li>Optimize images and avoid expensive calculations inside rows.</li>
<li>Use pagination if fetching the complete dataset is unnecessary.</li>
</ul>
<pre><code>&lt;FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={(item) =&gt; item.id}
  initialNumToRender={10}
  windowSize={7}
/&gt;</code></pre>
<p>These values are starting points, not universal recommendations. The correct settings depend on item complexity, device performance, and scrolling behavior.</p>`,
        },
        {
          id: "rn-flatlist-window",
          q: "What are initialNumToRender, maxToRenderPerBatch, windowSize, updateCellsBatchingPeriod, and removeClippedSubviews?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Property</th>
        <th>Purpose</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th><code>initialNumToRender</code></th>
        <td>Number of items rendered initially.</td>
      </tr>
      <tr>
        <th><code>maxToRenderPerBatch</code></th>
        <td>Maximum number of items rendered in a batch.</td>
      </tr>
      <tr>
        <th><code>windowSize</code></th>
        <td>Approximate number of viewport heights kept in the rendering window.</td>
      </tr>
      <tr>
        <th><code>updateCellsBatchingPeriod</code></th>
        <td>Time interval, in milliseconds, between scheduled cell-rendering batches.</td>
      </tr>
      <tr>
        <th><code>removeClippedSubviews</code></th>
        <td>Detaches offscreen views from their native backing hierarchy in supported circumstances.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Trade-offs matter:</p>
<ul>
<li>Larger batches can reduce blank areas during fast scrolling but consume more JS time.</li>
<li>Larger windows can improve scrolling continuity but increase memory usage.</li>
<li>Smaller initial batches can improve startup but may leave blank space while scrolling.</li>
<li><code>removeClippedSubviews</code> can improve performance in some cases but may cause visual issues with certain layouts or animations.</li>
</ul>
<p><strong>Interview tip:</strong> Tune these settings using real-device profiling rather than copying fixed values from another project.</p>`,
        },
        {
          id: "rn-flexbox-web",
          q: "How does Flexbox work in React Native, and how does it differ from web CSS?",
          a: `<p>Flexbox is a layout system that arranges components along a main axis and a cross axis. It helps create flexible layouts that adapt to different screen sizes.</p>
<p>Important properties include <code>flexDirection</code>, <code>justifyContent</code>, <code>alignItems</code>, <code>flexWrap</code>, and <code>gap</code>.</p>
<pre><code>&lt;View
  style={{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }}
&gt;
  &lt;Text&gt;Left&lt;/Text&gt;
  &lt;Text&gt;Right&lt;/Text&gt;
&lt;/View&gt;</code></pre>
<p>Differences from web CSS:</p>
<ul>
<li>React Native uses <code>column</code> as the default <code>flexDirection</code>; web Flexbox defaults to <code>row</code>.</li>
<li>React Native's <code>alignContent</code> and other Flexbox properties follow its own layout implementation, powered by Yoga.</li>
<li>React Native styles are JavaScript objects, so properties use camelCase, such as <code>justifyContent</code>.</li>
<li>Values such as padding and margin are generally numbers representing density-independent pixels (dp), rather than CSS strings like <code>"16px"</code>.</li>
</ul>`,
        },
        {
          id: "rn-flex-grow",
          q: "What are flex, flexGrow, flexShrink, and flexBasis?",
          a: `<p>These properties control how a component occupies space inside a flex container.</p>
<ul>
<li><strong>flex</strong> — shorthand for flexible sizing; in React Native, a positive value commonly makes a component grow to fill available space.</li>
<li><strong>flexGrow</strong> — determines how a component shares extra space.</li>
<li><strong>flexShrink</strong> — determines how a component shrinks when space is insufficient.</li>
<li><strong>flexBasis</strong> — sets the initial main-axis size before growing or shrinking.</li>
</ul>
<pre><code>&lt;View style={{ flex: 1, flexDirection: 'column' }}&gt;
  &lt;View style={{ flex: 1, backgroundColor: 'red' }} /&gt;
  &lt;View style={{ flex: 2, backgroundColor: 'blue' }} /&gt;
&lt;/View&gt;</code></pre>
<p>Here, the first child takes roughly one-third of the available height, and the second takes roughly two-thirds, assuming there are no other sizing constraints.</p>
<p><strong>Interview tip:</strong> <code>flex: 1</code> is commonly used to make a screen or container occupy all available space.</p>`,
        },
        {
          id: "rn-flex-column",
          q: "Why does React Native generally use flexDirection: 'column' by default?",
          a: `<p>Mobile interfaces are usually organized vertically: headers at the top, content in the middle, and navigation or actions near the bottom.</p>
<p>Therefore, React Native defaults to a column layout, which makes vertically stacked interfaces natural to build.</p>
<pre><code>&lt;View style={{ flexDirection: 'column' }}&gt;
  &lt;Text&gt;Header&lt;/Text&gt;
  &lt;Text&gt;Content&lt;/Text&gt;
  &lt;Text&gt;Footer&lt;/Text&gt;
&lt;/View&gt;</code></pre>
<p>On the web, Flexbox defaults to <code>row</code>, which is more suitable for horizontally arranged layouts in many web designs.</p>`,
        },

        {
          id: "rn-responsive-ui-different-screens",
          q: "How do you make a UI responsive across different screen sizes and pixel densities?",
          a: `<p>I use flexible layouts and React Native's built-in APIs to make the UI look consistent across different devices.</p>
          <p><strong>Key Points:</strong></p>
          <ol>
            <li><strong>Flexbox:</strong> Use <code>flex</code>, <code>flexDirection</code>, <code>justifyContent</code>, and <code>alignItems</code> to create flexible layouts.</li>
            <li><strong>Dimensions:</strong> Use <code>useWindowDimensions()</code> to get screen width and height and adjust layouts dynamically.</li>
            <li><strong>Percentage Values:</strong> Use percentage-based widths and heights instead of fixed values wherever possible.</li>
            <li><strong>PixelRatio:</strong> Use <code>PixelRatio</code> to handle different screen densities and convert between logical units (DP) and physical pixels when needed.</li>
            <li><strong>Responsive Fonts and Spacing:</strong> Adjust font sizes, margins, and padding based on screen size when necessary.</li>
            <li><strong>Safe Area:</strong> Use <code>react-native-safe-area-context</code> to prevent content from overlapping with notches and system UI.</li>
            <li><strong>Testing:</strong> Test the UI on different screen sizes, resolutions, and orientations.</li>
          </ol>
          <p><strong>In simple words:</strong> Use flexible layouts, screen dimensions, and proper spacing to make the app look good on different devices.</p>`,
        }
        ,
        
{
  id: "rn-flatlist-vs-flashlist",
  q: "What is the difference between FlatList and FlashList, and when would you choose each?",
  a: `<p><strong>FlatList:</strong></p>
  <ol>
    <li>Built-in list component provided by React Native.</li>
    <li>Uses virtualization to render list items efficiently.</li>
    <li>Suitable for small and medium-sized lists.</li>
    <li>Easy to use and does not require an additional library.</li>
  </ol>
  <p><strong>FlashList:</strong></p>
  <ol>
    <li>List component provided by Shopify.</li>
    <li>Uses cell recycling to improve list performance.</li>
    <li>Designed to handle large lists and complex scrolling screens efficiently.</li>
    <li>Requires installing an additional library.</li>
  </ol>
  <p><strong>When to use:</strong></p>
  <ul>
    <li><strong>FlatList:</strong> When building normal lists with a moderate number of items.</li>
    <li><strong>FlashList:</strong> When handling large lists where smooth scrolling and better performance are important.</li>
  </ul>
  <p><strong>In simple words:</strong> FlatList is the standard React Native list, while FlashList uses cell recycling to improve performance, especially with large lists.</p>`,
}
,
        {
          id: "rn-virtualization",
          q: "What is list virtualization, and how does it reduce memory and rendering costs?",
          a: `<p>List virtualization means rendering only the items needed around the visible viewport rather than mounting every item in the dataset.</p>
<p>For example, a list containing 5,000 records may have only a subset of its rows mounted at a given time.</p>
<p>Benefits include:</p>
<ul>
<li>Lower memory usage.</li>
<li>Less initial rendering work.</li>
<li>Fewer mounted native views.</li>
<li>More manageable scrolling performance.</li>
</ul>
<p><code>FlatList</code> implements virtualization and progressively renders items around the viewport.</p>
<p><strong>Important:</strong> Virtualization does not mean the entire dataset is automatically fetched in pages. Data fetching and UI virtualization are separate concerns.</p>`,
        },
        {
          id: "rn-get-item-layout",
          q: "What is getItemLayout, and when can it improve list performance?",
          a: `<p><code>getItemLayout</code> tells <code>FlatList</code> the dimensions and offsets of items when their layout is known in advance.</p>
<p>This can avoid measuring each item dynamically and improve operations such as scrolling to a particular index.</p>
<pre><code>const ITEM_HEIGHT = 72;

&lt;FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={(item) =&gt; item.id}
  getItemLayout={(_, index) =&gt; ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
/&gt;</code></pre>
<p>This example assumes every item is exactly 72 dp high and there are no additional separators to account for.</p>
<p><strong>Interview tip:</strong> Don't use fixed layout calculations for rows with variable heights unless you can calculate their actual dimensions correctly.</p>`,
        },
        {
          id: "rn-one-item-rerender",
          q: "How do you prevent unnecessary re-renders in a list when only one item changes?",
          a: `<p>I keep item state and props as localized as possible and make sure unchanged items retain their references.</p>
<p>For example, instead of recreating every item object when one item changes, I update only the matching item.</p>
<pre><code>setItems((previous) =&gt;
  previous.map((item) =&gt;
    item.id === changedId
      ? { ...item, selected: true }
      : item
  )
);</code></pre>
<p>Then I can use a memoized row component:</p>
<pre><code>const ListItem = React.memo(function ListItem({ item }) {
  return &lt;Text&gt;{item.name}&lt;/Text&gt;;
});</code></pre>
<p>Unchanged items retain their object references, allowing memoized rows to skip rendering when their other relevant props are also stable.</p>
<p><strong>Important:</strong> If a <code>FlatList</code> depends on external state, such as selection stored outside its data array, make that dependency explicit through the appropriate props or <code>extraData</code>.</p>`,
        },
        {
          id: "rn-image-memory",
          q: "How do you optimize image loading, resizing, caching, and memory consumption?",
          a: `<p>Images can consume significant memory, particularly when the source resolution is much larger than the displayed size.</p>
<p>I focus on:</p>
<ul>
<li>Requesting appropriately sized images from the server.</li>
<li>Using compressed formats appropriate to the content.</li>
<li>Avoiding unnecessary image decoding and resizing.</li>
<li>Using caching where supported by the image-loading library.</li>
<li>Showing placeholders while images load.</li>
<li>Releasing unused references and avoiding huge image collections in memory.</li>
<li>Testing scrolling with many images on lower-memory devices.</li>
</ul>
<p>For production apps, libraries such as Expo Image or other suitable image-loading solutions can provide caching and additional image features.</p>
<p><strong>Interview tip:</strong> Reducing the dimensions and file size of the source image often matters more than adding memoization around the component displaying it.</p>`,
        },
        {
          id: "rn-memory-leak-causes",
          q: "What causes memory leaks in React Native, and how do you investigate them?",
          a: `<p>A memory leak occurs when memory remains retained even though the application no longer needs it.</p>
<p>Common causes include:</p>
<ul>
<li>Event listeners that are never removed.</li>
<li>Timers that continue running after a screen unmounts.</li>
<li>Subscriptions that remain active.</li>
<li>Retained references to large objects.</li>
<li>Native resources that are not released properly.</li>
</ul>
<p>I reproduce the issue, navigate through the relevant screens repeatedly, and monitor memory with Android Studio Profiler or Xcode Instruments. I then inspect retained objects, subscriptions, and native allocations.</p>
<p><strong>Important:</strong> A memory leak is not always caused by JavaScript. Native modules, images, and other native resources can also retain memory.</p>`,
        },
      
        {
          id: "rn-leak-vs-high-memory",
          q: "What is the difference between a memory leak and high memory usage?",
          a: `<ul>
<li><strong>Memory leak:</strong> Memory that should be released remains retained, often causing usage to grow over time.</li>
<li><strong>High memory usage:</strong> The app currently uses a large amount of memory, which may be legitimate for its workload.</li>
</ul>
<p>For example, a screen displaying several large images may have high memory usage even if the images are released correctly when no longer needed.</p>
<p>To distinguish them, I observe memory over time, repeat the same user journey, and inspect whether memory consistently grows or remains retained after leaving the screen.</p>
<p><strong>Interview tip:</strong> A single high memory reading does not prove a leak. Look for a pattern and inspect retained objects or allocations.</p>`,
        },
        {
          id: "rn-slow-startup",
          q: "How do you detect and fix slow application startup?",
          a: `<p>I measure the time from launch to a useful, interactive screen, then profile the work happening during that interval.</p>
<p>Typical causes include:</p>
<ul>
<li>Large JavaScript bundles.</li>
<li>Too many modules initialized eagerly.</li>
<li>Expensive application initialization.</li>
<li>Blocking synchronous JavaScript.</li>
<li>Large assets or images.</li>
<li>Slow API calls required before the first screen appears.</li>
<li>Heavy native SDK initialization.</li>
</ul>
<p>Possible improvements include lazy loading, reducing unnecessary startup dependencies, optimizing assets, and showing a useful initial UI while nonessential data loads.</p>
<p><strong>Important:</strong> Separate cold-start time from warm-start time, and measure on representative release builds. Avoid delaying the first useful screen for API data that can load afterward.</p>`,
        },
        {
          id: "rn-startup-techniques",
          q: "How do Hermes, inline requires, lazy loading, and bundle-size reduction affect startup performance?",
          a: `<ul>
<li><strong>Hermes:</strong> Supports precompiled bytecode, which can reduce some JavaScript startup work.</li>
<li><strong>Inline requires:</strong> Can defer loading certain modules until they are first needed, when configured appropriately.</li>
<li><strong>Lazy loading:</strong> Delays loading nonessential code or features until needed.</li>
<li><strong>Bundle-size reduction:</strong> Removes unused code and unnecessary dependencies, reducing the amount of code and assets the app must process.</li>
</ul>
<p>For example, a large settings or reporting feature may not need to initialize when the user first opens the Home screen.</p>
<p><strong>Interview tip:</strong> These optimizations are complementary, but they are not guaranteed to improve every app. Measure startup before and after each significant change.</p>`,
        },
        {
          id: "rn-animation-opt",
          q: "How do you optimize animations using native-driven animations or Reanimated worklets?",
          a: `<p>I choose an animation approach that avoids unnecessary work on the JavaScript thread.</p>
<ul>
<li><strong>Native-driven animations:</strong> Suitable for supported animation properties when the animation can be executed by the native animation system.</li>
<li><strong>Reanimated worklets:</strong> Allow supported animation and interaction logic to run on the UI runtime, reducing dependence on JavaScript-thread execution for frame-by-frame updates.</li>
</ul>
<p>Example using the built-in Animated API:</p>
<pre><code>Animated.timing(opacity, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true,
}).start();</code></pre>
<p>The native driver supports only certain properties, such as opacity and transforms; it does not support every layout property.</p>
<p>For complex gestures, shared values, and coordinated animations, Reanimated may be a better fit.</p>`,
        },
        {
          id: "rn-js-vs-ui-animation",
          q: "What is the difference between JavaScript-driven animation and UI-thread animations?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>JavaScript-driven animation</th>
        <th>UI-thread animation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Animation updates depend on JavaScript processing</td>
        <td>Animation updates can proceed independently of ordinary JS-thread work</td>
      </tr>
      <tr>
        <td>Can stutter when JavaScript is busy</td>
        <td>Often remains smooth during JS-thread congestion</td>
      </tr>
      <tr>
        <td>Useful for logic that needs frequent JS updates</td>
        <td>Useful for smooth gestures and continuous visual movement</td>
      </tr>
    </tbody>
  </table>
</div>
<p>If a JavaScript-driven animation calculates every frame and the JS thread becomes blocked, the animation can stutter.</p>
<p>Native-driven animations and Reanimated worklets can keep suitable animations running more smoothly because the animation work is executed outside the ordinary JS event-processing path.</p>
<p><strong>Important:</strong> UI-thread animations still compete with native UI work and rendering. They are not immune to every source of frame drops.</p>`,
        },
        

  {
    id: "rn-layout-performance-impact",
    q: "How can excessive layout calculations, deeply nested views, and unnecessary shadows affect performance?",
    a: `<p>These things increase the work required to calculate layouts and render the UI, which can affect app performance.</p>
    <p><strong>Common Issues:</strong></p>
    <ol>
      <li><strong>Excessive Layout Calculations:</strong> Frequent layout changes force React Native to recalculate the size and position of views, causing UI delays and dropped frames.</li>
      <li><strong>Deeply Nested Views:</strong> Too many nested views increase UI complexity and make layout calculations and rendering more expensive.</li>
      <li><strong>Unnecessary Shadows:</strong> Shadows require additional rendering work, especially when used on many views, which can affect scrolling and animation performance.</li>
    </ol>
    <p><strong>How to Optimize:</strong></p>
    <ul>
      <li>Avoid unnecessary layout updates.</li>
      <li>Keep the view hierarchy simple and flat.</li>
      <li>Use shadows only where needed.</li>
      <li>Avoid unnecessary wrappers and complex styling.</li>
    </ul>`
  },
  {
    id: "rn-reduce-network-traffic",
    q: "How do you reduce unnecessary network traffic, repeated API calls, and expensive data transformations?",
    a: `<p>I use caching, request optimization, and memoization to reduce unnecessary API calls and improve application performance.</p>
    <p><strong>Key Techniques:</strong></p>
    <ol>
      <li><strong>API Caching:</strong> Use TanStack Query or Redux caching to store API responses and avoid repeated requests for the same data.</li>
      <li><strong>Debouncing:</strong> Use debouncing for search inputs so API calls happen only after the user stops typing.</li>
      <li><strong>Pagination:</strong> Fetch data in smaller batches instead of loading the entire dataset at once.</li>
      <li><strong>Request Cancellation:</strong> Cancel unnecessary API requests when a screen unmounts or a new request replaces an old one.</li>
      <li><strong>Memoization:</strong> Use <code>useMemo</code> to avoid repeating expensive data transformations when the input data has not changed.</li>
      <li><strong>Avoid Duplicate Requests:</strong> Use proper <code>useEffect</code> dependencies and query caching to prevent unnecessary API calls.</li>
    </ol>`
  },
  {
    id: "rn-production-performance-monitoring",
    q: "How would you establish a performance budget and measure frame drops, startup time, memory usage, and responsiveness in production?",
    a: `<p>I would first define performance targets for the app and then use monitoring and profiling tools to track them.</p>
    <p><strong>Key Steps:</strong></p>
    <ol>
      <li><strong>Set Performance Budget:</strong> Define acceptable limits for startup time, memory usage, and UI responsiveness.</li>
      <li><strong>Measure Frame Drops:</strong> Use React Native Performance Monitor and native profiling tools to identify dropped frames and slow animations. Aim for smooth rendering at around 60 FPS.</li>
      <li><strong>Measure Startup Time:</strong> Track how long the app takes to launch and display the first screen. Use tools like Firebase Performance Monitoring.</li>
      <li><strong>Monitor Memory Usage:</strong> Use Android Studio Profiler and Xcode Instruments to identify memory leaks and excessive memory consumption.</li>
      <li><strong>Measure Responsiveness:</strong> Monitor slow screen transitions, touch response delays, and long-running JavaScript operations.</li>
      <li><strong>Production Monitoring:</strong> Use Firebase Crashlytics and Performance Monitoring to collect crash reports and performance data from real users.</li>
    </ol>
    <p><strong>In simple words:</strong> Set performance targets, measure the app regularly, and monitor real-user data to identify and fix performance problems.</p>`
  }

,
        {
          id: "rn-perf-revision",
          q: "Quick revision — Performance optimization",
          a: `<p>Focus on these distinctions before moving to the next set:</p>
<ol>
<li>JavaScript-thread bottlenecks vs native rendering bottlenecks.</li>
<li><code>React.memo</code> vs <code>useMemo</code> vs <code>useCallback</code>.</li>
<li><code>FlatList</code> virtualization and rendering-window tuning.</li>
<li>Stable object references and list-item rendering.</li>
<li>Image optimization and memory profiling.</li>
<li>Memory leaks vs legitimate high memory usage.</li>
<li>Startup optimization and Hermes bytecode.</li>
<li>Native-driven animations vs Reanimated worklets.</li>
<li>Network caching, deduplication, and cancellation.</li>
</ol>`,
        },
        {
          id: "rn-large-app-arch",
          q: "How would you design the architecture of a large React Native application used by millions of users?",
          a: `<p>I would use a feature-based architecture with clear boundaries between UI, business logic, data access, and native integrations.</p>
<p>My main principles would be:</p>
<ul>
<li><strong>Feature modules:</strong> Separate major business areas, such as authentication, profiles, bookings, and notifications.</li>
<li><strong>Reusable design system:</strong> Centralize shared UI components, typography, colors, and spacing.</li>
<li><strong>State management:</strong> Use local state for UI interactions, Redux Toolkit or Zustand for shared client state, and TanStack Query for server state where appropriate.</li>
<li><strong>API layer:</strong> Centralize networking, authentication headers, error handling, and request cancellation.</li>
<li><strong>Observability:</strong> Integrate crash reporting, analytics, performance monitoring, and structured logging.</li>
<li><strong>Testing and delivery:</strong> Automate linting, tests, native builds, and release pipelines.</li>
</ul>
<p>Example structure:</p>
<pre><code>src/
├── app/
│   ├── navigation/
│   ├── providers/
│   └── config/
├── features/
│   ├── auth/
│   ├── profile/
│   ├── bookings/
│   └── notifications/
├── shared/
│   ├── ui/
│   ├── hooks/
│   ├── utils/
│   └── types/
├── services/
│   ├── api/
│   ├── analytics/
│   └── storage/
└── assets/</code></pre>
<p>For a large team, I would enforce dependency rules between modules and introduce more complex patterns only where the domain and testing requirements justify them.</p>
<p><strong>Interview tip:</strong> Millions of users do not automatically require microservices or dozens of packages. Good boundaries, observability, reliability, and disciplined performance testing matter more than architectural complexity.</p>`,
        },
        {
          id: "rn-structure-styles",
          q: "What is the difference between feature-based, layer-based, and domain-driven project structures?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Structure</th>
        <th>How it organizes code</th>
        <th>Best suited for</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Feature-based</th>
        <td>Groups code by functionality</td>
        <td>Most medium-to-large applications</td>
      </tr>
      <tr>
        <th>Layer-based</th>
        <td>Groups code by technical responsibility</td>
        <td>Smaller apps or simple architectures</td>
      </tr>
      <tr>
        <th>Domain-driven</th>
        <td>Organizes around business domains and their rules</td>
        <td>Complex applications with distinct business areas</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Feature-based example:</p>
<pre><code>features/
├── bookings/
├── profile/
└── payments/</code></pre>
<p>Each feature contains its own screens, components, hooks, and related logic.</p>
<p>Layer-based example:</p>
<pre><code>src/
├── screens/
├── components/
├── hooks/
├── services/
└── stores/</code></pre>
<p>Domain-driven example: A booking domain owns booking rules, status transitions, and related operations instead of scattering them across unrelated screens and services.</p>
<p>In practice, I often combine feature-based organization with domain-driven principles: features own their workflows, while shared technical infrastructure lives in separate modules.</p>`,
        },
      
 
  {
    id: "rn-repository-pattern",
    q: "What is the Repository Pattern, and when is it useful in a mobile application?",
    a: `<p>The <strong>Repository Pattern</strong> separates data-fetching logic from business logic. It acts as a middle layer between the application and data sources.</p>
    <p><strong>Benefits:</strong></p>
    <ol>
      <li><strong>Centralized Data Access:</strong> Keeps API calls and database operations in one place.</li>
      <li><strong>Data Sources:</strong> Manages data from APIs, SQLite, or local storage.</li>
      <li><strong>Maintainability:</strong> Makes code easier to test, reuse, and maintain.</li>
    </ol>
    <p><strong>Example:</strong> A user repository handles fetching user data from an API and storing it locally.</p>
    <p><strong>In simple words:</strong> Repository Pattern keeps data-related logic in one place, making the application cleaner and easier to manage.</p>`
  },
  {
    id: "rn-dependency-injection",
    q: "What is Dependency Injection, and how would you apply it to React Native services?",
    a: `<p><strong>Dependency Injection (DI)</strong> means providing a class or component with the services it needs instead of creating those services internally.</p>
    <p><strong>Benefits:</strong></p>
    <ol>
      <li><strong>Loose Coupling:</strong> Keeps components independent of service implementations.</li>
      <li><strong>Reusability:</strong> Allows the same service to be used in different parts of the app.</li>
      <li><strong>Testing:</strong> Makes it easier to replace real services with mock services during testing.</li>
    </ol>
    <p><strong>Example:</strong> Inject an <code>ApiService</code> into a repository instead of creating the API service inside the repository.</p>
    <p><strong>In simple words:</strong> DI means passing required services from outside rather than creating them inside a component or class.</p>`
  },
  {
    id: "rn-reusable-design-system",
    q: "How would you design a reusable design system in React Native?",
    a: `<p>I would create centralized design tokens and reusable components to maintain a consistent UI across the application.</p>
    <p><strong>Key Elements:</strong></p>
    <ol>
      <li><strong>Colors:</strong> Define primary, secondary, background, and text colors.</li>
      <li><strong>Typography:</strong> Define reusable font sizes, weights, and styles.</li>
      <li><strong>Spacing:</strong> Maintain consistent margins and padding using spacing values.</li>
      <li><strong>Themes:</strong> Support light and dark themes.</li>
      <li><strong>Component Variants:</strong> Create reusable buttons and inputs with different sizes, colors, and states.</li>
    </ol>
    <p><strong>In simple words:</strong> A design system provides reusable styles and components so the entire app has a consistent look and feel.</p>`
  },
  {
    id: "rn-custom-native-module-both-platforms",
    q: "How would you design a custom native module that supports both Android and iOS?",
    a: `<p>I would define a common interface and implement the same functionality separately for Android and iOS.</p>
    <p><strong>Key Steps:</strong></p>
    <ol>
      <li><strong>Define a Common Interface:</strong> Create a shared TypeScript specification for both platforms.</li>
      <li><strong>Implement Native Code:</strong> Write the Android implementation in Kotlin/Java and the iOS implementation in Swift/Objective-C++.</li>
      <li><strong>Use Codegen:</strong> Generate native interfaces from the specification in the New Architecture.</li>
      <li><strong>Register the Module:</strong> Make the module available to React Native.</li>
      <li><strong>Test Both Platforms:</strong> Verify that the module works correctly on Android and iOS.</li>
    </ol>
    <p><strong>In simple words:</strong> Define one common interface in TypeScript and implement its functionality separately for Android and iOS.</p>`
  },
 

    
    
{
  id: "rn-javascript-vs-native-module",
  q: "How would you decide whether functionality belongs in JavaScript or a native Android/iOS module?",
  a: `<p>I would keep functionality in <strong>JavaScript by default</strong> and use native modules when a feature requires platform-specific APIs or native-level performance.</p>
  <p><strong>Key Points:</strong></p>
  <ol>
    <li><strong>JavaScript:</strong> Use it for business logic, API calls, state management, navigation, and UI-related logic.</li>
    <li><strong>Native Modules:</strong> Use them for platform-specific features like Bluetooth, camera, sensors, or advanced background processing.</li>
    <li><strong>Performance:</strong> If a task requires heavy computation or low-level native operations, consider implementing it natively.</li>
    <li><strong>Code Reusability:</strong> Prefer JavaScript when the same functionality can work on both Android and iOS.</li>
    <li><strong>Existing Libraries:</strong> Before creating a native module, check whether a suitable React Native library already provides the functionality.</li>
  </ol>
  <p><strong>In simple words:</strong> Use JavaScript for common app functionality and native modules when you need direct access to device features or better native-level performance.</p>`,
}
,
     
       
{
  id: "rn-turbomodule-vs-fabric-component",
  q: "What is the difference between a TurboModule and a Fabric Native Component?",
  a: `<p><strong>1. TurboModule:</strong></p>
  <ul>
    <li>Used to access native functionality from JavaScript.</li>
    <li>Provides features like camera, Bluetooth, sensors, and device APIs.</li>
    <li>Focuses on native logic and functionality.</li>
  </ul>
  <p><strong>2. Fabric Native Component:</strong></p>
  <ul>
    <li>Used to integrate native UI components into React Native.</li>
    <li>Provides components like custom map views, video players, and platform-specific UI elements.</li>
    <li>Focuses on native UI rendering.</li>
  </ul>
  <p><strong>In simple words:</strong> TurboModules handle native functionality, while Fabric Native Components handle native UI elements.</p>`,
},
        {
          id: "rn-env-secrets",
          q: "How would you manage environment-specific configuration, secrets, feature flags, and build-time settings?",
          a: `<p>I separate configuration according to its purpose.</p>
<ul>
<li><strong>Environment configuration:</strong> API base URLs and environment names for development, staging, and production.</li>
<li><strong>Secrets:</strong> Private credentials kept on a trusted backend or in appropriate secure infrastructure.</li>
<li><strong>Feature flags:</strong> Runtime controls for enabling or disabling features.</li>
<li><strong>Build-time settings:</strong> Bundle identifiers, app display names, signing settings, and native build configuration.</li>
</ul>
<p>Example:</p>
<pre><code>config/
├── development.ts
├── staging.ts
└── production.ts</code></pre>
<p>I would validate required configuration during startup or build time, avoid logging sensitive values, and use CI/CD to supply the correct environment settings.</p>
<p><strong>Important:</strong> Values embedded in a mobile application can generally be extracted. API keys or configuration shipped with the app must not be treated as confidential server secrets.</p>`,
        },
       
{
  id: "rn-safe-migration-new-architecture",
  q: "How would you safely migrate a legacy React Native application to the New Architecture or a newer SDK version?",
  a: `<p>I would migrate step by step rather than upgrading everything at once.</p>
  <p><strong>1. Check Compatibility:</strong></p>
  <ul>
    <li>Check whether existing libraries and native modules support the target React Native version and New Architecture.</li>
  </ul>
  <p><strong>2. Upgrade Dependencies:</strong></p>
  <ul>
    <li>Update React Native, Expo SDK (if applicable), and related libraries.</li>
  </ul>
  <p><strong>3. Fix Breaking Changes:</strong></p>
  <ul>
    <li>Resolve deprecated APIs, native configuration changes, and compatibility issues.</li>
  </ul>
  <p><strong>4. Test Both Platforms:</strong></p>
  <ul>
    <li>Test important features on Android and iOS, including navigation, permissions, and native modules.</li>
  </ul>
  <p><strong>5. Monitor and Release:</strong></p>
  <ul>
    <li>Test release builds, monitor crashes, and roll out the update gradually.</li>
  </ul>
  <p><strong>In simple words:</strong> Check compatibility, upgrade gradually, fix issues, test both platforms, and release carefully to reduce migration risks.</p>`,
}
,
     
   
      
{
  id: "rn-token-based-authentication",
  q: "How would you implement token-based authentication and refresh expired access tokens?",
  a: `<p><strong>1. Access Token:</strong></p>
  <ul>
    <li>A short-lived token used to authenticate users when making API requests.</li>
  </ul>
  <p><strong>2. Refresh Token:</strong></p>
  <ul>
    <li>A long-lived token used to generate a new access token when the current one expires.</li>
  </ul>
  <p><strong>Implementation:</strong></p>
  <p><strong>1. Login:</strong></p>
  <ul>
    <li>Send user credentials to the backend and receive both tokens.</li>
  </ul>
  <p><strong>2. Secure Storage:</strong></p>
  <ul>
    <li>Store tokens securely using Keychain or Keystore-backed storage.</li>
  </ul>
  <p><strong>3. API Requests:</strong></p>
  <ul>
    <li>Attach the access token to API requests using an Axios request interceptor.</li>
  </ul>
  <p><strong>4. Token Refresh:</strong></p>
  <ul>
    <li>When the access token expires, use the refresh token to request a new access token.</li>
    <li>Update the stored access token and retry the failed API request.</li>
    <li>Prevent multiple simultaneous refresh requests by using a shared refresh process.</li>
  </ul>
  <p><strong>5. Logout:</strong></p>
  <ul>
    <li>If the refresh token is invalid or expired, clear the stored tokens and ask the user to log in again.</li>
  </ul>
  <p><strong>In simple words:</strong> The access token authenticates API requests. When it expires, the refresh token gets a new access token so the user does not need to log in again. If refreshing fails, log the user out.</p>`,
},
      

{
  id: "rn-simultaneous-api-token-refresh",
  q: "How do you handle simultaneous API requests when the authentication token expires?",
  a: `<p>I use an <strong>Axios interceptor with a refresh queue</strong> to avoid multiple token refresh requests.</p>
  <p><strong>1. Detect Expiration:</strong></p>
  <ul>
    <li>The interceptor detects a 401 Unauthorized response.</li>
  </ul>
  <p><strong>2. Refresh Once:</strong></p>
  <ul>
    <li>Send only one refresh token request, even if multiple API requests fail.</li>
  </ul>
  <p><strong>3. Queue Requests:</strong></p>
  <ul>
    <li>Hold other failed requests until the new access token is received.</li>
  </ul>
  <p><strong>4. Retry Requests:</strong></p>
  <ul>
    <li>Retry all queued requests using the new access token.</li>
  </ul>
  <p><strong>5. Handle Failure:</strong></p>
  <ul>
    <li>If token refresh fails, clear authentication data and log the user out.</li>
  </ul>
  <p><strong>In simple words:</strong> Refresh the token only once, make other requests wait, and retry all failed API requests with the new token.</p>`,
}
,
     
      
{
  id: "rn-sensitive-data-local-storage",
  q: "What information should never be stored in plain-text local storage?",
  a: `<p>Sensitive information should never be stored in plain-text storage because it can be exposed if the device or app is compromised.</p>
  <p><strong>1. Authentication Tokens:</strong></p>
  <ul>
    <li>Access tokens, refresh tokens, and session credentials.</li>
  </ul>
  <p><strong>2. Passwords:</strong></p>
  <ul>
    <li>User passwords and PINs.</li>
  </ul>
  <p><strong>3. Personal Information:</strong></p>
  <ul>
    <li>Sensitive personal or financial data.</li>
  </ul>
  <p><strong>4. Secret Keys:</strong></p>
  <ul>
    <li>API secrets, private keys, and encryption keys.</li>
  </ul>
  <p><strong>In simple words:</strong> Never store sensitive credentials or secrets in plain-text storage like AsyncStorage. Use secure storage such as Keychain on iOS or Keystore-backed storage on Android.</p>`,
}
,
   


{
  id: "rn-offline-caching",
  q: "How would you design offline caching for a mobile application?",
  a: `<p>I would use local storage to keep frequently used data available even without an internet connection.</p>
  <p><strong>1. Store Data:</strong></p>
  <ul>
    <li>Save API responses in SQLite or another local database.</li>
  </ul>
  <p><strong>2. Read Data:</strong></p>
  <ul>
    <li>Load cached data when the app opens or the device is offline.</li>
  </ul>
  <p><strong>3. Update Data:</strong></p>
  <ul>
    <li>Fetch fresh data from the API when the internet is available.</li>
  </ul>
  <p><strong>4. Sync Changes:</strong></p>
  <ul>
    <li>Store offline user actions in a queue and sync them when connectivity returns.</li>
  </ul>
  <p><strong>5. Handle Conflicts:</strong></p>
  <ul>
    <li>Resolve differences between local and server data.</li>
  </ul>
  <p><strong>In simple words:</strong> Store data locally, show it offline, and synchronize changes when the internet returns.</p>`,
}
,
      
{
  id: "rn-caching-strategies",
  q: "What is the difference between Cache-First, Network-First, and Stale-While-Revalidate?",
  a: `<p><strong>1. Cache-First:</strong></p>
  <ul>
    <li>Show cached data first.</li>
    <li>Fetch from the network only if the cache is missing.</li>
  </ul>
  <p><strong>2. Network-First:</strong></p>
  <ul>
    <li>Fetch fresh data from the network first.</li>
    <li>Use cached data if the network request fails.</li>
  </ul>
  <p><strong>3. Stale-While-Revalidate:</strong></p>
  <ul>
    <li>Show cached data immediately.</li>
    <li>Fetch fresh data in the background and update the cache.</li>
  </ul>
  <p><strong>In simple words:</strong></p>
  <ul>
    <li><strong>Cache-First:</strong> Faster response, possibly older data.</li>
    <li><strong>Network-First:</strong> Prefer fresh data.</li>
    <li><strong>Stale-While-Revalidate:</strong> Show data immediately and update it in the background.</li>
  </ul>`,
}
,
       
{
  id: "rn-offline-action-queue",
  q: "How would you queue offline user actions and synchronize them when connectivity returns?",
  a: `<p><strong>1. Store Actions:</strong></p>
  <ul>
    <li>Save offline actions in a local database like SQLite.</li>
  </ul>
  <p><strong>2. Detect Connectivity:</strong></p>
  <ul>
    <li>Use NetInfo to detect when the internet connection returns.</li>
  </ul>
  <p><strong>3. Process Queue:</strong></p>
  <ul>
    <li>Send pending actions to the backend one by one.</li>
  </ul>
  <p><strong>4. Handle Failures:</strong></p>
  <ul>
    <li>Retry failed requests and remove successfully synced actions from the queue.</li>
  </ul>
  <p><strong>In simple words:</strong> Store offline actions locally and send them to the server when the internet returns.</p>`,
}
,
       
{
  id: "rn-offline-data-conflicts",
  q: "How do you resolve conflicts when local and server data have both changed?",
  a: `<p><strong>1. Versioning:</strong></p>
  <ul>
    <li>Use timestamps or version numbers to identify changes.</li>
  </ul>
  <p><strong>2. Conflict Detection:</strong></p>
  <ul>
    <li>Compare local and server versions to detect conflicts.</li>
  </ul>
  <p><strong>3. Conflict Resolution:</strong></p>
  <ul>
    <li>Apply a strategy such as latest-write-wins or server-wins, depending on the data.</li>
  </ul>
  <p><strong>4. Update Local Data:</strong></p>
  <ul>
    <li>Save the resolved version locally.</li>
  </ul>
  <p><strong>In simple words:</strong> Compare local and server changes, resolve conflicts using a defined rule, and keep both sides consistent.</p>`,
}
,
      
{
  id: "rn-network-connectivity-api-reachability",
  q: "How do you detect network connectivity changes, and why doesn't connectivity status guarantee that an API is reachable?",
  a: `<p><strong>1. Detection:</strong></p>
  <ul>
    <li>Use <code>@react-native-community/netinfo</code> to monitor network connectivity.</li>
  </ul>
  <p><strong>2. Connection Status:</strong></p>
  <ul>
    <li>Check whether the device has an active Wi-Fi or mobile data connection.</li>
  </ul>
  <p><strong>3. API Reachability:</strong></p>
  <ul>
    <li>A connected network does not guarantee internet access or server availability.</li>
  </ul>
  <p><strong>4. Error Handling:</strong></p>
  <ul>
    <li>Make an actual API request and handle timeouts or network errors.</li>
  </ul>
  <p><strong>In simple words:</strong> NetInfo tells us whether the device is connected to a network, but only an actual API request confirms whether the backend is reachable.</p>`,
},
       
{
          id: "rn-secure-session",
          q: "How do you securely handle authentication tokens, sensitive data, and user sessions?",
          a: `<p>I would implement security at multiple layers rather than relying on a single storage mechanism.</p>
<ol>
<li><strong>Token storage:</strong> Store refresh tokens in platform-backed secure storage. Keep access tokens in memory where practical, or use an appropriate protected storage strategy if persistence is required.</li>
<li><strong>HTTPS:</strong> Send authentication credentials only over properly validated HTTPS connections.</li>
<li><strong>Token lifetime:</strong> Use short-lived access tokens and refresh-token rotation where supported by the backend.</li>
<li><strong>Session management:</strong> Handle expiration, revocation, and refresh failure consistently.</li>
<li><strong>Authorization:</strong> Validate user permissions on the backend. Hiding a screen is not authorization.</li>
<li><strong>Sensitive data:</strong> Minimize local copies, protect cached records, and clear them according to the app's data-retention policy.</li>
<li><strong>App lifecycle:</strong> Consider re-authentication or additional protection when returning from the background for sensitive operations.</li>
</ol>
`,
        },
    
       
{
  id: "rn-protect-sensitive-data-logs",
  q: "How do you prevent sensitive information from appearing in logs, crash reports, or analytics events?",
  a: `<p><strong>1. Avoid Logging:</strong></p>
  <ul>
    <li>Never log passwords, tokens, OTPs, or personal information.</li>
  </ul>
  <p><strong>2. Data Masking:</strong></p>
  <ul>
    <li>Mask sensitive values before sending logs or analytics events.</li>
  </ul>
  <p><strong>3. Crash Reports:</strong></p>
  <ul>
    <li>Remove sensitive data from crash-reporting metadata.</li>
  </ul>
  <p><strong>4. Analytics:</strong></p>
  <ul>
    <li>Send only necessary, non-sensitive event properties.</li>
  </ul>
  <p><strong>5. Access Control:</strong></p>
  <ul>
    <li>Restrict access to logs and monitoring tools.</li>
  </ul>
  <p><strong>In simple words:</strong> Never expose sensitive user data in logs or analytics. Mask or remove it before sending.</p>`,
}
,
      
{
  id: "rn-secure-deep-links-navigation",
  q: "How would you protect deep links and navigation routes that perform sensitive operations?",
  a: `<p><strong>1. Authentication:</strong></p>
  <ul>
    <li>Require users to log in before accessing protected routes.</li>
  </ul>
  <p><strong>2. Authorization:</strong></p>
  <ul>
    <li>Verify user permissions before performing sensitive operations.</li>
  </ul>
  <p><strong>3. Input Validation:</strong></p>
  <ul>
    <li>Validate deep-link parameters to prevent malicious or invalid input.</li>
  </ul>
  <p><strong>4. Token Validation:</strong></p>
  <ul>
    <li>Never trust authentication tokens or sensitive data passed directly through URLs.</li>
  </ul>
  <p><strong>5. Backend Verification:</strong></p>
  <ul>
    <li>Verify permissions and validate the requested operation on the backend before making changes.</li>
  </ul>
  <p><strong>In simple words:</strong> Protect sensitive routes with authentication, check user permissions, validate link data, and always verify sensitive operations on the backend.</p>`,
}
,
     
        {
          id: "rn-networking-revision",
          q: "Quick revision: what to remember in an interview",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Topic</th>
        <th>Main point</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>HTTP clients</th>
        <td>Axios provides interceptors and convenient error handling; <code>fetch</code> is built in.</td>
      </tr>
      <tr>
        <th>Token refresh</th>
        <td>One shared refresh operation; retry failed requests only once.</td>
      </tr>
      <tr>
        <th>Local storage</th>
        <td>AsyncStorage is not secure storage; Keychain/Keystore protect credentials or cryptographic keys.</td>
      </tr>
      <tr>
        <th>Offline mode</th>
        <td>Use a persistent cache and durable outbox; distinguish pending from confirmed actions.</td>
      </tr>
      <tr>
        <th>Conflict resolution</th>
        <td>Use versions and explicit merge rules; let the server enforce consistency.</td>
      </tr>
      <tr>
        <th>Connectivity</th>
        <td>Network status is a hint; actual requests determine API reachability.</td>
      </tr>
      <tr>
        <th>TLS and pinning</th>
        <td>TLS is essential; pinning adds operational complexity.</td>
      </tr>
      <tr>
        <th>Logging</th>
        <td>Redact secrets centrally across logs, crashes, and analytics.</td>
      </tr>
      <tr>
        <th>Deep links</th>
        <td>Validate inputs and authorize sensitive operations on the server.</td>
      </tr>
    </tbody>
  </table>
</div>`,
        },
        {
          id: "rn-test-types",
          q: "What is the difference between unit, integration, component, and end-to-end testing?",
          a: `<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Testing type</th>
        <th>What it tests</th>
        <th>Example</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Unit</th>
        <td>A small, isolated function or module</td>
        <td>Testing a price calculation function</td>
      </tr>
      <tr>
        <th>Component</th>
        <td>A UI component's rendering and behavior</td>
        <td>Tapping a button updates the screen</td>
      </tr>
      <tr>
        <th>Integration</th>
        <td>Multiple modules working together</td>
        <td>A screen, Redux store, and API service working together</td>
      </tr>
      <tr>
        <th>End-to-end (E2E)</th>
        <td>A complete user journey in a running app</td>
        <td>Login → select vehicle → book service → payment</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Example from a bike servicing app:</p>
<ul>
<li><strong>Unit test:</strong> Verify that a booking total includes the correct service charges.</li>
<li><strong>Component test:</strong> Verify that selecting a service highlights the selected option.</li>
<li><strong>Integration test:</strong> Verify that selecting a vehicle updates the booking state.</li>
<li><strong>E2E test:</strong> Complete a booking flow on an Android emulator or iOS simulator.</li>
</ul>
<p>I would use unit and component tests frequently because they are fast, integration tests for important boundaries, and E2E tests for critical user journeys.</p>
<p><strong>Interview takeaway:</strong> Unit tests verify logic, component tests verify UI behavior, integration tests verify collaboration, and E2E tests verify the complete flow.</p>`,
        },
      
{
  id: "rn-component-testing-jest-rtl",
  q: "How do you test React Native components using Jest and React Native Testing Library?",
  a: `<p><strong>1. Jest:</strong></p>
  <ul>
    <li>Used as the test runner and for assertions and mocking.</li>
  </ul>
  <p><strong>2. Render:</strong></p>
  <ul>
    <li>Use <code>render()</code> to render the component in a test.</li>
  </ul>
  <p><strong>3. Find Elements:</strong></p>
  <ul>
    <li>Use queries like <code>getByText()</code> and <code>getByRole()</code> to find elements.</li>
  </ul>
  <p><strong>4. Simulate Actions:</strong></p>
  <ul>
    <li>Use <code>fireEvent</code> to simulate user interactions like button presses and text input.</li>
  </ul>
  <p><strong>5. Verify Results:</strong></p>
  <ul>
    <li>Use <code>expect()</code> to check whether the component behaves correctly.</li>
  </ul>
  <p><strong>In simple words:</strong> Render the component, simulate user actions, and verify that the expected UI and behavior are working correctly.</p>`,
}
,
        
{
  id: "rn-mocking-apis-native-modules",
  q: "How do you mock network requests, native modules, and device APIs during tests?",
  a: `<p><strong>Mocking</strong> means replacing real functionality with fake implementations during testing.</p>
  <p><strong>1. Network Requests:</strong></p>
  <ul>
    <li>Use Jest mocks to return fake API responses instead of calling real backend APIs.</li>
  </ul>
  <p><strong>2. Native Modules:</strong></p>
  <ul>
    <li>Mock native modules using Jest to avoid depending on actual native implementations.</li>
  </ul>
  <p><strong>3. Device APIs:</strong></p>
  <ul>
    <li>Mock device features like camera, location, and notifications during testing.</li>
  </ul>
  <p><strong>In simple words:</strong> We use fake responses instead of real APIs or device features to test the app without depending on external services.</p>`,
}
,
     
{
  id: "rn-testing-hooks-redux-api",
  q: "How would you test custom Hooks, Redux slices, asynchronous actions, and API services?",
  a: `<p>I would use <strong>Jest and React Native Testing Library</strong> to test each part separately.</p>
  <p><strong>1. Custom Hooks:</strong></p>
  <ul>
    <li>Test their returned values and behavior when state changes.</li>
  </ul>
  <p><strong>2. Redux Slices:</strong></p>
  <ul>
    <li>Test reducers by checking state changes after actions.</li>
  </ul>
  <p><strong>3. Async Actions:</strong></p>
  <ul>
    <li>Mock API responses and test loading, success, and error states.</li>
  </ul>
  <p><strong>4. API Services:</strong></p>
  <ul>
    <li>Mock network requests and verify that the correct API calls are made.</li>
  </ul>
  <p><strong>In simple words:</strong> Test each part independently by checking its input, output, and expected behavior.</p>`,
}
,
  
        {
          id: "rn-detox-maestro",
          q: "What are Detox and Maestro, and when would you use end-to-end testing tools?",
          a: `<p>Both are tools for automating user journeys in a running mobile app.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Detox</th>
        <th>Maestro</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>A mobile E2E testing framework commonly used with React Native. Tests can interact with app elements, wait for UI synchronization, and run on simulators or emulators.</td>
        <td>A mobile UI automation framework that uses readable flow definitions to describe interactions such as tapping, typing, and asserting visible content.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>I would use E2E tests for high-value flows such as:</p>
<ul>
<li>Login and logout.</li>
<li>Booking and payment.</li>
<li>Push-notification navigation.</li>
<li>Critical deep links.</li>
<li>App startup and permissions.</li>
</ul>
<p>Example Maestro flow:</p>
<pre><code>appId: com.example.motorep
---
- launchApp
- tapOn: "Book a Service"
- assertVisible: "Select Vehicle"</code></pre>
<p>The exact element labels and configuration depend on the app.</p>
<p><strong>Trade-off:</strong> E2E tests catch real integration issues but are slower and more sensitive to environment and UI changes than unit tests. I would keep the E2E suite focused on critical user journeys and use unit/component tests for detailed logic coverage.</p>`,
        },
       
       
        {
          id: "rn-crashlytics-sentry",
          q: "How do you use Crashlytics, Sentry, and analytics to investigate production issues?",
          a: `<p>These tools provide different but complementary views.</p>
<ul>
<li><strong>Firebase Crashlytics:</strong> Tracks crashes, crash-free users/sessions, and non-fatal errors.</li>
<li><strong>Sentry:</strong> Provides error monitoring, stack traces, breadcrumbs, and performance tracing when configured.</li>
<li><strong>Analytics platforms:</strong> Reveal user journeys, event sequences, and behavioral patterns around a problem.</li>
</ul>
<p>My investigation process would be:</p>
<ol>
<li>Identify the affected app version, OS version, device model, and error frequency.</li>
<li>Check the stack trace and relevant breadcrumbs.</li>
<li>Determine whether the issue is limited to a specific screen, API response, or device configuration.</li>
<li>Reproduce the issue with the same conditions.</li>
<li>Fix the root cause and add a regression test.</li>
<li>Release the fix gradually and compare crash and error rates.</li>
</ol>
<p>For example, if a medical app starts crashing after a release, I would compare crash-free sessions by app version and inspect the first affected release. If the issue appears only on one OS version, I would investigate platform-specific code and native dependencies.</p>
<p><strong>Security point:</strong> Do not attach access tokens, medical records, or unnecessary personal information to crash reports or analytics events.</p>`,
        },
       
        {
          id: "rn-js-vs-native-error",
          q: "How do you distinguish a JavaScript bundle error from a native dependency or linking error?",
          a: `<p>I would identify the stage at which the failure occurs and inspect the corresponding logs.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Symptom</th>
        <th>Likely area to investigate</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Metro reports a missing module</th>
        <td>JavaScript imports or dependency installation</td>
      </tr>
      <tr>
        <th>App builds but shows a JS error at runtime</th>
        <td>Bundle code, runtime assumptions, or incompatible JS package</td>
      </tr>
      <tr>
        <th>Android build fails during Gradle/CMake tasks</th>
        <td>Gradle configuration, native dependencies, NDK, or C++ compilation</td>
      </tr>
      <tr>
        <th>iOS build fails during pod installation or linking</th>
        <td>CocoaPods, framework linkage, deployment target, or native configuration</td>
      </tr>
      <tr>
        <th>App crashes immediately on launch</th>
        <td>Native initialization, missing configuration, incompatible library, or early JS startup failure</td>
      </tr>
    </tbody>
  </table>
</div>
<p>My debugging sequence:</p>
<ol>
<li>Reproduce the failure and capture the full error.</li>
<li>Identify whether it happens during dependency installation, compilation, linking, startup, or normal execution.</li>
<li>Check the relevant logs: Metro, Gradle, Xcode, or device logs.</li>
<li>Confirm the installed package versions and native configuration.</li>
<li>Compare the working and failing builds.</li>
<li>Fix the root cause rather than deleting lockfiles or changing multiple versions blindly.</li>
</ol>
<p>For example, <code>No XCFramework found</code> points toward a native dependency or packaging issue, while <code>Unable to resolve module</code> usually points toward JavaScript dependency resolution.</p>
<p><strong>Interview point:</strong> A JavaScript bundle error and a native linking error occur at different stages. The error's timing and build logs are the first clues.</p>`,
        },
        {
          id: "rn-cicd-pipeline",
          q: "How would you set up a CI/CD pipeline for React Native using Bitbucket Pipelines or GitHub Actions?",
          a: `<p>I would automate the checks that protect code quality first, then automate platform builds and releases.</p>
<p>A typical pipeline:</p>
<pre><code>Developer opens a pull request

Install dependencies from lockfiles

Lint + TypeScript checks + unit tests

Build Android / iOS artifacts

Smoke tests and artifact validation

Manual approval for production release

Publish and monitor rollout</code></pre>
<p>For GitHub Actions, I would use workflow files under <code>.github/workflows/</code>. For Bitbucket, I would configure <code>bitbucket-pipelines.yml</code>.</p>
<p>A good setup includes:</p>
<ul>
<li>Reproducible dependency installation.</li>
<li>Linting, type checking, and tests on pull requests.</li>
<li>Android builds on a suitable Linux runner.</li>
<li>iOS builds on macOS runners with Xcode installed.</li>
<li>Secure signing credentials and deployment tokens.</li>
<li>Artifact storage and clear build identifiers.</li>
<li>Separate development, staging, and production release workflows.</li>
</ul>
<p><strong>Important:</strong> A successful CI build does not guarantee that the app works on real devices. Combine automated builds with tests, release validation, and production monitoring.</p>`,
        },
        
        {
          id: "rn-fastlane-eas",
          q: "What are Fastlane and Expo Application Services (EAS), and how can they help automate releases?",
          a: `<p>Fastlane automates mobile release tasks such as building, signing, uploading to app stores, managing screenshots, and distributing builds through configured workflows.</p>
<p>Expo Application Services (EAS) provides cloud build, submission, update, and related services for Expo and compatible React Native projects.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Tool</th>
        <th>Useful for</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Fastlane</th>
        <td>Customizable Android/iOS build and release automation</td>
      </tr>
      <tr>
        <th>EAS Build</th>
        <td>Managed cloud builds for configured Expo/React Native projects</td>
      </tr>
      <tr>
        <th>EAS Submit</th>
        <td>Automating submission of builds to supported app stores</td>
      </tr>
      <tr>
        <th>EAS Update</th>
        <td>Delivering compatible JavaScript and asset updates over the air</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Example Fastlane commands:</p>
<pre><code>bundle exec fastlane android beta
bundle exec fastlane ios beta</code></pre>
<p>The <code>android beta</code> and <code>ios beta</code> lanes must be defined in the project's Fastlane configuration.</p>
<p>Since React Native CLI projects can also use Fastlane, the choice depends on the existing architecture and release workflow. Expo projects may benefit from EAS, particularly when using Expo's update and build tooling.</p>
<p><strong>Interview point:</strong> These tools automate repetitive release work; they do not remove the need for signing configuration, store policies, testing, or safe rollout procedures.</p>`,
        },
        {
          id: "rn-ota-vs-store",
          q: "What is the difference between an OTA JavaScript update and a native application-store release?",
          a: `<p>An OTA (Over-the-Air) update delivers compatible JavaScript code and assets to an already-installed app without requiring a new store download.</p>
<p>A native store release delivers a new application binary through the Google Play Store or Apple App Store.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>OTA update</th>
        <th>Native store release</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Updates compatible JS and assets</td>
        <td>Updates the installed app binary</td>
      </tr>
      <tr>
        <td>Can deliver fixes quickly</td>
        <td>Required for native code or configuration changes</td>
      </tr>
      <tr>
        <td>Usually does not require store review for each update, subject to applicable rules</td>
        <td>Subject to store distribution and review requirements</td>
      </tr>
      <tr>
        <td>Must remain compatible with the installed native runtime</td>
        <td>Can include updated native dependencies and capabilities</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Example: If I fix a validation bug in a React Native screen, an OTA update may be appropriate. If I add a native SDK, change permissions, or introduce a new native module, I generally need a new native build.</p>
<p><strong>Important:</strong> OTA updates are not a way to bypass app-store policies. The update must comply with the relevant platform rules and the app's update-system requirements.</p>`,
        },
        {
          id: "rn-ota-limits",
          q: "What limitations and compatibility rules apply to OTA updates?",
          a: `<p>An OTA update can change only what the installed native app can support.</p>
<p>Key limitations:</p>
<ul>
<li><strong>Native compatibility:</strong> New JavaScript must work with the installed native modules and APIs.</li>
<li><strong>Runtime compatibility:</strong> The update must target the correct runtime or binary compatibility group.</li>
<li><strong>Store policies:</strong> Updates must follow applicable Apple and Google policies.</li>
<li><strong>Delivery and recovery:</strong> A failed update should not leave the app unusable.</li>
<li><strong>Testing:</strong> An update needs appropriate testing before being delivered to production.</li>
<li><strong>Security:</strong> Updates must be delivered through a trusted, integrity-protected mechanism.</li>
</ul>
<p>With Expo Updates/EAS Update, I would manage runtime versions so an update built for one native runtime is not accidentally delivered to an incompatible binary.</p>
<p>For example, adding a new native module requires a new native build. After that build is installed, compatible OTA updates can be delivered to that runtime.</p>
<p><strong>Interview takeaway:</strong> OTA updates can accelerate JavaScript fixes, but they cannot install new native capabilities into an already-installed binary.</p>`,
        },
        {
          id: "rn-versioning-signing",
          q: "How do you manage app version numbers, Android version codes, iOS build numbers, signing credentials, and release tracks?",
          a: `<p>I would separate the version users see from the internal build identifiers used by the platforms.</p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Setting</th>
        <th>Purpose</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>App version</th>
        <td>User-facing release version, such as 1.2.0</td>
      </tr>
      <tr>
        <th>Android versionCode</th>
        <td>Integer used to distinguish Android releases; each uploaded release must use an acceptable new code</td>
      </tr>
      <tr>
        <th>iOS CFBundleShortVersionString</th>
        <td>User-facing version</td>
      </tr>
      <tr>
        <th>iOS CFBundleVersion</th>
        <td>Build identifier for the uploaded binary</td>
      </tr>
      <tr>
        <th>Signing credentials</th>
        <td>Establish app identity and authorize distribution</td>
      </tr>
      <tr>
        <th>Release track</th>
        <td>Determines who receives a build, such as internal testing, beta, or production</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Example:</p>
<ul>
<li>App version: 1.2.0</li>
<li>Android version code: 15</li>
<li>iOS build number: 15</li>
</ul>
<p>These values are examples; the correct values depend on the project's release history.</p>
<p>I would keep signing credentials in a secure CI secret store or the approved signing service, never commit private signing material to the repository, and restrict who can access production credentials.</p>
<p>For Android, I would use the appropriate Play testing tracks before production. For iOS, I would use TestFlight before releasing through the App Store.</p>
<p><strong>Important:</strong> Uploading a build successfully does not mean it is live for all users. Track status, review status, rollout percentage, and store processing all matter.</p>`,
        },
        {
          id: "rn-ci-vs-local",
          q: "How would you investigate a build that works locally but fails in CI?",
          a: `<p>I would compare the environments systematically rather than making random configuration changes.</p>
<p>My debugging checklist:</p>
<ol>
<li><strong>Dependency versions:</strong> Check the lockfile, Node version, package manager, and native dependencies.</li>
<li><strong>Toolchain versions:</strong> Compare JDK, Gradle, Android SDK/NDK, Xcode, and CocoaPods versions.</li>
<li><strong>Environment variables:</strong> Verify required configuration exists in CI without printing secret values.</li>
<li><strong>File paths and case sensitivity:</strong> A file import may work on a case-insensitive local filesystem but fail on Linux.</li>
<li><strong>Signing and permissions:</strong> Check credentials, certificates, provisioning profiles, and filesystem access.</li>
<li><strong>Network and cache:</strong> Determine whether dependency downloads or stale caches are causing the failure.</li>
<li><strong>Build command:</strong> Run the exact CI command locally or in a matching container/runner when possible.</li>
<li><strong>Logs:</strong> Identify the first meaningful failure, not just the final generic build-failed message.</li>
</ol>
<p>For example, if a React Native Android build cannot find <code>@react-native/gradle-plugin</code>, I would check whether dependencies were installed correctly, the lockfile is consistent, and the CI working directory is correct.</p>
<p>I would fix one root cause at a time and keep the final setup reproducible.</p>
<p><strong>Interview point:</strong> “Works on my machine” usually means the environments differ. Compare versions, configuration, paths, dependencies, and build commands.</p>`,
        },
        {
          id: "rn-safe-release",
          q: "How would you plan a safe production release with staged rollout, crash monitoring, rollback strategy, and release validation?",
          a: `<p>I would treat a release as a controlled process rather than just uploading a build.</p>
<ol>
<li><strong>Pre-release validation.</strong> Run linting, type checks, unit/integration tests, release builds, and smoke tests. Validate login, critical user journeys, permissions, and payment flows where applicable.</li>
<li><strong>Limited rollout.</strong> Distribute to internal testers or a beta group first. For production, use staged or percentage-based rollout where the store supports it.</li>
<li><strong>Monitor production.</strong> Track crash-free sessions, ANRs, API failures, startup performance, authentication issues, and critical business events.</li>
<li><strong>Stop or recover.</strong> Pause or halt the rollout when thresholds are breached. Prepare a corrective native release or a compatible OTA fix when appropriate.</li>
<li><strong>Validate and expand.</strong> Confirm the fix or release is stable, then expand rollout gradually and document the outcome.</li>
</ol>
<p><strong>What does rollback mean?</strong></p>
<p>For a native release, I would halt or pause the rollout if supported, and publish a corrected build when necessary. A previous version is not always immediately available for every user to reinstall.</p>
<p>For an OTA update, rollback may be possible through the update system's supported recovery mechanism or by publishing a compatible corrective update. I would not assume every OTA system supports arbitrary rollback to an older bundle.</p>
<p>I would define monitoring thresholds before release—for example, a meaningful increase in crash rate compared with the previous stable version—and assign someone responsibility for watching them.</p>
<p><strong>Interview-ready answer:</strong> I validate before release, roll out to a limited audience, monitor crash and business metrics, stop the rollout if problems appear, and use the safest compatible recovery path. A release is complete only after production validation.</p>`,
        },
        {
          id: "rn-testing-revision",
          q: "Final revision: the most important concepts",
          a: `<p>Before an interview, make sure you can explain these without memorizing the full answers:</p>
<ul>
<li>Testing pyramid: unit, component, integration, and E2E.</li>
<li>Jest and React Native Testing Library for automated tests.</li>
<li>Detox or Maestro for critical end-to-end flows.</li>
<li>Crash classification: JavaScript exception vs native crash vs ANR vs watchdog.</li>
<li>Source maps and native symbols for production diagnostics.</li>
<li>CI pipeline stages and why Android and iOS need different runners.</li>
<li>Fastlane vs EAS and their roles in release automation.</li>
<li>OTA compatibility with the installed native runtime.</li>
<li>Versioning, signing, TestFlight, Play testing tracks, and production rollout.</li>
<li>Monitoring, rollout pauses, and recovery after a bad release.</li>
</ul>`,
        },
        {
          id: "rn-unresponsive-list",
          q: "Your app becomes unresponsive when a screen opens with thousands of records. How would you diagnose and fix it?",
          a: `<p>First, I would determine whether the freeze comes from rendering too many rows, expensive JavaScript processing, large API responses, or image decoding.</p>
<p><strong>Diagnosis</strong></p>
<ul>
<li>Use React Native DevTools/Profiler to identify expensive renders.</li>
<li>Check JS-thread and UI-thread performance.</li>
<li>Measure API response size, JSON parsing time, and memory usage.</li>
<li>Reproduce in a release build on a representative device.</li>
</ul>
<p><strong>Fixes</strong></p>
<ol>
<li>Replace ScrollView with FlatList or consider FlashList for large collections.</li>
<li>Use server-side pagination instead of downloading every record.</li>
<li>Keep row components lightweight and memoize them where profiling justifies it.</li>
<li>Provide <code>keyExtractor</code>, stable callbacks, and <code>getItemLayout</code> when row heights are fixed.</li>
<li>Defer expensive calculations and avoid processing the entire dataset during the initial render.</li>
</ol>
<pre><code>&lt;FlatList
  data={records}
  keyExtractor={item =&gt; item.id}
  renderItem={renderItem}
  initialNumToRender={10}
  maxToRenderPerBatch={10}
  windowSize={7}
/&gt;</code></pre>
<p>These values are starting points, not universal optimal settings. I would tune them using real-device profiling.</p>
<p><strong>Interview takeaway:</strong> Virtualize the list, reduce the amount of data, and measure JS and UI performance before optimizing individual components.</p>`,
        },
        {
          id: "rn-flatlist-ios-stutter",
          q: "A FlatList scrolls smoothly on Android but stutters on iOS. What would you investigate?",
          a: `<p>I would investigate the iOS-specific rendering and layout path rather than assuming the list itself is faulty.</p>
<ul>
<li>Profile the JS and UI threads on iOS.</li>
<li>Check expensive row layouts, shadows, transparency, image resizing, and nested scrolling.</li>
<li>Look for repeated state updates or expensive calculations during scrolling.</li>
<li>Verify that item heights and keys are stable.</li>
<li>Test on physical iPhones, not only the simulator.</li>
<li>Compare debug and release builds.</li>
</ul>
<p>For fixed-height rows, <code>getItemLayout</code> can reduce layout measurement work:</p>
<pre><code>const ROW_HEIGHT = 72;

&lt;FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={item =&gt; item.id}
  getItemLayout={(_, index) =&gt; ({
    length: ROW_HEIGHT,
    offset: ROW_HEIGHT * index,
    index,
  })}
/&gt;</code></pre>
<p>This is correct only when each row actually has that height, including relevant separators and layout constraints.</p>
<p>If images are responsible, I would use appropriately sized assets, caching, and avoid repeatedly decoding unnecessarily large images.</p>
<p><strong>Key point:</strong> Compare profiles and rendering behavior across platforms. Do not blindly increase FlatList batch sizes; that can increase work per frame and make stuttering worse.</p>`,
        },
        {
          id: "rn-release-only-crash",
          q: "Your app crashes only in release mode. What is your troubleshooting sequence?",
          a: `<p>I would reproduce the release failure first, then isolate whether it is JavaScript, native code, configuration, or build optimization.</p>
<ol>
<li>Reproduce using a release build on a real device.</li>
<li>Collect Android Logcat or iOS device crash logs.</li>
<li>Check Crashlytics/Sentry reports and symbolicate the stack trace.</li>
<li>Verify environment variables, API URLs, permissions, signing, and native configuration.</li>
<li>Check release-only optimizations such as Android R8/minification and ProGuard rules.</li>
<li>Verify native dependencies, initialization order, and New Architecture compatibility.</li>
<li>Compare the failing release with the last working build.</li>
<li>Make one targeted change at a time and test the final release configuration.</li>
</ol>
<p>For example, a release-only crash may occur because a native dependency relies on a class that gets removed or renamed by minification. Another possibility is that a production environment variable is missing.</p>
<p><strong>Important:</strong> Disabling minification permanently is not a complete fix. It may help isolate the cause, but I would correct the underlying configuration and retest the optimized release.</p>`,
        },
        {
          id: "rn-json-js-thread",
          q: "An app freezes when processing a large JSON response. How would you determine whether the JS thread is blocked and move expensive work off the critical path?",
          a: `<p>I would measure the time spent receiving, parsing, transforming, and rendering the response separately.</p>
<p><strong>Diagnosis</strong></p>
<ul>
<li>Add timing around API completion, parsing, data transformation, and rendering.</li>
<li>Use the React Native DevTools performance tools and Hermes profiling where available.</li>
<li>Observe whether taps and animations become unresponsive during processing.</li>
<li>Check whether large synchronous loops or <code>JSON.parse</code> block the JavaScript thread.</li>
</ul>
<pre><code>const startedAt = performance.now();

const response = await fetch(url);
const rawData = await response.text();

const parseStartedAt = performance.now();
const data = JSON.parse(rawData);

console.log('Download:', parseStartedAt - startedAt);
console.log('Parse:', performance.now() - parseStartedAt);</code></pre>
<p>In production, use a safe instrumentation system rather than logging every request.</p>
<p><strong>Solutions</strong></p>
<ol>
<li>Request less data through server-side filtering and pagination.</li>
<li>Avoid unnecessary transformations and repeated copying.</li>
<li>Defer noncritical work until after the initial screen becomes responsive.</li>
<li>Use native code or a suitable background execution mechanism for genuinely expensive computation.</li>
<li>Consider incremental processing when the data format and architecture support it.</li>
</ol>
<p>Moving work into a Promise does not automatically move CPU-intensive JavaScript off the JS thread. A synchronous loop still blocks it.</p>
<p><strong>Interview point:</strong> First establish whether network latency, parsing, transformation, or rendering is responsible. Optimize the actual bottleneck.</p>`,
        },
        {
          id: "rn-memory-leak-nav",
          q: "Memory usage grows after navigating repeatedly between screens. How would you locate and fix the leak?",
          a: `<p>I would check whether memory returns to a stable baseline after leaving screens and repeating the same navigation sequence.</p>
<p>Potential causes include:</p>
<ul>
<li>Event listeners that are never removed.</li>
<li>Timers or intervals that continue after unmounting.</li>
<li>WebSocket subscriptions that remain active.</li>
<li>Large image or data references retained in memory.</li>
<li>Navigation screens kept mounted unnecessarily.</li>
<li>Closures or global stores holding obsolete objects.</li>
</ul>
<p>Example of correct listener cleanup:</p>
<pre><code>useEffect(() =&gt; {
  const unsubscribe = subscribeToMessages(message =&gt; {
    handleMessage(message);
  });

  return () =&gt; {
    unsubscribe();
  };
}, []);</code></pre>
<p>I would take memory snapshots before and after repeated navigation, inspect retained objects and allocation patterns, and verify that cleanup occurs when expected.</p>
<p><strong>Important distinction:</strong> High memory usage is not always a memory leak. A cache may intentionally retain data. The issue is whether memory grows without bounds or objects remain reachable when they should be released.</p>
<p>After fixing the leak, I would repeat the same navigation test and compare memory behavior in a release build.</p>`,
        },
        {
          id: "rn-offline-sync-design",
          q: "Your app must support poor connectivity, offline actions, and eventual synchronization. Design the data flow and conflict-resolution strategy.",
          a: `<p>I would use a local-first architecture with a persistent database, repository layer, and durable synchronization queue.</p>
<pre><code>UI → Domain / use cases
Repository
Local database
Sync outbox

Sync worker → Backend API</code></pre>
<p><strong>Data flow</strong></p>
<ol>
<li>Read cached data immediately.</li>
<li>Persist local changes and mark them as pending.</li>
<li>Queue mutations in a durable outbox.</li>
<li>Synchronize when the network is usable.</li>
<li>Retry transient failures with exponential backoff.</li>
<li>Reconcile the server response with the local database.</li>
</ol>
<p>Each mutation should have a unique operation ID or idempotency key so retrying it does not duplicate a booking or payment.</p>
<p><strong>Conflict resolution</strong></p>
<ul>
<li>Use record versions or ETags to detect stale updates.</li>
<li>Merge independent field changes where safe.</li>
<li>Apply explicit domain rules to conflicting changes.</li>
<li>Ask the user to resolve important conflicts when automatic merging is unsafe.</li>
<li>Treat the server as authoritative for sensitive operations and final business state.</li>
</ul>
<p>For example, an offline booking can be saved as a pending request, but it must not be shown as confirmed until the server accepts it.</p>
<p>I would also define queue ordering, permanent-failure handling, account-switch cleanup, and retention rules for sensitive local data.</p>`,
        },
        {
          id: "rn-chat-design",
          q: "Design a real-time chat application with pagination, optimistic sending, delivery status, push notifications, and offline support.",
          a: `<p>I would separate the chat UI, message repository, persistent message store, real-time transport, and push-notification handling.</p>
<p><strong>Core architecture</strong></p>
<ul>
<li>React Native UI for conversations and message lists.</li>
<li>Backend API for history, pagination, and message creation.</li>
<li>WebSocket connection for real-time events.</li>
<li>Local database for cached messages and pending outgoing messages.</li>
<li>Push notifications for messages received while the app is not actively connected.</li>
</ul>
<p><strong>Message lifecycle</strong></p>
<pre><code>User sends message

Save locally with temporary ID

Show immediately as pending

Send through API / WebSocket

Server acknowledges with message ID

Update delivery status and synchronize</code></pre>
<p><strong>Important implementation details</strong></p>
<ul>
<li>Use cursor-based pagination for older messages.</li>
<li>Deduplicate messages by server ID or client-generated idempotency ID.</li>
<li>Maintain statuses such as pending, sent, delivered, read, and failed.</li>
<li>Reconnect WebSockets with backoff and resynchronize after reconnecting.</li>
<li>Persist unsent messages so they survive app restarts.</li>
<li>Use push notifications when real-time delivery is unavailable; do not assume push is guaranteed or instantaneous.</li>
<li>Handle multiple devices and out-of-order events.</li>
</ul>
<p>For a virtualized message list, I would use stable keys and carefully manage inverted-list behavior and pagination.</p>
<p><strong>Security:</strong> Enforce conversation membership and message authorization on the backend. Push payloads should not expose sensitive message content unnecessarily.</p>`,
        },
       
        {
          id: "rn-notification-system",
          q: "Design a mobile notification system that handles foreground, background, terminated-app launches, deep links, and duplicate events.",
          a: `<p>I would distinguish notification delivery, display, and navigation because these are separate concerns.</p>
<p><strong>Architecture</strong></p>
<ul>
<li>A push provider such as Firebase Cloud Messaging and APNs.</li>
<li>A notification service abstraction in the app.</li>
<li>A centralized notification router.</li>
<li>Deep-link validation and authentication guards.</li>
<li>Backend support for notification preferences, targeting, and event identifiers.</li>
</ul>
<p><strong>Lifecycle handling</strong></p>
<ul>
<li><strong>Foreground:</strong> Decide whether to show an in-app banner or a system notification, avoiding duplicate display.</li>
<li><strong>Background:</strong> The OS or push SDK handles delivery according to platform rules and payload type.</li>
<li><strong>Terminated:</strong> On launch, inspect the notification that opened the app and process its destination after initialization.</li>
<li><strong>Unauthenticated:</strong> Store a validated pending destination, complete login, and then route the user if authorization still permits it.</li>
</ul>
<p>For duplicate events, track a stable notification or event ID and make the handler idempotent. Avoid navigating twice when both a notification listener and an initial-notification API report the same event.</p>
<p>I would test foreground receipt, background taps, cold starts, denied permissions, expired sessions, malformed links, and notification delivery delays on real devices.</p>
<p><strong>Important:</strong> Push delivery is not guaranteed, and background execution is constrained by iOS and Android. Critical business state should be fetched from the backend when the app opens.</p>`,
        },
        {
          id: "rn-auth-biometric-design",
          q: "Design an authentication flow with token refresh, biometric unlock, secure storage, session expiration, and logout across multiple devices.",
          a: `<p>I would separate authentication, token management, biometric protection, and navigation guards.</p>
<p><strong>Login and session flow</strong></p>
<ol>
<li>Authenticate with the backend.</li>
<li>Receive access and refresh tokens.</li>
<li>Store credentials using a secure-storage abstraction backed by platform facilities.</li>
<li>Keep access tokens in memory where practical.</li>
<li>Attach access tokens to API requests.</li>
<li>Refresh expired tokens through a single-flight refresh mechanism.</li>
<li>End the local session when refresh fails or the server revokes it.</li>
</ol>
<p><strong>Biometric unlock</strong></p>
<p>Biometrics should unlock access to a locally protected session or credential—not replace backend authorization. Depending on the security requirements, I would use Keychain/Keystore-backed mechanisms and an appropriate biometric authentication library.</p>
<p><strong>Multi-device logout</strong></p>
<p>If a user logs out from one device, that action should revoke the relevant server session. If the product offers “log out all devices,” the backend must invalidate all associated sessions or refresh-token families.</p>
<p>The app should also handle revocation events when a device reconnects, since an offline device cannot instantly learn about a server-side logout.</p>
<p><strong>Security edge cases</strong></p>
<ul>
<li>Token rotation and simultaneous refreshes.</li>
<li>Biometric enrollment changes.</li>
<li>Device lock and app-background policies.</li>
<li>Expired or revoked sessions.</li>
<li>Clearing account-specific local data.</li>
<li>Preventing old requests from updating a new user's session.</li>
</ul>
<p><strong>Interview takeaway:</strong> Secure storage, biometrics, token refresh, and server-side session revocation solve different problems; they must work together.</p>`,
        },
        {
          id: "rn-infinite-list",
          q: "Build a reusable, high-performance infinite-scrolling list with pagination, pull-to-refresh, empty states, and retry handling.",
          a: `<p>I would make the list reusable by accepting data, a fetch function, a renderer, and configurable loading/error states. Pagination state should be handled by a hook or server-state library.</p>
<p>Example hook using cursor-based pagination:</p>
<pre><code>import { useCallback, useEffect, useState } from 'react';

type Page&lt;T&gt; = {
  items: T[];
  nextCursor: string | null;
};

function usePaginatedList&lt;T&gt;(
  fetchPage: (cursor: string | null) =&gt; Promise&lt;Page&lt;T&gt;&gt;
) {
  const [items, setItems] = useState&lt;T[]&gt;([]);
  const [cursor, setCursor] = useState&lt;string | null&gt;(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState&lt;string | null&gt;(null);

  const load = useCallback(async (reset = false) =&gt; {
    if (loading) return;

    setLoading(true);
    setError(null);

    try {
      const page = await fetchPage(reset ? null : cursor);

      setItems(previous =&gt;
        reset ? page.items : [...previous, ...page.items]
      );
      setCursor(page.nextCursor);
      setHasMore(page.nextCursor !== null);
    } catch {
      setError('Unable to load data.');
    } finally {
      setLoading(false);
    }
  }, [cursor, fetchPage, loading]);

  useEffect(() =&gt; {
    void load(true);
  }, []);

  return {
    items,
    loading,
    error,
    hasMore,
    loadMore: () =&gt; hasMore &amp;&amp; !loading &amp;&amp; void load(),
    refresh: () =&gt; void load(true),
  };
}</code></pre>
<p>This is a teaching example, not a complete production hook. In particular, I would use a ref or query-library request state to guard concurrent requests reliably, handle stale responses, and stabilize dependencies. The initial-fetch effect also needs careful treatment if the component remounts or development Strict Mode repeats effects.</p>
<p><strong>List implementation</strong></p>
<pre><code>&lt;FlatList
  data={items}
  keyExtractor={item =&gt; item.id}
  renderItem={renderItem}
  onEndReached={loadMore}
  onEndReachedThreshold={0.4}
  refreshing={loading &amp;&amp; items.length &gt; 0}
  onRefresh={refresh}
/&gt;</code></pre>
<p>I would also include:</p>
<ul>
<li>Initial loading, empty, and retry states.</li>
<li>Duplicate-item protection.</li>
<li>Cursor and request-race handling.</li>
<li>Stable item keys and memoized row components where beneficial.</li>
<li>Separate refresh and pagination loading states.</li>
<li>Appropriate virtualization settings.</li>
</ul>
<p><strong>Important:</strong> A production implementation should not rely on one loading boolean for every operation. Refresh, initial load, and load-more requests have different UI and concurrency requirements.</p>`,
        },
        {
          id: "rn-debounced-search",
          q: "Build a debounced autocomplete search component that cancels obsolete requests and prevents stale responses from overwriting newer results.",
          a: `<p>I would combine debounce, request cancellation, and a request-identity check. Debounce reduces unnecessary requests; cancellation reduces wasted work; request identity protects against out-of-order responses.</p>
<pre><code>import { useEffect, useRef, useState } from 'react';

function useAutocomplete(searchApi: (query: string, signal: AbortSignal) =&gt;
  Promise&lt;string[]&gt;) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState&lt;string[]&gt;([]);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  useEffect(() =&gt; {
    const normalized = query.trim();

    if (normalized.length &lt; 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const id = ++requestId.current;

    const timer = setTimeout(async () =&gt; {
      setLoading(true);

      try {
        const data = await searchApi(normalized, controller.signal);

        if (id === requestId.current) {
          setResults(data);
        }
      } catch (error) {
        if (!controller.signal.aborted &amp;&amp; id === requestId.current) {
          setResults([]);
        }
      } finally {
        if (id === requestId.current) {
          setLoading(false);
        }
      }
    }, 300);

    return () =&gt; {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, searchApi]);

  return { query, setQuery, results, loading };
}</code></pre>
<p>This assumes <code>searchApi</code> is stable, for example through <code>useCallback</code> or a module-level service. Otherwise, changing its identity can repeatedly restart the effect.</p>
<p>I would also handle visible error states, clear stale results when appropriate, and test requests resolving in the opposite order from which they were started.</p>
<p><strong>Interview takeaway:</strong> Debouncing alone does not prevent stale responses. Combine cancellation with a request-identity or equivalent stale-result guard.</p>`,
        },
        {
          id: "rn-booking-flow",
          q: "Build a multi-step booking flow with validation, navigation-state management, persisted progress, payment, and recovery from failed requests.",
          a: `<p>I would model the booking as a stateful workflow rather than a collection of unrelated screens.</p>
<p><strong>Example steps</strong></p>
<pre><code>Service → Vehicle → Location → Time Slot → Review → Payment → Confirmation</code></pre>
<p><strong>Architecture</strong></p>
<ul>
<li>A booking feature module owns its screens, validation, types, and domain logic.</li>
<li>Redux Toolkit or a dedicated state store holds the cross-screen draft.</li>
<li>A repository manages API calls and draft persistence.</li>
<li>Navigation handles screen transitions, not the authoritative booking status.</li>
<li>The backend validates and confirms final bookings.</li>
</ul>
<p><strong>State model</strong></p>
<pre><code>type BookingDraft = {
  serviceId?: string;
  vehicleId?: string;
  locationId?: string;
  slotId?: string;
  status:
    | 'draft'
    | 'submitting'
    | 'payment_pending'
    | 'confirmed'
    | 'failed';
};</code></pre>
<p>I would validate each step before allowing progression and persist the draft so the user can recover after app termination.</p>
<p><strong>Payment and recovery</strong></p>
<ol>
<li>Create or retrieve a server-side booking/checkout session.</li>
<li>Initiate payment through the payment provider.</li>
<li>Handle cancellation, timeout, and uncertain outcomes.</li>
<li>Verify payment and booking status through the backend.</li>
<li>Resume by fetching the authoritative status if the app restarts.</li>
<li>Use idempotency keys to prevent duplicate bookings or charges.</li>
</ol>
<p>Navigation Back behavior should be designed explicitly. For example, editing a location should not unexpectedly return the user to a payment screen that is no longer valid.</p>
<p><strong>Important:</strong> A timeout does not prove a payment failed. If the payment request may have succeeded, query the backend before retrying.</p>`,
        },
        
        {
          id: "rn-android-only-lib",
          q: "A third-party library supports a feature only on Android. How would you evaluate alternatives and implement consistent cross-platform behavior?",
          a: `<p>I would separate the product requirement from the existing library's implementation.</p>
<p>My process:</p>
<ol>
<li>Confirm whether iOS truly lacks the feature or just lacks a ready-made library.</li>
<li>Search for maintained alternatives with suitable licenses, security, and platform support.</li>
<li>Check whether native iOS APIs can provide equivalent behavior.</li>
<li>Compare implementation cost, maintenance, performance, and testing needs.</li>
<li>Define a common TypeScript interface.</li>
<li>Implement platform-specific adapters behind that interface.</li>
<li>Provide an explicit fallback if exact parity is impossible.</li>
</ol>
<p>Example:</p>
<pre><code>interface DocumentScanner {
  scan(): Promise&lt;{
    uri: string;
    pages: number;
  }&gt;;
}</code></pre>
<p>The app could use an Android implementation backed by the existing library and an iOS implementation backed by an appropriate native framework.</p>
<p>If the feature cannot be implemented equivalently, I would communicate the platform difference in the UI rather than silently returning fake results.</p>
<p><strong>Important:</strong> Platform-specific implementations should preserve consistent error handling, permissions, and data contracts, even when the underlying APIs differ.</p>`,
        },
        {
          id: "rn-new-arch-app",
          q: "Design a React Native application using the New Architecture, modular code, typed API contracts, centralized observability, and reusable native integrations.",
          a: `<p>I would combine feature-based modularization with clear boundaries between presentation, domain logic, and infrastructure.</p>
<p><strong>Suggested project structure</strong></p>
<pre><code>src/
  app/
    navigation/
    providers/
    bootstrap/
  features/
    auth/
    feed/
    bookings/
    profile/
  shared/
    ui/
    hooks/
    api/
    storage/
    analytics/
    logging/
    native/
  domain/
    entities/
    useCases/
  types/</code></pre>
<p>Each feature owns its screens, hooks, state, and business-specific types. Shared modules expose stable public interfaces instead of allowing unrestricted cross-feature imports.</p>
<p><strong>New Architecture</strong></p>
<ul>
<li>Hermes executes JavaScript in supported configurations.</li>
<li>JSI enables more direct JavaScript/native interoperability.</li>
<li>TurboModules provide typed native-module integration.</li>
<li>Fabric provides the modern native UI rendering architecture.</li>
<li>Codegen generates supporting code for defined native interfaces.</li>
</ul>
<p><strong>Typed API contracts</strong></p>
<p>Use TypeScript types or schemas to validate API boundaries. TypeScript alone does not validate untrusted JSON at runtime, so I would use runtime validation where the data risk justifies it.</p>
<p><strong>Centralized observability</strong></p>
<p>A shared layer would standardize error reporting, safe logging, performance measurements, analytics events, and correlation IDs. It would redact sensitive information and avoid coupling features directly to a specific monitoring vendor.</p>
<p><strong>Testing and governance</strong></p>
<ul>
<li>Unit tests for domain logic.</li>
<li>Integration tests for repositories and state.</li>
<li>Component tests for user-visible behavior.</li>
<li>E2E tests for critical workflows.</li>
<li>Documented module ownership and dependency rules.</li>
</ul>
<p><strong>Interview takeaway:</strong> A scalable architecture is not just a folder structure. It requires controlled dependencies, clear interfaces, consistent observability, and testable boundaries.</p>`,
        },
        {
          id: "rn-startup-sdks",
          q: "Startup time increases after adding analytics, advertisements, and multiple native SDKs. How would you isolate the cause and optimize startup?",
          a: `<p>I would establish a startup baseline and add instrumentation around the major initialization stages.</p>
<p><strong>Diagnosis</strong></p>
<ol>
<li>Measure cold-start time in release builds on representative devices.</li>
<li>Compare startup before and after the SDK changes.</li>
<li>Use native profiling tools and React Native performance tools to inspect initialization and thread activity.</li>
<li>Temporarily disable individual SDK initializations to identify their contribution.</li>
<li>Inspect synchronous work, dependency initialization, and network requests that delay the first screen.</li>
</ol>
<p><strong>Optimization</strong></p>
<ul>
<li>Initialize only SDKs required for the first screen.</li>
<li>Defer noncritical analytics configuration and ad initialization until after initial rendering.</li>
<li>Avoid blocking startup on optional network requests.</li>
<li>Remove unused SDKs and duplicated initialization.</li>
<li>Reduce expensive module imports and unnecessary startup work.</li>
<li>Follow each SDK's initialization and consent requirements.</li>
</ul>
<p>I would measure both time to first meaningful render and time until the app becomes interactive. The first screen appearing quickly does not necessarily mean the app is responsive.</p>
<p><strong>Important:</strong> Do not defer required security, consent, or platform initialization simply to improve a benchmark. Optimize startup while preserving the app's required behavior.</p>`,
        },
        {
          id: "rn-migrate-legacy",
          q: "How would you migrate an older React Native app to a current version when it has many native dependencies and cannot afford extended downtime?",
          a: `<p>I would plan an incremental, evidence-driven migration with a working baseline and a clear recovery strategy.</p>
<p><strong>Migration plan</strong></p>
<ol>
<li><strong>Inventory:</strong> Record the React Native version, native dependencies, custom modules, build tools, and New Architecture compatibility.</li>
<li><strong>Establish a baseline:</strong> Capture build results, startup performance, crash rates, and critical user journeys.</li>
<li><strong>Upgrade incrementally:</strong> Follow the official upgrade guidance and resolve breaking changes in manageable steps.</li>
<li><strong>Validate native integrations:</strong> Check Android Gradle/NDK and iOS Xcode/CocoaPods compatibility, signing, permissions, and third-party SDKs.</li>
<li><strong>Test on both platforms:</strong> Run unit, integration, E2E, and release-build tests on representative devices.</li>
<li><strong>Release gradually:</strong> Use internal testing, staged rollout, crash monitoring, and a prepared recovery plan.</li>
</ol>
<p>I would avoid changing the React Native version, navigation library, state management, and every native dependency in one large change unless there is a compelling reason.</p>
<p>The New Architecture migration should be evaluated against the exact target version and library compatibility. I would not assume every old dependency is compatible just because the application compiles.</p>
<p>For an app that cannot tolerate extended downtime, I would continue serving the stable production binary while preparing and validating the new release separately.</p>
<p><strong>Interview point:</strong> Reduce migration risk through small changes, compatibility checks, automated validation, and controlled rollout—not by assuming a successful local build is sufficient.</p>`,
        },
        {
          id: "rn-prioritize-prod",
          q: "Your app has millions of downloads, intermittent crashes, slow screen transitions, and inconsistent API performance. How would you prioritize investigation?",
          a: `<p>I would prioritize by user impact, severity, frequency, and business risk rather than trying to fix every issue simultaneously.</p>
<p><strong>Step 1: Establish the metrics</strong></p>
<div class="compare">
  <table>
    <thead>
      <tr>
        <th>Area</th>
        <th>Metrics</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>Stability</th>
        <td>Crash-free users/sessions, ANR rate, watchdog terminations</td>
      </tr>
      <tr>
        <th>Startup</th>
        <td>Cold-start and warm-start latency</td>
      </tr>
      <tr>
        <th>Navigation</th>
        <td>Screen-transition latency, JS/UI responsiveness</td>
      </tr>
      <tr>
        <th>API</th>
        <td>Latency percentiles, error rate, timeout rate</td>
      </tr>
      <tr>
        <th>Business</th>
        <td>Login success, booking completion, payment success</td>
      </tr>
    </tbody>
  </table>
</div>
<p><strong>Step 2: Segment the data</strong></p>
<p>Compare by:</p>
<ul>
<li>App version and release cohort.</li>
<li>Android/iOS version and device model.</li>
<li>Network conditions and API endpoint.</li>
<li>Screen, navigation path, and user journey.</li>
</ul>
<p>This helps distinguish a regression introduced by a new release from an older device-specific issue or a backend bottleneck.</p>
<p><strong>Step 3: Prioritize</strong></p>
<p>I would typically address widespread crashes, ANRs, or payment/authentication failures before lower-impact visual performance issues. However, a slow API that blocks most users from completing a core journey can be equally urgent.</p>
<p><strong>Step 4: Fix and validate</strong></p>
<ul>
<li>Reproduce the issue.</li>
<li>Use symbolicated crash reports and performance traces.</li>
<li>Add a regression test.</li>
<li>Release a targeted fix.</li>
<li>Compare metrics against the pre-fix baseline.</li>
<li>Expand rollout only after the results are acceptable.</li>
</ul>
<p><strong>Important:</strong> Aggregate averages can hide severe problems. I would examine percentiles, affected-user counts, and release-specific trends rather than relying only on average API latency or total crash counts.</p>`,
        },
        {
          id: "rn-e2e-architecture",
          q: "End-to-end architecture interview: Design a production-ready React Native application from scratch.",
          a: `<p>I would start by identifying the product requirements, security constraints, supported platforms, expected traffic, offline requirements, and critical user journeys. Then I would design the app around independently testable feature modules and reliable backend contracts.</p>
<p><strong>1. Architecture</strong></p>
<p>Use a feature-based structure with domain and infrastructure boundaries:</p>
<ul>
<li><strong>Presentation:</strong> screens, reusable components, hooks.</li>
<li><strong>Domain:</strong> business rules, entities, and use cases.</li>
<li><strong>Data:</strong> repositories, API clients, local persistence.</li>
<li><strong>Shared infrastructure:</strong> authentication, navigation, logging, analytics, and native integrations.</li>
</ul>
<p>Keep dependencies explicit and avoid unnecessary abstractions that make simple features harder to build.</p>
<p><strong>2. State management</strong></p>
<p>Choose state management based on the type of data:</p>
<ul>
<li>Local React state for transient UI.</li>
<li>Redux Toolkit or Zustand for cross-screen client state.</li>
<li>TanStack Query or an equivalent solution for server state, caching, and refetching.</li>
<li>SQLite or another suitable local database for persistent structured/offline data.</li>
<li>Secure storage for credentials and small secrets.</li>
</ul>
<p><strong>3. Navigation</strong></p>
<p>Use nested navigators where appropriate, typed route parameters, protected routes, and a centralized deep-link handler. Reset navigation after logout and test Back behavior across complex flows.</p>
<p><strong>4. API integration</strong></p>
<p>Build a centralized API layer with:</p>
<ul>
<li>Typed request and response contracts.</li>
<li>Timeouts and controlled retries.</li>
<li>Token refresh with concurrency protection.</li>
<li>Cancellation and stale-response handling.</li>
<li>Standard error mapping and request correlation.</li>
<li>Runtime validation for important untrusted payloads.</li>
</ul>
<p><strong>5. Offline support</strong></p>
<p>Use a local cache and durable outbox. Define synchronization, idempotency, conflict resolution, and clear pending-versus-confirmed UI states.</p>
<p>Not every feature needs to work offline; define the offline contract per feature.</p>
<p><strong>6. Native integrations</strong></p>
<p>Prefer maintained libraries when appropriate. For custom capabilities, define typed interfaces and implement Android and iOS adapters. Use TurboModules for native APIs and Fabric components for native UI where needed.</p>
<p><strong>7. Performance</strong></p>
<p>Measure startup, JS/UI thread utilization, rendering, memory, and network latency. Use virtualized lists, image optimization, caching, lazy loading, and background processing based on profiling evidence.</p>
<p><strong>8. Security</strong></p>
<ul>
<li>HTTPS with normal certificate validation.</li>
<li>Secure token storage and session revocation.</li>
<li>Server-side authorization.</li>
<li>Safe deep-link handling.</li>
<li>Sensitive-data minimization and cache protection.</li>
<li>Redaction of secrets from logs, crash reports, and analytics.</li>
<li>Appropriate permissions, privacy disclosures, and data-retention policies.</li>
</ul>
<p><strong>9. Testing</strong></p>
<p>Use unit tests for business logic, component tests for user-visible behavior, integration tests for module boundaries, and E2E tests for critical user journeys. Test real native integrations on supported devices.</p>
<p><strong>10. CI/CD and releases</strong></p>
<p>Automate linting, type checks, tests, Android builds, iOS builds, signing, and artifact storage. Use Fastlane or EAS where appropriate. Keep secrets out of source control and release through internal testing and staged rollout.</p>
<p><strong>11. Monitoring and operations</strong></p>
<p>Centralize crash reporting, performance monitoring, safe analytics, and API observability. Define release-health thresholds, incident ownership, and recovery procedures before production deployment.</p>
<p><strong>12. Final architectural principle</strong></p>
<p>I would optimize for correctness, observability, maintainability, and measured performance before adding complexity. The architecture should make critical workflows easy to test, failures easy to diagnose, and releases safe to roll out or recover from.</p>`,
        },
      ],
    },
    {
      title: "Foundations",
      level: "basic",
      questions: [
        {
          id: "rn-what",
          q: "What is React Native, and how is it different from React for the web?",
          a: `<p>React Native uses the same component and hook model, but it renders <strong>native</strong> views (UIView, Android Views), not the DOM. There is no HTML or CSS file.</p>
<p>You import primitives from <code>react-native</code>: <code>View</code>, <code>Text</code>, <code>Image</code>, <code>ScrollView</code>, <code>TextInput</code>, <code>Pressable</code>. Styling is JavaScript objects through <code>StyleSheet</code>, mostly Flexbox. You cannot use <code>&lt;div&gt;</code> or <code>&lt;span&gt;</code>.</p>`,
        },
        {
          id: "rn-core-components",
          q: "Which core components should you know cold?",
          a: `<ul>
<li><code>View</code> — the box. Maps to a native view.</li>
<li><code>Text</code> — all text must be inside Text. It does not inherit font styles the way the web does unless you pass them down.</li>
<li><code>Image</code> / <code>ImageBackground</code> — local <code>require</code> or remote URI. Always set size for remote images.</li>
<li><code>ScrollView</code> vs <code>FlatList</code> — scroll a small page vs virtualize a long list.</li>
<li><code>TextInput</code>, <code>Pressable</code>, <code>Modal</code>, <code>SafeAreaView</code> / <code>SafeAreaProvider</code>.</li>
</ul>`,
        },
        {
          id: "rn-style",
          q: "How does styling work? Flexbox differences from the web?",
          a: `<p><code>StyleSheet.create</code> is the usual pattern. Styles are objects, not cascading CSS. You can pass arrays: <code>style={[styles.base, disabled && styles.muted]}</code>.</p>
<p>Default Flexbox is <code>flexDirection: 'column'</code> (web default is row). <code>flex: 1</code> fills leftover space on the parent’s main axis. There is no grid, no media-query CSS, and limited inheritance — wrap a custom <code>AppText</code> if you want a default font.</p>`,
        },
        {
          id: "rn-platform",
          q: "How do you write platform-specific code?",
          a: `<p><code>Platform.OS</code> is <code>'ios'</code> or <code>'android'</code> (also <code>'web'</code> if you use RN Web). <code>Platform.select({ ios: ..., android: ... })</code> is clean for small differences.</p>
<p>For larger splits, use file suffixes: <code>Button.ios.js</code> and <code>Button.android.js</code>. The bundler picks the right file. Do not fork the whole app unless the UX is truly different.</p>`,
        },
        {
          id: "rn-expo-bare",
          q: "Expo vs React Native CLI / bare workflow?",
          a: `<p><strong>Expo</strong> gives you a managed toolchain, OTA updates, a large SDK (camera, notifications, secure store), and Expo Go for fast iteration. Config plugins and CNG (continuous native generation) let you add native code without abandoning Expo.</p>
<p><strong>Bare / CLI</strong> means you own <code>ios/</code> and <code>android/</code> fully. Use it when you need custom native modules Expo cannot express, or a company already has a heavy native shell. Many teams start Expo and only eject pieces they must.</p>`,
        },
        {
          id: "rn-touch",
          q: "How does touch handling differ from the web?",
          a: `<p>There is no hover and no right-click. Use <code>Pressable</code> (preferred) or <code>TouchableOpacity</code>. Handle <code>onPress</code>, <code>onLongPress</code>, and pressed styles. Nested scroll + press needs care: the parent ScrollView can steal the gesture.</p>
<p>For complex gestures (pinch, swipe-to-dismiss), use <code>react-native-gesture-handler</code> plus Reanimated, not JS <code>onMove</code> hacks.</p>`,
        },
      ],
    },
    {
      title: "App structure and native APIs",
      level: "intermediate",
      questions: [
        {
          id: "rn-lists",
          q: "Why is FlatList preferred over mapping items inside ScrollView?",
          a: `<p><code>ScrollView</code> renders every child at once. A thousand rows will jank and use a lot of memory. <code>FlatList</code> (and <code>SectionList</code>) virtualizes: it mounts items near the viewport and recycles them.</p>
<p>Know the props interviewers expect: <code>keyExtractor</code>, <code>renderItem</code>, <code>ItemSeparatorComponent</code>, <code>ListEmptyComponent</code>, <code>onEndReached</code>, <code>refreshing</code> / <code>onRefresh</code>, <code>getItemLayout</code> when row height is fixed, and <code>windowSize</code> / <code>initialNumToRender</code> for tuning.</p>
<p>Wrap <code>renderItem</code> content in <code>React.memo</code> and keep extraData correct if items depend on outside state.</p>`,
        },
        {
          id: "rn-navigation",
          q: "How does React Navigation work?",
          a: `<p>Most apps use React Navigation: a native stack for screens, tabs for top-level sections, and drawers when needed. Each navigator has a stack of routes and params.</p>
<pre><code>navigation.navigate("Details", { id });
route.params.id</code></pre>
<p>Pass the minimum in params (an id, not a huge object). Share data through context or a store. Handle deep links with linking config. For auth, swap navigator trees (logged-out stack vs app tabs) instead of hiding buttons only.</p>`,
        },
        {
          id: "rn-safe-area",
          q: "What are Safe Area, keyboard, and notches about?",
          a: `<p>Notches, status bars, and home indicators overlap content if you draw edge-to-edge. Use <code>react-native-safe-area-context</code>. For inputs, wrap forms in <code>KeyboardAvoidingView</code> (behavior differs on iOS vs Android) or a keyboard-aware scroll view.</p>
<p>Test on a notched iPhone and a gesture-nav Android device, not only the simulator default.</p>`,
        },
        {
          id: "rn-storage",
          q: "How do you persist data on device?",
          a: `<ul>
<li><code>AsyncStorage</code> — unencrypted key-value strings. Fine for flags and cache, not tokens if you can avoid it.</li>
<li>Expo SecureStore / Keychain / Keystore — secrets.</li>
<li>SQLite, WatermelonDB, or MMKV — larger or faster local data.</li>
</ul>
<p>Remember: AsyncStorage is async. Do not block the first render on it without a hydration strategy. Never store JWTs in plain AsyncStorage on a security-sensitive app without discussing threat model.</p>`,
        },
        {
          id: "rn-images-perf",
          q: "How do you handle images and lists without dropping frames?",
          a: `<p>Size images (do not load a 4000px photo into a 64px avatar). Cache remote images (Expo Image, Fast Image). Avoid anonymous functions that recreate heavy props every render inside <code>renderItem</code>.</p>
<p>Use <code>removeClippedSubviews</code> carefully, prefer <code>FlashList</code> for very long lists, and keep JS thread work off the critical path. Measure with the Perf Monitor and why-did-you-render, not guesswork.</p>`,
        },
        {
          id: "rn-permissions",
          q: "How do permissions and device APIs work?",
          a: `<p>Camera, location, notifications, and photos are native permissions. You declare them in <code>Info.plist</code> / AndroidManifest (or app.json in Expo), then request at runtime with a library (expo-image-picker, expo-location, permissions-android).</p>
<p>Ask only when the user needs the feature, explain why, and handle denied / blocked states with a path to Settings.</p>`,
        },
        {
          id: "rn-debugging",
          q: "How do you debug a React Native app?",
          a: `<p>Metro bundler + Flipper or React Native DevTools, Chrome/Hermes debugger, LogBox, and native logs (Xcode, Logcat). Red box is a JS exception. Yellow box is a warning.</p>
<p>For native crashes, you need symbolicated stack traces (Sentry, Crashlytics). For UI bugs, inspect the element tree and verify you did not put text outside <code>Text</code> — that is a classic crash.</p>`,
        },
      ],
    },
    {
      title: "Architecture and advanced native",
      level: "advanced",
      questions: [
        {
          id: "rn-bridge",
          q: "Explain the old bridge vs the New Architecture (JSI, Fabric, TurboModules).",
          a: `<p>The <strong>legacy bridge</strong> serialized JSON messages between JS and native on an async queue. That is why busy JS could stall native updates, and why passing large payloads was expensive.</p>
<p><strong>JSI</strong> lets JS hold references to C++ host objects and call them directly. <strong>TurboModules</strong> load native modules lazily through JSI. <strong>Fabric</strong> is the new renderer: a synchronous, concurrent-friendly shadow tree that can be driven from JS and C++.</p>
<p>Interview answer: New Architecture reduces serialization, enables better lists and layout, and is required for many modern libraries. Hermes is the default JS engine on both platforms in current RN.</p>`,
        },
        {
          id: "rn-js-threads",
          q: "What threads does React Native run on, and why do animations jank?",
          a: `<p>Typically: JS thread (React, business logic), UI / main thread (native views), and a shadow/layout thread. If JS is busy (heavy <code>setState</code>, JSON parse, re-render of a huge tree), <code>useNativeDriver: false</code> animations and gesture work hitch.</p>
<p>Reanimated 2+ runs worklets on the UI thread so animations stay smooth even when JS is busy. That is the expected advanced answer.</p>`,
        },
        {
          id: "rn-native-modules",
          q: "When do you write a native module?",
          a: `<p>When a capability does not exist in JS or the Expo SDK: a vendor SDK, background audio policy, Bluetooth edge cases, a custom camera pipeline. You implement native code (Swift/Kotlin) and expose it through the TurboModule spec or an Expo module.</p>
<p>Keep the surface small. Push as much logic as possible to JS so you do not maintain two platforms for every feature.</p>`,
        },
        {
          id: "rn-hermes",
          q: "What is Hermes and why does it matter?",
          a: `<p>Hermes is a React Native JS engine optimized for mobile: faster startup via bytecode, lower memory, and better stack traces than older JSC setups. It is the default. Some debugging and Intl differences existed historically; mention you verify Hermes-specific bugs before blaming React.</p>`,
        },
        {
          id: "rn-ota",
          q: "How do over-the-air updates work, and what can they not do?",
          a: `<p>Services like EAS Update / CodePush ship a new JS bundle (and assets) without a store review. Users get JS-only fixes quickly.</p>
<p>OTA <strong>cannot</strong> change native code: new permissions, new native modules, Hermes upgrades, or SDK bumps. Those need a binary release. Always version-gate updates so an old native app does not download an incompatible bundle.</p>`,
        },
        {
          id: "rn-security",
          q: "What security topics come up in RN interviews?",
          a: `<ul>
<li>Do not put secrets in the JS bundle — it can be extracted.</li>
<li>Use HTTPS, certificate pinning when the threat model needs it.</li>
<li>Store tokens in the OS secure storage, not AsyncStorage.</li>
<li>Jailbreak/root detection is a signal, not a guarantee.</li>
<li>Deep links can be spoofed; authenticate the user before acting on a link.</li>
</ul>`,
        },
        {
          id: "rn-testing",
          q: "How do you test React Native apps?",
          a: `<p>Jest + React Native Testing Library for components (prefer querying by text and accessibility labels). Detox or Maestro for e2e on simulators/devices. TypeScript for contract safety.</p>
<p>Mock native modules you do not own. Write accessibility labels that both VoiceOver and tests can use. CI should run unit tests on every PR and a smaller e2e smoke suite on main.</p>`,
        },
        {
          id: "rn-upgrade",
          q: "What is hard about upgrading React Native?",
          a: `<p>Native projects accumulate patches. Upgrades touch Gradle, CocoaPods, Autolinking, Flipper/DevTools, New Architecture flags, and third-party modules that lag behind.</p>
<p>Use the official upgrade helper, Expo’s versioned workflow when you can, and upgrade one major at a time with a native smoke test on both platforms. Mention this honestly — it shows production experience.</p>`,
        },
      ],
    },
  ],
};
