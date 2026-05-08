const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );

const silenceSassLegacyApiDeprecation = ( config ) => {
	const rules = config.module?.rules || [];

	for ( const rule of rules ) {
		if ( ! Array.isArray( rule.use ) ) {
			continue;
		}

		const sassLoader = rule.use.find(
			( loader ) =>
				typeof loader === 'object' &&
				loader.loader &&
				loader.loader.includes( 'sass-loader' )
		);

		if ( sassLoader ) {
			sassLoader.options = {
				...sassLoader.options,
				sassOptions: {
					...sassLoader.options?.sassOptions,
					silenceDeprecations: [ 'legacy-js-api' ],
				},
			};
		}
	}

	return config;
};

module.exports = Array.isArray( defaultConfig )
	? defaultConfig.map( silenceSassLegacyApiDeprecation )
	: silenceSassLegacyApiDeprecation( defaultConfig );
