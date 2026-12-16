import { FC } from 'react'

import { PartnersElement, PartnersLink, PartnersImage } from './Partners.styles'

const Partners: FC = () => {
	const partners = [
		{
			link: 'https://www.shiftcar.com.br/',
			image: '/images/partners/shift.png',
			name: 'Shift Car',
		},
		{
			link: 'https://www.7place.com.br/',
			image: '/images/partners/7place.png',
			name: '7place',
		},
		{
			link: 'https://www.autoshoppingcuritiba.com.br/',
			image: '/images/partners/autoshopping-curitiba.png',
			name: 'AutoShopping Curitiba',
		},
		{
			link: 'https://www.rotta8veiculos.com.br/',
			image: '/images/partners/rotta-8.png',
			name: 'Rotta 8 Veículos',
		},
		{
			link: 'https://www.afanmultimarcas.com.br/',
			image: '/images/partners/afan-multimarcas.png',
			name: 'Afan Multimarcas',
		},
	]

	return (
		<PartnersElement>
			{partners.map(({ name, image, link }) => (
				<PartnersLink href={link} rel="noreferrer" target="_blank" key={name}>
					<PartnersImage src={image} alt={name} />
				</PartnersLink>
			))}
		</PartnersElement>
	)
}

export default Partners
