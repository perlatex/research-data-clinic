# 科研数据会诊室

四川师范大学图书馆的单页 Quarto 网站。首页按服务定位、四步流程图、教学工作、学科服务、培训案例、咨询和合作的顺序展示。日常更新主要编辑一个 QMD 和三份 YAML。

[访问科研数据会诊室](https://perlatex.github.io/research-data-clinic/)

## 更新网站

在 `main` 上编辑，运行 `quarto preview` 本地预览。确认无误并提交源码后，在项目根目录运行 `make publish`。

发布命令会渲染网站，核对视频和图片原件，推送 `main`，再用 Quarto 将网页发布到 `gh-pages`。GitHub Pages 会自动部署该分支。单独推送 `main` 只更新源码。
