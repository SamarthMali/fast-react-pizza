import { useDispatch } from 'react-redux'
import Button from '../../ui/Button'
import { deleteItem } from './cartSlice'

function DeleteItem({pizzaId}) {
    const dispatch = useDispatch()
    const removeCartItem = () => {
        dispatch(deleteItem(pizzaId))
    }
    return <Button type="small" onClick={removeCartItem}>Delete</Button>
}

export default DeleteItem