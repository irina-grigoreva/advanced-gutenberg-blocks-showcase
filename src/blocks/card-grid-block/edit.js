import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	PanelBody,
	RangeControl,
	SelectControl,
} from '@wordpress/components';

const createCard = () => ( {
	icon: 'spark',
	title: '',
	text: '',
} );

const iconOptions = [
	{ label: 'Spark', value: 'spark' },
	{ label: 'Layout', value: 'layout' },
	{ label: 'Access', value: 'access' },
	{ label: 'Image', value: 'image' },
];

const allowedIcons = iconOptions.map( ( option ) => option.value );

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

export default function Edit( { attributes, setAttributes } ) {
	const { heading, cards = [], columns, spacing } = attributes;

	const updateCard = ( index, nextCard ) => {
		const nextCards = [ ...cards ];
		nextCards[ index ] = {
			...nextCards[ index ],
			...nextCard,
		};
		setAttributes( { cards: nextCards } );
	};

	const blockProps = useBlockProps( {
		className: `agb-card-grid agb-card-grid--columns-${ columns }`,
		style: {
			'--agb-card-grid-gap': `${ spacing }px`,
		},
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __(
						'Grid Settings',
						'advanced-gutenberg-blocks-showcase'
					) }
				>
					<SelectControl
						label={ __(
							'Columns',
							'advanced-gutenberg-blocks-showcase'
						) }
						value={ columns }
						options={ [
							{ label: '2', value: 2 },
							{ label: '3', value: 3 },
							{ label: '4', value: 4 },
						] }
						onChange={ ( value ) =>
							setAttributes( { columns: Number( value ) } )
						}
					/>
					<RangeControl
						label={ __(
							'Spacing',
							'advanced-gutenberg-blocks-showcase'
						) }
						value={ spacing }
						onChange={ ( value ) =>
							setAttributes( { spacing: value || 0 } )
						}
						min={ 8 }
						max={ 48 }
						step={ 4 }
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<RichText
					tagName="h2"
					className="agb-card-grid__heading"
					value={ heading }
					onChange={ ( value ) =>
						setAttributes( { heading: value } )
					}
					placeholder={ __(
						'Add grid heading',
						'advanced-gutenberg-blocks-showcase'
					) }
					allowedFormats={ [ 'core/bold', 'core/italic' ] }
				/>

				<ul className="agb-card-grid__items">
					{ cards.map( ( card, index ) => (
						<li className="agb-card-grid__card" key={ index }>
							<SelectControl
								label={ __(
									'Icon style',
									'advanced-gutenberg-blocks-showcase'
								) }
								value={ getIconName( card.icon ) }
								options={ iconOptions }
								onChange={ ( value ) =>
									updateCard( index, { icon: value } )
								}
								__nextHasNoMarginBottom
							/>
							<DecorativeIcon name={ card.icon } />
							<RichText
								tagName="h3"
								className="agb-card-grid__title"
								value={ card.title }
								onChange={ ( value ) =>
									updateCard( index, { title: value } )
								}
								placeholder={ __(
									'Card title',
									'advanced-gutenberg-blocks-showcase'
								) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
								] }
							/>
							<RichText
								tagName="p"
								className="agb-card-grid__text"
								value={ card.text }
								onChange={ ( value ) =>
									updateCard( index, { text: value } )
								}
								placeholder={ __(
									'Card text',
									'advanced-gutenberg-blocks-showcase'
								) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
									'core/link',
								] }
							/>
							<Button
								variant="secondary"
								isDestructive
								onClick={ () =>
									setAttributes( {
										cards: cards.filter(
											( item, itemIndex ) =>
												itemIndex !== index
										),
									} )
								}
							>
								{ __(
									'Remove card',
									'advanced-gutenberg-blocks-showcase'
								) }
							</Button>
						</li>
					) ) }
				</ul>

				<Button
					variant="primary"
					onClick={ () =>
						setAttributes( { cards: [ ...cards, createCard() ] } )
					}
				>
					{ __( 'Add card', 'advanced-gutenberg-blocks-showcase' ) }
				</Button>
			</section>
		</>
	);
}
