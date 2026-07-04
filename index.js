export default class LocaleKit {
    configuration;
    defaultLocale;

    constructor(configuration, defaultLocale = null) {
        this.configuration = configuration;
        this.defaultLocale = defaultLocale;
    }

    getIdentifier(locale) {
        if (typeof locale !== 'string') {
            return undefined;
        }

        if (locale.includes('_')) {
            return locale;
        }

        return this.configuration.aliases[locale];
    }

    get aliases() {
        return this.configuration.aliases;
    }

    get locales() {
        return this.configuration.locales;
    }

    get definedLocales() {
        return this.configuration.defined_locales;
    }

    get(key, locale = null) {
        const identifier = this.getIdentifier(locale ?? this.defaultLocale);

        if (!identifier) {
            return undefined;
        }

        const definition = this.configuration.definitions[identifier];

        if (!definition) {
            return undefined;
        }

        return key.split('.').reduce(
            (accumulator, key) => {
                if (accumulator && Object.prototype.hasOwnProperty.call(accumulator, key)) {
                    return accumulator[key];
                }

                return undefined;
            },
            definition
        );
    }
}
