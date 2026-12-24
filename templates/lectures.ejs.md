```{=html}
<% if (items.length) { const first = items[0]; %>
<div class="lecture-list" aria-label="往期讲座">
  <h3>往期讲座</h3>
  <% for (const item of items) { %>
  <a data-kind="lecture" data-name="<%- item.title %>"
     aria-haspopup="dialog" href="<%- item.video %>">
    <svg class="icon" aria-hidden="true"><use href="#i-play"/></svg>
    <span><%- item.title %></span><span class="time"><%- item.duration %></span>
  </a>
  <% } %>
</div>
<a data-featured aria-haspopup="dialog" href="<%- first.video %>" class="feature" aria-label="播放<%- first.title %>">
  <div class="posters" aria-hidden="true">
    <% for (let n=1; n<=5; n++) { %><img loading="lazy" alt="" src="assets/lecture<%= n %>.webp"><% } %>
  </div>
  <span class="big-play"><svg class="icon" aria-hidden="true"><use href="#i-tri"/></svg></span>
  <span class="film-line"><strong><%- first.title %></strong><span class="time"><%- first.duration %></span></span>
</a>
<% } %>
```
