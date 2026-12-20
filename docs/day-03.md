# Day 3 – CSS Fundamentals and Styling LoginLab

## 1. Objective

The objective of Day 3 was to learn CSS fundamentals and apply styling to the LoginLab login and registration pages.

## 2. What I learned

### What is CSS?

CSS stands for Cascading Style Sheets. It is used to control the appearance and layout of HTML webpages.

- HTML defines the structure of a webpage.
- CSS controls the design and presentation.
- JavaScript adds interactivity.

### Methods of adding CSS

1. Inline CSS – CSS written directly inside an HTML element using the `style` attribute.
2. Internal CSS – CSS written inside the `<style>` element in the HTML document.
3. External CSS – CSS written in a separate `.css` file and connected using the `<link>` element.

I used external CSS in LoginLab.

## 3. CSS concepts practiced

### CSS syntax

A CSS rule contains a selector, property and value.

```css
h1 {
    color: blue;
    text-align: center;
}
```

### CSS selectors

- Element selector – Targets HTML elements such as `body`, `h1` and `input`.
- Class selector – Targets elements using a class name, such as `.container`.
- ID selector – Targets an element using its ID, such as `#main-title`.
- Universal selector – Targets all elements using `*`.

### Important CSS properties

| Property | Purpose |
|---|---|
| `color` | Changes text color |
| `background-color` | Changes background color |
| `font-family` | Sets the font |
| `font-size` | Changes text size |
| `text-align` | Aligns text |
| `width` | Sets element width |
| `padding` | Adds internal spacing |
| `margin` | Adds external spacing |
| `border` | Adds an element boundary |
| `border-radius` | Rounds corners |
| `box-shadow` | Adds shadow |
| `cursor` | Changes mouse cursor |

## 4. CSS Box Model

Learned the four main parts of the CSS box model:

1. Content – Actual text or element content.
2. Padding – Space inside the border.
3. Border – Boundary around the element.
4. Margin – Space outside the border.

Also practiced `box-sizing: border-box` to include padding and border in an element's declared dimensions.

## 5. Practical implementation

Created an external stylesheet:

`frontend/css/style.css`

Connected it to:

- `frontend/index.html`
- `frontend/register.html`

Applied styling to the LoginLab pages:

- Light grey page background.
- Arial font.
- Dark blue headings.
- Centered login container.
- White container background.
- Rounded corners.
- Box shadow.
- Styled input fields.
- Styled buttons.
- Button hover effect.
- Responsive container sizing using a media query.

## 6. Additional concepts learned

### Hover effect

Used the `:hover` pseudo-class to change an element's appearance when the mouse pointer moves over it.

```css
button:hover {
    background-color: #000066;
}
```

### CSS transition

Used a transition to make the hover color change smoother.

```css
transition: background-color 0.3s ease;
```

### Media query

Learned how media queries apply styles based on screen conditions.

```css
@media (max-width: 600px) {
    .container {
        width: 100%;
    }
}
```

## 7. Problems and improvements

- Learned to organize CSS in an external stylesheet.
- Improved the readability of CSS code.
- Learned how to control spacing using margin and padding.
- Improved container sizing using `box-sizing` and `max-width`.
- Added hover effects to buttons.

## 8. Git commands practiced

```bash
git status
git add .
git commit -m "Day 3: Style LoginLab pages with CSS"
git push
```

## 9. Learning outcome

By completing Day 3, I learned the fundamentals of CSS, different selectors, styling properties, the CSS box model, hover effects, transitions and responsive design.

I applied these concepts to style the LoginLab login and registration pages.

**Status: Day 3 Completed.**