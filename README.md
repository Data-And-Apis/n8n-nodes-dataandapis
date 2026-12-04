# n8n-nodes-dataandapis

An [n8n](https://n8n.io/) community node for [Data and APIs](https://dataandapis.com/?ref=n8n). It adds one node, **Data and APIs**, with 38 operations for the checks and lookups that workflows need most: validate VAT numbers, emails, phone numbers and IBANs, screen names against sanctions lists, look up places, holidays, exchange rates, tax rates, products and more.

One API key covers every operation. The Free plan gives 500 tokens a month and needs no card.

- [Installation](#installation)
- [Credentials](#credentials)
- [Operations](#operations)
- [Example workflow](#example-workflow)
- [Use any other Data and APIs endpoint](#use-any-other-data-and-apis-endpoint)
- [Compatibility](#compatibility)
- [Resources](#resources)

## Installation

### Self-hosted n8n

1. Open your n8n instance.
2. Go to **Settings > Community Nodes**.
3. Select **Install**.
4. Enter the npm package name: `n8n-nodes-dataandapis`
5. Agree to the [risks](https://docs.n8n.io/integrations/community-nodes/risks/) of using community nodes and select **Install**.

The **Data and APIs** node is now in the nodes panel.

### n8n Cloud

The node is verified by n8n, so on n8n Cloud it installs from the canvas: open the nodes panel, search for **Data and APIs** and select **Install node**. If it doesn't show up, turn on the **Verified Community Nodes** option in the n8n Cloud Admin Panel and restart your instance.

## Credentials

1. Create a free account at [dataandapis.com](https://dataandapis.com/sign-up?ref=n8n).
2. On the dashboard, select **Generate API Key** and copy the key.
3. In n8n, create a **Data and APIs API** credential and paste the key into **API Key**.
4. Select **Save**. n8n checks the key with a call that costs no tokens.

## Operations

Each call costs the number of tokens shown. A call that fails is not charged.

| Resource | Operation | What it does | Tokens |
| --- | --- | --- | --- |
| Bank Account | Validate IBAN | Checks length, country format and check digits | 1 |
| Bank Account | Validate SWIFT/BIC | Checks the format and splits the code into its parts | 1 |
| Currency | Convert | Converts an amount at European Central Bank reference rates | 5 |
| Currency | Get Rates | Returns the rates against a base currency | 5 |
| Email | Validate | Checks syntax, mail servers and disposable providers, and suggests typo fixes | 10 |
| Email | Check Disposable | Checks whether the address belongs to a disposable mail provider | 1 |
| Healthcare Provider | Get | Returns a US provider by NPI number | 1 |
| Healthcare Provider | Get Many | Searches US providers by name, place or specialty | 1 |
| IP Address | Get | Returns country, network, datacenter and Tor flags and a risk score | 1 |
| Location | Geocode | Finds the coordinates of a city or place | 2 |
| Location | Reverse Geocode | Finds the nearest city or town to coordinates | 2 |
| Location | Get Postal Code | Returns the places and coordinates of a postal code | 2 |
| Location | Get Local Time | Returns the current time and UTC offset of a time zone | 1 |
| Nonprofit | Get | Returns a US tax-exempt organization by EIN, with deductibility | 1 |
| Nonprofit | Get Many | Searches US tax-exempt organizations | 1 |
| Phone Number | Validate | Checks a number and returns it in E.164 and other formats | 1 |
| Product | Get | Returns a food or consumer product by barcode | 1 |
| Product | Get Latest Recalls | Lists the most recent US consumer product recalls | 1 |
| Public Holiday | Check Date | Tells whether a date is a nationwide public holiday | 1 |
| Public Holiday | Get Next | Lists the upcoming public holidays of a country | 1 |
| Public Holiday | Get Many | Lists the public holidays of a country in a year | 1 |
| QR Code | Generate | Creates a PNG image of a QR code (binary output) | 1 |
| Sanctions List | Screen Name | Checks a name against OFAC, UN, EU and UK sanctions lists | 1 |
| Stock Market | Get Status | Tells whether NYSE and Nasdaq trade on a date | 1 |
| Tax | Calculate | Works out net, tax and gross from a VAT or US sales tax rate | 1 |
| Tax | Get VAT Rate | Returns the VAT or GST rates of a country | 1 |
| Tax | Get US Sales Tax Rate | Returns the base sales tax rate of a US state | 1 |
| Text | Detect Language | Identifies the language of a text | 1 |
| Text | Analyze Sentiment | Tells whether a text is positive or negative | 10 |
| Text | Check Profanity | Finds profane words and returns a censored version | 1 |
| Text | Translate | Translates a text into another language | 25 |
| VAT Number | Validate | Checks an EU VAT number against the VIES registry | 2 |
| Weather | Get Forecast | Returns current conditions and the forecast for coordinates | 10 |
| Website | Get Metadata | Returns title, description, favicon and social preview data | 10 |
| Website | Detect Tech Stack | Identifies the technologies a website uses | 10 |
| Website | Check SSL Certificate | Reads a host's certificate and its expiry date | 10 |
| Website | Get DNS Records | Looks up the DNS records of a domain | 10 |
| Website | Get WHOIS Record | Returns registrar, name servers and registration dates | 10 |

Operations with large answers have a **Simplify** switch, on by default, that returns the most useful fields. Turn it off to get the full response.

The node can also be used as a tool by n8n's AI Agent node.

## Example workflow

Copy this JSON and paste it onto an empty n8n canvas. It validates one VAT number; replace the trigger with your own.

```json
{
  "nodes": [
    {
      "parameters": {},
      "name": "Run manually",
      "type": "n8n-nodes-base.manualTrigger",
      "typeVersion": 1,
      "position": [0, 0]
    },
    {
      "parameters": {
        "resource": "vatNumber",
        "operation": "validate",
        "vat": "IE6388047V"
      },
      "name": "Validate VAT number",
      "type": "n8n-nodes-dataandapis.dataAndApis",
      "typeVersion": 1,
      "position": [220, 0]
    }
  ],
  "connections": {
    "Run manually": { "main": [[{ "node": "Validate VAT number", "type": "main", "index": 0 }]] }
  }
}
```

The node returns:

```json
{
  "valid": true,
  "vatNumber": "IE6388047V",
  "country": "IE",
  "name": "GOOGLE IRELAND LIMITED",
  "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
  "checkedAt": "2026-12-02T05:27:05.000Z"
}
```

## Use any other Data and APIs endpoint

Data and APIs has more than 120 APIs, and this node covers the ones used most in automations. For the rest, use n8n's **HTTP Request** node with the same credential:

1. Add an **HTTP Request** node.
2. Set **Authentication** to **Predefined Credential Type**.
3. Set **Credential Type** to **Data and APIs API** and pick your credential.
4. Enter the endpoint URL from the [API catalog](https://dataandapis.com/apis?ref=n8n).

## Compatibility

Requires n8n 2.46.1 or later. Tested with n8n 2.49.9.

## Resources

- [Data and APIs catalog](https://dataandapis.com/apis?ref=n8n)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- Questions and problems: [open an issue](https://github.com/Data-And-Apis/n8n-nodes-dataandapis/issues) or write to roy@dataandapis.com

## Development

The operations are described once, in `spec/resources.mjs`. `npm run generate` turns that file into the node's property files under `nodes/DataAndApis/resources/`.

```bash
npm install
npm run generate
npm run lint
npm run build
```

## License

[MIT](LICENSE)
