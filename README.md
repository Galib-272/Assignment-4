## Q1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

**getElementById(id)**
→ Finds a single element using its ID
→ Returns that element or null if it doesn't exist

**getElementsByClassName(class)**
→ Retrieves all elements with the given class name
→ Returns a live HTMLCollection

**querySelector(selector)**
→ Returns the first element that matches the specified CSS selector
→ Returns the element or null if no match is found

**querySelectorAll(selector)**
→ Returns every element that matches the CSS selector
→ Returns a static NodeList

---

## Q2. How do you create and insert a new element into the DOM?

```js
const el = document.createElement("div");
el.textContent = "Hello";
document.body.appendChild(el);
```

---

## Q3. What is Event Bubbling? And how does it work?

Event Bubbling happens when an event is triggered on an element and then propagates upward through its parent elements in the DOM.

**How it works** — if you click a button inside a div:

1. First → the button receives the event
2. Then → the div
3. Then → body → document

---

## Q4. What is Event Delegation in JavaScript? Why is it useful?

Event Delegation is placing one event listener on a parent element instead of adding separate listeners to each child. The parent catches events that bubble up using `event.target`.

**Why it's useful:**

1. Boosts performance by reducing the number of event listeners
2. Automatically works for elements added later
3. Keeps the code simpler and more organized

---

## Q5. What is the difference between preventDefault() and stopPropagation()?

preventDefault() blocks the browser from doing its built-in action, for example: stopping a link from navigating to another page.

stopPropagation() blocks the event from traveling up to parent elements, for example: stopping a card from reacting when its inner button is clicked.
