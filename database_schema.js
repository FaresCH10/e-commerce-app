const Users = [
  {
    _id: ObjectId,
    name: String,
    email: String,
    password: String,
    phone: String,
    role: String,
    createdAt: Date,
    addresses: [
      {
        _id: ObjectId,
        city: String,
        street: String,
        postalCode: String,
        country: String,
        type: String,
      },
    ],
    cart: {
      items: [
        {
          productId: ObjectId,
          quantity: Number,
        },
      ],
    },
    favorites: [
      {
        productId: ObjectId,
        createdAt: Date,
      },
    ],
  },
];

const Products = [
  {
    _id: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    description: String,
    category_id: ObjectId,
    images: [
      {
        url: String,
        is_main: Boolean,
      },
    ],
    category: {
      main: String,
      sub: String,
    },
    created_at: Date,
  },
];

const Categories = [
  {
    _id: ObjectId,
    name: String,
    sub: [
      {
        _id: ObjectId,
        name: String,
      },
    ],
  },
];

const Orders = [
  {
    _id: ObjectId,
    userId: ObjectId,
    status: String,
    totalPrice: Number,
    createdAt: Date,

    items: [
      {
        productId: ObjectId("productId"),
        name: String,
        price: Number,
        quantity: Number,
      },
    ],
    payments: {
      paymentMethod: String,
      paymentStatus: String,
      paidAt: Date,
    },
  },
];
