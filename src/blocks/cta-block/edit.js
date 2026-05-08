import { __ } from '@wordpress/i18n';
import {
	AlignmentToolbar,
	BlockControls,
	ColorPalette,
	InspectorControls,
	RichText,
	URLInput,
	useBlockProps,
} from '@wordpress/block-editor';
import { BaseControl, PanelBody, ToggleControl } from '@wordpress/components';

const COLORS = [
	{ name: 'Ink', color: '#152033' },
	{ name: 'Slate', color: '#334155' },
	{ name: 'White', color: '#ffffff' },
	{ name: 'Cloud', color: '#f5f7fb' },
	{ name: 'Mint', color: '#d9f6e8' },
	{ name: 'Gold', color: '#fee8a3' },
	{ name: 'Coral', color: '#ffd7cf' },
];

export default function Edit( { attributes, setAttributes } ) {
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

	const blockProps = useBlockProps( {
		className: `agb-cta agb-cta--align-${ contentAlign }`,
		style: {
			backgroundColor,
			color: textColor,
		},
	} );

	return (
		<>
			<BlockControls>
				<AlignmentToolbar
					value={ contentAlign }
					onChange={ ( value ) =>
						setAttributes( { contentAlign: value || 'center' } )
					}
				/>
			</BlockControls>

			<InspectorControls>
				<PanelBody
					title={ __(
						'Button Settings',
						'advanced-gutenberg-blocks-showcase'
					) }
				>
					<BaseControl
						label={ __(
							'Button URL',
							'advanced-gutenberg-blocks-showcase'
						) }
						id="agb-cta-button-url"
					>
						<URLInput
							id="agb-cta-button-url"
							value={ buttonUrl }
							onChange={ ( value ) =>
								setAttributes( { buttonUrl: value } )
							}
							placeholder="https://example.com"
						/>
					</BaseControl>
					<ToggleControl
						label={ __(
							'Open in a new tab',
							'advanced-gutenberg-blocks-showcase'
						) }
						checked={ opensInNewTab }
						onChange={ ( value ) =>
							setAttributes( { opensInNewTab: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __(
						'Colors',
						'advanced-gutenberg-blocks-showcase'
					) }
					initialOpen={ false }
				>
					<p>
						{ __(
							'Background',
							'advanced-gutenberg-blocks-showcase'
						) }
					</p>
					<ColorPalette
						colors={ COLORS }
						value={ backgroundColor }
						onChange={ ( value ) =>
							setAttributes( {
								backgroundColor: value || '#f5f7fb',
							} )
						}
					/>
					<p>
						{ __( 'Text', 'advanced-gutenberg-blocks-showcase' ) }
					</p>
					<ColorPalette
						colors={ COLORS }
						value={ textColor }
						onChange={ ( value ) =>
							setAttributes( { textColor: value || '#152033' } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<div className="agb-cta__inner">
					<RichText
						tagName="h2"
						className="agb-cta__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
						placeholder={ __(
							'Add heading',
							'advanced-gutenberg-blocks-showcase'
						) }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
					/>
					<RichText
						tagName="p"
						className="agb-cta__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
						placeholder={ __(
							'Add description',
							'advanced-gutenberg-blocks-showcase'
						) }
						allowedFormats={ [
							'core/bold',
							'core/italic',
							'core/link',
						] }
					/>
					<RichText
						tagName="span"
						className="agb-cta__button"
						value={ buttonText }
						onChange={ ( value ) =>
							setAttributes( { buttonText: value } )
						}
						placeholder={ __(
							'Button text',
							'advanced-gutenberg-blocks-showcase'
						) }
						allowedFormats={ [] }
					/>
				</div>
			</section>
		</>
	);
}
