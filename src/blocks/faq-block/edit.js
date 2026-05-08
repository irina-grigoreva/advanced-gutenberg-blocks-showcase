import { __ } from '@wordpress/i18n';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';

const createItem = () => ( {
	question: '',
	answer: '',
} );

export default function Edit( { attributes, setAttributes } ) {
	const { heading, items = [] } = attributes;

	const updateItem = ( index, nextItem ) => {
		const nextItems = [ ...items ];
		nextItems[ index ] = {
			...nextItems[ index ],
			...nextItem,
		};
		setAttributes( { items: nextItems } );
	};

	const removeItem = ( index ) => {
		setAttributes( {
			items: items.filter( ( item, itemIndex ) => itemIndex !== index ),
		} );
	};

	const blockProps = useBlockProps( {
		className: 'agb-faq',
	} );

	return (
		<section { ...blockProps }>
			<RichText
				tagName="h2"
				className="agb-faq__heading"
				value={ heading }
				onChange={ ( value ) => setAttributes( { heading: value } ) }
				placeholder={ __(
					'Add FAQ heading',
					'advanced-gutenberg-blocks-showcase'
				) }
				allowedFormats={ [ 'core/bold', 'core/italic' ] }
			/>

			<div className="agb-faq__items">
				{ items.map( ( item, index ) => (
					<details className="agb-faq__item" open key={ index }>
						<summary className="agb-faq__question">
							<RichText
								tagName="span"
								value={ item.question }
								onChange={ ( value ) =>
									updateItem( index, { question: value } )
								}
								placeholder={ __(
									'Question',
									'advanced-gutenberg-blocks-showcase'
								) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
								] }
							/>
						</summary>
						<RichText
							tagName="p"
							className="agb-faq__answer"
							value={ item.answer }
							onChange={ ( value ) =>
								updateItem( index, { answer: value } )
							}
							placeholder={ __(
								'Answer',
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
							onClick={ () => removeItem( index ) }
						>
							{ __(
								'Remove item',
								'advanced-gutenberg-blocks-showcase'
							) }
						</Button>
					</details>
				) ) }
			</div>

			<Button
				variant="primary"
				onClick={ () =>
					setAttributes( { items: [ ...items, createItem() ] } )
				}
			>
				{ __( 'Add FAQ item', 'advanced-gutenberg-blocks-showcase' ) }
			</Button>
		</section>
	);
}
