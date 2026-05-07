import './App.css'

import {products} from "./api/products.ts";
import {categories} from "./api/categories.ts";
import {users} from "./api/users.ts";
import type {ProductAggregated} from "./types/Product.ts";
import ProductList from "./components/ProductList/ProductList.tsx";
import {useState} from "react";

const productList: ProductAggregated[] = products.map(product => {
  const category = categories.find(cat => cat.id === product.categoryId) ?? null

  const user = category
    ? users.find(usr => usr.id === category.userId) ?? null
    : null

  return {
    ...product,
    category,
    user,
  }
})

console.log(productList)

function App() {
  const [userId, setUserId] = useState<number>();
  const [categoryIds, setCategoryIds] = useState<number[]>([]);

  function handleUserClick(id: number) {
    setUserId(id)
  }

  function handleClearUser() {
    setUserId(undefined)
  }

  function handleCategoryClick(id: number) {
    setCategoryIds((prev) => {
      const indexId = prev.indexOf(id)

      if (indexId === -1) {
        return [...prev, id]
      }

      const result = []

      for (let i = 0; i < prev.length; i++) {
        if (prev[i] !== id) {
          result.push(prev[i])
        }
      }

      return result;
    })
  }

  console.log('categoryIds', categoryIds)

  const productsFiltered = productList.filter(product => {
    const userCheck = userId === undefined
      ? true
      : product.user
        ? product.user.id === userId
        : false

    const categoryCheck = categoryIds.length === 0
      ? true
      : product.category
        ? categoryIds.includes(product.category.id)
        : false

    return userCheck && categoryCheck
  })

  return (
    <div>
      <div>
        <button onClick={() => handleClearUser()}>All users</button>
        {users.map(user =>
          <button key={user.id} onClick={() => handleUserClick(user.id)}>{user.name}</button>
        )}
      </div>
      <div>
        <button onClick={() => setCategoryIds([])}>All categories</button>
        {categories.map(category =>
          <button key={category.id} onClick={() => handleCategoryClick(category.id)}>{category.title}</button>
        )}

      </div>
      <ProductList productList={productsFiltered} />
    </div>
  )
}

export default App
