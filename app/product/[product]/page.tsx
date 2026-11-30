import axios from 'axios'
import { User } from '../page'

const api = 'https://6aaa5efdff4dd5698b4e7685.mockapi.io/panel'

type Props = {
  params: Promise<{
    product: string
  }>
}

const Product = async ({ params }: Props) => {
  const { product } = await params

  const { data } = await axios.get<User>(`${api}/${product}`)

  return (
    <div>
      <h1>{data.name}</h1>
      <h1>{data.id}</h1>
    </div>
  )
}

export default Product