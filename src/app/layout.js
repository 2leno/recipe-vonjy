import './globals.css'

export const metadata = {
	title: 'Recipe Book',
	description: 'Découvrez nos délicieuses recettes',
}

const RootLayout = ({ children }) => {
	return (
		<html lang="fr">
      	<body>{children}</body>
    	</html>
  	)
}

export default RootLayout;
