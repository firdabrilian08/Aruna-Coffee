document.addEventListener("alpine:init", () => {
  Alpine.data("products", () => ({
    items: [
      {
        id: 1,
        name: "Robusta",
        img: "1.png",
        price: 150000,
        desc: "Rasa kuat dan pahit khas dengan aroma cokelat serta kacang yang kaya.",
      },
      {
        id: 2,
        name: "Liberica",
        img: "2.png",
        price: 170000,
        desc: "Aroma unik dengan sentuhan buah dan floral, menghasilkan cita rasa berbeda.",
      },
      {
        id: 3,
        name: "Excelsa",
        img: "3.png",
        price: 90000,
        desc: "Karakter rasa kompleks dengan perpaduan asam segar dan manis buah.",
      },
      {
        id: 4,
        name: "Kintamani Arabica",
        img: "4.png",
        price: 120000,
        desc: "Memiliki aroma citrus segar dengan keasaman seimbang dan body ringan.",
      },
      {
        id: 5,
        name: "Aceh Gayo Arabica",
        img: "5.png",
        price: 100000,
        desc: "Rasa lembut dengan aroma rempah dan cokelat yang khas dari tanah Gayo.",
      },
    ],
  }));

  Alpine.store("cart", {
    items: [],
    total: 0,
    quantity: 0,

    add(newItem) {
      const cartItem = this.items.find((item) => item.id === newItem.id);

      if (!cartItem) {
        this.items.push({
          ...newItem,
          quantity: 1,
          total: newItem.price,
        });

        this.quantity++;
        this.total += newItem.price;
      } else {
        this.items = this.items.map((item) => {
          if (item.id !== newItem.id) return item;

          item.quantity++;
          item.total = item.price * item.quantity;
          this.quantity++;
          this.total += item.price;

          return item;
        });
      }
    },

    remove(id) {
      const cartItem = this.items.find((item) => item.id === id);

      if (cartItem.quantity > 1) {
        this.items = this.items.map((item) => {
          if (item.id !== id) return item;

          item.quantity--;
          item.total = item.price * item.quantity;
          return item;
        });
      } else {
        this.items = this.items.filter((item) => item.id !== id);
      }

      this.quantity--;
      this.total -= cartItem.price;
    },
  });
});

// konversi ke rupiah
const rupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};
