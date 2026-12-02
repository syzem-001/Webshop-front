import { useParams } from 'react-router'
import { getProducts, getSearchProducts} from '../utils'
import { useState } from 'react'
import { useEffect } from 'react'
import { ProductCard } from '../components/ProductCard'
import { SearchFrom } from '../components/SearchFrom'


export const Products = () => {
  const { categId } = useParams()
  const [products, setProducts] = useState(null)
  const [searchText, setSearchText] = useState("")  
  const [message, setMessage] = useState("")

    useEffect(() => {
      if(categId)  getProducts(categId).then(setProducts)
        else getProducts().then(setProducts)
    }, [categId])

  const HandelSearch = () => {
    setProducts(null)
    setMessage(null)
    getSearchProducts(searchText).then(data => {
      setProducts(data)
      if(data.length == 0 ) setMessage('Nincs találat')
      else setMessage('')
    })
  }

  const HandelClear =  () => {
    setSearchText('')
    setMessage('')
    getProducts().then(setProducts)
  }
  return (
    <div>
        {products && products[0] && categId &&
          <h1 className="text-center mb-6">
             <span className="text-xl  uppercase font-bold">{products[0].categ_name} </span>
             <span>kategória termékei</span> s
          </h1>
        }
        {products && !categId &&
          <>
            <div className='flex flex-col justify-center items-center text-black mb-4'>
                <h1 className="my-4 text-xl  uppercase font-bold">Összes Termék</h1>
                <SearchFrom {...{searchText,setSearchText, HandelSearch,HandelClear}}/>
                {message && <p className='text-red-600'>{message}</p>}
            </div>
          
          </>
        }
        <div className='flex flex-wrap gap-4 justify-center'>
        {products && products.map(obj=>
          <ProductCard key={obj.id} {...obj} filtered={categId? true:false}/>
        )}
        </div>
    </div>
  )
}