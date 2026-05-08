const fs = require( 'fs' );
const path = require( 'path' );

const blocks = [ 'cta-block', 'faq-block', 'card-grid-block' ];
const root = path.resolve( __dirname, '..' );

for ( const block of blocks ) {
	const source = path.join( root, 'src', 'blocks', block, 'block.json' );
	const destinationDirectory = path.join( root, 'build', 'blocks', block );
	const destination = path.join( destinationDirectory, 'block.json' );

	fs.mkdirSync( destinationDirectory, { recursive: true } );
	fs.copyFileSync( source, destination );
}
