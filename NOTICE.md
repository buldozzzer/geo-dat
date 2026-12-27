# Mainland China routing data

The files in `cn/` use CN for mainland China. In the Xray example, VK uses
the proxy before advertising and direct rules. Other advertising filters
remain in effect. CN, PRIVATE and WECHAT use direct routing. The Happ/Incy
profile routes VK through the proxy before blocking CATEGORY-ADS,
CATEGORY-ADS-ALL and GeoIP ADS. It uses CN for direct routing.
Use the proxy for other traffic. HK, MO and TW are separate
regions in the source databases. CN-WITHOUT-BGP is optional and is excluded
from the default direct rules. The messenger and Twitch notes below also
apply to the files in `cn/`.

## VK domain rules

The [VK list](cn/vk.txt) includes every rule from the local snapshot of
[VK](https://github.com/v2fly/domain-list-community/blob/master/data/vk)
and VK-branded domains from
[MAILRU-GROUP](https://github.com/v2fly/domain-list-community/blob/master/data/mailru-group),
plus the shared video domains `mycdn.me` and `okcdn.ru`. Subdomains of those
shared CDNs can also serve other applications. Exact matches and attributes
are retained in the binary. This exception covers VK advertising and telemetry.
No new IP ranges are assigned to VK.

# Twitch routing data

The TWITCH IP category uses the IVS_LOW_LATENCY prefixes in the
[AWS public IP list](https://ip-ranges.amazonaws.com/ip-ranges.json)
from 2026-12-25. Other Amazon IVS customers share this infrastructure.
Keep the TWITCH domain category enabled for endpoints outside these ranges.

# Messenger routing data

The files in `ru/` include TELEGRAM, WHATSAPP and their union MESSENGERS.
Telegram prefixes come from https://core.telegram.org/resources/cidr.txt.
The WhatsApp IPv4 subset uses the 2025-12-18 snapshot from
https://github.com/HybridNetworks/whatsapp-cidr filtered against the local
FACEBOOK network list. It is historical and incomplete. Shared addresses may
also serve other Meta products. These rules do not identify arbitrary P2P peers.

## HybridNetworks data

MIT License

Copyright (c) 2022 HybridNetworks Ltd

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
