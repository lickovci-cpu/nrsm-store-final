# NŘŠM — Product Graphics & Tag Rule

Toto pravidlo platí pro každý současný i budoucí produkt.

- **Žádný produkt nevychází jen z běžného fontu, sloganu nebo vycentrovaného textu.** Název a hláška mohou zůstat, ale musí být součástí vlastního handstyle, tagu, kresby, symbolu, xeroxu nebo distortion kompozice.
- **Tag system:** primary NŘŠM handstyle pro hlavní plochu; secondary rychlý podpis pro rukávy, záda a štítky; collection tags pro dropy; micro tag jako detail.
- **Každý design potřebuje grafický nosič:** NŘŠM tag, vlastní symbol, ruční kresbu, marker, škrábanou linku, xerox texture, distortion nebo originální ilustraci.
- **Mockup není hotový, pokud potisk nepůsobí jako součást textilu.** Před zveřejněním se kontroluje měřítko, umístění, perspektiva, záhyby, světlo, kontrast a ink texture.
- **Vstupní filtr:** „Oblékl by si to člověk na rave, warehouse party nebo underground event?“ Pokud ne, návrh jde do přepracování nebo se vyřadí.

Aktuální rozhodnutí pro všechny produkty je v `PRODUCT_AUDIT.json`. Aktivní storefront zobrazuje pouze položky se stavem `PONECHAT`.

## Phase 2 visual gate

Before a product returns to the active drop, its **actual mockup** must be reviewed at desktop and mobile widths. The reviewer must confirm a readable handstyle/tag or original illustration, sharp source artwork, realistic print scale and placement, fabric interaction, consistent light/shadow/perspective, and no visible AI artefacts. Product metadata alone never passes this gate.

If those visual checks cannot be performed from the available source assets, the product remains in `PŘEPRACOVAT`; it is not promoted based on its title or collection. Interface overlays must not imitate a garment print or mask mockup defects.
