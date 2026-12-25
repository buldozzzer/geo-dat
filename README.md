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

В профилях указаны адреса баз. Списки Direct, Proxy и Block оставлены пустыми. Для прямого подключения к российским или китайским ресурсам добавьте в правила Direct категории соответствующей сборки.

### Базовая сборка

`geoip.dat` · `geosite.dat` · LastUpdated `1788331851`

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc4ODMzMTg1MSIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

### Россия

`ru-geoip.dat` · `ru-geosite.dat` · LastUpdated `1798205320` · Direct `geosite:ru` и `geoip:ru`

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vcnUtZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9ydS1nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc5ODIwNTMyMCIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

### Китай

`cn-geoip.dat` · `cn-geosite.dat` · LastUpdated `1798205828` · Direct `geosite:cn` и `geoip:cn`

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vY24tZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9jbi1nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc5ODIwNTgyOCIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

## Обновление профиля

После префикса `happ://routing/add/` идёт JSON в кодировке UTF-8, преобразованный в Base64 без завершающих знаков `=`. Для каждой сборки меняются три строковых поля.

| Поле | Значение |
| --- | --- |
| `Geoipurl` | Ссылка jsDelivr на выбранный файл GeoIP |
| `Geositeurl` | Ссылка jsDelivr на файл GeoSite из той же пары |
| `LastUpdated` | Время последнего коммита, изменившего один из двух файлов, в секундах Unix |

После обновления баз пересоберите строку нужной пары с новым `LastUpdated`. Ссылки `@main` остаются прежними.

[Источники данных и ограничения](NOTICE.md) · [История релизов](https://github.com/buldozzzer/geo-dat/releases)
