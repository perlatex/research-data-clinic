```{=html}
<ul class="course-grid">
  <% for (const item of items) {
    const art = ['data','psychology','language'].includes(item.art) ? item.art : 'data';
  %>
  <li class="course">
    <div class="subject subject-<%- art %>" aria-hidden="true"></div>
    <div class="course-info">
      <h3><%- item.title %></h3>
      <p><%- item.audience %></p>
    </div>
  </li>
  <% } %>
</ul>
```
