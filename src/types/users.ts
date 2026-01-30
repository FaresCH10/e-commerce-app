import { ObjectId } from "mongodb";

export interface Users {
    _id: ObjectId,
    name: string,
    email: string,
    password: string,
    phone: string,
    role: 'user' | "admin",
    createdAt: Date,
    addresses: [
      {
        city: string,
        street: string,
        postalCode: string,
        country: string,
        type: string,
      },
    ],
    cart: {
      items: [
        {
          quantity: number,
        },
      ],
    },
    favorites: [
      {
        createdAt: Date,
      },
    ],
}