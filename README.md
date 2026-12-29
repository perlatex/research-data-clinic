# 科研数据会诊室

四川师范大学图书馆的单页 Quarto 网站。首页按服务定位、四步流程图、教学工作、学科服务、培训案例、咨询和合作的顺序展示。日常更新主要编辑一个 QMD 和三份 YAML。

[访问科研数据会诊室](https://perlatex.github.io/research-data-clinic/)

## 更新网站

在 `main` 分支修改内容，运行 `quarto preview` 本地预览。确认无误后，在项目根目录依次执行以下三条命令。

```bash
git add .
git commit -m "更新讲座名称"
make publish
```

将“更新讲座名称”换成本次修改的简短说明。如果已经提交了全部修改，直接运行 `make publish` 即可。

发布命令会渲染网站，核对视频和图片原件，推送 `main`，再用 Quarto 将网页发布到 `gh-pages`。GitHub Pages 会自动部署该分支。单独推送 `main` 只更新源码。
