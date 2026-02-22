1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Ans: 
getElementById(id)
→ Finds a single element using its ID
→ Returns that element or null if it doesn’t exist

getElementsByClassName(class)
→ Retrieves all elements with the given class name
→ Returns a live HTMLCollection

querySelector(selector)
→ Returns the first element that matches the specified CSS selector
→ Returns the element or null if no match is found

querySelectorAll(selector)
→ Returns every element that matches the CSS selector
→ Returns a static NodeList

2. How do you create and insert a new element into the DOM?
Ans:
→ To create and insert a new element into the DOM:- const el = document.createElement("div");
→ Add content:- el.textContent = "Hello";
→ Insert into the DOM:- document.body.appendChild(el);

3. What is Event Bubbling? And how does it work?
Ans:
Event Bubbling happens when an event is triggered on an element and then propagates upward through its parent elements in the DOM.

How it works:
If anyone click a button inside a div:-
First → the button receives the event
Then → the div
Then → body → document
The event moves upward from the child element to its ancestors.

4. What is Event Delegation in JavaScript? Why is it useful?
Ans:
Event Delegation is a JavaScript method where you place one event listener on a parent element instead of attaching separate listeners to each child element. The parent catches events that bubble up from its child elements and processes them using event.target.

Why it’s useful:
1. Boosts performance by reducing the number of event listeners
2. Automatically works for elements added later
3. Keeps the code simpler and more organized

5. What is the difference between preventDefault() and stopPropagation() methods?
Ans:
Difference between preventDefault() and stopPropagation() methods:-
1.  In preventDefault()-It blocks the browser from doing its built-in action, on the other side in stopPropagation()-It blocks the event from traveling up to parent elements.
2. In preventDefault()-Use case is keeping a link from taking you to another page, on the other side in stopPropagation()-Use case is preventing a card from reacting when its inner button is clicked.
3. In preventDefault()-It controls how the browser behaves, on the other side in stopPropagation()-It controls how events move through the page.