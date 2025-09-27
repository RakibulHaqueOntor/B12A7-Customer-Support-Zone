 - What is JSX, and why is it used?
 Ans: JavaScript XML, sometimes known as JSX. It is an extension of JavaScript that is mostly utilized in React. Despite having a similar appearance to HTML, it is actually JavaScript code. We can simply construct UIs (User Interfaces) with JSX. In short, JSX enables React developers to use HTML-like syntax when designing user interfaces with JavaScript. 
 It is used because we can write UI easily, we can write html and javascript in one file. can do the work easily by making components.

 - What is the difference between State and Props?
 Ans:Props are unchangeable and are used to send data from one component to another. They are read-only but can be used in both class and functional components. State, on the other hand, is changeable and is used to store and update data inside a single component, making it useful for handling dynamic and interactive behavior.
 - What is the useState hook, and how does it work?
 The useState hook in React is used to add and manage state in functional components. It provides the current state value and a function to update it, using the syntax:
 const [state, setState] = useState(initialValue);
 - How can you share state between components in React?
 Ans: You can share state in React by lifting it up to a common parent and passing it as props.
 - How is event handling done in React?
 Ans: Similar to HTML, React handles events using camelCase syntax (e.g., onClick). As the event handler, you must supply a function reference rather than a string of code.



