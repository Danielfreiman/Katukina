"""Recover public product copy from verified legacy URLs for a local WooCommerce import."""
import concurrent.futures
import json
import time
from pathlib import Path
from urllib.parse import quote, urlparse
from html import escape
from urllib.request import Request, urlopen
from lxml import html

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "wordpress/tools/.imports/storefront-copy"

def recover(entry):
    sku, paths = entry
    target = OUTPUT / f"{sku}.json"
    if target.is_file():
        return True
    for path in [*paths, f"/i/{sku}"]:
        url = "https://katukina.com" + quote(path, safe="/%")
        for attempt in range(2):
            try:
                with urlopen(Request(url, headers={"User-Agent": "Katukina storefront editorial migration"}), timeout=22) as response:
                    if urlparse(response.url).hostname != "katukina.com":
                        continue
                    final_path = urlparse(response.url).path.rstrip("/")
                    body = response.read()
                doc = html.fromstring(body)
                names = doc.xpath('//h1[contains(@class,"bodyfont")]')
                sections = doc.xpath('//*[@id="item_description"]')
                if not names or doc.xpath('string(//*[@id="iid"]/@value)') != sku:
                    break
                if not sections or not sections[0].text_content().strip():
                    # Older listings keep editorial text on each presentation.
                    # Preserve the association with its original form, including colour or size.
                    variants = []
                    for node in doc.xpath('//*[@data-ioid and @data-iid]'):
                        form_id = node.get("data-ioid", "")
                        if node.get("data-iid") != sku or not form_id.isdigit():
                            continue
                        form_url = "https://katukina.com/item/" + final_path.rsplit("/", 1)[1] + "/" + form_id
                        with urlopen(Request(form_url, headers={"User-Agent":"Katukina editorial migration"}), timeout=22) as res:
                            form = html.fromstring(res.read())
                        if form.xpath('string(//*[@id="iid"]/@value)') != sku or form.xpath('string(//*[@id="ioid"]/@value)') != form_id:
                            continue
                        content = form.xpath('//*[@id="dynamic_desc"]')
                        if not content:
                            continue
                        parts = [html.tostring(p, encoding="unicode") for p in content[0] if p.text_content().strip()
                                 and not p.xpath('.//span[contains(@class,"grey")]')
                                 and not p.text_content().startswith("Prices below have been reduced")]
                        if parts:
                            label = " · ".join(node.xpath('.//*[contains(@class,"option-details") and not(contains(@class,"sku"))]/span[@class="option-details-value"]/text()'))
                            variants.append((label or sku+"-"+form_id, "".join(parts)))
                    if not variants:
                        break
                    content = variants[0][1] if len(set(v for _,v in variants)) == 1 else "".join("<h3>"+escape(k)+"</h3>"+v for k,v in variants)
                    target.write_text(json.dumps({"sku":sku,"source":url,"title":names[0].text_content().strip(),"html":content},ensure_ascii=False),encoding="utf-8")
                    return True
                # The hidden master identifier was matched above for both layouts.
                section = sections[0]
                content = (section.text or "") + "".join(html.tostring(child, encoding="unicode") for child in section)
                target.write_text(json.dumps({"sku": sku, "source": url, "title": names[0].text_content().strip(), "html": content}, ensure_ascii=False), encoding="utf-8")
                return True
            except (OSError, ValueError):
                if not attempt:
                    time.sleep(1)
    return False

if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    urls = json.loads((ROOT / "lib/commerce/legacy-product-paths.json").read_text(encoding="utf-8"))
    products = {}
    for path, sku in urls.items():
        products.setdefault(sku, []).append(path)
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(recover, products.items()))
    print(f"{sum(results)} of {len(results)} product descriptions recovered.")
