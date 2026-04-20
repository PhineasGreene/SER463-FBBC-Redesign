class Cart {
    constructor() {
        this.items = [];
        this.total = 0;
    }

    add(item, price) {
        this.items.push({
            'name': item,
            'price': price,
        });
        this.total += price;
        console.log(this.total, this.items);
    }
}

export default Cart;