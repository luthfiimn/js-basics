class Product {
    name: string;
    price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}

class Transaction {
    total: number = 0;
    products: { product: Product; qty: number }[] = [];
    isCheckedOut: boolean = false;

    // Menambahkan produk ke keranjang
    addToCart(product: Product, qty: number): void {
        if (this.isCheckedOut) {
            console.log("Transaction already completed");
            return;
        }

        this.products.push({ product, qty });
        this.total += product.price * qty;
    }

    // Menampilkan total transaksi
    showTotal(): void {
        console.log("Total: Rp" + this.total);
    }

    // Menyelesaikan transaksi
    checkout() {
        this.isCheckedOut = true;

        return {
            products: this.products,
            total: this.total
        };
    }
}

// Membuat object product
const product1 = new Product("Laptop", 5000000);
const product2 = new Product("Mouse", 100000);
const product3 = new Product("Keyboard", 250000);

// Membuat object transaction
const transaction = new Transaction();

// Menambahkan produk ke keranjang
transaction.addToCart(product1, 1);
transaction.addToCart(product2, 2);
transaction.addToCart(product3, 1);

// Menampilkan total transaksi
transaction.showTotal();

// Melakukan checkout
console.log(transaction.checkout());