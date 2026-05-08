import { RichText, useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { heading, items = [] } = attributes;
	const blockProps = useBlockProps.save( {
		className: 'agb-faq',
	} );

	return (
		<section { ...blockProps }>
			{ heading && (
				<RichText.Content
					tagName="h2"
					className="agb-faq__heading"
					value={ heading }
				/>
			) }

			<div className="agb-faq__items">
				{ items
					.filter( ( item ) => item.question )
					.map( ( item, index ) => (
						<details className="agb-faq__item" key={ index }>
							<summary className="agb-faq__question">
								<RichText.Content
									tagName="span"
									value={ item.question }
								/>
							</summary>
							{ item.answer && (
								<RichText.Content
									tagName="p"
									className="agb-faq__answer"
									value={ item.answer }
								/>
							) }
						</details>
					) ) }
			</div>
		</section>
	);
}
