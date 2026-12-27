# GeoIP и GeoSite

Выберите одну из трёх пар баз. GeoIP содержит IP-подсети, GeoSite — доменные правила. Для Happ и Incy можно сразу скопировать [значение заголовка `routing`](#routing).

## Скачать файлы

Основные ссылки ведут на jsDelivr из ветки `main`. Если CDN недоступен, используйте [последний релиз GitHub](https://github.com/buldozzzer/geo-dat/releases/latest) или GitHub Raw.

| Сборка | Файл | jsDelivr | GitHub Releases | GitHub Raw |
| --- | --- | --- | --- | --- |
| Базовая | `geoip.dat` | [geoip.dat](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/geoip.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/latest/download/geoip.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/geoip.dat) |
| Базовая | `geosite.dat` | [geosite.dat](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/geosite.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/latest/download/geosite.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/geosite.dat) |
| Россия | `ru-geoip.dat` | [ru-geoip.dat](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/ru-geoip.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/latest/download/ru-geoip.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/ru-geoip.dat) |
| Россия | `ru-geosite.dat` | [ru-geosite.dat](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/ru-geosite.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/latest/download/ru-geosite.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/ru-geosite.dat) |
| Китай | `cn-geoip.dat` | [cn-geoip.dat](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/cn-geoip.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/latest/download/cn-geoip.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/cn-geoip.dat) |
| Китай | `cn-geosite.dat` | [cn-geosite.dat](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/cn-geosite.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/latest/download/cn-geosite.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/cn-geosite.dat) |

<a id="routing"></a>

## Happ и Incy

Скопируйте **одну строку целиком**, начиная с `happ://routing/add/`, и передайте её как значение заголовка `routing` в ответе сервера подписки. Все три варианта используют имя профиля `zgcvpn`.

В базовой и российской строках списки правил пусты. Для прямого доступа к российским ресурсам добавьте `geosite:ru` и `geoip:ru` в Direct вручную. В китайской строке правила уже заполнены.

### Базовая сборка

`geoip.dat` · `geosite.dat` · LastUpdated `1788331851`

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc4ODMzMTg1MSIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

### Россия

`ru-geoip.dat` · `ru-geosite.dat` · LastUpdated `1798205320`

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vcnUtZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9ydS1nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc5ODIwNTMyMCIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

### Китай

`cn-geoip.dat` · `cn-geosite.dat` · LastUpdated `1798368587` · [Правила в JSON](cn-routing.json)

Порядок проверки в Happ и Incy — **Proxy → Block → Direct**. [Домены VK](cn-vk.txt) (`geosite:vk`) и DNS `1.1.1.1` идут через прокси. Списки Block пусты. Китайские домены и IP (`geosite:cn` и `geoip:cn`) идут напрямую. Для остальных соединений используется прокси.

Для ручного импорта в Happ скопируйте строку ниже. В Incy замените только начальное `happ://` на `incy://`. Дождитесь загрузки обеих баз, выберите обновлённый профиль `zgcvpn` и переподключитесь. Если профиль задан подпиской, замените в ней заголовок `routing` и обновите подписку на устройстве.

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6InByb3h5LWJsb2NrLWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vY24tZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9jbi1nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc5ODM2ODU4NyIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOlsiZ2Vvc2l0ZTpjbiJdLCJEaXJlY3RJcCI6WyJnZW9pcDpjbiJdLCJQcm94eVNpdGVzIjpbImdlb3NpdGU6dmsiXSwiUHJveHlJcCI6WyIxLjEuMS4xLzMyIl0sIkJsb2NrU2l0ZXMiOltdLCJCbG9ja0lwIjpbXSwiRG9tYWluU3RyYXRlZ3kiOiJJUElmTm9uTWF0Y2giLCJGYWtlRE5TIjoiZmFsc2UiLCJVc2VDaHVua0ZpbGVzIjoidHJ1ZSJ9
```

### Xray для Китая

Добавьте секцию `routing` из [xray-routing-cn.json](xray-routing-cn.json) в конфигурацию Xray. Используйте выходы с тегами `proxy`, `direct` и `block`. Поместите `cn-geosite.dat` с категорией `VK` и `cn-geoip.dat` в каталог геобаз Xray без переименования.

После блокировки BitTorrent Xray проверяет `ext:cn-geosite.dat:vk` до рекламных фильтров и правил Китая. Все совпадения VK, включая рекламные и аналитические домены VK, идут через `proxy`. Для остальных ресурсов рекламные фильтры Xray сохранены. Чтобы применить доменные правила к соединениям по IP, ядру нужно знать домен, например из TLS SNI при включённом `sniffing`.

## Обновление профиля

После префикса `happ://routing/add/` идёт JSON в кодировке UTF-8, преобразованный в Base64 без завершающих знаков `=`. При обновлении сохраните правила выбранной сборки.

| Поле | Значение |
| --- | --- |
| `Geoipurl` | Ссылка jsDelivr на выбранный файл GeoIP |
| `Geositeurl` | Ссылка jsDelivr на файл GeoSite из той же пары |
| `LastUpdated` | Время последнего изменения правил или баз в секундах Unix. Значение должно быть больше предыдущего |

После изменения баз или правил пересоберите строку нужной пары с новым `LastUpdated`. Ссылки `@main` остаются прежними.

Для Китая измените [cn-routing.json](cn-routing.json) и выполните `node build-cn-profile.cjs` в папке репозитория. Команда `node build-cn-profile.cjs --check` проверяет совпадение строки с JSON без записи файлов.

Для обновления категории VK выполните `node build-cn-vk.cjs /path/to/geosite.dat` с полной базой, содержащей `VK` и `MAILRU-GROUP`. Команда обновит `cn-geosite.dat` и [список правил](cn-vk.txt). Затем повысьте `LastUpdated` и пересоберите строку профиля.

Команда `node build-cn-vk.cjs --check` сверяет список с базой и проверяет приоритет VK в обоих профилях. Для дополнительной сверки с источником укажите путь к полной базе перед `--check`.

[Источники данных и ограничения](NOTICE.md) · [История релизов](https://github.com/buldozzzer/geo-dat/releases)
