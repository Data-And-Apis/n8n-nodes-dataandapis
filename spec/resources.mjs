// Every resource and operation of the node, in one place.
// `npm run generate` turns this into nodes/DataAndApis/resources/*.ts.
//
// Field keys: displayName, name (n8n parameter), property (API name when it
// differs), type (string by default), in ('query' by default, 'path', 'body',
// or 'none' for a field that only steers the form), show (extra display
// conditions), plus the usual n8n keys.

const LIMIT = { displayName: 'Limit', name: 'limit', type: 'number', typeOptions: { minValue: 1 }, default: 50, description: 'Max number of results to return' };
const PAGE = { displayName: 'Page', name: 'page', type: 'number', typeOptions: { minValue: 1 }, default: 1, description: 'The page of results to return' };
const COUNTRY_CODE = 'Two-letter country code';
const text = (description) => ({ displayName: 'Text', name: 'text', in: 'body', required: true, typeOptions: { rows: 4 }, description });

export default [
	{
		name: 'Bank Account', value: 'bankAccount',
		operations: [
			{
				name: 'Validate IBAN', value: 'validateIban', action: 'Validate IBAN',
				description: 'Check the length, country format and check digits of an IBAN',
				url: 'https://api-iban-swift.dataandapis.com/v1/iban',
				fields: [{ displayName: 'IBAN', name: 'iban', required: true, placeholder: 'e.g. GB82 WEST 1234 5698 7654 32', description: 'The IBAN to check. Spaces are ignored.' }],
			},
			{
				name: 'Validate SWIFT/BIC', value: 'validateSwift', action: 'Validate SWIFT/BIC code',
				description: 'Check the format of a SWIFT/BIC code and split it into its parts',
				url: 'https://api-iban-swift.dataandapis.com/v1/swift',
				fields: [{ displayName: 'SWIFT/BIC Code', name: 'bic', required: true, placeholder: 'e.g. DEUTDEFF500', description: 'The 8 or 11 character SWIFT/BIC code' }],
			},
		],
	},
	{
		name: 'Currency', value: 'currency',
		operations: [
			{
				name: 'Convert', value: 'convert', action: 'Convert currency amount', default: true,
				description: 'Convert an amount between two currencies at European Central Bank reference rates',
				url: 'https://api-currency.dataandapis.com/v1/convert',
				fields: [
					{ displayName: 'Amount', name: 'amount', type: 'number', typeOptions: { minValue: 0 }, default: 1, required: true, description: 'The amount to convert' },
					{ displayName: 'From Currency', name: 'from', required: true, placeholder: 'e.g. USD', description: 'Three-letter code of the currency to convert from' },
					{ displayName: 'To Currency', name: 'to', required: true, placeholder: 'e.g. EUR', description: 'Three-letter code of the currency to convert to' },
				],
				options: [{ displayName: 'Date', name: 'date', placeholder: 'e.g. 2026-11-27', description: 'Use the rates of this date (YYYY-MM-DD) instead of the latest ones. Up to 90 days back.' }],
			},
			{
				name: 'Get Rates', value: 'getRates', action: 'Get currency exchange rates',
				description: 'Retrieve European Central Bank reference rates against a base currency',
				url: 'https://api-currency.dataandapis.com/v1/rates',
				options: [
					{ displayName: 'Base Currency', name: 'base', placeholder: 'e.g. USD', description: 'Three-letter code of the currency the rates are quoted against. Defaults to EUR.' },
					{ displayName: 'Currencies', name: 'symbols', placeholder: 'e.g. EUR,GBP,JPY', description: 'Comma-separated currency codes to return. Leave empty for all of them.' },
					{ displayName: 'Date', name: 'date', placeholder: 'e.g. 2026-11-27', description: 'Use the rates of this date (YYYY-MM-DD) instead of the latest ones. Up to 90 days back.' },
				],
			},
		],
	},
	{
		name: 'Email', value: 'email',
		operations: [
			{
				name: 'Check Disposable', value: 'checkDisposable', action: 'Check disposable email address',
				description: 'Check whether an email address belongs to a disposable mail provider',
				url: 'https://api-disposable-email.dataandapis.com/v1/check',
				fields: [{ displayName: 'Email', name: 'email', required: true, placeholder: 'e.g. nathan@example.com', description: 'The email address to check' }],
			},
			{
				name: 'Validate', value: 'validate', action: 'Validate email address', default: true,
				description: 'Check that an email address is well formed and that its domain accepts mail',
				url: 'https://api-email-validation.dataandapis.com/v1/validate',
				fields: [{ displayName: 'Email', name: 'email', required: true, placeholder: 'e.g. nathan@example.com', description: 'The email address to check' }],
			},
		],
	},
	{
		name: 'Healthcare Provider', value: 'healthcareProvider',
		operations: [
			{
				name: 'Get', value: 'get', action: 'Get healthcare provider',
				description: 'Retrieve a US healthcare provider by its NPI number',
				url: 'https://api-healthcare-providers.dataandapis.com/v1/providers/{npi}',
				fields: [{ displayName: 'NPI', name: 'npi', in: 'path', required: true, placeholder: 'e.g. 1679576722', description: 'The 10-digit National Provider Identifier' }],
				simplify: { npi: 'provider?.npi', name: 'provider?.name', entityType: 'provider?.entity_type', credential: 'provider?.credential', specialty: 'provider?.specialty', city: 'provider?.practice_location?.city', state: 'provider?.practice_location?.state', phone: 'provider?.practice_location?.phone' },
			},
			{
				name: 'Get Many', value: 'getAll', action: 'Get many healthcare providers',
				description: 'Search US healthcare providers by name, place or specialty',
				url: 'https://api-healthcare-providers.dataandapis.com/v1/providers', rootProperty: 'results',
				fields: [
					{ displayName: 'Add at least one filter other than Type. Each page of results costs one token.', name: 'filterNotice', type: 'notice', in: 'none' },
					{ ...LIMIT, typeOptions: { minValue: 1, maxValue: 50 } },
				],
				optionsLabel: 'Filters',
				options: [
					{ displayName: 'City', name: 'city', placeholder: 'e.g. Rochester', description: 'The beginning of the practice city name' },
					{ displayName: 'Last Name', name: 'lastName', property: 'last_name', placeholder: 'e.g. Smith', description: 'The exact last name of an individual provider' },
					{ displayName: 'Name', name: 'q', placeholder: 'e.g. Mayo Clinic', description: 'Words from the provider name, at least 3 characters' },
					PAGE,
					{ displayName: 'Specialty', name: 'specialty', placeholder: 'e.g. cardiology', description: 'Part of the specialty name' },
					{ displayName: 'State', name: 'state', placeholder: 'e.g. MN', description: 'Two-letter US state code' },
					{ displayName: 'Taxonomy Code', name: 'taxonomy', placeholder: 'e.g. 207X00000X', description: 'The NUCC taxonomy code of the primary specialty' },
					{ displayName: 'Type', name: 'type', type: 'options', default: 'individual', description: 'Whether to return people or organizations', options: [{ name: 'Individual', value: 'individual' }, { name: 'Organization', value: 'organization' }] },
					{ displayName: 'ZIP Code', name: 'zip', placeholder: 'e.g. 55905', description: 'The 5-digit ZIP code of the practice' },
				],
			},
		],
	},
	{
		name: 'IP Address', value: 'ipAddress',
		operations: [
			{
				name: 'Get', value: 'get', action: 'Get IP address details',
				description: 'Retrieve the country, network and risk score of an IP address',
				url: 'https://api-ip-intelligence.dataandapis.com/v1/ip/{address}',
				fields: [{ displayName: 'IP Address', name: 'address', in: 'path', required: true, placeholder: 'e.g. 3.5.140.2', description: 'The IPv4 or IPv6 address to look up' }],
				simplify: { ip: 'ip', country: 'country', organization: 'asn?.organization', asnNumber: 'asn?.number', isDatacenter: 'is_datacenter', isTorExit: 'is_tor_exit', riskScore: 'risk?.score', riskLevel: 'risk?.level' },
			},
		],
	},
	{
		name: 'Location', value: 'location',
		operations: [
			{
				name: 'Geocode', value: 'geocode', action: 'Geocode place name', default: true,
				description: 'Find the coordinates of a city or place by its name',
				url: 'https://api-geocoding.dataandapis.com/v1/geocode', rootProperty: 'results',
				fields: [
					{ displayName: 'Place Name', name: 'q', required: true, placeholder: 'e.g. Paris', description: 'The city or place to find, 2 to 100 characters' },
					{ displayName: 'Number of Places', name: 'places', property: 'limit', type: 'number', typeOptions: { minValue: 1, maxValue: 25 }, default: 5, description: 'How many matching places to return, up to 25' },
				],
				options: [{ displayName: 'Country', name: 'country', placeholder: 'e.g. FR', description: 'Only return places in this country (two-letter code)' }],
				simplify: { name: 'name', country: 'country', region: 'admin1', latitude: 'latitude', longitude: 'longitude', population: 'population', timezone: 'timezone', placeType: 'place_type' },
			},
			{
				name: 'Get Local Time', value: 'getLocalTime', action: 'Get local time in time zone',
				description: 'Retrieve the current date, time and UTC offset of a time zone',
				url: 'https://api-timezone.dataandapis.com/v1/time',
				fields: [{ displayName: 'Time Zone', name: 'timezone', required: true, default: 'UTC', placeholder: 'e.g. America/New_York', description: 'The IANA name of the time zone' }],
			},
			{
				name: 'Get Postal Code', value: 'getPostalCode', action: 'Get postal code details',
				description: 'Retrieve the places, region and coordinates of a postal code',
				url: 'https://api-postal-code.dataandapis.com/v1/postal-code',
				fields: [
					{ displayName: 'Postal Code', name: 'code', required: true, placeholder: 'e.g. 90210', description: 'The postal or ZIP code, written as the country writes it' },
					{ displayName: 'Country', name: 'country', required: true, placeholder: 'e.g. US', description: COUNTRY_CODE },
				],
			},
			{
				name: 'Reverse Geocode', value: 'reverseGeocode', action: 'Reverse geocode coordinates',
				description: 'Find the nearest city or town to a pair of coordinates',
				url: 'https://api-geocoding.dataandapis.com/v1/reverse', rootProperty: 'results',
				fields: [
					{ displayName: 'Latitude', name: 'lat', type: 'number', typeOptions: { minValue: -90, maxValue: 90, numberPrecision: 6 }, required: true, placeholder: 'e.g. 40.71', description: 'The latitude, from -90 to 90' },
					{ displayName: 'Longitude', name: 'lon', type: 'number', typeOptions: { minValue: -180, maxValue: 180, numberPrecision: 6 }, required: true, placeholder: 'e.g. -74.0', description: 'The longitude, from -180 to 180' },
				],
				options: [
					{ displayName: 'Minimum Population', name: 'minPopulation', property: 'min_population', type: 'number', typeOptions: { minValue: 0 }, description: 'Ignore places with fewer inhabitants than this' },
					{ displayName: 'Number of Places', name: 'places', property: 'limit', type: 'number', typeOptions: { minValue: 1, maxValue: 10 }, default: 1, description: 'How many of the nearest places to return, up to 10' },
				],
				simplify: { name: 'name', country: 'country', region: 'admin1', latitude: 'latitude', longitude: 'longitude', population: 'population', timezone: 'timezone', distanceKm: 'distance_km' },
			},
		],
	},
	{
		name: 'Nonprofit', value: 'nonprofit',
		operations: [
			{
				name: 'Get', value: 'get', action: 'Get nonprofit',
				description: 'Retrieve a US tax-exempt organization by its EIN and see whether donations are deductible',
				url: 'https://api-nonprofits.dataandapis.com/v1/nonprofits/{ein}',
				fields: [{ displayName: 'EIN', name: 'ein', in: 'path', required: true, placeholder: 'e.g. 53-0196605', description: 'The Employer Identification Number, with or without the hyphen' }],
				simplify: { ein: 'ein', name: 'name', taxExempt: 'tax_exempt', deductible: 'deductible?.verdict', city: 'address?.city', state: 'address?.state', category: 'ntee?.category', revenue: 'financials?.revenue' },
			},
			{
				name: 'Get Many', value: 'getAll', action: 'Get many nonprofits',
				description: 'Search US tax-exempt organizations by name, place, category or revenue',
				url: 'https://api-nonprofits.dataandapis.com/v1/nonprofits', rootProperty: 'results',
				fields: [{ ...LIMIT, typeOptions: { minValue: 1, maxValue: 100 } }],
				optionsLabel: 'Filters',
				options: [
					{ displayName: 'Category', name: 'category', placeholder: 'e.g. K', description: 'The NTEE major group letter, from A to Z' },
					{ displayName: 'City', name: 'city', placeholder: 'e.g. Sacramento', description: 'The exact city name' },
					{ displayName: 'Deductible', name: 'deductible', type: 'boolean', default: true, description: 'Whether donations to the organization are tax deductible' },
					{ displayName: 'Maximum Revenue', name: 'maxRevenue', property: 'max_revenue', type: 'number', typeOptions: { minValue: 0 }, description: 'The highest annual revenue in US dollars' },
					{ displayName: 'Minimum Revenue', name: 'minRevenue', property: 'min_revenue', type: 'number', typeOptions: { minValue: 0 }, description: 'The lowest annual revenue in US dollars' },
					{ displayName: 'Name', name: 'q', placeholder: 'e.g. food bank', description: 'Words from the organization name' },
					PAGE,
					{ displayName: 'State', name: 'state', placeholder: 'e.g. CA', description: 'Two-letter US state code' },
					{ displayName: 'ZIP Code', name: 'zip', placeholder: 'e.g. 94203', description: 'The beginning of the ZIP code' },
				],
			},
		],
	},
	{
		name: 'Phone Number', value: 'phoneNumber',
		operations: [
			{
				name: 'Validate', value: 'validate', action: 'Validate phone number',
				description: 'Check a phone number and return it in E.164, international and national formats',
				url: 'https://api-phone-validation.dataandapis.com/v1/phone',
				fields: [{ displayName: 'Phone Number', name: 'number', required: true, placeholder: 'e.g. +14155552671', description: 'The phone number in any common format, up to 30 characters' }],
				options: [{ displayName: 'Default Country', name: 'country', placeholder: 'e.g. US', description: 'Two-letter country code used when the number has no international prefix' }],
			},
		],
	},
	{
		name: 'Product', value: 'product',
		operations: [
			{
				name: 'Get', value: 'get', action: 'Get product by barcode',
				description: 'Retrieve a food or consumer product by its barcode',
				url: 'https://api-barcode-lookup.dataandapis.com/v1/products/{barcode}',
				fields: [{ displayName: 'Barcode', name: 'barcode', in: 'path', required: true, placeholder: 'e.g. 3017620422003', description: 'The digits of the EAN, UPC or GTIN barcode' }],
				simplify: { barcode: 'barcode', name: 'name', brand: 'brand', quantity: 'quantity', categories: 'categories', ingredients: 'ingredients', nutriscore: 'scores?.nutriscore', imageUrl: 'image_url' },
			},
			{
				name: 'Get Latest Recalls', value: 'getLatestRecalls', action: 'Get latest product recalls',
				description: 'List the most recent US consumer product recalls',
				url: 'https://api-product-recalls.dataandapis.com/v1/recalls/latest', rootProperty: 'results',
				fields: [{ ...LIMIT, typeOptions: { minValue: 1, maxValue: 50 } }],
			},
		],
	},
	{
		name: 'Public Holiday', value: 'publicHoliday',
		operations: [
			{
				name: 'Check Date', value: 'checkDate', action: 'Check if date is public holiday', default: true,
				description: 'Check whether a date is a nationwide public holiday in a country',
				url: 'https://public-holidays.dataandapis.com/v1/holidays/today',
				fields: [{ displayName: 'Country', name: 'country', required: true, placeholder: 'e.g. US', description: COUNTRY_CODE }],
				options: [{ displayName: 'Date', name: 'date', placeholder: 'e.g. 2026-12-25', description: 'The date to check (YYYY-MM-DD). Defaults to today in UTC.' }],
			},
			{
				name: 'Get Many', value: 'getAll', action: 'Get many public holidays',
				description: 'List the public holidays of a country in a year',
				url: 'https://public-holidays.dataandapis.com/v1/holidays/{country}/{year}',
				fields: [
					{ displayName: 'Country', name: 'country', in: 'path', required: true, placeholder: 'e.g. US', description: COUNTRY_CODE },
					{ displayName: 'Year', name: 'year', in: 'path', type: 'number', typeOptions: { minValue: 2020, maxValue: 2028 }, default: 2026, required: true, description: 'The year, from 2020 to 2028' },
				],
			},
			{
				name: 'Get Next', value: 'getNext', action: 'Get next public holidays',
				description: 'List the upcoming public holidays of a country',
				url: 'https://public-holidays.dataandapis.com/v1/holidays/next', rootProperty: 'holidays',
				fields: [
					{ displayName: 'Country', name: 'country', required: true, placeholder: 'e.g. US', description: COUNTRY_CODE },
					{ displayName: 'Number of Holidays', name: 'count', type: 'number', typeOptions: { minValue: 1, maxValue: 50 }, default: 5, description: 'How many upcoming holidays to return, up to 50' },
				],
			},
		],
	},
	{
		name: 'QR Code', value: 'qrCode',
		operations: [
			{
				name: 'Generate', value: 'generate', action: 'Generate QR code',
				description: 'Create a PNG image of a QR code from text or a link',
				url: 'https://api-qrcode.dataandapis.com/v1/qrcode', binary: true,
				fields: [{ displayName: 'Content', name: 'data', required: true, placeholder: 'e.g. https://example.com', description: 'The text or link to encode, up to 2,000 characters' }],
				options: [
					{ displayName: 'Dark Color', name: 'dark', type: 'color', default: '#000000', description: 'The color of the modules' },
					{ displayName: 'Error Correction', name: 'ecc', type: 'options', default: 'M', description: 'How much of the code can be damaged and still be read', options: [{ name: 'Low', value: 'L' }, { name: 'Medium', value: 'M' }, { name: 'Quartile', value: 'Q' }, { name: 'High', value: 'H' }] },
					{ displayName: 'Light Color', name: 'light', type: 'color', default: '#ffffff', description: 'The color of the background' },
					{ displayName: 'Margin', name: 'margin', type: 'number', typeOptions: { minValue: 0, maxValue: 20 }, default: 4, description: 'The quiet zone around the code, in modules' },
					{ displayName: 'Size', name: 'size', type: 'number', typeOptions: { minValue: 50, maxValue: 1000 }, default: 300, description: 'The width and height of the image in pixels' },
				],
			},
		],
	},
	{
		name: 'Sanctions List', value: 'sanctionsList',
		operations: [
			{
				name: 'Screen Name', value: 'screenName', action: 'Screen name against sanctions lists',
				description: 'Check a person or organization name against the OFAC, UN, EU and UK sanctions lists',
				url: 'https://api-sanctions.dataandapis.com/v1/screen',
				fields: [{ displayName: 'Name', name: 'name', required: true, placeholder: 'e.g. Nathan Smith', description: 'The person or organization name to screen, up to 200 characters' }],
				options: [
					{ displayName: 'Country', name: 'country', placeholder: 'e.g. Cuba', description: 'Only return entities linked to this country name' },
					{ displayName: 'Entity Type', name: 'type', type: 'options', default: 'individual', description: 'Only return entities of this type', options: [{ name: 'Aircraft', value: 'aircraft' }, { name: 'Individual', value: 'individual' }, { name: 'Organization', value: 'entity' }, { name: 'Vessel', value: 'vessel' }] },
					{ displayName: 'List', name: 'list', type: 'options', default: 'sanction', description: 'Search only sanctions lists or only politically exposed persons. Without this option both are searched.', options: [{ name: 'Politically Exposed Persons', value: 'pep' }, { name: 'Sanctions', value: 'sanction' }] },
					{ displayName: 'Maximum Matches', name: 'maxMatches', property: 'limit', type: 'number', typeOptions: { minValue: 1, maxValue: 50 }, default: 10, description: 'How many matches to return, up to 50' },
					{ displayName: 'Minimum Score', name: 'minScore', property: 'min_score', type: 'number', typeOptions: { minValue: 0.5, maxValue: 1, numberPrecision: 2 }, default: 0.75, description: 'How close a listed name must be to count as a match, from 0.5 (loose) to 1 (exact)' },
					{ displayName: 'Source', name: 'source', type: 'options', default: 'OFAC-SDN', description: 'Only search this list', options: [{ name: 'EU Financial Sanctions', value: 'EU-FSF' }, { name: 'OFAC Consolidated', value: 'OFAC-CONS' }, { name: 'OFAC SDN', value: 'OFAC-SDN' }, { name: 'UK Sanctions List', value: 'UK-SL' }, { name: 'UN Security Council', value: 'UN' }, { name: 'Wikidata Politically Exposed Persons', value: 'WIKIDATA' }] },
				],
			},
		],
	},
	{
		name: 'Stock Market', value: 'stockMarket',
		operations: [
			{
				name: 'Get Status', value: 'getStatus', action: 'Get stock market status',
				description: 'Check whether the US stock market (NYSE and Nasdaq) trades on a date',
				url: 'https://api-trading-calendar.dataandapis.com/v1/status',
				options: [{ displayName: 'Date', name: 'date', placeholder: 'e.g. 2026-11-27', description: 'The date to check (YYYY-MM-DD). Defaults to today in New York.' }],
			},
		],
	},
	{
		name: 'Tax', value: 'tax',
		operations: [
			{
				name: 'Calculate', value: 'calculate', action: 'Calculate tax on amount', default: true,
				description: 'Work out the net, tax and gross amounts from a VAT or US sales tax rate',
				url: 'https://api-sales-tax.dataandapis.com/v1/calculate',
				fields: [
					{ displayName: 'Amount', name: 'amount', type: 'number', typeOptions: { minValue: 0, numberPrecision: 2 }, default: 100, required: true, description: 'The amount to calculate the tax on' },
					{ displayName: 'Rate From', name: 'rateFrom', type: 'options', in: 'none', default: 'country', description: 'Where the tax rate comes from', options: [{ name: 'Country VAT Rate', value: 'country' }, { name: 'Custom Rate', value: 'custom' }, { name: 'US State Sales Tax Rate', value: 'state' }] },
					{ displayName: 'Country', name: 'country', required: true, placeholder: 'e.g. DE', description: COUNTRY_CODE, show: { rateFrom: ['country'] } },
					{ displayName: 'State', name: 'state', required: true, placeholder: 'e.g. CA', description: 'Two-letter US state code', show: { rateFrom: ['state'] } },
					{ displayName: 'Rate', name: 'rate', type: 'number', typeOptions: { minValue: 0, maxValue: 60, numberPrecision: 3 }, default: 20, required: true, description: 'The tax rate as a percentage, from 0 to 60', show: { rateFrom: ['custom'] } },
				],
				options: [{ displayName: 'Amount Includes Tax', name: 'inclusive', type: 'boolean', default: true, description: 'Whether the amount already includes the tax' }],
			},
			{
				name: 'Get US Sales Tax Rate', value: 'getUsSalesTaxRate', action: 'Get US state sales tax rate',
				description: 'Retrieve the base sales tax rate of a US state',
				url: 'https://api-sales-tax.dataandapis.com/v1/sales-tax/us/{state}',
				fields: [{ displayName: 'State', name: 'state', in: 'path', required: true, placeholder: 'e.g. CA', description: 'Two-letter US state code' }],
			},
			{
				name: 'Get VAT Rate', value: 'getVatRate', action: 'Get VAT rate of country',
				description: 'Retrieve the standard and reduced VAT or GST rates of a country',
				url: 'https://api-sales-tax.dataandapis.com/v1/vat/{country}',
				fields: [{ displayName: 'Country', name: 'country', in: 'path', required: true, placeholder: 'e.g. DE', description: COUNTRY_CODE }],
			},
		],
	},
	{
		name: 'Text', value: 'text',
		operations: [
			{
				name: 'Analyze Sentiment', value: 'analyzeSentiment', action: 'Analyze sentiment of text',
				description: 'Tell whether a text is positive or negative, with a confidence score',
				method: 'POST', url: 'https://api-sentiment.dataandapis.com/v1/sentiment',
				fields: [text('The text to analyze, up to 5,000 characters')],
			},
			{
				name: 'Check Profanity', value: 'checkProfanity', action: 'Check text for profanity',
				description: 'Find profane words in a text and return a censored version',
				method: 'POST', url: 'https://api-profanity-filter.dataandapis.com/v1/check',
				fields: [text('The text to check, up to 10,000 characters')],
				options: [
					{ displayName: 'Censor Character', name: 'censor', in: 'body', default: '*', description: 'The character that replaces each letter of a matched word' },
					{ displayName: 'Language', name: 'lang', in: 'body', type: 'options', default: 'en', description: 'The word list to check against', options: [{ name: 'English', value: 'en' }, { name: 'English and Spanish', value: 'all' }, { name: 'Spanish', value: 'es' }] },
					{ displayName: 'Minimum Severity', name: 'minSeverity', property: 'min_severity', in: 'body', type: 'options', default: 'mild', description: 'Ignore words that are milder than this', options: [{ name: 'Mild', value: 'mild' }, { name: 'Strong', value: 'strong' }, { name: 'Slur', value: 'slur' }] },
				],
			},
			{
				name: 'Detect Language', value: 'detectLanguage', action: 'Detect language of text', default: true,
				description: 'Identify the language a text is written in',
				method: 'POST', url: 'https://api-language-detection.dataandapis.com/v1/detect',
				fields: [text('The text to identify, from 10 to 10,000 characters')],
				options: [{ displayName: 'Candidates', name: 'candidates', in: 'body', type: 'number', typeOptions: { minValue: 1, maxValue: 10 }, default: 3, description: 'How many candidate languages to return, up to 10' }],
			},
			{
				name: 'Translate', value: 'translate', action: 'Translate text',
				description: 'Translate a text into another language',
				method: 'POST', url: 'https://api-translation.dataandapis.com/v1/translate',
				fields: [
					text('The text to translate, up to 5,000 characters'),
					{ displayName: 'Source Language', name: 'from', in: 'body', required: true, placeholder: 'e.g. en', description: 'The code of the language the text is written in, such as en, fr or de' },
					{ displayName: 'Target Language', name: 'to', in: 'body', required: true, placeholder: 'e.g. es', description: 'The code of the language to translate into, such as es, fr or de' },
				],
			},
		],
	},
	{
		name: 'VAT Number', value: 'vatNumber',
		operations: [
			{
				name: 'Validate', value: 'validate', action: 'Validate VAT number',
				description: 'Check an EU VAT number against the official VIES registry',
				url: 'https://api-vat.dataandapis.com/v1/vat/validate',
				fields: [{ displayName: 'VAT Number', name: 'vat', required: true, placeholder: 'e.g. IE6388047V', description: 'The VAT number with its two-letter country prefix. Spaces, dots and hyphens are ignored.' }],
				options: [{ displayName: 'Maximum Age', name: 'maxAge', property: 'max_age', type: 'number', typeOptions: { minValue: 0, maxValue: 604800 }, default: 86400, description: 'Accept a stored answer up to this many seconds old. Use 0 to always check live.' }],
				simplify: { valid: 'valid', vatNumber: 'vat_number', country: 'country', name: 'name', address: 'address', checkedAt: 'checked_at' },
			},
		],
	},
	{
		name: 'Weather', value: 'weather',
		operations: [
			{
				name: 'Get Forecast', value: 'getForecast', action: 'Get weather forecast',
				description: 'Retrieve current conditions and the hourly and daily forecast for a pair of coordinates',
				url: 'https://api-weather.dataandapis.com/v1/weather',
				fields: [
					{ displayName: 'Latitude', name: 'lat', type: 'number', typeOptions: { minValue: -90, maxValue: 90, numberPrecision: 3 }, required: true, placeholder: 'e.g. 40.71', description: 'The latitude, from -90 to 90' },
					{ displayName: 'Longitude', name: 'lon', type: 'number', typeOptions: { minValue: -180, maxValue: 180, numberPrecision: 3 }, required: true, placeholder: 'e.g. -74.0', description: 'The longitude, from -180 to 180' },
				],
				options: [
					{ displayName: 'Days', name: 'days', type: 'number', typeOptions: { minValue: 0, maxValue: 9 }, default: 5, description: 'How many days of daily forecast to return, up to 9' },
					{ displayName: 'Hours', name: 'hours', type: 'number', typeOptions: { minValue: 0, maxValue: 48 }, default: 24, description: 'How many hours of hourly forecast to return, up to 48' },
					{ displayName: 'Units', name: 'units', type: 'options', default: 'metric', description: 'The unit system of the values. It also changes the field names, for example temperature_c or temperature_f.', options: [{ name: 'Imperial', value: 'imperial' }, { name: 'Metric', value: 'metric' }] },
					{ displayName: 'UTC Offset', name: 'utcOffset', property: 'utc_offset', type: 'number', typeOptions: { minValue: -12, maxValue: 14, numberPrecision: 2 }, description: 'Hours from UTC used to group the daily forecast, from -12 to 14' },
				],
			},
		],
	},
	{
		name: 'Website', value: 'website',
		operations: [
			{
				name: 'Check SSL Certificate', value: 'checkSslCertificate', action: 'Check SSL certificate of website',
				description: 'Read the SSL certificate of a host and see when it expires',
				url: 'https://ssl-checker-api.dataandapis.com/v1/check', rootProperty: 'data',
				fields: [{ displayName: 'Hostname', name: 'hostname', required: true, placeholder: 'e.g. example.com', description: 'The host name to connect to, without https://' }],
				options: [{ displayName: 'Port', name: 'port', type: 'number', typeOptions: { minValue: 1, maxValue: 65535 }, default: 443, description: 'The port to connect to' }],
				simplify: { hostname: 'hostname', valid: 'valid', validFrom: 'validFrom', validTo: 'validTo', daysUntilExpiry: 'daysUntilExpiry', issuer: 'issuer?.O', protocol: 'protocol', authorized: 'authorized' },
			},
			{
				name: 'Detect Tech Stack', value: 'detectTechStack', action: 'Detect tech stack of website',
				description: 'Identify the CMS, frameworks, analytics and other technologies a website uses',
				url: 'https://api-tech-stack.dataandapis.com/v1/stack/{target}',
				fields: [{ displayName: 'Website', name: 'target', in: 'path', required: true, placeholder: 'e.g. www.example.com', description: 'The domain of the public website to scan' }],
			},
			{
				name: 'Get DNS Records', value: 'getDnsRecords', action: 'Get DNS records of domain',
				description: 'Look up the DNS records of a domain',
				url: 'https://api-dns-whois.dataandapis.com/v1/dns',
				fields: [
					{ displayName: 'Domain', name: 'domain', required: true, placeholder: 'e.g. example.com', description: 'The domain name, without https:// or a path' },
					{ displayName: 'Record Type', name: 'type', type: 'options', default: 'A', description: 'The type of DNS record to look up', options: ['A', 'AAAA', 'CAA', 'CNAME', 'MX', 'NS', 'PTR', 'SOA', 'SRV', 'TXT'].map((t) => ({ name: t, value: t })) },
				],
			},
			{
				name: 'Get Metadata', value: 'getMetadata', action: 'Get metadata of web page', default: true,
				description: 'Retrieve the title, description, favicon and social preview data of a web page',
				url: 'https://api-url-metadata.dataandapis.com/v1/metadata',
				fields: [{ displayName: 'URL', name: 'url', required: true, placeholder: 'e.g. https://example.com/page', description: 'The full address of a public web page' }],
				simplify: { url: 'url', finalUrl: 'final_url', status: 'status', title: 'title', description: 'description', canonical: 'canonical', favicon: 'favicon', image: 'open_graph?.image' },
			},
			{
				name: 'Get WHOIS Record', value: 'getWhoisRecord', action: 'Get WHOIS record of domain',
				description: 'Retrieve the registrar, name servers and registration dates of a domain',
				url: 'https://api-dns-whois.dataandapis.com/v1/whois',
				fields: [{ displayName: 'Domain', name: 'domain', required: true, placeholder: 'e.g. example.com', description: 'The domain name, without https:// or a path' }],
			},
		],
	},
];
