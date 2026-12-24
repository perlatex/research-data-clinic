```{=html}
<div class="cards">
  <% for (const [idx, item] of items.entries()) {
     const lines = [].concat(item.question || '');
     const art = [1,2,3,4].includes(Number(item.art)) ? item.art : (idx % 4 + 1);
  %>
  <a class="case c<%- art %>" data-kind="case" data-name="<%- item.title %>"
     aria-haspopup="dialog" href="<%- item.video %>">
    <div class="case-copy">
      <span class="number">案例 <%= idx+1 %></span>
      <h3><%- item.title %></h3>
      <p><% for(const [i,line] of lines.entries()) { %><% if(i) { %><br><% } %><%- line %><% } %></p>
      <span class="watch"><svg class="icon" aria-hidden="true"><use href="#i-play"/></svg>观看案例 <span class="time"><%- item.duration %></span></span>
    </div>
    <% if (item.cover) { %>
    <img class="illustration custom-cover" src="<%- item.cover %>" alt="" loading="lazy">
    <% } else { %>
    <div class="illustration" aria-hidden="true"></div>
    <% } %>
  </a>
  <% } %>
</div>
```
