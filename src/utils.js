import axios from "axios";

const baseUrl='http://localhost:8000/'

export const getCategories=async ()=>{
    try {
        const resp=await axios.get(baseUrl+'categories')
        return resp.data
        
    } catch (error) {
        console.log(error);
        
    }
}
export const getProducts=async (categId=null)=>{
    console.log(categId);
    
    try {
        const url=categId ? baseUrl+`products/${categId}` :  baseUrl+`products`
        console.log(url);
        
        const resp=await axios.get(url)
        return resp.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const  getSearchProducts = async(searchText) => {
       
    try {
        const rs = await axios.get(baseUrl + `search/${searchText}`)
        return rs.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const getCart = async() => {
    try {
        const rs = await axios.get(baseUrl + `cart`)
        return rs.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const AddToCart = async(prodId,qty) => {
     const newItem = {prodId,qty}
     try {
        const rs = await axios.post(baseUrl + `cart`, newItem)
        return rs.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const HandelChange = async(prodId,mount) => {
    console.log('amount',mount);
    console.log('prodId',prodId);
    
    
     try {
        const rs = await axios.patch(baseUrl + `cart/${prodId}`, {mount})
        return rs.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const HandelDelete = async(prodId) => {
     try {
        const rs = await axios.delete(baseUrl + `cart/${prodId}`)
        return rs.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const HandelDeleteAll = async() => {
      try {
        const rs = await axios.delete(baseUrl + `cart`)
        return rs.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const total = async() =>{
    try {
        const rs = await axios.get(baseUrl + `cart/total`)
        return rs.data.totalPrice
        
    } catch (error) {
        console.log(error);
        
    }
}