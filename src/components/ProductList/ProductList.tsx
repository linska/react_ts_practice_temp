import type {ProductAggregated} from "../../types/Product.ts";

type ProductListProps = {
  productList: ProductAggregated[],
}

function ProductList({productList}: ProductListProps) {
  return (<table>
    <thead>
    <tr>
      <th>id</th>
      <th>product name</th>
      <th>category</th>
      <th>user</th>
    </tr>
    </thead>
    <tbody>
    {productList.map(product => (
        <tr key={product.id}>
          <td>{product.id}</td>
          <td>{product.name}</td>
          <td>{
            product.category ? product.category.title : '-'
          }</td>
          <td>{
            product.user ? product.user.name : '-'
          }</td>
        </tr>
      )
    )}
    </tbody>
  </table>)
}

export default ProductList;