# table-fixed-scroll

## About

The __table-fixed-scroll__ package places the column header cells at the top and the row header cells on the left as you scroll through the page.

<hr>
<picture>
  <img src="https://raw.githubusercontent.com/kirgk25/storage/main/table-fixed-scroll.gif">
</picture>
<hr>

## How to use it

### Step 1
Install the package using npm:<br>
```
npm install table-fixed-scroll
```

### Step 2
Load the package into your JavaScript code by one of two methods:<br>

#### Method 1. Using import
```
import * as tableFixedScroll from 'table-fixed-scroll'
```

#### Method 2. Using require
```
const tableFixedScroll = require('table-fixed-scroll');
```

### Step 3
Initialize the package in your JavaScript code:<br>
```
tableFixedScroll.init();
```

### Step 4

#### Vertical scrolling

If you want <i>column</i> header cells to be located at the top of the page when scrolling <i>vertically</i>, then add the <i>table-fixed-scroll</i> class to the table

```html
<table class="table-fixed-scroll">
    <thead>...</thead>
    <tbody>...</tbody>
</table>
```

#### Horizontal scrolling

If you want <i>row</i> header cells to be located on the left of the page when scrolling <i>horizontally</i>, then add the <i>table-fixed-scroll-horizontal-cell</i> class to the row header cells

```html
<table>
    <thead>...</thead>
    <tbody>
        <tr>
            <th class="table-fixed-scroll-horizontal-cell" rowspan="2">Header B1</th>
            <th class="table-fixed-scroll-horizontal-cell">Header B2</th>
            <td>Cell 1</td>
            <td>Cell 2</td>
            <td>Cell 3</td>
            <td>Cell 4</td>
            <td>Cell 5</td>
            <td>Cell 6</td>
            <td>Cell 7</td>
        </tr>
    </tbody>
</table>
```

<b>Note:</b> It is possible to use the package for both vertical and horizontal scrolling independently of each other. 

<hr>

## Keywords
- table
- scrolling
- header
- html
- css
- fixed thead
- fixed header
- sticky header
- fixed table header
- pinned table header
- attached table header
- adaptive table header
- sticky table header
- sticky thead
- sticky column header cells
- sticky row header cells
- pin the table header to the top of the page
- scrollable table
- attach the table header to the top of the page after scrolling the page
