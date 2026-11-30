# Hem & familj

Statiska widgets för Notion, publicerade via GitHub Pages.

- `index.html`: klickbart årshjul.
- `navigation.html`: startsidans navigationsmeny.
- `js/config.js`: månadssidor, färger och länk till hela årshjulet.
- `css/`: separata stilmallar.

Ingen byggprocess krävs. Testa lokalt med `python -m http.server 8000` och öppna respektive HTML-sida via localhost. Formatera med `npx prettier --write .`.

Notion-länkar i navigationsmenyn ligger i navigation.html. Externa appar öppnas i ny flik, Notion-sidor i överordnat fönster. Notions egna embed-menyer styrs inte av dessa widgets.

Kontrollera båda widgetarna i Notions mobilapp efter publicering.
