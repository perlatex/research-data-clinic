.PHONY: publish
publish:
	@test "$$(git branch --show-current)" = main && test -z "$$(git status --porcelain)" || { echo "请先在 main 上提交全部更改。"; exit 1; }
	quarto render
	test -s _site/index.html
	diff -qr videos _site/videos
	diff -qr assets _site/assets
	git push origin main
	quarto publish gh-pages --no-render --no-browser --no-prompt
