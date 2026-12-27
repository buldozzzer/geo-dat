# GeoIP и GeoSite

Выберите одну сборку и скачайте оба файла из одной папки или одного релиза. Для всех сборок используются имена `geoip.dat` и `geosite.dat`. Для Happ и Incy можно сразу скопировать [профиль маршрутизации](#routing).

## Скачать файлы

Базовые файлы находятся в корне, российские в `ru/`, китайские в `cn/`. Ссылки jsDelivr и GitHub Raw следуют за веткой `main`. В столбце GitHub Releases доступны прямые ссылки на файлы указанной версии. Пометка [Latest](https://github.com/buldozzzer/geo-dat/releases/latest) относится к базовой сборке.

<!-- downloads -->
| Сборка | Файл | jsDelivr | GitHub Releases | GitHub Raw |
| --- | --- | --- | --- | --- |
| [Базовая сборка](https://github.com/buldozzzer/geo-dat/releases/tag/geodata-7aed6641ba121712-base) | [geoip.dat](geoip.dat) | [Скачать](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/geoip.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/download/geodata-7aed6641ba121712-base/geoip.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/geoip.dat) |
| [Базовая сборка](https://github.com/buldozzzer/geo-dat/releases/tag/geodata-7aed6641ba121712-base) | [geosite.dat](geosite.dat) | [Скачать](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/geosite.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/download/geodata-7aed6641ba121712-base/geosite.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/geosite.dat) |
| [Россия](https://github.com/buldozzzer/geo-dat/releases/tag/geodata-7aed6641ba121712-ru) | [ru/geoip.dat](ru/geoip.dat) | [Скачать](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/ru/geoip.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/download/geodata-7aed6641ba121712-ru/geoip.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/ru/geoip.dat) |
| [Россия](https://github.com/buldozzzer/geo-dat/releases/tag/geodata-7aed6641ba121712-ru) | [ru/geosite.dat](ru/geosite.dat) | [Скачать](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/ru/geosite.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/download/geodata-7aed6641ba121712-ru/geosite.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/ru/geosite.dat) |
| [Китай](https://github.com/buldozzzer/geo-dat/releases/tag/geodata-7aed6641ba121712-cn) | [cn/geoip.dat](cn/geoip.dat) | [Скачать](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/cn/geoip.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/download/geodata-7aed6641ba121712-cn/geoip.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/cn/geoip.dat) |
| [Китай](https://github.com/buldozzzer/geo-dat/releases/tag/geodata-7aed6641ba121712-cn) | [cn/geosite.dat](cn/geosite.dat) | [Скачать](https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/cn/geosite.dat) | [Скачать](https://github.com/buldozzzer/geo-dat/releases/download/geodata-7aed6641ba121712-cn/geosite.dat) | [Скачать](https://raw.githubusercontent.com/buldozzzer/geo-dat/main/cn/geosite.dat) |
<!-- /downloads -->

**Переход со старых версий.** Обновите адреса региональных баз в подписке или повторно импортируйте профиль нужного региона. В прошлых релизах сохранены прежние имена. Если используете Xray, замените обе базы и соответствующие правила одновременно.

<a id="routing"></a>

## Happ и Incy

Скопируйте одну строку целиком, начиная с `happ://routing/add/`, в заголовок `routing` ответа сервера подписки. Для ручного импорта в Incy замените начальное `happ://` на `incy://`. Все варианты используют имя `zgcvpn`. Дождитесь загрузки обеих баз и переподключитесь.

Дата обновления каждого профиля рассчитана по полю `LastUpdated` и указана по московскому времени (UTC+3). Под ссылкой импорта можно раскрыть весь JSON, закодированный в Base64.

### Базовая сборка

[Профиль в JSON](routing.json) · **Обновлён 02.09.2026, 09:50:51 МСК** · LastUpdated `1788331851`

Списки Direct, Proxy и Block пусты.

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc4ODMzMTg1MSIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

<!-- decoded -->
<details>
<summary>Показать содержимое Base64 в формате JSON</summary>

```json
{
  "Name": "zgcvpn",
  "GlobalProxy": "true",
  "RouteOrder": "block-proxy-direct",
  "RemoteDNSType": "DoU",
  "RemoteDNSDomain": "",
  "RemoteDNSIP": "1.1.1.1",
  "DomesticDNSType": "DoU",
  "DomesticDNSDomain": "",
  "DomesticDNSIP": "1.1.1.1",
  "Geoipurl": "https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/geoip.dat",
  "Geositeurl": "https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/geosite.dat",
  "LastUpdated": "1788331851",
  "DnsHosts": {},
  "DirectSites": [],
  "DirectIp": [],
  "ProxySites": [],
  "ProxyIp": [],
  "BlockSites": [],
  "BlockIp": [],
  "DomainStrategy": "IPIfNonMatch",
  "FakeDNS": "false",
  "UseChunkFiles": "true"
}
```

</details>
<!-- /decoded -->

### Россия

[Профиль в JSON](ru/routing.json) · **Обновлён 27.12.2026, 14:07:26 МСК** · LastUpdated `1798369646`

Списки правил пусты. Для прямого доступа к российским ресурсам добавьте `geosite:ru` и `geoip:ru` в Direct вручную.

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6ImJsb2NrLXByb3h5LWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vcnUvZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9ydS9nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc5ODM2OTY0NiIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOltdLCJEaXJlY3RJcCI6W10sIlByb3h5U2l0ZXMiOltdLCJQcm94eUlwIjpbXSwiQmxvY2tTaXRlcyI6W10sIkJsb2NrSXAiOltdLCJEb21haW5TdHJhdGVneSI6IklQSWZOb25NYXRjaCIsIkZha2VETlMiOiJmYWxzZSIsIlVzZUNodW5rRmlsZXMiOiJ0cnVlIn0
```

<!-- decoded -->
<details>
<summary>Показать содержимое Base64 в формате JSON</summary>

```json
{
  "Name": "zgcvpn",
  "GlobalProxy": "true",
  "RouteOrder": "block-proxy-direct",
  "RemoteDNSType": "DoU",
  "RemoteDNSDomain": "",
  "RemoteDNSIP": "1.1.1.1",
  "DomesticDNSType": "DoU",
  "DomesticDNSDomain": "",
  "DomesticDNSIP": "1.1.1.1",
  "Geoipurl": "https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/ru/geoip.dat",
  "Geositeurl": "https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/ru/geosite.dat",
  "LastUpdated": "1798369646",
  "DnsHosts": {},
  "DirectSites": [],
  "DirectIp": [],
  "ProxySites": [],
  "ProxyIp": [],
  "BlockSites": [],
  "BlockIp": [],
  "DomainStrategy": "IPIfNonMatch",
  "FakeDNS": "false",
  "UseChunkFiles": "true"
}
```

</details>
<!-- /decoded -->

### Китай

[Профиль в JSON](cn/routing.json) · **Обновлён 27.12.2026, 14:57:27 МСК** · LastUpdated `1798372647`

Порядок проверки — **Proxy → Block → Direct**.

1. [Домены VK](cn/vk.txt) (`geosite:vk`) и DNS `1.1.1.1` идут через прокси. Это правило действует и для доменов VK, попавших в рекламные списки.
2. Профиль блокирует рекламные домены по спискам `geosite:category-ads` и `geosite:category-ads-all`, а рекламные IP по списку `geoip:ads`.
3. Китайские домены и IP (`geosite:cn` и `geoip:cn`) идут напрямую. Остальные соединения идут через прокси.

В китайском профиле отключена [обрезка геобаз Happ](https://www.happ.su/main/ru/dev-docs/routing) (`UseChunkFiles` = `"false"`). Так [правила Xray](cn/xray-routing.json) получают доступ ко всем разделам, включая `geosite:category-ads`. Если Happ сообщает об отсутствии раздела, обновите профиль по строке ниже, дождитесь загрузки обеих баз и переподключитесь.

```text
happ://routing/add/eyJOYW1lIjoiemdjdnBuIiwiR2xvYmFsUHJveHkiOiJ0cnVlIiwiUm91dGVPcmRlciI6InByb3h5LWJsb2NrLWRpcmVjdCIsIlJlbW90ZUROU1R5cGUiOiJEb1UiLCJSZW1vdGVETlNEb21haW4iOiIiLCJSZW1vdGVETlNJUCI6IjEuMS4xLjEiLCJEb21lc3RpY0ROU1R5cGUiOiJEb1UiLCJEb21lc3RpY0ROU0RvbWFpbiI6IiIsIkRvbWVzdGljRE5TSVAiOiIxLjEuMS4xIiwiR2VvaXB1cmwiOiJodHRwczovL2Nkbi5qc2RlbGl2ci5uZXQvZ2gvYnVsZG96enplci9nZW8tZGF0QG1haW4vY24vZ2VvaXAuZGF0IiwiR2Vvc2l0ZXVybCI6Imh0dHBzOi8vY2RuLmpzZGVsaXZyLm5ldC9naC9idWxkb3p6emVyL2dlby1kYXRAbWFpbi9jbi9nZW9zaXRlLmRhdCIsIkxhc3RVcGRhdGVkIjoiMTc5ODM3MjY0NyIsIkRuc0hvc3RzIjp7fSwiRGlyZWN0U2l0ZXMiOlsiZ2Vvc2l0ZTpjbiJdLCJEaXJlY3RJcCI6WyJnZW9pcDpjbiJdLCJQcm94eVNpdGVzIjpbImdlb3NpdGU6dmsiXSwiUHJveHlJcCI6WyIxLjEuMS4xLzMyIl0sIkJsb2NrU2l0ZXMiOlsiZ2Vvc2l0ZTpjYXRlZ29yeS1hZHMiLCJnZW9zaXRlOmNhdGVnb3J5LWFkcy1hbGwiXSwiQmxvY2tJcCI6WyJnZW9pcDphZHMiXSwiRG9tYWluU3RyYXRlZ3kiOiJJUElmTm9uTWF0Y2giLCJGYWtlRE5TIjoiZmFsc2UiLCJVc2VDaHVua0ZpbGVzIjoiZmFsc2UifQ
```

<!-- decoded -->
<details>
<summary>Показать содержимое Base64 в формате JSON</summary>

```json
{
  "Name": "zgcvpn",
  "GlobalProxy": "true",
  "RouteOrder": "proxy-block-direct",
  "RemoteDNSType": "DoU",
  "RemoteDNSDomain": "",
  "RemoteDNSIP": "1.1.1.1",
  "DomesticDNSType": "DoU",
  "DomesticDNSDomain": "",
  "DomesticDNSIP": "1.1.1.1",
  "Geoipurl": "https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/cn/geoip.dat",
  "Geositeurl": "https://cdn.jsdelivr.net/gh/buldozzzer/geo-dat@main/cn/geosite.dat",
  "LastUpdated": "1798372647",
  "DnsHosts": {},
  "DirectSites": [
    "geosite:cn"
  ],
  "DirectIp": [
    "geoip:cn"
  ],
  "ProxySites": [
    "geosite:vk"
  ],
  "ProxyIp": [
    "1.1.1.1/32"
  ],
  "BlockSites": [
    "geosite:category-ads",
    "geosite:category-ads-all"
  ],
  "BlockIp": [
    "geoip:ads"
  ],
  "DomainStrategy": "IPIfNonMatch",
  "FakeDNS": "false",
  "UseChunkFiles": "false"
}
```

</details>
<!-- /decoded -->

## Xray

Скопируйте `geoip.dat` и `geosite.dat` выбранной сборки в каталог геобаз Xray. Добавьте секцию `routing` из конфигурации для [России](ru/xray-routing.json) или [Китая](cn/xray-routing.json). В конфигурациях используются выходы с тегами `proxy`, `direct` и `block`.

В китайской конфигурации после блокировки BitTorrent Xray проверяет `geosite:vk` до рекламных фильтров и правил Китая. Все совпадения VK, включая рекламные и аналитические домены VK, идут через `proxy`. Для остальных ресурсов рекламные фильтры Xray сохранены. Для применения доменных правил к соединениям по IP ядру нужно знать домен, например из TLS SNI при включённом `sniffing`.

## Обновление баз и профилей

1. Обновите нужную пару файлов. Для обновления категории VK выполните `node cn/build-vk.cjs /path/to/geosite.dat` с полной базой, содержащей `VK` и `MAILRU-GROUP`. Команда обновит `cn/geosite.dat` и [список правил](cn/vk.txt).
2. После изменения баз или правил увеличьте строковое поле `LastUpdated` в соответствующем `routing.json`. Укажите время обновления в секундах Unix.
3. Выполните `node build-profiles.cjs` из корня репозитория. Скрипт обновит ссылки на релизы, даты, строки импорта и расшифровки JSON. В каждой строке после префикса идёт JSON в UTF-8, закодированный в Base64 без завершающих знаков `=`.
4. Проверьте результат командами `node build-profiles.cjs --check` и `node cn/build-vk.cjs --check`. Для сверки VK с полной базой укажите путь к ней перед `--check`.

При изменении баз в `main` GitHub Actions публикует три релиза. Идентификатор набора зависит от содержимого всех шести файлов. В каждом релизе доступны два отдельных файла. Адреса jsDelivr в профилях остаются постоянными.

[Источники данных и ограничения](NOTICE.md) · [История релизов](https://github.com/buldozzzer/geo-dat/releases)
