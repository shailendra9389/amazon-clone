import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface Order {
    _id: string;
    products: any[];
    paymentMethod: string;
    total: string;
    isPaid: boolean;
    status: string;
    createdAt: string;
}

interface OrderState {
    orders: Order[];
}

const initialState: OrderState = {
    orders: [
        {
            _id: "ORD-123456",
            products: [
                {
                    _id: "1",
                    name: "Premium Running Shoes",
                    image: "https://cdn.pixabay.com/photo/2014/06/18/18/42/running-shoe-371625_1280.jpg"
                },
                {
                    _id: "2",
                    name: "Women's Cotton T-Shirt",
                    image: "https://tse1.mm.bing.net/th/id/OIP._QNccM4Z4LcyheQzDrRXzAHaHa?pid=Api&P=0&h=180"
                }
            ],
            paymentMethod: "PayPal",
            total: "189.98",
            isPaid: true,
            status: "Delivered",
            createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            _id: "ORD-123455",
            products: [
                {
                    _id: "3",
                    name: "Kids Sneakers",
                    image: "https://tse2.mm.bing.net/th/id/OIP.xAHbwtWvGzeKfaSjFxKDrQHaFj?pid=Api&P=0&h=180"
                }
            ],
            paymentMethod: "Credit Card",
            total: "49.99",
            isPaid: true,
            status: "Shipped",
            createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            _id: "ORD-123454",
            products: [
                {
                    _id: "4",
                    name: "Luxury Lipstick Set",
                    image: "https://i.pinimg.com/736x/b2/fb/74/b2fb74d9c9a74155aa33d273562f221c.jpg"
                },
                {
                    _id: "5",
                    name: "Skincare Essentials",
                    image: "https://i.pinimg.com/originals/32/6e/75/326e757cad51be365e46f941b56a6f82.jpg"
                }
            ],
            paymentMethod: "PayPal",
            total: "99.98",
            isPaid: false,
            status: "Processing",
            createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
    ]
};

export const OrderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        addOrder(state, action) {
            state.orders.unshift(action.payload);
        },
        clearOrders(state) {
            state.orders = [];
        }
    }
});

export const { addOrder, clearOrders } = OrderSlice.actions;
export const selectOrders = (state: RootState) => state.orders.orders;
export default OrderSlice.reducer;
