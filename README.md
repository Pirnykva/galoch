# Миллион галочек

[Открыть поле](https://pirnykva.github.io/galoch/)

GitHub Pages публикует index.html из корня gh-pages. Каждые две секунды открытая вкладка запрашивает /field у отдельного Worker. Отметки хранятся в R2 (BUCKET) в виде битового массива. Повторный клик снимает отметку для всех.

Для сборки Worker нужны Node.js и Bash. Команда `bash build.sh` создаёт dist/server/index.js. Изменения Worker требуют отдельного деплоя с привязанным хранилищем BUCKET.
