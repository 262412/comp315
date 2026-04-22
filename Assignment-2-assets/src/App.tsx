import { useMemo, useState } from 'react'
import { ProductList } from './Components/ProductList'
import itemList from './Assets/random_products_175.json';
import logoImage from './Assets/Logo.png'
import shoppingBasketImage from './Assets/shopping-basket.png'
import './e-commerce-stylesheet.css'

type Product = {
  id: number
	name: string
  price: number
  category: string
  quantity: number
  rating: number
  image_link: string
}

type BasketItem = {
  id: number
  name: string
  price: number
  quantity: number
}

type SortOption = 'nameAsc' | 'nameDesc' | 'priceAsc' | 'priceDesc' | 'ratingAsc' | 'ratingDesc'

const products: Product[] = itemList as Product[]

function App() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortOption, setSortOption] = useState<SortOption>('nameAsc');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [basketItems, setBasketItems] = useState<BasketItem[]>([]);

  const searchedProducts = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    let holderList = products.filter((product: Product) =>
      product.name.toLowerCase().includes(normalizedSearchTerm)
    );

    if (inStockOnly) {
      holderList = holderList.filter((product: Product) => product.quantity > 0);
    }

    const sortedList = [...holderList];
    sortedList.sort((productA: Product, productB: Product) => {
      switch (sortOption) {
        case 'nameDesc':
          return productB.name.localeCompare(productA.name);
        case 'priceAsc':
          return productA.price - productB.price;
        case 'priceDesc':
          return productB.price - productA.price;
        case 'ratingAsc':
          return productA.rating - productB.rating;
        case 'ratingDesc':
          return productB.rating - productA.rating;
        case 'nameAsc':
        default:
          return productA.name.localeCompare(productB.name);
      }
    });

    return sortedList;
  }, [inStockOnly, searchTerm, sortOption]);

  const resultsIndicatorText = useMemo(() => {
    const searchResultCount = searchedProducts.length;
    const isSearchEmpty = searchTerm.trim() === '';

    if (isSearchEmpty) {
      return `${searchResultCount} ${searchResultCount === 1 ? 'Product' : 'Products'}`;
    }

    if (searchResultCount === 0) {
      return 'No search results found';
    }

    return `${searchResultCount} ${searchResultCount === 1 ? 'Result' : 'Results'}`;
  }, [searchTerm, searchedProducts.length]);

  const basketTotalCost = useMemo(() => {
    return basketItems.reduce(
      (totalCost: number, basketItem: BasketItem) => totalCost + basketItem.price * basketItem.quantity,
      0
    );
  }, [basketItems]);

  const basketItemCount = useMemo(() => {
    return basketItems.reduce(
      (totalQuantity: number, basketItem: BasketItem) => totalQuantity + basketItem.quantity,
      0
    );
  }, [basketItems]);

  // ===== Basket management =====
  function showBasket(){
    const areaObject = document.getElementById('shopping-area');
    if(areaObject !== null){
      areaObject.style.display='block';
    }
  }

  function hideBasket(){
    const areaObject = document.getElementById('shopping-area');
    if(areaObject !== null){
      areaObject.style.display='none';
    }
  }

  function addToBasket(product: Product){
    setBasketItems((currentBasketItems: BasketItem[]) => {
      const existingBasketItem = currentBasketItems.find(
        (basketItem: BasketItem) => basketItem.id === product.id
      );

      if (existingBasketItem !== undefined) {
        return currentBasketItems.map((basketItem: BasketItem) =>
          basketItem.id === product.id
            ? { ...basketItem, quantity: basketItem.quantity + 1 }
            : basketItem
        );
      }

      return [
        ...currentBasketItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        }
      ];
    });
  }

  function removeFromBasket(productId: number){
    setBasketItems((currentBasketItems: BasketItem[]) => {
      return currentBasketItems
        .map((basketItem: BasketItem) =>
          basketItem.id === productId
            ? { ...basketItem, quantity: basketItem.quantity - 1 }
            : basketItem
        )
        .filter((basketItem: BasketItem) => basketItem.quantity > 0);
    });
  }

  return (
    <div id="container"> 
      <div id="logo-bar">
        <div id="logo-area">
          <img src={logoImage} alt="Store logo"></img>
        </div>
        <div id="shopping-icon-area">
          <img id="shopping-icon" onClick={showBasket} src={shoppingBasketImage} alt="Shopping basket"></img>
          <span id="basket-count">{basketItemCount}</span>
        </div>
        <div id="shopping-area">
          <div id="exit-area">
            <p id="exit-icon" onClick={hideBasket}>x</p>
          </div>
          {basketItems.length === 0 ? (
            <p>Your basket is empty</p>
          ) : (
            <>
              {basketItems.map((basketItem: BasketItem) => (
                <div className="shopping-row" key={basketItem.id}>
                  <div className="shopping-information">
                    <p>{basketItem.name} (&pound;{basketItem.price.toFixed(2)}) - {basketItem.quantity}</p>
                  </div>
                  <button value={basketItem.id} className="shopping-remove" onClick={() => removeFromBasket(basketItem.id)}>Remove</button>
                </div>
              ))}
              <p>Total: &pound;{basketTotalCost.toFixed(2)}</p>
            </>
          )}
        </div>
      </div>
      <div id="search-bar">
        <input type="text" placeholder="Search..." value={searchTerm} onChange={changeEventObject => setSearchTerm(changeEventObject.target.value)}></input>
        <div id="control-area">
          <select value={sortOption} onChange={changeEventObject => setSortOption(changeEventObject.target.value as SortOption)}>
            <option value="nameAsc">By name (A - Z)</option>
            <option value="nameDesc">By name (Z - A)</option>
            <option value="priceAsc">By price (low - high)</option>
            <option value="priceDesc">By price (high - low)</option>
            <option value="ratingAsc">By rating (low - high)</option>
            <option value="ratingDesc">By rating (high - low)</option>
          </select>
          <input id="inStock" type="checkbox" checked={inStockOnly} onChange={changeEventObject => setInStockOnly(changeEventObject.target.checked)}></input>
          <label htmlFor="inStock">In stock</label>
        </div>
      </div>
      <p id="results-indicator">{resultsIndicatorText}</p>
      <ProductList itemList={searchedProducts} onAddToBasket={addToBasket}/>
    </div>
  )
}

export default App
