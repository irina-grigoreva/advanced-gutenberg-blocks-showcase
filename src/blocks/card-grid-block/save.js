import { RichText, useBlockProps } from '@wordpress/block-editor';

const allowedIcons = [ 'spark', 'layout', 'access', 'image' ];

const getIconName = ( name ) =>
	allowedIcons.includes( name ) ? name : 'spark';

function DecorativeIcon( { name } ) {
	const iconName = getIconName( name );

	return (
		<span
			className={ `agb-card-grid__icon agb-card-grid__icon--${ iconName }` }
			aria-hidden="true"
		>
			<svg viewBox="0 0 24 24" focusable="false">
				<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" />
			</svg>
		</span>
	);
}

export default function save( { attributes } ) {
	const { heading, cards = [], columns, spacing } = attributes;
	const blockProps = useBlockProps.save( {
		className: `agb-card-grid agb-card-grid--columns-${ columns }`,
		style: {
			'--agb-card-grid-gap': `${ spacing }px`,
		},
	} );

	return (
		<section { ...blockProps }>
			{ heading && (
				<RichText.Content
					tagName="h2"
					className="agb-card-grid__heading"
					value={ heading }
				/>
			) }

			<ul className="agb-card-grid__items">
				{ cards
					.filter( ( card ) => card.title || card.text )
					.map( ( card, index ) => (
						<li className="agb-card-grid__card" key={ index }>
							<DecorativeIcon name={ card.icon } />
							{ card.title && (
								<RichText.Content
									tagName="h3"
									className="agb-card-grid__title"
									value={ card.title }
								/>
							) }
							{ card.text && (
								<RichText.Content
									tagName="p"
									className="agb-card-grid__text"
									value={ card.text }
								/>
							) }
						</li>
					) ) }
			</ul>
		</section>
	);
}
