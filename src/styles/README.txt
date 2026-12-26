Study Hub stylesheet split

Replace src/styles/home.css with the supplied home.css.
Copy all numbered CSS files beside it in src/styles/.
Keep HomePage.tsx importing ../styles/home.css; no other import changes are needed.

The numbered files are sequential slices of the original stylesheet. They are split only at complete top-level CSS rule boundaries, preserving all original rules, nested media queries, comments, and cascade order. Do not reorder the @import statements in home.css.
