import React from 'react'
import {useMatch} from 'react-router-dom'
import { useEffect } from 'react';
function Products() {
   const params = useMatch('/products/:name');
 useEffect(() => {
   console.log("🚀 ~ file: App.js ~ line 23 ~ Profile ~ params", params)

 })
  return (
    <div><h1>Products</h1></div>
  )
}

export default Products