type ContentAreaProps = {
	itemList: Product[]
	onAddToBasket: (product: Product) => void
}

type Product = {
	id: number
	name: string
	price: number
	category: string
	quantity: number
	rating: number
	image_link: string
}

const productImageModules = import.meta.glob('../Assets/Product_Images/**/*.{png,jpg,jpeg,webp,gif,svg}', {
	eager: true,
	import: 'default'
}) as Record<string, string>

const productImageMap: Record<string, string> = Object.fromEntries(
	Object.entries(productImageModules).map(([modulePath, moduleUrl]) => [
		modulePath.replace('../Assets/Product_Images/', ''),
		moduleUrl
	])
)

export const ProductList = (props: ContentAreaProps) => {
	return (
		<div id="productList">
			{props.itemList.map((item) => {
				const isOutOfStock = item.quantity === 0
				const productImageSource = productImageMap[item.image_link] ?? ''

				return (
					<div key={item.id} className="product">	
						<div className="product-top-bar">
							<h2>{item.name}</h2>
							<p> &pound;{item.price.toFixed(2)} ({item.rating}/5)</p>
						</div>
						<img src={productImageSource} alt={item.name}></img>
						<button value={item.id} disabled={isOutOfStock} onClick={() => props.onAddToBasket(item)}>
							{isOutOfStock ? 'Out of stock' : 'Add to basket'}
						</button>
					</div>
				)
			})}
		</div>
	)
}