import { RichText, useBlockProps } from '@wordpress/block-editor';

const isSafeUrl = ( url ) => {
	if ( ! url || typeof url !== 'string' ) {
		return false;
	}

	const trimmedUrl = url.trim();
	const allowedPatterns = [
		/^https?:\/\//i,
		/^mailto:/i,
		/^tel:/i,
		/^\//,
		/^#/,
	];

	return allowedPatterns.some( ( pattern ) => pattern.test( trimmedUrl ) );
};

export default function save( { attributes } ) {
	const {
		heading,
		description,
		buttonText,
		buttonUrl,
		opensInNewTab,
		contentAlign,
		backgroundColor,
		textColor,
	} = attributes;

	const hasButton = buttonText && isSafeUrl( buttonUrl );
	const blockProps = useBlockProps.save( {
		className: `agb-cta agb-cta--align-${ contentAlign }`,
		style: {
			backgroundColor,
			color: textColor,
		},
	} );

	return (
		<section { ...blockProps }>
			<div className="agb-cta__inner">
				{ heading && (
					<RichText.Content
						tagName="h2"
						className="agb-cta__heading"
						value={ heading }
					/>
				) }
				{ description && (
					<RichText.Content
						tagName="p"
						className="agb-cta__description"
						value={ description }
					/>
				) }
				{ hasButton && (
					<a
						className="agb-cta__button"
						href={ buttonUrl.trim() }
						target={ opensInNewTab ? '_blank' : undefined }
						rel={
							opensInNewTab ? 'noreferrer noopener' : undefined
						}
					>
						{ buttonText }
					</a>
				) }
			</div>
		</section>
	);
}
